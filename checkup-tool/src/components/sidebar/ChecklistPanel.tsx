import React, { useState } from 'react';
import { useCheckupStore } from '@/store/checkupStore';
import type { NodeStatus } from '@/domain/types/CheckupNode';
import { Icon } from '@/components/ui/Icon';
import { checkupPresets } from '@/data/checkupPresets';
import { 
  ChevronRight, 
  Edit2, 
  Trash2, 
  Plus, 
  RotateCcw, 
  Check, 
  X,
  Layers,
  Settings2
} from 'lucide-react';

interface ChecklistPanelProps {
  onChangePreset?: () => void;
}

const statusIcons: Record<NodeStatus, string> = {
  PENDING: 'Circle',
  IN_PROGRESS: 'Clock',
  DONE: 'CheckCircle2',
  BLOCKED: 'XCircle',
};

const statusLabels: Record<NodeStatus, string> = {
  PENDING: 'Pendente',
  IN_PROGRESS: 'Em progresso',
  DONE: 'Concluído',
  BLOCKED: 'Bloqueado',
};

const statusCycle: NodeStatus[] = ['PENDING', 'IN_PROGRESS', 'DONE', 'BLOCKED'];

export const ChecklistPanel: React.FC<ChecklistPanelProps> = ({ onChangePreset }) => {
  const { wings, overallProgress, projectName, currentPreset, updateItemStatus, addCustomItem, removeCustomItem, updateProjectName, resetCheckup } = useCheckupStore();
  const activePresetData = currentPreset ? checkupPresets.find((p) => p.id === currentPreset) : null;
  const [expandedWings, setExpandedWings] = useState<Set<string>>(new Set(wings.map((w) => w.wingId)));
  const [addingToWing, setAddingToWing] = useState<string | null>(null);
  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemHint, setNewItemHint] = useState('');
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(projectName);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [filterStatus, setFilterStatus] = useState<NodeStatus | 'ALL'>('ALL');

  const toggleWing = (wingId: string) => {
    setExpandedWings((prev) => {
      const next = new Set(prev);
      if (next.has(wingId)) next.delete(wingId);
      else next.add(wingId);
      return next;
    });
  };

  const handleStatusClick = (wingId: string, itemId: string, currentStatus: NodeStatus) => {
    const currentIndex = statusCycle.indexOf(currentStatus);
    const nextStatus = statusCycle[(currentIndex + 1) % statusCycle.length];
    updateItemStatus(wingId, itemId, nextStatus);
  };

  const handleAddItem = (wingId: string) => {
    if (!newItemTitle.trim()) return;
    addCustomItem(wingId, newItemTitle.trim(), newItemHint.trim() || undefined);
    setNewItemTitle('');
    setNewItemHint('');
    setAddingToWing(null);
  };

  const handleSaveName = () => {
    if (nameInput.trim()) {
      updateProjectName(nameInput.trim());
    }
    setEditingName(false);
  };

  const totalItems = wings.reduce((sum, w) => sum + w.items.length, 0);
  const doneItems = wings.reduce((sum, w) => sum + w.items.filter((i) => i.status === 'DONE').length, 0);
  const inProgressItems = wings.reduce((sum, w) => sum + w.items.filter((i) => i.status === 'IN_PROGRESS').length, 0);
  const blockedItems = wings.reduce((sum, w) => sum + w.items.filter((i) => i.status === 'BLOCKED').length, 0);
  const pendingItems = totalItems - doneItems - inProgressItems - blockedItems;

  return (
    <div className="checklist-panel">
      {/* Header */}
      <div className="panel-header">
        <div className="panel-logo">
          <div className="logo-icon">
            <Layers size={20} color="#6366f1" />
          </div>
          <span className="logo-text">Architecture Checkup</span>
        </div>

        {activePresetData && (
          <div className="preset-active-badge" style={{ '--badge-color': activePresetData.color, '--badge-gradient': activePresetData.gradient } as React.CSSProperties}>
            <Icon name={activePresetData.icon} size={12} color={activePresetData.color} />
            <span className="preset-active-label">{activePresetData.label}</span>
            <button className="preset-change-btn-inline" onClick={onChangePreset} title="Trocar base">
              <Settings2 size={12} />
            </button>
          </div>
        )}

        {editingName ? (
          <div className="name-edit">
            <input
              className="name-input"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
              autoFocus
            />
            <button className="name-save-btn" onClick={handleSaveName}>
              <Check size={16} />
            </button>
          </div>
        ) : (
          <h2 className="project-name" onClick={() => { setEditingName(true); setNameInput(projectName); }}>
            {projectName} <Edit2 size={14} className="edit-icon" />
          </h2>
        )}
      </div>

      {/* Overall Progress */}
      <div className="overall-progress">
        <div className="progress-header">
          <span className="progress-label">Progresso Geral</span>
          <span className="progress-value">{overallProgress}%</span>
        </div>
        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <div className="progress-stats">
          <div className="stat stat-done">
            <Icon name="CheckCircle2" size={12} className="stat-icon" />
            <span>{doneItems} feitos</span>
          </div>
          <div className="stat stat-progress">
            <Icon name="Clock" size={12} className="stat-icon" />
            <span>{inProgressItems} em andamento</span>
          </div>
          <div className="stat stat-pending">
            <Icon name="Circle" size={12} className="stat-icon" />
            <span>{pendingItems} pendentes</span>
          </div>
          {blockedItems > 0 && (
            <div className="stat stat-blocked">
              <Icon name="XCircle" size={12} className="stat-icon" />
              <span>{blockedItems} bloqueados</span>
            </div>
          )}
        </div>
      </div>

      {/* Filter */}
      <div className="filter-bar">
        {(['ALL', 'PENDING', 'IN_PROGRESS', 'DONE', 'BLOCKED'] as const).map((s) => (
          <button
            key={s}
            className={`filter-btn ${filterStatus === s ? 'active' : ''}`}
            onClick={() => setFilterStatus(s)}
          >
            {s === 'ALL' ? 'Todos' : statusLabels[s]}
          </button>
        ))}
      </div>

      {/* Wings */}
      <div className="wings-list">
        {wings.map((wing) => {
          const filteredItems = filterStatus === 'ALL'
            ? wing.items
            : wing.items.filter((i) => i.status === filterStatus);

          if (filterStatus !== 'ALL' && filteredItems.length === 0) return null;

          const isExpanded = expandedWings.has(wing.wingId);

          return (
            <div key={wing.wingId} className="wing-section">
              <div
                className="wing-section-header"
                onClick={() => toggleWing(wing.wingId)}
                style={{ '--wing-accent': wing.color } as React.CSSProperties}
              >
                <div className="wing-section-left">
                  <ChevronRight 
                    size={12} 
                    className={`wing-chevron ${isExpanded ? 'expanded' : ''}`} 
                    color={wing.color}
                  />
                  <Icon name={wing.icon} size={16} color={wing.color} className="wing-section-icon" />
                  <span className="wing-section-label">{wing.label}</span>
                </div>
                <div className="wing-section-right">
                  <div className="wing-mini-progress">
                    <div
                      className="wing-mini-fill"
                      style={{
                        width: `${wing.progress}%`,
                        background: wing.color,
                      }}
                    />
                  </div>
                  <span className="wing-section-pct" style={{ color: wing.color }}>{wing.progress}%</span>
                </div>
              </div>

              {isExpanded && (
                <div className="wing-items">
                  {filteredItems.map((item) => (
                    <div
                      key={item.itemId}
                      className={`checklist-item sidebar-item status-${item.status.toLowerCase()}`}
                      onClick={() => handleStatusClick(wing.wingId, item.itemId, item.status)}
                    >
                      <Icon 
                        name={statusIcons[item.status]} 
                        size={14} 
                        className={`item-checkbox status-cb-${item.status.toLowerCase()}`} 
                      />
                      <div className="item-info">
                        <span className={`item-name ${item.status === 'DONE' ? 'done' : ''}`}>
                          {item.title}
                        </span>
                        {item.hint && <span className="item-hint-text">{item.hint}</span>}
                      </div>
                      {item.itemId.startsWith('custom-') && (
                        <button
                          className="item-remove"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeCustomItem(wing.wingId, item.itemId);
                          }}
                          title="Remover item"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                  ))}

                  {/* Add custom item */}
                  {addingToWing === wing.wingId ? (
                    <div className="add-item-form">
                      <input
                        className="add-item-input"
                        placeholder="Nome do item..."
                        value={newItemTitle}
                        onChange={(e) => setNewItemTitle(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddItem(wing.wingId)}
                        autoFocus
                      />
                      <input
                        className="add-item-input hint-input"
                        placeholder="Dica (opcional)..."
                        value={newItemHint}
                        onChange={(e) => setNewItemHint(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddItem(wing.wingId)}
                      />
                      <div className="add-item-actions">
                        <button className="add-confirm" onClick={() => handleAddItem(wing.wingId)}>Adicionar</button>
                        <button className="add-cancel" onClick={() => { setAddingToWing(null); setNewItemTitle(''); setNewItemHint(''); }}>Cancelar</button>
                      </div>
                    </div>
                  ) : (
                    <button
                      className="add-item-btn"
                      onClick={() => setAddingToWing(wing.wingId)}
                    >
                      <Plus size={12} style={{ marginRight: 4 }} /> Adicionar item
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="panel-footer">
        {onChangePreset && (
          <button className="change-preset-btn" onClick={onChangePreset}>
            <Settings2 size={12} style={{ marginRight: 6 }} /> Trocar Base de Checkup
          </button>
        )}
        {showResetConfirm ? (
          <div className="reset-confirm">
            <span>Resetar tudo?</span>
            <button className="reset-yes" onClick={() => { resetCheckup(); setShowResetConfirm(false); }}>Sim</button>
            <button className="reset-no" onClick={() => setShowResetConfirm(false)}>Não</button>
          </div>
        ) : (
          <button className="reset-btn" onClick={() => setShowResetConfirm(true)}>
            <RotateCcw size={12} style={{ marginRight: 6 }} /> Resetar Checkup
          </button>
        )}
      </div>
    </div>
  );
};
