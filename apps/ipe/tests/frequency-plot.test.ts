import test from 'node:test';
import assert from 'node:assert/strict';
import { secondOrderFrequencyPlot } from '../src/lib/frequency-plot';

function near(actual: number, expected: number) {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= 1e-10 * Math.max(1, Math.abs(expected)), `${actual} vs ${expected}`);
}

test('the full response includes the exact finite resonance peak, even with very small damping', () => {
  for (const damping of [0.65, 0.1, 0.01, 1e-8]) {
    const plot = secondOrderFrequencyPlot(20, damping, 0.05, 'full');
    const expectedFrequency = 20 * Math.sqrt(1 - 2 * damping ** 2);
    const expectedPeak = 1 / (2 * damping * Math.sqrt(1 - damping ** 2));
    near(plot.peakFrequency, expectedFrequency);
    near(plot.peakGain, expectedPeak);
    const peak = plot.points.find(([frequency]) => frequency === plot.peakFrequency);
    assert.ok(peak, 'Sampling must include the peak frequency, not just the nearest grid point');
    near(peak[1], expectedPeak);
    assert.ok(plot.points.every(([, gain]) => Number.isFinite(gain) && gain <= plot.yMax));
    assert.equal(plot.cropped, false);
    assert.ok(plot.points.filter(([frequency]) => Math.abs(frequency - expectedFrequency) < 20 * damping).length >= 20,
      'Narrow peaks need nearby samples as well as their exact maximum');
  }
});

test('the measurement view changes only the axes and retains finite gains above the old cap', () => {
  const full = secondOrderFrequencyPlot(20, 0.1, 0.05, 'full');
  const detail = secondOrderFrequencyPlot(20, 0.1, 0.05, 'tolerance');
  assert.deepEqual(detail.points, full.points);
  assert.ok(detail.points.some(([, gain]) => gain > 5));
  near(detail.yMin, 0.9);
  near(detail.yMax, 1.1);
  assert.equal(detail.cropped, true);
  assert.ok(full.yMax > full.peakGain);
});

test('undamped response has an explicit gap at the pole and two finite branches', () => {
  for (const view of ['full', 'tolerance'] as const) {
    const plot = secondOrderFrequencyPlot(20, 0, 0.05, view);
    assert.equal(plot.peakFrequency, 20);
    assert.equal(plot.peakGain, Infinity);
    const missing = plot.points.filter(([, gain]) => !Number.isFinite(gain));
    assert.equal(missing.length, 1);
    assert.equal(missing[0][0], 20);
    assert.ok(Number.isNaN(missing[0][1]), 'The chart must receive a gap, not a finite ceiling at resonance');
    const pole = plot.points.findIndex(([frequency]) => frequency === 20);
    assert.ok(plot.points[pole - 1][0] < 20 && Number.isFinite(plot.points[pole - 1][1]));
    assert.ok(plot.points[pole + 1][0] > 20 && Number.isFinite(plot.points[pole + 1][1]));
    assert.ok(Number.isFinite(plot.yMax));
    assert.equal(plot.cropped, true);
  }
});

test('large damping gives its maximum at DC and preserves the exam tolerance boundary', () => {
  for (const damping of [Math.SQRT1_2, 1, 1.5]) {
    const plot = secondOrderFrequencyPlot(20, damping, 0.05, 'full');
    near(plot.peakFrequency, 0);
    near(plot.peakGain, 1);
    assert.ok(plot.points.every(([, gain]) => gain <= 1 + 1e-14));
  }
  const plot = secondOrderFrequencyPlot(20, 0.65, 0.05, 'tolerance');
  const below = plot.points.find(([frequency]) => frequency === 14);
  const above = plot.points.find(([frequency]) => frequency === 14.75);
  assert.ok(below && above);
  assert.ok(below[1] > 0.95 && above[1] < 0.95);
});
