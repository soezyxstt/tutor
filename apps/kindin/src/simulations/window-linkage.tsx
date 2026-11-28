import { useEffect, useId, useMemo, useRef, useState, type RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Vector3, type Group, type Mesh } from 'three';
import { AgentButton, AgentSlider, DiagramMathLayer, MathExpression, SvgMathLabel, useLanguage, type DiagramMathLayerHandle, type SimulationRendererProps } from '@tutor/core';
import { resolveColor, useThemeRevision } from '@tutor/ui';
import { SpatialViewport } from '@tutor/sim-3d/viewport';
import { supportsWebGL2 } from '@tutor/sim-3d/capabilities';
import { windowSweep, windowSweepFrame, windowSweepTime, type Joint, type Point, type WindowPose, type WindowSweepFrame } from './window-model.mjs';
import { KinematicLegend, KinematicToggles, SpatialArrow, useKinematicColors, type Quantity } from './spatial-kinematics';

const joints=['P1','P2','P3','P4','P5'] as const;
const tracked=['P1','P2','P3','P4'] as const;
const quantities=['velocity','acceleration'] as const;
const vectorScales={velocity:1/.8,acceleration:1/.4};
const symbols={velocity:'v',acceleration:'a'};
const tex=(j:Joint)=>`P_${j[1]}`;
const rail='#67778f', brace='#278878', rocker='#ba802a',coupler='#8761a8',sash='#3f83ae';
const linkStyles=[{color:rocker,width:.09,z:0},{color:brace,width:.073,z:.058},{color:coupler,width:.073,z:.12},{color:sash,width:.10,z:.18}];
const railOffset=.26, yOffset=-1.12;
const world=(p:Point,z:number):[number,number,number]=>[p[0]+railOffset,p[1]+yOffset,z];
const map=(p:Point):Point=>[193+p[0]*94,291-p[1]*94];
const deltas:Record<Joint,Point>={P1:[-.22,.12],P2:[-.23,.04],P3:[.18,-.22],P4:[.29,.02],P5:[.25,-.03]};
type Overlay = {shown:Record<Quantity,boolean>;colors:Record<Quantity,string>};
type FrameSource = RefObject<WindowSweepFrame>;
type Invalidate = RefObject<null|(()=>void)>;

function pieces(p:WindowPose):[Point,Point][] {
  const {P1,P2,P3,P4,P5}=p;
  const tail:Point=[P2[0]+.21*(P2[0]-P1[0]),P2[1]+.21*(P2[1]-P1[1])];
  return [[P5,P2],[P3,P4],[P4,P1],[tail,P1]];
}

function overlayTip(f:WindowSweepFrame,q:Quantity,j:Joint,shown:Overlay['shown']) {
  const [vx,vy]=f.motion[q][j], p=f.pose[j], len=Math.hypot(vx,vy);
  const side=shown.velocity&&shown.acceleration&&len?(q==='velocity'?-.04:.04)/len:0;
  const origin:Point=[p[0]-vy*side,p[1]+vx*side];
  return {origin,vector:[vx*vectorScales[q],vy*vectorScales[q]] as Point,len};
}

