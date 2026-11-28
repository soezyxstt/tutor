import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { absorberResponse, dryFrictionResponse, forcedResponse, freeResponse, symmetricModes, transmissibility } from '../src/lib/models';
import { getScene } from '../src/simulations/scenes';
import { motionDisplay } from '../src/simulations/motion-display';
import { evaluateScene, modelWithControls } from '../src/simulations/state';
import { mechanicsSpec } from '../src/simulations/spec';
import { drawFbd, drawMechanism, type Colors } from '../src/simulations/drawing';
import type { DiagramMathLabel } from '@tutor/core';

const close=(actual:number,expected:number,tolerance=1e-8)=>assert.ok(Math.abs(actual-expected)<=tolerance*Math.max(1,Math.abs(expected)),`${actual} != ${expected}`);
const sceneNames=['vertical-free','free','damped','coulomb','forced','base','measurement','unbalance','two-dof','absorber','equivalent','2023-uts1-q2','2023-uts1-q3','2023-uts2-q1','2023-uts2-q2','2024-uts1-q1','2024-uts1-q2','2024-uts2-q1','2024-uts2-q2','2024-uas-q1','2024-uas-q2','2024-uas-q3','2025-uts1-q1','2025-uts1-q2','2025-uts2-q1','2025-uts2-q2','2025-uts2-q3','2025-uts2-q4','2025-uas-q1','2025-uas-q2','2025-uas-q3'];

function drawingRecorder(){
  const points:number[][]=[],segments:number[][]=[],ellipses:number[][]=[];let start=[0,0];
  const ctx={
    beginPath(){},closePath(){},stroke(){},fill(){},setLineDash(){},
    moveTo(x:number,y:number){start=[x,y];points.push([x,y]);},
    lineTo(x:number,y:number){segments.push([...start,x,y]);points.push([x,y]);start=[x,y];},
    ellipse(x:number,y:number,rx:number,ry:number){ellipses.push([x,y,rx,ry]);points.push([x-rx,y-ry],[x+rx,y+ry]);},
    fillRect(x:number,y:number,w:number,h:number){points.push([x,y],[x+w,y+h]);},
    strokeRect(){},fillText(){assert.fail('Mathematical diagram labels must use the shared KaTeX layer.');},
  } as unknown as CanvasRenderingContext2D;
  return {ctx,points,segments,ellipses};
}
const colors:Colors={ink:'#111',muted:'#555',line:'#ccc',surface:'#fff',accent:'#064',inertia:'#777'};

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
  for(const name of sceneNames){const s=getScene(name);for(const formula of [...s.equation,...s.legend])assert.doesNotThrow(()=>katex.renderToString(formula,{throwOnError:true,strict:false}),name);}
});

test('small source motion becomes visible without changing the physical solution or a free-amplitude comparison',()=>{
  const beam=getScene('2025-uts2-q1'),view=motionDisplay(beam),physical=forcedResponse(beam.model,0);
  assert.ok(physical.amplitude<.00002);
  assert.ok(view.gain>1000);
  const tipTravel=231*Math.sin(physical.amplitude*view.gain);
  assert.ok(tipTravel>23&&tipTravel<25);
  const before=JSON.stringify(beam.model);
  for(const time of [0,.1,.2])evaluateScene(beam,{},time);
  assert.equal(JSON.stringify(beam.model),before);
  const free=getScene('2025-uts1-q2'),limit=2*free.amplitude;
  const full=motionDisplay(free,1,limit),half=motionDisplay({...free,amplitude:free.amplitude/2},1,limit);
  close(full.gain,half.gain);
  close(free.amplitude*full.gain,2*(free.amplitude/2)*half.gain);
});

