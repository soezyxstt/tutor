import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { problems2023_2024 } from '../src/content/exams-2023-2024';
import { getScene } from '../src/simulations/scenes';

const near=(x:number,y:number,tol=1e-6)=>assert.ok(Math.abs(x-y)<=tol*Math.max(1,Math.abs(y)),`${x} != ${y}`);
const all=Object.values(problems2023_2024).flat();

test('all fifteen source questions retain provenance, every exam number, and full explanations',()=>{
  assert.equal(all.length,15);
  assert.equal(new Set(all.map(p=>p.id)).size,15);
  for(const [year,term] of [[2023,'UTS 1'],[2023,'UTS 2'],[2024,'UTS 1'],[2024,'UTS 2'],[2024,'UAS']] as const){
    assert.deepEqual(all.filter(p=>p.exam?.year===year&&p.exam.term===term).map(p=>p.exam!.number).sort(),[1,2,3]);
  }
  for(const p of all){
    assert.ok(p.sourceDetails?.original&&p.sourceDetails.pages.length&&p.sourceDetails.url.startsWith('https://drive.google.com/'));
    assert.ok(p.given?.length&&p.asked&&p.assumptions?.length);
    assert.ok(p.steps.length>=4&&p.steps.every(s=>s.rationale?.whyThisMethod));
    assert.ok(p.simulation||p.simulations?.length);
  }
});

test('every authored formula compiles with KaTeX strict parse errors enabled',()=>{
  const walk=(value:unknown)=>{
    if(typeof value==='string'){
      for(const m of value.matchAll(/\$\$([\s\S]*?)\$\$|(?<!\$)\$([^$\n]+)\$(?!\$)/g)){
        assert.doesNotThrow(()=>katex.renderToString(m[1]??m[2],{throwOnError:true,strict:'ignore'}),m[0]);
      }
    }else if(Array.isArray(value)){value.forEach(walk);}else if(value&&typeof value==='object'){Object.values(value).forEach(walk);}
  };
  all.forEach(walk);
});

test('free vibration source answers follow exact period and release-peak relations',()=>{
  const wn=4,wd=Math.sqrt(16-.5**2);
  near(2*Math.PI/wd,1.5832138823);
  const C=2*.5**2,I=1,K=24*.5**2+10,z=C/(2*Math.sqrt(I*K));
  const delta=2*Math.PI*z/Math.sqrt(1-z*z);
  near(z,.0625);near(5*Math.exp(-3*delta),1.5357716111);
  near(2*Math.sqrt(I*K)/.5**2,32);
});

test('rolling tangent wire satisfies independent geometric and energy factors',()=>{
  const m=2,J=.08,r=.3,J0=.5,l1=.6,l2=.4,x=.02,xdot=.13;
  const theta=x/l2,u=l1*theta/2;
  near(2*u,l1*theta);
  const meq=J0/l2**2+(m+J/r**2)*l1**2/(4*l2**2);
  const udot=l1*xdot/(2*l2),phidot=udot/r,thetadot=xdot/l2;
  near(.5*meq*xdot**2,.5*m*udot**2+.5*J*phidot**2+.5*J0*thetadot**2);
  assert.ok(all.find(p=>p.id==='gmd-2023-uts1-2')!.sourceNotes!.some(n=>n.includes('dua kali')));
});

test('source force exceeds the stated small-angle limit and is not silently accepted',()=>{
  const I=.1*.5**2,C=.2*(.5/4)**2,K=.8*(.5/2)**2+.1*9.81*.5,w=10;
  const theta=(10*.5/4)/Math.hypot(K-I*w*w,C*w);
  const transmitted=theta*Math.hypot(.8*.5/2,.2*.5/4*w);
  near(theta,.6378367286);near(transmitted,.2042073908);
  assert.ok(theta>.1);
  assert.ok(all.find(p=>p.id==='gmd-2023-uts2-1')!.sourceNotes!.some(n=>n.includes('melebihi')));
});

