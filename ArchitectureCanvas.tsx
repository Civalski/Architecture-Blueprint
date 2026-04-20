// src/components/canvas/ArchitectureCanvas.tsx
import React, { useCallback, useMemo } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  type Connection,
  type Edge,
  type Node,
  BackgroundVariant,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useCheckupStore } from '@/store/checkupStore';
import { ProjectRootNode } from './nodes/ProjectRootNode';
import { WingNode } from './nodes/WingNode';
import { ChecklistItemNode } from './nodes/ChecklistItemNode';
import { StatusEdge } from './edges/StatusEdge';
import type { NodeStatus } from '@/domain/types/CheckupNode';

// ─── Registro de tipos customizados ────────────────────────────────────────
const nodeTypes = {
  projectRoot: ProjectRootNode,
  wing: WingNode,
  checklistItem: ChecklistItemNode,
};

const edgeTypes = {
  statusEdge: StatusEdge,
};

// ─── Helper: cor por status ─────────────────────────────────────────────────
export const statusColor: Record<NodeStatus, string> = {
  PENDING:     '#64748b', // slate-500
  IN_PROGRESS: '#f59e0b', // amber-500
  DONE:        '#22c55e', // green-500
  BLOCKED:     '#ef4444', // red-500
};

// ─── Dados iniciais de exemplo ───────────────────────────────────────────────
const INITIAL_NODES: Node[] = [
  // Nó raiz do projeto
  {
    id: 'project-root',
    type: 'projectRoot',
    position: { x: 400, y: 20 },
    data: {
      projectName: 'Meu Projeto',
      version: '1.0.0',
      completedWings: 1,
      totalWings: 5,
    },
  },

  // ── Ala: Arquitetura ────────────────────────────────────────────────────
  {
    id: 'wing-architecture',
    type: 'wing',
    position: { x: 100, y: 160 },
    data: {
      wingId: 'architecture',
      label: 'Arquitetura',
      icon: '🏛️',
      status: 'IN_PROGRESS' as NodeStatus,
      progress: 60,
    },
  },
  {
    id: 'item-arch-1',
    type: 'checklistItem',
    position: { x: 0, y: 320 },
    data: {
      itemId: 'arch-clean',
      title: 'Clean Architecture aplicada',
      status: 'DONE' as NodeStatus,
      hint: 'Domain → Use Cases → Infrastructure',
    },
  },
  {
    id: 'item-arch-2',
    type: 'checklistItem',
    position: { x: 0, y: 410 },
    data: {
      itemId: 'arch-modules',
      title: 'Sistema modular de Alas',
      status: 'IN_PROGRESS' as NodeStatus,
      hint: 'BaseWingModule + ModuleRegistry',
    },
  },
  {
    id: 'item-arch-3',
    type: 'checklistItem',
    position: { x: 0, y: 500 },
    data: {
      itemId: 'arch-di',
      title: 'Injeção de dependência',
      status: 'PENDING' as NodeStatus,
      hint: 'Use tsyringe ou InversifyJS',
    },
  },

  // ── Ala: Segurança ──────────────────────────────────────────────────────
  {
    id: 'wing-security',
    type: 'wing',
    position: { x: 280, y: 160 },
    data: {
      wingId: 'security',
      label: 'Segurança',
      icon: '🔒',
      status: 'PENDING' as NodeStatus,
      progress: 0,
    },
  },
  {
    id: 'item-sec-1',
    type: 'checklistItem',
    position: { x: 220, y: 320 },
    data: {
      itemId: 'sec-auth',
      title: 'Autenticação (JWT/OAuth)',
      status: 'PENDING' as NodeStatus,
    },
  },
  {
    id: 'item-sec-2',
    type: 'checklistItem',
    position: { x: 220, y: 410 },
    data: {
      itemId: 'sec-rate-limit',
      title: 'Rate Limiting',
      status: 'PENDING' as NodeStatus,
      hint: 'fastify-rate-limit ou express-rate-limit',
    },
  },

  // ── Ala: Performance ────────────────────────────────────────────────────
  {
    id: 'wing-performance',
    type: 'wing',
    position: { x: 460, y: 160 },
    data: {
      wingId: 'performance',
      label: 'Performance',
      icon: '⚡',
      status: 'DONE' as NodeStatus,
      progress: 100,
    },
  },
  {
    id: 'item-perf-1',
    type: 'checklistItem',
    position: { x: 420, y: 320 },
    data: {
      itemId: 'perf-cache',
      title: 'Cache de respostas',
      status: 'DONE' as NodeStatus,
    },
  },
  {
    id: 'item-perf-2',
    type: 'checklistItem',
    position: { x: 420, y: 410 },
    data: {
      itemId: 'perf-pagination',
      title: 'Paginação nas listagens',
      status: 'DONE' as NodeStatus,
    },
  },

  // ── Ala: Frontend ───────────────────────────────────────────────────────
  {
    id: 'wing-frontend',
    type: 'wing',
    position: { x: 620, y: 160 },
    data: {
      wingId: 'frontend',
      label: 'Frontend',
      icon: '🎨',
      status: 'IN_PROGRESS' as NodeStatus,
      progress: 40,
    },
  },
  {
    id: 'item-fe-1',
    type: 'checklistItem',
    position: { x: 590, y: 320 },
    data: {
      itemId: 'fe-zustand',
      title: 'Zustand configurado',
      status: 'DONE' as NodeStatus,
    },
  },
  {
    id: 'item-fe-2',
    type: 'checklistItem',
    position: { x: 590, y: 410 },
    data: {
      itemId: 'fe-react-flow',
      title: 'React Flow integrado',
      status: 'IN_PROGRESS' as NodeStatus,
    },
  },

  // ── Ala: Banco de Dados ─────────────────────────────────────────────────
  {
    id: 'wing-database',
    type: 'wing',
    position: { x: 800, y: 160 },
    data: {
      wingId: 'database',
      label: 'Banco de Dados',
      icon: '🗄️',
      status: 'PENDING' as NodeStatus,
      progress: 20,
    },
  },
  {
    id: 'item-db-1',
    type: 'checklistItem',
    position: { x: 790, y: 320 },
    data: {
      itemId: 'db-prisma',
      title: 'Prisma Schema definido',
      status: 'DONE' as NodeStatus,
    },
  },
  {
    id: 'item-db-2',
    type: 'checklistItem',
    position: { x: 790, y: 410 },
    data: {
      itemId: 'db-migrations',
      title: 'Migrations executadas',
      status: 'PENDING' as NodeStatus,
    },
  },
];