function Scene({frame, wake, labels, ink, shown, colors}:{frame:FrameSource;wake:Invalidate;labels:RefObject<DiagramMathLayerHandle|null>;ink:string}&Overlay){
  const barRefs=useRef<(Mesh|null)[]>([]),pins=useRef<Record<string,Group|null>>({}),block=useRef<Mesh>(null);
  const invalidate=useThree(s=>s.invalidate);
  const projected=useMemo(()=>new Vector3(),[]);
  useEffect(()=>{wake.current=invalidate;invalidate();return ()=>{wake.current=null;labels.current?.clear();};},[wake,invalidate,labels]);
  useFrame(({camera,size})=>{
    const {pose:p}=frame.current;
    pieces(p).forEach(([a,b],i)=>{
      const bar=barRefs.current[i];if(!bar)return;
      const dx=b[0]-a[0],dy=b[1]-a[1],style=linkStyles[i];
      bar.position.fromArray(world([(a[0]+b[0])/2,(a[1]+b[1])/2],style.z));
      bar.rotation.z=Math.atan2(dy,dx);
      bar.scale.x=Math.hypot(dx,dy)+style.width;
    });
    if(block.current)block.current.position.fromArray(world(p.P4,-.08));
    for(const j of joints) pins.current[j]?.position.fromArray(world(p[j],j==='P5'?0:j==='P3'?.03:.11));
    labels.current?.setLabels(joints.flatMap(j=>{
      projected.fromArray(world([p[j][0]+deltas[j][0],p[j][1]+deltas[j][1]],.24)).project(camera);
      if(Math.abs(projected.x)>1||Math.abs(projected.y)>1||Math.abs(projected.z)>1)return [];
      return [{id:j,tex:tex(j),x:(projected.x+1)*size.width/2,y:(1-projected.y)*size.height/2,align:'center',verticalAlign:'middle',fontSize:15}];
    }));
  });
  return <>
    {[-.071,.071].map(x=><mesh key={x} position={world([x,1.145],-.11)}><boxGeometry args={[.04,2.41,.042]}/><meshStandardMaterial color={rail}/></mesh>)}
    <mesh position={world([0,0],-.095)}><boxGeometry args={[.18,.14,.13]}/><meshStandardMaterial color={rail}/></mesh>
    <mesh ref={block}><boxGeometry args={[.11,.21,.12]}/><meshStandardMaterial color={rail}/></mesh>
    {linkStyles.map((s,i)=><mesh key={i} ref={el=>{barRefs.current[i]=el;}}>
      <boxGeometry args={[1,s.width,.042]}/><meshStandardMaterial color={s.color} metalness={.35} roughness={.52}/>
    </mesh>)}
    {joints.map(j=><group key={j} ref={el=>{pins.current[j]=el;}}>
      <mesh rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.043,.043,.22,24]}/><meshStandardMaterial color={ink} metalness={.45} roughness={.4}/></mesh>
    </group>)}
    {quantities.flatMap(q=>shown[q]?tracked.map(j=><SpatialArrow key={q+j} color={colors[q]} dashed={q==='acceleration'} read={()=>{
      const {origin,vector}=overlayTip(frame.current,q,j,shown);
      return {origin:world(origin,.30),vector:[vector[0],vector[1],0]};
    }}/>):[])}
  </>;
}

function paintPlan(svg:SVGSVGElement|null, f:WindowSweepFrame, shown:Overlay['shown']) {
  if(!svg)return;
  const {pose}=f;
  pieces(pose).forEach(([a,b],i)=>{
    const el=svg.querySelector(`[data-window-bar="${i}"]`); if(!el)return;
    const [x1,y1]=map(a),[x2,y2]=map(b);
    el.setAttribute('d',`M${x1} ${y1} L${x2} ${y2}`);
  });
  for(const j of joints){
    const [x,y]=map(pose[j]);
    svg.querySelector(`[data-window-point="${j}"]`)?.setAttribute('transform',`translate(${x} ${y})`);
  }
  const [sx,sy]=map(pose.P4);
  svg.querySelector('[data-window-guide]')?.setAttribute('transform',`translate(${sx} ${sy})`);
  for(const q of quantities)for(const j of tracked){
    const el=svg.querySelector(`[data-window-vector="${q}:${j}"]`);if(!el)continue;
    const {origin,vector,len}=overlayTip(f,q,j,shown);
    const [x,y]=map(origin);
    el.setAttribute('d',len<.001?'':`M${x} ${y} l${vector[0]*94} ${-vector[1]*94}`);
  }
}

