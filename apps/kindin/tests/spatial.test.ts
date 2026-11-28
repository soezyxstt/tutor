import {windowPose, type Point} from '../src/simulations/window-model.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { rollingState, radius, stopTime } from '../src/simulations/rolling-model.mjs';
const close = (actual:number, expected:number) => assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} ≠ ${expected}`);
test('released from rest and evaluated only during the applied pulse', () => {
  for (const t of [NaN, -1, 0]) close(rollingState(t).xA, 0);
  close(rollingState(9).t, stopTime);
  const s=rollingState(stopTime);
  close(s.vA, 5/3); close(s.vB, 1); close(s.omega, -10/3);
});
test('no-slip, impulse, and energy hold throughout, not only at endpoint', () => {
  for (let i=0;i<=25;i++) {
    const s=rollingState(stopTime*i/25), I=9*radius**2/2;
    close(s.vContact, s.vB); close(s.xA+radius*s.angle,s.xB);
    close(9*s.vA+3*s.vB,15*s.t);
    close((9*s.vA**2+3*s.vB**2+I*s.omega**2)/2,15*s.xA);
  }
});

const dist=(a:Point,b:Point)=>Math.hypot(a[0]-b[0],a[1]-b[1]);

test('every allowed configuration preserves four rigid bars, ternary pin and guide constraint',()=>{
  for(let q=45;q<=78;q+=.25){const {P1,P2,P3,P4,P5}=windowPose(q);
    close(dist(P1,P2),1.65);close(dist(P1,P4),.42);close(dist(P2,P5),1);
    close(dist(P3,P5),.7);close(dist(P3,P4),1.4);close(P4[0],0);
    assert.ok(P1[0]<0);assert.ok(P4[1]>0);
  }
});
test('limits, fallback and assembly branch are deterministic',()=>{
  assert.deepEqual(windowPose(-1),windowPose(45));assert.deepEqual(windowPose(999),windowPose(78));
  assert.deepEqual(windowPose(NaN),windowPose(55));assert.ok(windowPose(78).P4[1]<windowPose(45).P4[1]);
});