test('all diagram labels use valid TeX and every displayed mechanism stays within its frame across controls',()=>{
  const formulas=new Set<string>();
  for(const name of sceneNames){
    const original=getScene(name),spec=mechanicsSpec('test',name),defaults=Object.fromEntries(spec.params.map(p=>[p.key,p.defaultValue]));
    const variants=[defaults,...spec.params.flatMap(p=>[p.min,p.max].map(value=>({...defaults,[p.key]:value})))];
    if(spec.params.some(p=>p.key==='ratio'))variants.push({...defaults,ratio:1});
    for(const params of variants){
      const scene=modelWithControls(original,params),view=motionDisplay(scene,params.mode??1,spec.params.find(p=>p.key==='amplitude')?.max??scene.amplitude);
      const omega=scene.motion==='modal'?symmetricModes(scene.mass2!,scene.stiffness2!)[(params.mode??1)-1].omega:scene.model.omega||Math.sqrt(scene.model.stiffness/scene.model.mass);
      for(let sample=0;sample<16;sample++){
        const u=evaluateScene(original,params,omega>0?sample/16*2*Math.PI/omega:sample/4);
        if(u.singular)continue;
        const drawn={...u,q:u.q*view.gain,q2:u.q2*view.gain,base:u.base*view.gain},record=drawingRecorder(),labels:DiagramMathLabel[]=[];
        drawMechanism(record.ctx,[0,0,300,190],scene,drawn,colors,labels);
        drawFbd(record.ctx,[0,0,300,190],scene,colors,labels);
        for(const [x,y] of record.points)assert.ok(Number.isFinite(x)&&Number.isFinite(y)&&x>=-5&&x<=305&&y>=-5&&y<=195,`${name}: ${x}, ${y}`);
        for(const label of labels){assert.ok(Number.isFinite(label.x)&&Number.isFinite(label.y));formulas.add(label.tex);}
      }
    }
  }
  assert.ok(formulas.size>60);
  for(const tex of formulas)assert.doesNotThrow(()=>katex.renderToString(tex,{throwOnError:true,strict:false}),tex);
});

test('one display gain retains the rolling modal node and stepped-pulley displacement ratio',()=>{
  const rod=getScene('2025-uas-q3'),gain=motionDisplay(rod,2).gain;
  for(const time of [0,.1,.25,.4]){
    const u=evaluateScene(rod,{mode:2},time),record=drawingRecorder(),labels:DiagramMathLabel[]=[];
    drawMechanism(record.ctx,[0,0,300,190],rod,{...u,q:u.q*gain,q2:u.q2*gain},colors,labels);
    const node=record.ellipses.find(([x,y,r])=>r===4&&Math.abs(x-148)<1e-8&&Math.abs(y-71.5)<1e-8);
    assert.ok(node,'The bar node remains at its reference position after magnification.');
  }
  const pulley=getScene('2025-uas-q2'),view=motionDisplay(pulley),u=evaluateScene(pulley,{},.15),record=drawingRecorder();
  const dx=35/(2*pulley.values.r)*u.q*view.gain;
  drawMechanism(record.ctx,[0,0,300,190],pulley,{...u,q:u.q*view.gain},colors,[]);
  assert.ok(record.segments.some(([x1,y1,x2,y2])=>Math.abs(x1-(174+dx/2))<1e-8&&y1===47.5&&x2===174&&y2===47.5));
  assert.ok(record.points.some(([x,y])=>x===189&&Math.abs(y-(116+dx))<1e-8));
});

