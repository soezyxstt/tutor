import { createContext } from 'react';
import type { ProblemItem } from '../types/course';

export const ProblemVisualizationContext = createContext<{
  simulation?: ProblemItem['visualization'];
  plot?: ProblemItem['visualizationPlot'];
  source?: { href: string; kind: 'figure' | 'diagram' | 'paper' | 'solution' };
} | null>(null);

export function resolveProblemVisualization(problem: ProblemItem): ProblemItem['visualization'] {
  if (problem.visualization) return problem.visualization;
  const simulations = [
    ...(problem.simulation ? [problem.simulation] : []),
    ...(problem.simulations ?? []),
  ];
  return simulations.find((sim) => sim.playback !== false || sim.params.length > 0);
}