function Plan({svg,shown,colors}:{svg:RefObject<SVGSVGElement|null>}&Overlay){
  const {t}=useLanguage();const ns=useId().replace(/[^a-zA-Z0-9]/g,'');
  return <svg ref={svg} viewBox="0 0 306 330" role="img" className="mx-auto h-[var(--simulation-viewport-height,272px)] w-full rounded-md bg-surface-subtle"
    aria-label={t('Tampak bidang. P4 menghubungkan tiga batang dan bergeser vertikal; P5 tetap.', 'Planar view. P4 joins three links and slides vertically; P5 is fixed.')}>
    <defs>{quantities.map(q=><marker key={q} id={ns+q} markerWidth="4" markerHeight="4" refX="3.7" refY="2" orient="auto">
      <path d="M0 0 L4 2 L0 4Z" fill={colors[q]}/></marker>)}</defs>
    {[186,200].map(x=><line key={x} x1={x} x2={x} y1="62" y2="299" stroke={rail} strokeWidth="3"/>)}
    <rect data-window-guide="" x="-5" y="-12" width="10" height="24" rx="1" fill={rail}/>
    {linkStyles.map((s,i)=><path key={i} data-window-bar={i} fill="none" stroke={s.color} strokeWidth={s.width*94} strokeLinecap="round"/>)}
    {quantities.flatMap(q=>shown[q]?tracked.map(j=><path key={q+j} data-window-vector={q+':'+j} fill="none" stroke={colors[q]} strokeWidth="2.2" strokeDasharray={q==='acceleration'?'4 2':undefined} markerEnd={`url(#${ns+q})`}/>):[])}
    {joints.map(j=><g key={j} data-window-point={j}>
      <circle r="4.8" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2"/>
      <SvgMathLabel latex={tex(j)} x={deltas[j][0]*94} y={-deltas[j][1]*94} anchor="middle" fontSize={15} width={34} height={26}/>
    </g>)}
  </svg>;
}

