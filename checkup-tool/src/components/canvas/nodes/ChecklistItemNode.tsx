import React, { useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import type { ChecklistItemData, NodeStatus } from '@/domain/types/CheckupNode';
import { Icon } from '@/components/ui/Icon';

interface Props {
  id: string;
  data: ChecklistItemData;
}

const statusCycle: NodeStatus[] = ['PENDING', 'IN_PROGRESS', 'DONE', 'BLOCKED'];

const statusIcons: Record<NodeStatus, string> = {
  PENDING: 'Circle',
  IN_PROGRESS: 'Clock',
  DONE: 'CheckCircle2',
  BLOCKED: 'XCircle',
};

const priorityColors: Record<string, string> = {
  LOW: '#64748b',
  MEDIUM: '#f59e0b',
  HIGH: '#f97316',
  CRITICAL: '#ef4444',
};

export const ChecklistItemNode: React.FC<Props> = ({ id, data }) => {
  const handleClick = useCallback(() => {
    if (!data.onStatusChange) return;
    const currentIndex = statusCycle.indexOf(data.status);
    const nextStatus = statusCycle[(currentIndex + 1) % statusCycle.length];
    data.onStatusChange(id, data.itemId, nextStatus);
  }, [id, data]);

  return (
    <div
      className={`checklist-item-node status-${data.status.toLowerCase()}`}
      onClick={handleClick}
      title={data.hint || data.title}
    >
      <Handle type="target" position={Position.Top} className="handle-target" />

      <div className="item-row">
        <Icon 
          name={statusIcons[data.status]} 
          size={14} 
          className={`item-status-icon status-icon-${data.status.toLowerCase()}`} 
        />
        <span className="item-title">{data.title}</span>
        {data.priority && (data.priority === 'CRITICAL' || data.priority === 'HIGH') && (
          <Icon 
            name="AlertTriangle" 
            size={12} 
            className="item-priority"
            style={{ color: priorityColors[data.priority] || '#64748b' }}
          />
        )}
      </div>

      {data.hint && <span className="item-hint">{data.hint}</span>}
    </div>
  );
};
