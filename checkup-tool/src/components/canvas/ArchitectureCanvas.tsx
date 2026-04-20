import React, { useCallback, useMemo } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
  MarkerType,
  type Edge,
  type Node,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useCheckupStore } from '@/store/checkupStore';
import { ProjectRootNode } from './nodes/ProjectRootNode';
import { WingNode } from './nodes/WingNode';
import { ChecklistItemNode } from './nodes/ChecklistItemNode';
import { StatusEdge } from './edges/StatusEdge';
import type { NodeStatus } from '@/domain/types/CheckupNode';

const nodeTypes = {
  projectRoot: ProjectRootNode,
  wing: WingNode,
  checklistItem: ChecklistItemNode,
};

const edgeTypes = {
  statusEdge: StatusEdge,
};

export const statusColor: Record<NodeStatus, string> = {
  PENDING: '#475569',
  IN_PROGRESS: '#f59e0b',
  DONE: '#22c55e',
  BLOCKED: '#ef4444',
};

const wingColors: Record<string, string> = {};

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

export const ArchitectureCanvas: React.FC = () => {
  const store = useCheckupStore();
  const { wings, projectName, version, overallProgress, updateItemStatus } = store;

  // Build nodes from store
  const initialNodes = useMemo((): Node[] => {
    const completedWings = wings.filter((w) => w.status === 'DONE').length;
    const nodes: Node[] = [];

    // Root node
    nodes.push({
      id: 'project-root',
      type: 'projectRoot',
      position: { x: 450, y: 0 },
      data: {
        projectName,
        version,
        completedWings,
        totalWings: wings.length,
        overallProgress,
      },
    });

    // Wing nodes and their items
    const wingSpacing = 220;
    const startX = 450 - ((wings.length - 1) * wingSpacing) / 2;

    wings.forEach((wing, wingIndex) => {
      const wingX = startX + wingIndex * wingSpacing;
      const wingY = 180;

      nodes.push({
        id: `wing-${wing.wingId}`,
        type: 'wing',
        position: { x: wingX, y: wingY },
        data: {
          wingId: wing.wingId,
          label: wing.label,
          icon: wing.icon,
          status: wing.status,
          progress: wing.progress,
          itemCount: wing.items.length,
          doneCount: wing.items.filter((i) => i.status === 'DONE').length,
        },
      });

      // Checklist items for this wing
      wing.items.forEach((item, itemIndex) => {
        nodes.push({
          id: `item-${item.itemId}`,
          type: 'checklistItem',
          position: { x: wingX - 10, y: 340 + itemIndex * 70 },
          data: {
            itemId: item.itemId,
            title: item.title,
            status: item.status,
            hint: item.hint,
            priority: item.priority,
            wingId: wing.wingId,
          },
        });
      });
    });

    return nodes;
  }, [wings, projectName, version, overallProgress]);

  // Build edges from store
  const initialEdges = useMemo((): Edge[] => {
    const edges: Edge[] = [];

    wings.forEach((wing) => {
      edges.push(
        makeEdge('project-root', `wing-${wing.wingId}`, wing.status, wing.status === 'IN_PROGRESS')
      );

      wing.items.forEach((item) => {
        edges.push(
          makeEdge(
            `wing-${wing.wingId}`,
            `item-${item.itemId}`,
            item.status,
            item.status === 'IN_PROGRESS'
          )
        );
      });
    });

    return edges;
  }, [wings]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Sync whenever store changes
  React.useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges]);

  const handleStatusChange = useCallback(
    (nodeId: string, itemId: string, newStatus: NodeStatus) => {
      // Find which wing this item belongs to
      const wing = wings.find((w) => w.items.some((i) => i.itemId === itemId));
      if (!wing) return;

      updateItemStatus(wing.wingId, itemId, newStatus);
    },
    [wings, updateItemStatus]
  );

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
    <div className="canvas-container">
      <ReactFlow
        nodes={nodesWithHandlers}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.2}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
        nodesDraggable={true}
        nodesConnectable={false}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1}
          color="#1e293b"
        />
        <Controls className="canvas-controls" />
        <MiniMap
          className="canvas-minimap"
          nodeColor={(n) => {
            if (n.type === 'projectRoot') return '#6366f1';
            if (n.type === 'wing') {
              const wing = wings.find((w) => w.wingId === n.data?.wingId);
              return wing?.color || '#475569';
            }
            return statusColor[(n.data?.status as NodeStatus) ?? 'PENDING'];
          }}
          maskColor="rgba(2, 6, 23, 0.75)"
          pannable
          zoomable
        />
      </ReactFlow>
    </div>
  );
};

export default ArchitectureCanvas;
