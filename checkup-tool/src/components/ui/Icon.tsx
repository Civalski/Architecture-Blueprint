import React from 'react';
import * as LucideIcons from 'lucide-react';

interface IconProps extends LucideIcons.LucideProps {
  name: string;
}

const emojiMap: Record<string, string> = {
  '🏛️': 'Layout',
  '🔒': 'Lock',
  '⚡': 'Zap',
  '🎨': 'Palette',
  '🗄️': 'Database',
  '○': 'Circle',
  '◑': 'Clock',
  '●': 'CheckCircle2',
  '✕': 'XCircle',
  '✏️': 'Edit2',
};

export const Icon: React.FC<IconProps> = ({ name, ...props }) => {
  const iconName = emojiMap[name] || name;
  const LucideIcon = (LucideIcons as any)[iconName];

  if (!LucideIcon) {
    return <LucideIcons.HelpCircle {...props} />;
  }

  return <LucideIcon {...props} />;
};
