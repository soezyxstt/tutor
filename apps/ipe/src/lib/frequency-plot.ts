import { frequencyResponse } from './measurement';

export type FrequencyPlotView = 'full' | 'tolerance';

export function secondOrderFrequencyPlot(
  naturalFrequency: number,
  damping: number,
  limit: number,
  view: FrequencyPlotView,
) {
  const peakRatio = Math.sqrt(Math.max(0, 1 - 2 * damping * damping));
  const peakFrequency = naturalFrequency * peakRatio;
  const peakGain = frequencyResponse(2, peakFrequency, 1, naturalFrequency, damping).magnitude;
  const ratios = new Set(Array.from({ length: 321 }, (_, i) => 2 * i / 320));
  ratios.add(peakRatio);
  ratios.add(1);
  if (damping > 0 && peakRatio > 0) {
    // A uniform grid can miss a narrow resonance even when its peak is included.
    for (let i = -64; i <= 64; i++) {
      const ratio = peakRatio + damping * i / 16;
      if (ratio >= 0 && ratio <= 2) ratios.add(ratio);
    }
  }
  const points = [...ratios].sort((a, b) => a - b).map((ratio) => {
    const frequency = ratio * naturalFrequency;
    const gain = frequencyResponse(2, frequency, 1, naturalFrequency, damping).magnitude;
    return [frequency, Number.isFinite(gain) ? gain : NaN];
  });
  const toleranceMargin = Math.max(2 * limit, 0.1);
  const yMin = view === 'tolerance' ? Math.max(0, 1 - toleranceMargin) : 0;
  const yMax = view === 'tolerance'
    ? 1 + toleranceMargin
    : Number.isFinite(peakGain) ? Math.max(peakGain, 1 + limit) * 1.08 : 5;
  const cropped = !Number.isFinite(peakGain) || points.some(([, gain]) =>
    Number.isFinite(gain) && (gain < yMin || gain > yMax),
  );
  return { points, peakFrequency, peakGain, yMin, yMax, cropped };
}
