import React from 'react';
import { Handle, Position } from 'reactflow';
import type { WingData } from '@/domain/types/CheckupNode';
import { Icon } from '@/components/ui/Icon';

interface Props {
  data: WingData;
}

const wingColors: Record<string, string> = {
  architecture: '#8b5cf6',
  security: '#ef4444',
  performance: '#f59e0b',
  frontend: '#06b6d4',
  database: '#22c55e',
};

export const WingNode: React.FC<Props> = ({ data }) => {
  const color = wingColors[data.wingId] || '#64748b';
  const progressAngle = (data.progress / 100) * 360;

  return (
    <div
      className="wing-node"
      style={{
        '--wing-color': color,
        borderColor: data.status === 'DONE' ? color : `${color}40`,
      } as React.CSSProperties}
    >
      <Handle type="target" position={Position.Top} className="handle-target" />
      <Handle type="source" position={Position.Bottom} className="handle-source" />

      {data.status === 'DONE' && <div className="wing-done-glow" style={{ background: `${color}15` }} />}

      <div className="wing-header">
        <Icon name={data.icon} size={20} color={color} className="wing-icon" />
        <span className="wing-label">{data.label}</span>
      </div>

      <div className="wing-progress-bar">
        <div
          className="wing-progress-fill"
          style={{
            width: `${data.progress}%`,
            background: `linear-gradient(90deg, ${color}80, ${color})`,
          }}
        />
      </div>

      <div className="wing-meta">
        <span className="wing-progress-text">{data.progress}%</span>
        {data.doneCount !== undefined && data.itemCount !== undefined && (
          <span className="wing-count">{data.doneCount}/{data.itemCount}</span>
        )}
        <span className={`wing-status-badge status-${data.status.toLowerCase()}`}>
          {data.status === 'PENDING' && '○ Pendente'}
          {data.status === 'IN_PROGRESS' && '◑ Em progresso'}
          {data.status === 'DONE' && '● Concluído'}
          {data.status === 'BLOCKED' && '✕ Bloqueado'}
        </span>
      </div>
    </div>
  );
};
