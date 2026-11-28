import {illustrativeRate, windowMotion, windowPose, type Point} from '../src/simulations/window-model.mjs';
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

test('linkage vectors agree with an independent central difference at interior positions', () => {
  const h=.0002, rate=illustrativeRate, degrees=180/Math.PI;
  for(const angle of [46,55,67,77]){
    const a=windowPose(angle-degrees*h*rate), b=windowPose(angle+degrees*h*rate);
    const p=windowPose(angle), motion=windowMotion(angle);
    for(const id of ['P1','P2','P3','P4','P5'] as const){
      for(const axis of [0,1] as const){
        const expectedVelocity=(b[id][axis]-a[id][axis])/(2*h);
        const expectedAcceleration=(b[id][axis]+a[id][axis]-2*p[id][axis])/h**2;
        assert.ok(Math.abs(expectedVelocity-motion.velocity[id][axis])<2e-6);
        assert.ok(Math.abs(expectedAcceleration-motion.acceleration[id][axis])<2e-6);
      }
    }
    assert.equal(motion.velocity.P4[0],0);
    assert.ok(motion.velocity.P4[1]<0);
  }
});

test('the instantaneous contact material point accelerates upward while the deck stays level', () => {
  close(rollingState(0).aContactY,0);
  close(rollingState(stopTime).aContactX,5/6);
  close(rollingState(stopTime).aContactY,20/9);
  // Track one fixed material point, chosen at contact at the center of each
  // stencil. Do not differentiate the locus of geometric contact positions.
  const h=.0002;
  for(const t of [.2,.6,1]){
    const s=rollingState(t);
    const pos=(time:number)=>{
      const p=rollingState(time), phase=p.angle-s.angle;
      return [p.xA+radius*Math.sin(phase), -radius*Math.cos(phase)];
    };
    const [a,b,c]=[pos(t-h),pos(t),pos(t+h)];
    const check=(actual:number,expected:number)=>assert.ok(Math.abs(actual-expected)<2e-6,`${actual} ≠ ${expected}`);
    check((c[0]-a[0])/(2*h),s.vContact);
    check((c[1]-a[1])/(2*h),0);
    check((c[0]+a[0]-2*b[0])/h**2,s.aContactX);
    check((c[1]+a[1]-2*b[1])/h**2,s.aContactY);
  }
});
