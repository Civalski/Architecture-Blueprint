import React, { useState } from 'react';
import { checkupPresets, getPresetsByCategory, type PresetLevel, type CheckupPreset } from '@/data/checkupPresets';
import { useCheckupStore } from '@/store/checkupStore';
import { Icon } from '@/components/ui/Icon';
import {
  ChevronRight,
  CheckCircle2,
  Sparkles,
  Layers,
  Code2,
  ArrowRight,
} from 'lucide-react';

interface PresetSelectorProps {
  onClose?: () => void;
  mode?: 'initial' | 'change';
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({ onClose, mode = 'initial' }) => {
  const [selectedPreset, setSelectedPreset] = useState<PresetLevel | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [activeTab, setActiveTab] = useState<'level' | 'project-type'>('level');
  const { loadPreset, currentPreset } = useCheckupStore();

  const handleSelect = (presetId: PresetLevel) => {
    setSelectedPreset(presetId);
    setShowConfirm(true);
  };

  const handleConfirm = () => {
    if (selectedPreset) {
      loadPreset(selectedPreset);
      onClose?.();
    }
  };

  const getTotalItems = (preset: CheckupPreset) =>
    preset.wings.reduce((sum, w) => sum + w.defaultItems.length, 0);

  const levelPresets = getPresetsByCategory('level');
  const projectPresets = getPresetsByCategory('project-type');
  const currentPresets = activeTab === 'level' ? levelPresets : projectPresets;

  return (
    <div className="store-overlay">
      <div className="store-container">
        {/* Header */}
        <div className="store-header">
          <div className="store-header-top">
            <div className="store-header-icon">
              <Sparkles size={22} color="#a78bfa" />
            </div>
            <div className="store-header-text">
              <h1 className="store-title">
                {mode === 'initial' ? 'Escolha seu Checkup Base' : 'Trocar Checkup Base'}
              </h1>
              <p className="store-subtitle">
                {mode === 'initial'
                  ? 'Selecione o template ideal para seu projeto. Cada um inclui um checklist completo de boas práticas.'
                  : 'Selecione um novo nível. Isso irá resetar todo o progresso atual.'
                }
              </p>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="store-tabs">
            <button
              className={`store-tab ${activeTab === 'level' ? 'active' : ''}`}
              onClick={() => setActiveTab('level')}
            >
              <Layers size={15} />
              <span>Por Nível</span>
              <span className="store-tab-count">{levelPresets.length}</span>
            </button>
            <button
              className={`store-tab ${activeTab === 'project-type' ? 'active' : ''}`}
              onClick={() => setActiveTab('project-type')}
            >
              <Code2 size={15} />
              <span>Por Tipo de Projeto</span>
              <span className="store-tab-count">{projectPresets.length}</span>
            </button>
          </div>
        </div>

        {/* Preset Store Grid */}
        <div className="store-grid">
          {currentPresets.map((preset, index) => {
            const isCurrent = currentPreset === preset.id;
            const totalItems = getTotalItems(preset);

            return (
              <div
                key={preset.id}
                className={`store-card ${isCurrent ? 'store-card--current' : ''}`}
                style={{ '--card-color': preset.color, '--card-gradient': preset.gradient, '--card-index': index } as React.CSSProperties}
              >
                {/* Card glow accent */}
                <div className="store-card__glow" />

                {/* Top section: badge + meta */}
                <div className="store-card__top">
                  <div className="store-card__badge" style={{ background: preset.gradient }}>
                    <Icon name={preset.icon} size={14} color="#fff" />
                    <span>{preset.label}</span>
                  </div>
                  {isCurrent && (
                    <div className="store-card__current">
                      <CheckCircle2 size={11} />
                      <span>Atual</span>
                    </div>
                  )}
                </div>

                {/* Title + description */}
                <div className="store-card__info">
                  <h3 className="store-card__tagline">{preset.tagline}</h3>
                  <p className="store-card__description">{preset.description}</p>
                </div>

                {/* Stats row */}
                <div className="store-card__stats">
                  <div className="store-card__stat">
                    <span className="store-card__stat-value">{preset.wings.length}</span>
                    <span className="store-card__stat-label">Módulos</span>
                  </div>
                  <div className="store-card__stat-sep" />
                  <div className="store-card__stat">
                    <span className="store-card__stat-value">{totalItems}</span>
                    <span className="store-card__stat-label">Itens</span>
                  </div>
                </div>

                {/* Modules included — always visible */}
                <div className="store-card__modules">
                  <span className="store-card__section-title">Módulos incluídos</span>
                  <div className="store-card__module-list">
                    {preset.wings.map((wing) => (
                      <div
                        key={wing.id}
                        className="store-card__module-chip"
                        style={{ '--chip-color': wing.color } as React.CSSProperties}
                      >
                        <Icon name={wing.icon} size={11} color={wing.color} />
                        <span>{wing.label}</span>
                        <span className="store-card__module-count">{wing.defaultItems.length}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended for — always visible */}
                <div className="store-card__recommended">
                  <span className="store-card__section-title">Recomendado para</span>
                  <div className="store-card__recommended-list">
                    {preset.recommendedFor.map((item) => (
                      <span key={item} className="store-card__recommended-item">
                        <ChevronRight size={10} color={preset.color} />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Cumulative indicator (only for level presets) */}
                {activeTab === 'level' && index > 0 && (
                  <div className="store-card__includes">
                    <span>
                      Inclui tudo do <strong>{levelPresets[index - 1].label}</strong>
                    </span>
                  </div>
                )}

                {/* Select action */}
                <button
                  className="store-card__action"
                  style={{ background: preset.gradient }}
                  onClick={() => handleSelect(preset.id)}
                >
                  <span>{isCurrent ? 'Selecionado' : 'Selecionar template'}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Confirm dialog */}
        {showConfirm && selectedPreset && (() => {
          const confirmPreset = checkupPresets.find((p) => p.id === selectedPreset)!;
          return (
            <div className="store-confirm-overlay" onClick={() => setShowConfirm(false)}>
              <div className="store-confirm-dialog" onClick={(e) => e.stopPropagation()}>
                <div className="store-confirm-icon">
                  <Icon name={confirmPreset.icon} size={28} color={confirmPreset.color} />
                </div>
                <h3 className="store-confirm-title">
                  Carregar check-up <strong>{confirmPreset.label}</strong>?
                </h3>
                <p className="store-confirm-text">
                  {mode === 'change'
                    ? 'Todo o progresso atual será resetado e os módulos serão substituídos pelos do preset selecionado.'
                    : 'Os módulos e itens de verificação serão carregados conforme o nível selecionado.'
                  }
                </p>
                <div className="store-confirm-actions">
                  <button
                    className="store-confirm-yes"
                    style={{ background: confirmPreset.gradient }}
                    onClick={handleConfirm}
                  >
                    Confirmar
                  </button>
                  <button className="store-confirm-no" onClick={() => setShowConfirm(false)}>
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Footer */}
        <div className="store-footer">
          <button className="store-skip-btn" onClick={onClose}>
            {mode === 'initial' ? 'Pular e usar checkup padrão' : 'Cancelar'}
          </button>
        </div>
      </div>
    </div>
  );
};
