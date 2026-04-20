import React from 'react';
import type { EdgeProps } from 'reactflow';
import { getBezierPath } from 'reactflow';
import type { NodeStatus } from '@/domain/types/CheckupNode';

const statusColors: Record<NodeStatus, string> = {
  PENDING: '#475569',
  IN_PROGRESS: '#f59e0b',
  DONE: '#22c55e',
  BLOCKED: '#ef4444',
};

export const StatusEdge: React.FC<EdgeProps> = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  style,
}) => {
  const status: NodeStatus = data?.status || 'PENDING';
  const color = statusColors[status];

  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  return (
    <>
      <path
        id={id}
        style={{
          ...style,
          stroke: color,
          strokeWidth: status === 'DONE' ? 2.5 : 1.5,
          opacity: status === 'PENDING' ? 0.4 : 0.8,
          filter: status === 'IN_PROGRESS' ? `drop-shadow(0 0 4px ${color}60)` : undefined,
        }}
        className={`react-flow__edge-path ${status === 'IN_PROGRESS' ? 'edge-animated' : ''}`}
        d={edgePath}
      />
    </>
  );
};
