import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { absorberResponse, dryFrictionResponse, forcedResponse, freeResponse, symmetricModes, transmissibility } from '../src/lib/models';
import { getScene } from '../src/simulations/scenes';

const close=(actual:number,expected:number,tolerance=1e-8)=>assert.ok(Math.abs(actual-expected)<=tolerance*Math.max(1,Math.abs(expected)),`${actual} != ${expected}`);

test('free response preserves release conditions and solves under-, critical-, over- and unstable models',()=>{
  for(const [m,c,k] of [[2,1,8],[2,8,8],[2,15,8],[2,1,-8],[2,0,0]]){
    const model={mass:m,damping:c,stiffness:k};const initial=freeResponse(model,0,.07,-.02);
    close(initial.q,.07);close(initial.v,-.02);
    for(const t of [.1,.7,1.3]){
      const r=freeResponse(model,t,.07,-.02),h=1e-5;
      const before=freeResponse(model,t-h,.07,-.02),after=freeResponse(model,t+h,.07,-.02);
      close((after.q-before.q)/(2*h),r.v,1e-7);
      close((after.v-before.v)/(2*h),r.a,1e-7);
      close(m*r.a+c*r.v+k*r.q,0);
    }
  }
});

test('harmonic force and moving base use displacement and velocity at one physical time',()=>{
  for(const base of [0,.02])for(const omega of [0,1,5,10]){
    const m=2,c=.8,k=30,F=.7,model={mass:m,damping:c,stiffness:k,force:F,omega,base};
    const t=.37,r=forcedResponse(model,t),y=base*Math.sin(omega*t),dy=base*omega*Math.cos(omega*t);
    close(m*r.a+c*(r.v-dy)+k*(r.q-y)-F*Math.sin(omega*t),0);
  }
  assert.equal(forcedResponse({mass:1,damping:0,stiffness:16,force:1,omega:4},.2).singular,true);
  const above=forcedResponse({mass:1,damping:.8,stiffness:16,force:1,omega:6},.2);
  assert.ok(above.phase>Math.PI/2&&above.phase<Math.PI);
});

test('Coulomb half-cycle decrements and static sticking are distinct from viscous decay',()=>{
  const m=1,k=16,F=.08,x0=.04,half=Math.PI/4;
  close(dryFrictionResponse(m,k,F,half,x0).q,-.03);
  close(dryFrictionResponse(m,k,F,2*half,x0).q,.02);
  const stopped=dryFrictionResponse(m,k,F,20,x0);
  assert.ok(Math.abs(k*stopped.q)<=F+1e-10);close(stopped.v,0);close(stopped.a,0);
  close(dryFrictionResponse(m,k,0,.7,x0).q,x0*Math.cos(4*.7));
});

test('all source mode shapes satisfy their generalized eigenproblem',()=>{
  for(const name of ['two-dof','2023-uts2-q2','2024-uts2-q2','2024-uas-q3','2025-uts2-q2','2025-uts2-q3','2025-uas-q3']){
    const s=getScene(name),M=s.mass2!,K=s.stiffness2!;
    for(const mode of symmetricModes(M,K)){
      const [x,y]=mode.vector,l=mode.lambda;
      close((K[0]-l*M[0])*x+(K[1]-l*M[1])*y,0,1e-6);
      close((K[1]-l*M[1])*x+(K[2]-l*M[2])*y,0,1e-6);
    }
  }
  const torsion=getScene('2025-uts2-q3'),tm=symmetricModes(torsion.mass2!,torsion.stiffness2!);
  close(tm[0].omega,0);close(tm[0].vector[0]/tm[0].vector[1],1);
  close(tm[1].omega,Math.sqrt(6));close(tm[1].vector[0]/tm[1].vector[1],-2);
  const rod=getScene('2025-uas-q3'),rm=symmetricModes(rod.mass2!,rod.stiffness2!);
  close(rm[0].omega,0);close(rm[1].omega,6.0184332231518916);close(rm[1].vector[0]/rm[1].vector[1],.0625);
});

test('source estimates retain units and equivalent coefficients',()=>{
  const beam=getScene('2025-uas-q1');close(beam.model.mass,7);close(beam.model.damping,6);close(beam.model.stiffness,9);
  const identified=getScene('2025-uts1-q2');close(identified.model.mass,16/3);close(identified.model.stiffness,1004.0536026);close(identified.amplitude,.2*Math.PI/180);
  const upright=getScene('2024-uts1-q2');close(upright.model.stiffness,25.57);assert.ok(upright.model.damping/(2*Math.sqrt(upright.model.mass*upright.model.stiffness))>1);
  const rack=getScene('2025-uts1-q1');close(rack.model.mass,1+2*.02/.1**2+1/3);
  const pulley=getScene('2025-uas-q2'),m=pulley.model;
  const zeta=m.damping/(2*Math.sqrt(m.mass*m.stiffness));
  const peak=(m.force??0)/m.stiffness/(2*zeta*Math.sqrt(1-zeta*zeta));
  const excursion=peak*35/(2*pulley.values.r);
  assert.ok(116-excursion>100,'Mass stays below the pulley at every forcing frequency.');
  assert.ok(116+excursion+26<182,'Mass stays above the floor at every forcing frequency.');
});

test('absorber tuning suppresses the primary steady amplitude and isolation threshold is sqrt(2)',()=>{
  const r=absorberResponse(1,16,.2,3.2,.4,4,.4);
  close(r.amplitudes[0],0);close(r.amplitudes[1],-.125);
  for(const zeta of [0,.1,.7,2])close(transmissibility(Math.SQRT2,zeta),1);
  assert.ok(transmissibility(3,.1)<transmissibility(3,.7));
});

test('every displayed balance and force definition renders as KaTeX',()=>{
  const names=['free','damped','coulomb','forced','base','measurement','unbalance','two-dof','absorber','equivalent','2023-uts1-q2','2023-uts1-q3','2023-uts2-q1','2023-uts2-q2','2024-uts1-q1','2024-uts1-q2','2024-uts2-q1','2024-uts2-q2','2024-uas-q1','2024-uas-q2','2024-uas-q3','2025-uts1-q1','2025-uts1-q2','2025-uts2-q1','2025-uts2-q2','2025-uts2-q3','2025-uts2-q4','2025-uas-q1','2025-uas-q2','2025-uas-q3'];
  for(const name of names){const s=getScene(name);for(const formula of [...s.equation,...s.legend])assert.doesNotThrow(()=>katex.renderToString(formula,{throwOnError:true,strict:false}),name);}
});
