export type TutorVisualizationPolicy = 'reference-only';

export function isGeneratedVisualTool(name: string) {
  return name === 'renderInteractivePlot' || name === 'renderInteractive3D' || name === 'renderInteractiveSimulation';
}

export function mayRenderTutorTool(policy: TutorVisualizationPolicy | undefined, name: string) {
  return policy !== 'reference-only' || !isGeneratedVisualTool(name);
}
