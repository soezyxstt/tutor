/** Keep stable IDs for matching while translating display text only. */
const invariants = new Set([
  'slug', 'kind', 'type', 'mode', 'code', 'domain', 'difficulty', 'correctOptionId',
  'misconceptionTag', 'latex', 'unit', 'data', 'sourceDetails', 'relatedProblemId',
  'solutionId', 'analysisFormat', 'theoryOnly', 'url', 'playback', 'defaultPlaying',
]);
export function textOverlay(value: unknown): unknown {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) {
    if (value.length && value.every(entry => typeof entry === 'number')) return undefined;
    return value.map(textOverlay).filter(entry => entry !== undefined);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value)
      .filter(([key]) => !invariants.has(key))
      .map(([key, entry]) => [key, textOverlay(entry)])
      .filter(([, entry]) => entry !== undefined));
  }
  return undefined;
}
