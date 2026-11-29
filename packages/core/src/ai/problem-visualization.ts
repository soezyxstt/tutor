import { createContext } from 'react';
import type { ProblemItem } from '../types/course';

export const ProblemVisualizationContext = createContext<{
  simulation?: ProblemItem['visualization'];
  plot?: ProblemItem['visualizationPlot'];
  source?: { href: string; kind: 'figure' | 'diagram' | 'paper' | 'solution' };
} | null>(null);