test('cylinder decay recovers source damping and rotational conversion',()=>{
  const Td=(2.23-.23)/2,delta=Math.log(.126/.0168)/2;
  const alpha=delta/Td,wd=2*Math.PI/Td,wn=Math.hypot(alpha,wd),zeta=alpha/wn;
  near(zeta,.1583186793);near(wn*wn/.3**2,449.9264017);near(2*alpha/.3**2,22.38781134);
  const s=getScene('2024-uts1-q1');near(s.model.mass,1);
  near(s.model.stiffness,wn*wn,1e-4);near(s.model.damping,2*alpha,1e-4);
});

test('upright beam has gravitational softening and satisfies its initial conditions',()=>{
  const I=3*4**2*(1/12+1/16),C=3*3**2,K=5*3**2+10-3*9.81;
  near(I,7);near(C,27);near(K,25.57);
  const z=C/(2*Math.sqrt(I*K));assert.ok(z>1);
  const s1=(-C+Math.sqrt(C*C-4*I*K))/(2*I),s2=(-C-Math.sqrt(C*C-4*I*K))/(2*I);
  const A=-.1*s2/(s1-s2),B=.1-A;
  near(A,.42384792);near(B,-.32384792);near(A+B,.1);near(A*s1+B*s2,0);
  for(const t of [0,.1,1,4]){
    const q=A*Math.exp(s1*t)+B*Math.exp(s2*t),v=A*s1*Math.exp(s1*t)+B*s2*Math.exp(s2*t),a=A*s1*s1*Math.exp(s1*t)+B*s2*s2*Math.exp(s2*t);
    near(I*a+C*v+K*q,0);assert.ok(q>=0);
  }
});

test('road isolation bound respects strict inequality and static deflection',()=>{
  const m=1500,w=2*Math.PI,v=72,k=m*w*w/11;
  near(k,5383.4205824);near(m*10/k,2.78633255);near(v/Math.sqrt(11),21.70881681);
  const amplitude=(kt:number)=>.1/Math.abs(1-m*w*w/kt);
  near(amplitude(k),.01);assert.ok(amplitude(.99*k)<.01);assert.ok(amplitude(1.01*k)>.01);
});

test('two-mass rigid beam source ratios satisfy both coupled equations',()=>{
  for(const sign of [-1,1]){
    const lambda=(15+sign*3*Math.sqrt(17))/4;
    const ratio=(9-sign*3*Math.sqrt(17))/2;
    near((2-3*lambda)*ratio+(3-5*lambda),0);
    near((3-5*lambda)*ratio+(9-9*lambda),0);
  }
});

test('eleven graph periods and offset hinge give correct final-exam identified coefficients',()=>{
  const n=11,dt=3.622-1.01,alpha=Math.log(.0289305/.0144972)/dt;
  const wd=2*Math.PI*n/dt,wn=Math.hypot(wd,alpha),I=4/12+4*(.5-.01)**2;
  near(alpha/wn,.00999646918);near(I*wn*wn/.8**2,1415.4904929);near(2*I*alpha/.2**2,17.111279495);
  near(.0289305*Math.exp(-alpha*dt),.0144972);
});

test('paired unbalance and transmitted force use phases and total stiffness correctly',()=>{
  const w=900*2*Math.PI/60,F=2*.05*.3*w*w,M=100,k=4e5,c=1000;
  const X=F/Math.hypot(k-M*w*w,c*w),Ft=X*Math.hypot(k,c*w);
  near(F,266.47931883);near(X,.000535876645);near(Ft,220.22029468);
  assert.ok(Ft<F);
});

test('axial two-lump frequencies and eigenvectors satisfy source force balances',()=>{
  const m=4,k=2*207e9*(10e-6)/1;
  for(const sign of [-1,1]){
    const lambda=(4+sign*2*Math.sqrt(2))*k/m,ratio=-sign*Math.sqrt(2);
    near((2*k-lambda*m/2)-k*ratio,0);
    near(-k+(k-lambda*m/4)*ratio,0);
    near(Math.sqrt(lambda)/(2*Math.PI),sign===-1?175.25683347:423.10742426);
  }
});
