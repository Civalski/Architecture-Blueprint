import React, { useState } from 'react';
import { ArchitectureCanvas } from '@/components/canvas/ArchitectureCanvas';
import { ChecklistPanel } from '@/components/sidebar/ChecklistPanel';
import { PresetSelector } from '@/components/sidebar/PresetSelector';
import { useCheckupStore } from '@/store/checkupStore';

const App: React.FC = () => {
  const { currentPreset } = useCheckupStore();
  const [showPresetSelector, setShowPresetSelector] = useState(!currentPreset);
  const [presetMode, setPresetMode] = useState<'initial' | 'change'>(!currentPreset ? 'initial' : 'change');

  const handleOpenPresetSelector = () => {
    setPresetMode('change');
    setShowPresetSelector(true);
  };

  const handleClosePresetSelector = () => {
    setShowPresetSelector(false);
  };

  return (
    <div className="app-layout">
      {showPresetSelector && (
        <PresetSelector
          mode={presetMode}
          onClose={handleClosePresetSelector}
        />
      )}
      <ChecklistPanel onChangePreset={handleOpenPresetSelector} />
      <ArchitectureCanvas />
    </div>
  );
};

export default App;