test('FBD force points preserve source lever arms, gravity moments, and body notation',()=>{
  for(const [name,expectedRatios] of [
    ['2023-uts1-q3',[.5]], ['2023-uts2-q1',[.25,.25,.5]],
  ] as const){
    const record=drawingRecorder();drawFbd(record.ctx,[0,0,300,190],getScene(name),colors,[]);
    const [x0,y0,x1,y1]=record.segments[0];
    const forces=record.segments.filter(([ax,ay,bx,by])=>Math.abs(ay-by)<1e-9&&Math.abs(ax-bx)>45&&ax>=Math.min(x0,x1)&&ax<=Math.max(x0,x1));
    const ratios=forces.map(([,y])=>(y-y0)/(y1-y0)).sort();
    assert.deepEqual(ratios,expectedRatios,name);
  }
  const upright=drawingRecorder();drawFbd(upright.ctx,[0,0,300,190],getScene('2024-uts1-q2'),colors,[]);
  const pivot=upright.ellipses.find(([, ,r])=>r===4)!,centre=upright.ellipses.find(([, ,r])=>r===2)!;
  assert.ok(centre[0]>pivot[0]&&centre[1]<pivot[1],'Weight must have the destabilizing moment arm shown in the upright-bar equation.');
  const hanging=drawingRecorder();drawFbd(hanging.ctx,[0,0,300,190],getScene('2025-uas-q3'),colors,[]);
  const [pin,barCentre]=hanging.ellipses.filter(([x,,r])=>x>200&&r===3);
  assert.ok(barCentre[0]<pin[0],'The hanging-bar centre must lie left of its pin for the source positive angle.');
  const rackLabels:DiagramMathLabel[]=[];drawFbd(drawingRecorder().ctx,[0,0,300,190],getScene('2025-uts1-q1'),colors,rackLabels);
  assert.equal(rackLabels.filter(label=>label.tex==='J_{ro}').length,2);
  assert.ok(rackLabels.some(label=>label.tex===String.raw`J_O\ddot{\phi}`));
  const beamLabels:DiagramMathLabel[]=[];drawMechanism(drawingRecorder().ctx,[0,0,300,190],getScene('2025-uts2-q1'),evaluateScene(getScene('2025-uts2-q1'),{},0),colors,beamLabels);
  assert.ok(beamLabels.some(label=>label.tex===String.raw`m_1,\ L`),'Beam mass must not reuse the rotor unbalance symbol m.');
});

test('all hinged-beam FBDs separate pin reactions, force labels, and the inertia couple',()=>{
  const names=['2024-uas-q1','2025-uas-q1','2025-uts1-q2','2025-uts2-q1'];
  for(const name of names){
    const scene=getScene(name),v=scene.values,px=40+224*(v.pivot??0),sign=v.pivot===1?-1:1;
    const recorded=drawingRecorder();drawFbd(recorded.ctx,[0,0,300,190],scene,colors,[]);
    for(const arm of [v.a,v.b]){
      const at=px+sign*224*arm/v.L,end=88-38*Math.sign((v.rotor?-1:1)*(at-px));
      assert.ok(recorded.segments.some(([x1,y1,x2,y2])=>Math.abs(x1-at)<1e-8&&y1===88&&Math.abs(x2-at)<1e-8&&y2===end),`${name}: restoring force moved or reversed`);
    }
    assert.ok(recorded.segments.some(([x1,y1,x2,y2])=>x1===px&&y1===88&&x2>px&&y2===88),`${name}: horizontal reaction must still start at O`);
    assert.ok(recorded.segments.some(([x1,y1,x2,y2])=>x1===px&&y1===88&&x2===px&&y2>88),`${name}: vertical reaction must still start at O`);
    const couple=recorded.ellipses.find(([, ,radius])=>radius===22)!;
    assert.ok(Math.hypot(couple[0]-px,couple[1]-88)>60,`${name}: inertia couple crowds the pin`);
    for(const width of [260,300,420]){
      const labels:DiagramMathLabel[]=[];drawFbd(drawingRecorder().ctx,[0,0,width,175],scene,colors,labels);
      // Conservative CSS-pixel boxes for the short KaTeX symbols at 13px.
      // These bounds check the cramped phone/desktop panels without relying
      // on the old automatic arrow-label position that caused the overlap.
      const boxes=labels.map(label=>{
        const inertia=label.tex===String.raw`I_O\ddot{\theta}`;
        const w=inertia?72:label.tex==='O'?12:25,h=inertia?23:19;
        return {tex:label.tex,left:label.x-w/2,right:label.x+w/2,top:label.y-h/2,bottom:label.y+h/2};
      });
      for(const box of boxes)assert.ok(box.left>=0&&box.right<=width&&box.top>=0&&box.bottom<=175,`${name}, ${width}px: clipped ${box.tex}`);
      for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){
        const a=boxes[i],b=boxes[j],gapX=Math.max(a.left-b.right,b.left-a.right),gapY=Math.max(a.top-b.bottom,b.top-a.bottom);
        assert.ok(gapX>=2||gapY>=2,`${name}, ${width}px: ${a.tex} overlaps ${b.tex}`);
      }
    }
  }
});
