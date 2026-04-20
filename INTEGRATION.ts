// ═══════════════════════════════════════════════════════════════════════════
// INTEGRAÇÃO COMPLETA: Frontend → Zustand → API → Backend → Prisma → SQLite
// ═══════════════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────────────
// 1. TIPOS COMPARTILHADOS (packages/shared-types/src/index.ts)
// ─────────────────────────────────────────────────────────────────────────────
export type NodeStatus = 'PENDING' | 'IN_PROGRESS' | 'DONE' | 'BLOCKED';

export interface UpdateNodeStatusDTO {
  checkupId: string;
  itemId: string;
  status: NodeStatus;
}

export interface CheckupDTO {
  id: string;
  projectName: string;
  diagramJson: string;
  progressPct: number;
  wings: WingDTO[];
}

export interface WingDTO {
  id: string;
  moduleId: string;
  label: string;
  status: NodeStatus;
  items: ChecklistItemDTO[];
}

export interface ChecklistItemDTO {
  id: string;
  title: string;
  status: NodeStatus;
  hint?: string;
}


// ─────────────────────────────────────────────────────────────────────────────
// 2. CAMADA DE API (src/infrastructure/api/checkupApi.ts)
// ─────────────────────────────────────────────────────────────────────────────
const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3333';

export const checkupApi = {
  // Busca checkup por ID
  async getById(id: string): Promise<CheckupDTO> {
    const res = await fetch(`${API_BASE}/checkups/${id}`);
    if (!res.ok) throw new Error(`Checkup ${id} não encontrado`);
    return res.json();
  },

  // Cria novo checkup
  async create(projectName: string): Promise<CheckupDTO> {
    const res = await fetch(`${API_BASE}/checkups`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectName }),
    });
    if (!res.ok) throw new Error('Falha ao criar checkup');
    return res.json();
  },

  // ⭐ Atualiza status de um item — endpoint central da integração
  async updateNodeStatus(dto: UpdateNodeStatusDTO): Promise<ChecklistItemDTO> {
    const res = await fetch(
      `${API_BASE}/checkups/${dto.checkupId}/items/${dto.itemId}/status`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: dto.status }),
      }
    );
    if (!res.ok) throw new Error('Falha ao atualizar status');
    return res.json();
  },

  // Salva o JSON completo do diagrama React Flow
  async saveDiagramJson(checkupId: string, diagramJson: string): Promise<void> {
    await fetch(`${API_BASE}/checkups/${checkupId}/diagram`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ diagramJson }),
    });
  },
};


// ─────────────────────────────────────────────────────────────────────────────
// 3. ZUSTAND STORE (src/store/checkupStore.ts)
// ─────────────────────────────────────────────────────────────────────────────
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { checkupApi } from '@/infrastructure/api/checkupApi';

interface CheckupState {
  checkupId: string | null;
  checkup: CheckupDTO | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  loadCheckup: (id: string) => Promise<void>;
  createCheckup: (projectName: string) => Promise<string>;
  updateNodeStatus: (itemId: string, status: NodeStatus) => Promise<void>;
  saveDiagramJson: (json: string) => Promise<void>;
}

export const useCheckupStore = create<CheckupState>()(
  devtools(
    persist(
      (set, get) => ({
        checkupId: null,
        checkup: null,
        isLoading: false,
        error: null,

        loadCheckup: async (id) => {
          set({ isLoading: true, error: null });
          try {
            const checkup = await checkupApi.getById(id);
            set({ checkup, checkupId: id, isLoading: false });
          } catch (e) {
            set({ error: String(e), isLoading: false });
          }
        },

        createCheckup: async (projectName) => {
          set({ isLoading: true });
          const checkup = await checkupApi.create(projectName);
          set({ checkup, checkupId: checkup.id, isLoading: false });
          return checkup.id;
        },

        // ⭐ Atualização otimista: UI já foi atualizada no canvas,
        //    aqui apenas persistimos no servidor
        updateNodeStatus: async (itemId, status) => {
          const { checkupId, checkup } = get();
          if (!checkupId || !checkup) return;

          try {
            // Atualiza o estado local imediatamente (já feito no canvas)
            set((state) => ({
              checkup: state.checkup
                ? {
                    ...state.checkup,
                    wings: state.checkup.wings.map((wing) => ({
                      ...wing,
                      items: wing.items.map((item) =>
                        item.id === itemId ? { ...item, status } : item
                      ),
                    })),
                  }
                : null,
            }));

            // Persiste no backend
            await checkupApi.updateNodeStatus({ checkupId, itemId, status });
          } catch (e) {
            // Em produção: rollback do estado + toast de erro
            console.error('Erro ao salvar status:', e);
            set({ error: 'Falha ao sincronizar. Tente novamente.' });
          }
        },

        saveDiagramJson: async (diagramJson) => {
          const { checkupId } = get();
          if (!checkupId) return;
          await checkupApi.saveDiagramJson(checkupId, diagramJson);
        },
      }),
      { name: 'checkup-store', partialize: (s) => ({ checkupId: s.checkupId }) }
    )
  )
);


