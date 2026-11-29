import assert from 'node:assert/strict';
import test from 'node:test';
import { aA, aB, collarDiagram, collarPulley, collarState, targetTime, tension } from '../src/simulations/collar-pulley-model';

const near = (a: number, b: number, epsilon=1e-10) => assert.ok(Math.abs(a-b)<epsilon, `${a} != ${b}`);

test('the authored collar model satisfies both force balances and reaches the asked target', () => {
  const { massA, massB, force, gravity, targetSpeed } = collarPulley;
  near(force-2*tension,massB*aB);
  near(tension-massA*gravity,massA*aA);
  const s=collarState(targetTime);
  near(s.vB,targetSpeed); near(s.vA,5); near(s.time,5/9);
  near(tension,57);
  near(collarState(NaN).time,0);
  near(collarState(20).time,targetTime);
});

test('the drawing uses the same scale for A and B and keeps the drawn cable length constant', () => {
  const start=collarDiagram(collarState(0));
  let previous=start;
  for(let n=1;n<=10;n++){
    const next=collarDiagram(collarState(n*targetTime/10));
    near(next.straightCableLength,start.straightCableLength);
    near(start.blockTop-next.blockTop,2*(start.collarX-next.collarX));
    assert(next.collarX<previous.collarX && next.blockTop<previous.blockTop);
    assert(next.blockTop>next.fixedY+18, 'The weight does not pass through the fixed pulley.');
    previous=next;
  }
});
