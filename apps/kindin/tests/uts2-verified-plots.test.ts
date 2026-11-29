import { test } from 'node:test';
import assert from 'node:assert/strict';
import { verifiedUts2Plot } from '../src/content/uts2-verified-plots';
import { uts2Id, uts2En } from '../src/content/uts2';
import { radius, rollingState, stopTime } from '../src/simulations/rolling-model.mjs';
import { compileMathExpression } from '../../../packages/core/src/ai/ui-sdk/safe-math';
import { validateAiToolCall } from '../../../packages/core/src/ai/ui-sdk/tools';

const close = (actual: number, expected: number, epsilon = 1e-9) => assert.ok(Math.abs(actual - expected) < epsilon, `${actual} vs. ${expected}`);
for (const en of [false, true]) {
  test(`verified UTS2 plots preserve fixed inputs and physical bounds (${en ? 'en' : 'id'})`, () => {
    const [rod, door, disks] = [2, 3, 4].map(n => verifiedUts2Plot(2025, n, en)!);
    for (const plot of [rod, door, disks]) {
      assert.ok(validateAiToolCall('renderInteractivePlot', plot).ok, plot.title);
      assert.equal(plot.sliders?.length ?? 0, 0);
    }
    const curves = (plot: typeof rod) => plot.curves.map(curve => compileMathExpression(curve.expression));
    const [reaction, alpha] = curves(rod);
    close(reaction({ x: 0 }), 1); close(alpha({ x: 0 }), 0);
    close(reaction({ x: 90 }), .25); close(alpha({ x: 90 }), .75);

    const [speed, limit] = curves(door);
    const kAtLimit = (600 - 24 * 0.5 ** 2) / (0.15 * Math.PI / 2) ** 2 / 1000;
    close(speed({ x: kAtLimit }), limit({ x: kAtLimit }));
    assert.ok(Number.isNaN(speed({ x: 11 })), 'unreachable closure must be a graph gap, not a zero-speed closure');

    const [loadD, loadE] = curves(disks);
    close(loadD({ x: 0 }), 0); close(loadE({ x: 0 }), 0);
    close(loadD({ x: 1 }), -0.1791044776119403);
    close(loadE({ x: 1 }), 0.1343283582089552);
    close(-loadD({ x: .25 }) / loadE({ x: .25 }), 4 / 3);
    assert.equal(verifiedUts2Plot(2025, 1, en), undefined);
  });
}

test('the verified rolling animation matches the source data and keeps inline state independent', () => {
  for (const questions of [uts2Id, uts2En]) {
    const problem = questions.find(item => item.id === 'uts2-2024-q3')!;
    assert.equal(problem.sourceDetails?.originalStatus, 'verified');
    assert.match(problem.sourceDetails!.original, /200 mm.*9 kg.*3 kg.*15 N.*1[.,]2 s/s);
    assert.equal(problem.simulation?.type, 'kindin-rolling-carriage');
    assert.equal(problem.visualization?.type, problem.simulation?.type);
    assert.notEqual(problem.visualization?.id, problem.simulation?.id);
    assert.equal(problem.visualization?.data?.defaultView, '2d');
    assert.equal(problem.visualization?.params.length, 0);
  }
  close(radius, .2); close(stopTime, 1.2);
  const final = rollingState(stopTime);
  close(final.vB, 1);
  close(final.vA, 5/3);
  close(final.vContact, final.vB);
});
