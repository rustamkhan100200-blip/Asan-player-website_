import React from 'react';
import {
  BookOpen,
  Cpu,
  Film,
  FolderOpen,
  Gauge,
  HardDrive,
  Languages,
  Layers,
  Lock,
  Music2,
  Palette,
  Play,
  Radio,
  Scissors,
  ShieldCheck,
  Sliders,
  Sparkles,
  Subtitles,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Film,
  Sliders,
  Gauge,
  Radio,
  Languages,
  Subtitles,
  Music2,
  BookOpen,
  Scissors,
  ShieldCheck,
  FolderOpen,
  HardDrive,
  Palette,
  Play,
  Layers,
  Lock,
  Cpu,
  Sparkles,
};

export const FeatureIcon: React.FC<{ name?: string; className?: string }> = ({
  name = 'Play',
  className = 'w-5 h-5',
}) => {
  const Icon = ICON_MAP[name] || Play;
  return <Icon className={className} />;
};
