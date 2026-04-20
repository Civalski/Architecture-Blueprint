# Code & Architecture Checkup — Estrutura de Pastas

```
checkup-tool/
├── apps/
│   ├── backend/                          # Node.js + Fastify + TypeScript
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   └── migrations/
│   │   └── src/
│   │       ├── domain/                   # Entidades puras (sem dependências externas)
│   │       │   ├── entities/
│   │       │   │   ├── Checkup.ts
│   │       │   │   ├── CheckupNode.ts
│   │       │   │   └── NodeStatus.ts     # enum: PENDING | IN_PROGRESS | DONE
│   │       │   └── repositories/
│   │       │       └── ICheckupRepository.ts  # Interface (contrato)
│   │       │
│   │       ├── use-cases/                # Regras de negócio da aplicação
│   │       │   ├── CreateCheckup.ts
│   │       │   ├── GetCheckupById.ts
│   │       │   └── UpdateNodeStatus.ts
│   │       │
│   │       ├── infrastructure/           # Detalhes de implementação
│   │       │   ├── database/
│   │       │   │   ├── prisma/
│   │       │   │   │   ├── PrismaClient.ts
│   │       │   │   │   └── PrismaCheckupRepository.ts  # Implementa ICheckupRepository
│   │       │   │   └── seed.ts
│   │       │   └── http/
│   │       │       ├── server.ts          # Setup do Fastify
│   │       │       ├── routes/
│   │       │       │   └── checkup.routes.ts
│   │       │       └── controllers/
│   │       │           └── CheckupController.ts
│   │       │
│   │       ├── modules/                  # 🔌 Sistema de plugins de "Alas"
│   │       │   ├── ModuleRegistry.ts     # Registro central de módulos
│   │       │   ├── BaseWingModule.ts     # Classe abstrata para todas as alas
│   │       │   ├── security/
│   │       │   │   └── SecurityWingModule.ts
│   │       │   ├── performance/
│   │       │   │   └── PerformanceWingModule.ts
│   │       │   ├── architecture/
│   │       │   │   └── ArchitectureWingModule.ts
│   │       │   ├── frontend/
│   │       │   │   └── FrontendWingModule.ts
│   │       │   └── database/
│   │       │       └── DatabaseWingModule.ts
│   │       │
│   │       └── main.ts                   # Entry point
│   │
│   └── frontend/                         # React + TypeScript + Tailwind
│       └── src/
│           ├── domain/                   # Tipos e interfaces do domínio
│           │   └── types/
│           │       ├── CheckupNode.ts
│           │       └── WingStatus.ts
│           │
│           ├── use-cases/                # Lógica de negócio do cliente
│           │   └── checkup/
│           │       ├── useCreateCheckup.ts
│           │       └── useUpdateNodeStatus.ts
│           │
│           ├── infrastructure/           # Adaptadores externos
│           │   └── api/
│           │       ├── checkupApi.ts     # Axios/fetch calls
│           │       └── endpoints.ts
│           │
│           ├── store/                    # Zustand state management
│           │   ├── checkupStore.ts       # Estado do diagrama
│           │   └── uiStore.ts            # Estado de UI (sidebar, modal)
│           │
│           ├── components/
│           │   ├── canvas/
│           │   │   ├── ArchitectureCanvas.tsx  # React Flow principal
│   │       │   │   ├── nodes/
│           │   │   │   │   ├── ProjectRootNode.tsx
│           │   │   │   │   ├── WingNode.tsx
│           │   │   │   │   └── ChecklistItemNode.tsx
│           │   │   │   └── edges/
│           │   │   │       └── StatusEdge.tsx  # Edge colorido por status
│           │   ├── sidebar/
│           │   │   └── ChecklistPanel.tsx
│           │   └── ui/
│           │       ├── StatusBadge.tsx
│           │       └── ProgressRing.tsx
│           │
│           ├── pages/
│           │   ├── Dashboard.tsx
│           │   └── CheckupDetail.tsx
│           │
│           └── main.tsx
│
├── packages/                             # Código compartilhado (monorepo)
│   └── shared-types/
│       └── src/
│           └── index.ts                  # DTOs compartilhados entre front e back
│
├── package.json                          # Workspaces (pnpm/npm)
└── turbo.json                            # Turborepo (opcional)
```

## Diagrama de Dependências (Clean Architecture)

```
[HTTP Controllers] → [Use Cases] → [Domain Entities]
        ↓                              ↑
[Prisma Repository] ──────────────────┘
        (implementa ICheckupRepository)

Regra de ouro: as setas de dependência apontam SEMPRE para dentro.
Domain não conhece ninguém. Use Cases conhecem apenas Domain.
Infrastructure conhece todos (mas ninguém conhece ela).
```

## Sistema de Módulos (Plugin Architecture)

```typescript
// BaseWingModule.ts — contrato que toda ala deve implementar
abstract class BaseWingModule {
  abstract readonly id: string;
  abstract readonly label: string;
  abstract readonly icon: string;
  abstract readonly defaultItems: ChecklistItem[];
  abstract validate(items: ChecklistItem[]): ValidationResult;
}

// ModuleRegistry.ts — registro central
class ModuleRegistry {
  private modules = new Map<string, BaseWingModule>();
  register(module: BaseWingModule) { ... }
  getAll(): BaseWingModule[] { ... }
}

// Para adicionar uma nova ala: basta criar e registrar!
registry.register(new SecurityWingModule());
registry.register(new PerformanceWingModule());
// → nova ala: registry.register(new AccessibilityWingModule()); ✅
```
