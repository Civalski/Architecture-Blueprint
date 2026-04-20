import React from 'react';
import { Handle, Position } from 'reactflow';
import type { ProjectRootData } from '@/domain/types/CheckupNode';

interface Props {
  data: ProjectRootData;
}

export const ProjectRootNode: React.FC<Props> = ({ data }) => {
  const progressAngle = (data.overallProgress / 100) * 360;

  return (
    <div className="project-root-node">
      <Handle type="source" position={Position.Bottom} className="handle-source" />

      <div className="root-glow" />

      <div className="root-content">
        <div className="root-progress-ring">
          <svg viewBox="0 0 80 80" className="ring-svg">
            <circle cx="40" cy="40" r="34" className="ring-bg" />
            <circle
              cx="40"
              cy="40"
              r="34"
              className="ring-fill"
              style={{
                strokeDasharray: `${(progressAngle / 360) * 213.6} 213.6`,
              }}
            />
          </svg>
          <span className="ring-text">{data.overallProgress}%</span>
        </div>

        <div className="root-info">
          <h2 className="root-title">{data.projectName}</h2>
          <span className="root-version">v{data.version}</span>
          <span className="root-stats">
            {data.completedWings} de {data.totalWings} alas validadas
          </span>
        </div>
      </div>
    </div>
  );
};