// ─────────────────────────────────────────────────────────────────────────────
// 4. USE CASE (src/use-cases/UpdateNodeStatus.ts) — Backend
// ─────────────────────────────────────────────────────────────────────────────
// import { ICheckupRepository } from '@/domain/repositories/ICheckupRepository';
// import type { NodeStatus } from '@shared/types';

export class UpdateNodeStatusUseCase {
  constructor(private readonly repo: ICheckupRepository) {}

  async execute(itemId: string, status: NodeStatus): Promise<ChecklistItemDTO> {
    // Busca o item no repositório
    const item = await this.repo.findItemById(itemId);
    if (!item) throw new Error(`Item ${itemId} não encontrado`);

    // Atualiza o status
    const updated = await this.repo.updateItemStatus(itemId, status);

    // Recalcula o progresso da ala pai
    await this.repo.recalculateWingStatus(item.wingId);

    // Recalcula o progresso geral do checkup
    await this.repo.recalculateCheckupProgress(item.wing.checkupId);

    return updated;
  }
}


// ─────────────────────────────────────────────────────────────────────────────
// 5. REPOSITÓRIO PRISMA (src/infrastructure/database/prisma/PrismaCheckupRepository.ts)
// ─────────────────────────────────────────────────────────────────────────────
// import { PrismaClient } from '@prisma/client';

export class PrismaCheckupRepository implements ICheckupRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async updateItemStatus(itemId: string, status: NodeStatus) {
    return this.prisma.checklistItem.update({
      where: { id: itemId },
      data: { status },
    });
  }

  async recalculateWingStatus(wingId: string) {
    const items = await this.prisma.checklistItem.findMany({ where: { wingId } });
    const total = items.length;
    const done = items.filter((i) => i.status === 'DONE').length;
    const inProgress = items.filter((i) => i.status === 'IN_PROGRESS').length;

    const wingStatus: NodeStatus =
      done === total ? 'DONE' : inProgress > 0 || done > 0 ? 'IN_PROGRESS' : 'PENDING';

    return this.prisma.wing.update({
      where: { id: wingId },
      data: { status: wingStatus },
    });
  }

  async recalculateCheckupProgress(checkupId: string) {
    const all = await this.prisma.checklistItem.findMany({
      where: { wing: { checkupId } },
    });
    const total = all.length;
    const done = all.filter((i) => i.status === 'DONE').length;

    return this.prisma.checkup.update({
      where: { id: checkupId },
      data: {
        totalItems: total,
        completedItems: done,
        progressPct: total > 0 ? (done / total) * 100 : 0,
      },
    });
  }
}


// ─────────────────────────────────────────────────────────────────────────────
// 6. ROTAS FASTIFY (src/infrastructure/http/routes/checkup.routes.ts)
// ─────────────────────────────────────────────────────────────────────────────
import type { FastifyInstance } from 'fastify';

export async function checkupRoutes(app: FastifyInstance) {
  // GET /checkups/:id
  app.get<{ Params: { id: string } }>('/checkups/:id', async (req, reply) => {
    const useCase = new GetCheckupByIdUseCase(app.checkupRepo);
    const checkup = await useCase.execute(req.params.id);
    return reply.send(checkup);
  });

  // POST /checkups
  app.post<{ Body: { projectName: string } }>('/checkups', async (req, reply) => {
    const useCase = new CreateCheckupUseCase(app.checkupRepo);
    const checkup = await useCase.execute(req.body.projectName);
    return reply.status(201).send(checkup);
  });

  // PATCH /checkups/:checkupId/items/:itemId/status  ← endpoint principal
  app.patch<{
    Params: { checkupId: string; itemId: string };
    Body: { status: NodeStatus };
  }>('/checkups/:checkupId/items/:itemId/status', async (req, reply) => {
    const useCase = new UpdateNodeStatusUseCase(app.checkupRepo);
    const updated = await useCase.execute(req.params.itemId, req.body.status);
    return reply.send(updated);
  });

  // PUT /checkups/:id/diagram — salva o JSON completo do React Flow
  app.put<{
    Params: { id: string };
    Body: { diagramJson: string };
  }>('/checkups/:id/diagram', async (req, reply) => {
    await app.checkupRepo.saveDiagramJson(req.params.id, req.body.diagramJson);
    return reply.status(204).send();
  });
}