// ─── Helper: cria edge colorido por status ──────────────────────────────────
const makeEdge = (
  source: string,
  target: string,
  status: NodeStatus,
  animated = false
): Edge => ({
  id: `${source}->${target}`,
  source,
  target,
  type: 'statusEdge',
  animated,
  style: { stroke: statusColor[status], strokeWidth: 2 },
  markerEnd: {
    type: MarkerType.ArrowClosed,
    color: statusColor[status],
  },
  data: { status },
});

const INITIAL_EDGES: Edge[] = [
  // Raiz → Alas
  makeEdge('project-root', 'wing-architecture', 'IN_PROGRESS', true),
  makeEdge('project-root', 'wing-security',     'PENDING'),
  makeEdge('project-root', 'wing-performance',  'DONE'),
  makeEdge('project-root', 'wing-frontend',     'IN_PROGRESS', true),
  makeEdge('project-root', 'wing-database',     'PENDING'),

  // Alas → Itens
  makeEdge('wing-architecture', 'item-arch-1', 'DONE'),
  makeEdge('wing-architecture', 'item-arch-2', 'IN_PROGRESS', true),
  makeEdge('wing-architecture', 'item-arch-3', 'PENDING'),
  makeEdge('wing-security',     'item-sec-1',  'PENDING'),
  makeEdge('wing-security',     'item-sec-2',  'PENDING'),
  makeEdge('wing-performance',  'item-perf-1', 'DONE'),
  makeEdge('wing-performance',  'item-perf-2', 'DONE'),
  makeEdge('wing-frontend',     'item-fe-1',   'DONE'),
  makeEdge('wing-frontend',     'item-fe-2',   'IN_PROGRESS', true),
  makeEdge('wing-database',     'item-db-1',   'DONE'),
  makeEdge('wing-database',     'item-db-2',   'PENDING'),
];

// ─── Componente principal ────────────────────────────────────────────────────
export const ArchitectureCanvas: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState(INITIAL_EDGES);

  // Zustand store para persistência
  const { updateNodeStatus } = useCheckupStore();

  // Permite arrastar e conectar nós (útil para customização futura)
  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  // Handler chamado pelo ChecklistItemNode ao clicar para mudar status
  const handleStatusChange = useCallback(
    async (nodeId: string, itemId: string, newStatus: NodeStatus) => {
      // 1. Atualiza o nó visualmente de forma otimista
      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId
            ? { ...n, data: { ...n.data, status: newStatus } }
            : n
        )
      );

      // 2. Atualiza edge conectada ao nó para refletir o novo status
      setEdges((eds) =>
        eds.map((e) =>
          e.target === nodeId
            ? {
                ...e,
                style: { stroke: statusColor[newStatus], strokeWidth: 2 },
                animated: newStatus === 'IN_PROGRESS',
                markerEnd: { type: MarkerType.ArrowClosed, color: statusColor[newStatus] },
                data: { status: newStatus },
              }
            : e
        )
      );

      // 3. Persiste no backend via Zustand (que chama a API)
      await updateNodeStatus(itemId, newStatus);
    },
    [setNodes, setEdges, updateNodeStatus]
  );

  // Injeta o handler nos nós de checklist via data
  const nodesWithHandlers = useMemo(
    () =>
      nodes.map((n) =>
        n.type === 'checklistItem'
          ? { ...n, data: { ...n.data, onStatusChange: handleStatusChange } }
          : n
      ),
    [nodes, handleStatusChange]
  );

  return (
    <div className="w-full h-screen bg-slate-950">
      <ReactFlow
        nodes={nodesWithHandlers}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.3}
        maxZoom={1.5}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1}
          color="#1e293b"
        />
        <Controls className="!bg-slate-800 !border-slate-700" />
        <MiniMap
          className="!bg-slate-900 !border-slate-700"
          nodeColor={(n) => statusColor[(n.data?.status as NodeStatus) ?? 'PENDING']}
          maskColor="rgba(15, 23, 42, 0.7)"
        />
      </ReactFlow>
    </div>
  );
};

export default ArchitectureCanvas;
