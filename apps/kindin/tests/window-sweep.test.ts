import assert from 'node:assert/strict';
import test from 'node:test';
import { windowSweep, windowSweepFrame, windowSweepTime } from '../src/simulations/window-model.mjs';
const keys=['P1','P2','P3','P4','P5'] as const;
const close=(a:number,b:number,tolerance=2e-6) => assert.ok(Math.abs(a-b)<tolerance,`${a} != ${b}`);
test('the input reverses smoothly at either limit and wraps continuously',()=>{
  const {period,min,max}=windowSweep;
  close(windowSweepFrame(0).pose.angle,min);
  close(windowSweepFrame(period/2).pose.angle,max);
  close(windowSweepFrame(period/2).motion.rate,0);
  close(windowSweepFrame(period).motion.rate,0);
  assert.ok(windowSweepFrame(period*.25).motion.rate>0);
  assert.ok(windowSweepFrame(period*.75).motion.rate<0);
  assert.ok(windowSweepFrame(period/2).motion.angularAcceleration<0);
  assert.ok(windowSweepFrame(period).motion.angularAcceleration>0);
  for(const alpha of [min,50,55,70,max])for(const opening of [true,false]){
    close(windowSweepFrame(windowSweepTime(alpha,opening)).pose.angle,alpha);
  }
});
test('vectors match actual periodic motion, including inward acceleration at zero rate',()=>{
  const {period}=windowSweep,h=.0002;
  for (const t of [0, .4, period*.25, period*.5, period*.67, period*.9, period]){
    const a=windowSweepFrame(t-h),m=windowSweepFrame(t),b=windowSweepFrame(t+h);
    for (const j of keys) for (const k of [0,1] as const){
      close((b.pose[j][k]-a.pose[j][k])/(2*h),m.motion.velocity[j][k]);
      close((b.pose[j][k]+a.pose[j][k]-2*m.pose[j][k])/h**2,m.motion.acceleration[j][k]);
    }
  }
  const a=windowSweepFrame(windowSweepTime(60)),b=windowSweepFrame(windowSweepTime(60,false));
  for(const j of keys)for(const k of [0,1] as const){
    close(a.motion.velocity[j][k],-b.motion.velocity[j][k]);
    close(a.motion.acceleration[j][k],b.motion.acceleration[j][k]);
  }
});
