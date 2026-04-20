export type NodeStatus = 'PENDING' | 'IN_PROGRESS' | 'DONE' | 'BLOCKED';

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface ChecklistItemData {
  itemId: string;
  title: string;
  status: NodeStatus;
  hint?: string;
  priority?: Priority;
  onStatusChange?: (nodeId: string, itemId: string, newStatus: NodeStatus) => void;
}

export interface WingData {
  wingId: string;
  label: string;
  icon: string;
  status: NodeStatus;
  progress: number;
  itemCount?: number;
  doneCount?: number;
}

export interface ProjectRootData {
  projectName: string;
  version: string;
  completedWings: number;
  totalWings: number;
  overallProgress: number;
}

export interface WingTemplate {
  id: string;
  moduleId: string;
  label: string;
  icon: string;
  color: string;
  defaultItems: Array<{
    id: string;
    title: string;
    hint?: string;
    priority?: Priority;
  }>;
}