export default function WindowLinkage({playing,resetSignal,setPlaying,contextState,setContextState,spec}:SimulationRendererProps){
  const {t}=useLanguage();useThemeRevision();
  const [gpu]=useState(supportsWebGL2),[heldAngle,setHeldAngle]=useState(windowSweep.start);
  const view=contextState?.view==='2d'||!gpu?'2d':'3d';
  const colors=useKinematicColors(),ink=resolveColor('var(--foreground)');
  const title=spec?.title??t('Engsel jendela','Window linkage');
  const shown={velocity:contextState?.velocity===true,acceleration:contextState?.acceleration===true};
  const clock=useRef(windowSweepTime(windowSweep.start)), sample=useRef(windowSweepFrame(clock.current));
  const svg=useRef<SVGSVGElement>(null), wake=useRef<null|(()=>void)>(null), labels=useRef<DiagramMathLayerHandle>(null);
  const readout=useRef<HTMLOutputElement>(null), progress=useRef<HTMLProgressElement>(null), pairs=useRef<HTMLDivElement>(null);
  const locale=t('id-ID','en-US');
  const format=useMemo(()=>new Intl.NumberFormat(locale,{maximumFractionDigits:2,minimumFractionDigits:2}),[locale]);
  const opening=t('Membuka','Opening'), closing=t('Menutup','Closing'), reversal=t('Titik balik','Turnaround'), paused=t('Jeda','Paused');
  const paint=useRef(()=>{});
  paint.current=()=>{
    const f=windowSweepFrame(clock.current); sample.current=f;
    paintPlan(svg.current,f,shown);wake.current?.();
    const direction=!playing?paused:(f.motion.rate>0?opening:f.motion.rate<0?closing:reversal);
    if(readout.current){readout.current.textContent=`${format.format(f.pose.angle)}° · ${direction}`;readout.current.dataset.angle=String(f.pose.angle);readout.current.dataset.rate=String(f.motion.rate);}
    if(progress.current)progress.current.value=f.time;
    if(pairs.current)for(const q of quantities)for(const j of tracked){
      const cell=pairs.current.querySelector(`[data-window-value="${q}:${j}"]`);
      if(cell){const fmt=(n:number)=>format.format(Math.abs(n)<.00005?0:n);const [x,y]=f.motion[q][j];cell.textContent=`(${fmt(x)}; ${fmt(y)})`;}
    }
  };

  const control=useRef(setPlaying);control.current=setPlaying;
  useEffect(()=>{
    if(!resetSignal)return;
    control.current?.(false);
    clock.current=windowSweepTime(windowSweep.start);
    setHeldAngle(windowSweep.start);paint.current();
  },[resetSignal]);
  useEffect(()=>{paint.current();},[view,shown.velocity,shown.acceleration,locale,playing]);
  useEffect(()=>{
    if(!playing){const a=sample.current.pose.angle;setHeldAngle(a);return;}
    let id=0, last:number|null=null;
    const next=(at:number)=>{
      if(last!==null)clock.current=(clock.current+Math.min(.06,(at-last)/1000))%windowSweep.period;
      last=at;paint.current();id=requestAnimationFrame(next);
    };
    id=requestAnimationFrame(next);return()=>cancelAnimationFrame(id);
  },[playing]);

  const seek=(value:number)=>{
    const forward=sample.current.time<=windowSweep.period/2;
    clock.current=windowSweepTime(value,forward);setHeldAngle(value);paint.current();
  };

  return <div className="space-y-2">
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <KinematicToggles name={title} {...shown} colors={colors} set={(q,value)=>setContextState?.({[q]:value})}/>
      {gpu&&<div role="group" aria-label={t('Tampilan mekanisme','Mechanism view')} className="flex gap-1">
        {(['3d','2d'] as const).map(mode=><AgentButton key={mode} size="xs" variant={view===mode?'secondary':'ghost'} aria-pressed={view===mode} aria-label={title+': '+mode.toUpperCase()} onClick={()=>setContextState?.({view:mode})}>{mode.toUpperCase()}</AgentButton>)}
      </div>}
    </div>
    {view==='3d'?<div className="relative overflow-hidden rounded-md">
      <SpatialViewport className="relative h-[var(--simulation-viewport-height,272px)] w-full" ariaLabel={t('Engsel berlapis 3D. Tombol panah memutar kamera.','Layered 3D hinge. Arrow keys orbit the camera.')} fallbackMessage={t('Pilih 2D untuk tampak bidang.','Select 2D for the planar view.')} cameraPosition={[1.30,.46,4.82]} fov={39} minDistance={2} maxDistance={8}>
        <Scene frame={sample} wake={wake} labels={labels} ink={ink} {...{shown,colors}}/>
      </SpatialViewport>
      <DiagramMathLayer ref={labels} ariaLabel={t('Nama titik engsel','Linkage joint labels')}/>
    </div>:<Plan svg={svg} {...{shown,colors}}/>}
    <div className="flex items-baseline gap-1 text-xs"><MathExpression latex={String.raw`\theta=`}/><output ref={readout} data-window-readout="" className="tabular-nums" aria-live="off"/></div>
    {playing?<progress ref={progress} max={windowSweep.period} value={sample.current.time} className="block h-1.5 w-full accent-primary" aria-label={t('Posisi dalam siklus engsel','Position within the linkage cycle')}/>
      :<AgentSlider aria-label={t('Sudut batang bawah','Lower rocker angle')} min={windowSweep.min} max={windowSweep.max} step={1} value={[Math.round(heldAngle)]} onValueChange={([v])=>{if(typeof v==='number')seek(v);}}/>}
    {(shown.velocity||shown.acceleration)&&<>
      <KinematicLegend colors={colors} {...shown} velocityScale={t('0{,}8','0.8')} accelerationScale={t('0{,}4','0.4')} unit="u"/>
      <div ref={pairs} className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums">
        {quantities.filter(q=>shown[q]).map(q=><div key={q} className="flex flex-wrap gap-x-3 gap-y-1" aria-label={q==='velocity'?t('Kecepatan','Velocity'):t('Percepatan','Acceleration')}>
          {tracked.map(j=><span key={j} className="whitespace-nowrap"><MathExpression latex={String.raw`\vec{${symbols[q]}}_{${tex(j)}}`}/>{' '}<span data-window-value={q+':'+j}/></span>)}
        </div>)}
      </div>
      <p className="text-xs text-muted-foreground">{t('Saat dijeda, panah tetap menampilkan nilai pada fase gerak itu. Kecepatan nol di titik balik, tetapi percepatan tidak harus nol. Panjang batang bawah = 1 u; arah positif ke kanan dan ke atas.', 'While paused, arrows retain the values at that phase. Velocity is zero at a turnaround, but acceleration need not be zero. The lower rocker is 1 u long; positive directions are right and up.')}</p>
    </>}
    <p className="text-xs text-muted-foreground">{t('Gerak bolak-balik ini ilustratif; soal tidak menetapkan laju.', 'This opening and closing motion is illustrative; the exam does not prescribe a speed.')} <MathExpression latex="P_5"/> {t('tetap.', 'is fixed.')} <MathExpression latex="P_4"/> {t('mengikuti rel. Pin ini dihitung sebagai dua pasangan putar karena menghubungkan tiga batang.', 'slides along the guide. This pin counts as two revolute pairs because three links meet there.')}</p>
    <MathExpression latex={String.raw`M=3(6-1)-2(6_{\rm R}+1_{\rm P})=1`}/>
  </div>;
}
