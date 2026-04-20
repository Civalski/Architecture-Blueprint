import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';
import type { NodeStatus } from '@/domain/types/CheckupNode';
import type { PresetLevel } from '@/data/checkupPresets';
import { getPresetById } from '@/data/checkupPresets';
import { wingTemplates } from '@/data/wingTemplates';

export interface ChecklistItemState {
  itemId: string;
  title: string;
  status: NodeStatus;
  hint?: string;
  priority?: string;
  wingId: string;
}

export interface WingState {
  wingId: string;
  moduleId: string;
  label: string;
  icon: string;
  color: string;
  status: NodeStatus;
  progress: number;
  items: ChecklistItemState[];
}

export interface CheckupState {
  projectName: string;
  version: string;
  wings: WingState[];
  overallProgress: number;
  createdAt: string;
  currentPreset: PresetLevel | null;

  // Actions
  updateItemStatus: (wingId: string, itemId: string, status: NodeStatus) => void;
  updateProjectName: (name: string) => void;
  resetCheckup: () => void;
  addCustomItem: (wingId: string, title: string, hint?: string) => void;
  removeCustomItem: (wingId: string, itemId: string) => void;
  loadPreset: (level: PresetLevel) => void;
  clearPreset: () => void;
}

function calculateWingProgress(items: ChecklistItemState[]): number {
  if (items.length === 0) return 0;
  const done = items.filter((i) => i.status === 'DONE').length;
  return Math.round((done / items.length) * 100);
}

function calculateWingStatus(items: ChecklistItemState[]): NodeStatus {
  if (items.length === 0) return 'PENDING';
  const done = items.filter((i) => i.status === 'DONE').length;
  const inProgress = items.filter((i) => i.status === 'IN_PROGRESS').length;
  const blocked = items.filter((i) => i.status === 'BLOCKED').length;

  if (done === items.length) return 'DONE';
  if (blocked > 0 && done === 0 && inProgress === 0) return 'BLOCKED';
  if (inProgress > 0 || done > 0) return 'IN_PROGRESS';
  return 'PENDING';
}

function calculateOverallProgress(wings: WingState[]): number {
  const totalItems = wings.reduce((sum, w) => sum + w.items.length, 0);
  if (totalItems === 0) return 0;
  const doneItems = wings.reduce(
    (sum, w) => sum + w.items.filter((i) => i.status === 'DONE').length,
    0
  );
  return Math.round((doneItems / totalItems) * 100);
}

function buildInitialWings(): WingState[] {
  return wingTemplates.map((template) => ({
    wingId: template.id,
    moduleId: template.moduleId,
    label: template.label,
    icon: template.icon,
    color: template.color,
    status: 'PENDING' as NodeStatus,
    progress: 0,
    items: template.defaultItems.map((item) => ({
      itemId: item.id,
      title: item.title,
      status: 'PENDING' as NodeStatus,
      hint: item.hint,
      priority: item.priority,
      wingId: template.id,
    })),
  }));
}

function buildWingsFromPreset(level: PresetLevel): WingState[] {
  const preset = getPresetById(level);
  if (!preset) return buildInitialWings();

  return preset.wings.map((template) => ({
    wingId: template.id,
    moduleId: template.moduleId,
    label: template.label,
    icon: template.icon,
    color: template.color,
    status: 'PENDING' as NodeStatus,
    progress: 0,
    items: template.defaultItems.map((item) => ({
      itemId: item.id,
      title: item.title,
      status: 'PENDING' as NodeStatus,
      hint: item.hint,
      priority: item.priority,
      wingId: template.id,
    })),
  }));
}

export const useCheckupStore = create<CheckupState>()(
  devtools(
    persist(
      (set, get) => ({
        projectName: 'Meu Projeto',
        version: '1.0.0',
        wings: buildInitialWings(),
        overallProgress: 0,
        createdAt: new Date().toISOString(),
        currentPreset: null,

        updateItemStatus: (wingId, itemId, status) => {
          set((state) => {
            const newWings = state.wings.map((wing) => {
              if (wing.wingId !== wingId) return wing;
              const newItems = wing.items.map((item) =>
                item.itemId === itemId ? { ...item, status } : item
              );
              return {
                ...wing,
                items: newItems,
                progress: calculateWingProgress(newItems),
                status: calculateWingStatus(newItems),
              };
            });
            return {
              wings: newWings,
              overallProgress: calculateOverallProgress(newWings),
            };
          });
        },

        updateProjectName: (name) => set({ projectName: name }),

        resetCheckup: () => {
          const { currentPreset } = get();
          const wings = currentPreset
            ? buildWingsFromPreset(currentPreset)
            : buildInitialWings();
          set({
            wings,
            overallProgress: 0,
            createdAt: new Date().toISOString(),
          });
        },

        addCustomItem: (wingId, title, hint) => {
          set((state) => {
            const newWings = state.wings.map((wing) => {
              if (wing.wingId !== wingId) return wing;
              const newItem: ChecklistItemState = {
                itemId: `custom-${Date.now()}`,
                title,
                status: 'PENDING',
                hint,
                wingId,
              };
              const newItems = [...wing.items, newItem];
              return {
                ...wing,
                items: newItems,
                progress: calculateWingProgress(newItems),
                status: calculateWingStatus(newItems),
              };
            });
            return {
              wings: newWings,
              overallProgress: calculateOverallProgress(newWings),
            };
          });
        },

        removeCustomItem: (wingId, itemId) => {
          if (!itemId.startsWith('custom-')) return;
          set((state) => {
            const newWings = state.wings.map((wing) => {
              if (wing.wingId !== wingId) return wing;
              const newItems = wing.items.filter((i) => i.itemId !== itemId);
              return {
                ...wing,
                items: newItems,
                progress: calculateWingProgress(newItems),
                status: calculateWingStatus(newItems),
              };
            });
            return {
              wings: newWings,
              overallProgress: calculateOverallProgress(newWings),
            };
          });
        },

        loadPreset: (level) => {
          const wings = buildWingsFromPreset(level);
          set({
            wings,
            overallProgress: 0,
            createdAt: new Date().toISOString(),
            currentPreset: level,
          });
        },

        clearPreset: () => {
          set({
            currentPreset: null,
            wings: buildInitialWings(),
            overallProgress: 0,
            createdAt: new Date().toISOString(),
          });
        },
      }),
      {
        name: 'checkup-store',
      }
    )
  )
);
