import { useState } from 'react';
import { AgentButton, MathExpression, SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';
import { resolveColor, useThemeRevision } from '@tutor/ui';
import { SpatialViewport } from '@tutor/sim-3d/viewport';
import { supportsWebGL2 } from '@tutor/sim-3d/capabilities';
import { windowMotion, windowPose, type Point } from './window-model.mjs';
import { KinematicLegend, KinematicToggles, SpatialArrow, SvgVector, useKinematicColors, type Quantity } from './spatial-kinematics';

const quantities=['velocity','acceleration'] as const;
const tracked=['P1','P2','P4'] as const;
const vectorScales={velocity:1/.85, acceleration:1/.36};
const compass = {velocity:'v',acceleration:'a'};


const joints=['P1','P2','P3','P4','P5'] as const;
const labels=['P_1','P_2','P_3','P_4','P_5'];
const frame='#64748b',brace='#248679',rocker='#c48932',coupler='#8963a6',sash='#418abb';
type Pose = ReturnType<typeof windowPose>;
type Overlay = { motion:ReturnType<typeof windowMotion>; shown:Record<Quantity,boolean>; colors:Record<Quantity,string> };
function offset(q:Quantity, v:Point, shown:Overlay['shown'], distance:number):Point {
  const len=Math.hypot(...v);
  if(!len||!shown.velocity||!shown.acceleration)return [0,0];
  const sign=q==='velocity'?-1:1;
  return [-v[1]/len*distance*sign,v[0]/len*distance*sign];
}
function PlanArrows({p, motion, shown, colors, X, Y}:{p:Pose;X:(p:Point)=>number;Y:(p:Point)=>number}&Overlay){
  return quantities.flatMap(q=>shown[q]?tracked.map(j=>{
    const [vx,vy]=motion[q][j], scale=vectorScales[q];
    const [dx,dy]=offset(q,[vx,vy],shown,.034), origin:Point=[p[j][0]+dx,p[j][1]+dy];
    const a:Point=[X(origin),Y(origin)], b:Point=[X([origin[0]+vx*scale,0]),Y([0,origin[1]+vy*scale])];
    return <SvgVector key={q+j} a={a} b={b} color={colors[q]} dashed={q==='acceleration'}/>;
  }):[]);
}
const railOffset = .19, verticalOffset=-1.10;
const v=(p:Point,z:number):[number,number,number]=>[p[0]+railOffset,p[1]+verticalOffset,z];

function RailBar({a,b,z,color,width=.075}:{a:Point;b:Point;z:number;color:string;width?:number}){
  const dx=b[0]-a[0],dy=b[1]-a[1];
  return <mesh position={v([(a[0]+b[0])/2,(a[1]+b[1])/2],z)} rotation={[0,0,Math.atan2(dy,dx)]}>
    <boxGeometry args={[Math.hypot(dx,dy)+width,width,.042]}/><meshStandardMaterial color={color} metalness={.4} roughness={.55}/>
  </mesh>;
}
function Pivot({p,z,ink}:{p:Point;z:number;ink:string}){
  return <mesh position={v(p,z)} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.043,.043,.22,28]}/><meshStandardMaterial color={ink} metalness={.6} roughness={.36}/></mesh>;
}
function Mechanism({p,ink}:{p:Pose;ink:string}){
  const {P1,P2,P3,P4,P5}=p;
  const tail:Point=[P2[0]+.21*(P2[0]-P1[0]),P2[1]+.21*(P2[1]-P1[1])];
  return <>
    {[-.071,.071].map(x=><RailBar key={x} a={[x,-.06]} b={[x,2.35]} z={-.11} color={frame} width={.04}/>)}
    <mesh position={v(P5,-.095)}><boxGeometry args={[.18,.14,.13]}/><meshStandardMaterial color={frame}/></mesh>
    <mesh position={v(P4,-.08)}><boxGeometry args={[.11,.21,.12]}/><meshStandardMaterial color={frame}/></mesh>
    <RailBar a={P5} b={P2} z={0} color={rocker} width={.093}/>
    <RailBar a={P3} b={P4} z={.058} color={brace}/>
    <RailBar a={P4} b={P1} z={.12} color={coupler}/>
    <RailBar a={tail} b={P1} z={.18} color={sash} width={.10}/>
    {joints.map(key=><Pivot key={key} p={p[key]} z={key==='P5'?0:key==='P3'?.03:.11} ink={ink}/>)}
  </>;
}

function Plan({p,motion,shown,colors}:{p:Pose}&Overlay){
  const {t}=useLanguage();const X=(k:Point)=>183+k[0]*91,Y=(k:Point)=>295-k[1]*91;
  const line=(a:Point,b:Point,color:string,w=7)=><line x1={X(a)} y1={Y(a)} x2={X(b)} y2={Y(b)} stroke={color} strokeWidth={w} strokeLinecap="round"/>;
  const {P1,P2,P3,P4,P5}=p;const tail:Point=[P2[0]+.21*(P2[0]-P1[0]),P2[1]+.21*(P2[1]-P1[1])];
  const nudge=[[ -14,-15],[-21,0],[-8,17],[25,-7],[23,5]];
  return <svg viewBox="0 0 277 337" role="img" className="mx-auto h-[var(--simulation-viewport-height,272px)] w-full" aria-label={t('Di antara lima pin, P4 mempertemukan tiga batang termasuk peluncur; rel hanya mengizinkan gerak vertikal.','Of the five pins, P4 connects three links including the slider; the guide only permits vertical travel.')}>
    {[177,189].map(x=><line key={x} x1={x} y1="72" x2={x} y2="303" stroke={frame} strokeWidth="3"/>)}
    <rect x={X(P4)-5} y={Y(P4)-12} width="10" height="24" fill={frame}/>
    {line(P5,P2,rocker)}{line(P3,P4,brace)}{line(P4,P1,coupler)}{line(tail,P1,sash,9)}
    <PlanArrows p={p} motion={motion} shown={shown} colors={colors} X={X} Y={Y}/>
    {joints.map((j,i)=><g key={j}><circle cx={X(p[j])} cy={Y(p[j])} r="4.5" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2"/><SvgMathLabel latex={labels[i]} x={X(p[j])+nudge[i][0]} y={Y(p[j])+nudge[i][1]} anchor="middle" fontSize={14} width={40}/></g>)}
  </svg>;
}

export default function WindowLinkage({params,contextState,setContextState,spec}:SimulationRendererProps){
  const {t}=useLanguage();useThemeRevision();
  const [gpu]=useState(supportsWebGL2);
  const view=contextState?.view==='2d'||!gpu?'2d':'3d';
  const p=windowPose(params.angle??55), title=spec?.title??t('Engsel jendela','Window linkage');
  const ink=resolveColor('var(--foreground)'); const colors=useKinematicColors();
  const motion=windowMotion(p.angle);
  const shown={velocity:contextState?.velocity!==false, acceleration:contextState?.acceleration===true};
  const format=new Intl.NumberFormat(t('id-ID','en-US'),{maximumFractionDigits:2,minimumFractionDigits:2});
  const sign=(x:number)=>Math.abs(x)<.0001?format.format(0):format.format(x);
  const vectorRow=(q:Quantity) => t(q==='velocity'?'Kecepatan':'Percepatan',q==='velocity'?'Velocity':'Acceleration');
  const tagOffset=[[0,.14],[-.16,0],[-.10,-.09],[.30,.03],[.26,0]];
  return <div className="space-y-2">
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
    <KinematicToggles name={title} {...shown} colors={colors} set={(q,value)=>setContextState?.({[q]:value})}/>
    {gpu&&<div role="group"  aria-label={t('Tampilan mekanisme','Mechanism view')} className="flex gap-1">
      {(['3d','2d'] as const).map(mode=><AgentButton key={mode} size="xs" variant={view===mode?'secondary':'ghost'} aria-label={title+': '+mode.toUpperCase()} aria-pressed={view===mode} onClick={()=>setContextState?.({view:mode})}>{mode.toUpperCase()}</AgentButton>)}
    </div>}
    </div>
    {view==='3d'?<SpatialViewport className="relative h-[var(--simulation-viewport-height,272px)] w-full overflow-hidden rounded-md" ariaLabel={t('Engsel berlapis 3D. Tombol panah memutar kamera.','Layered 3D hinge. Arrow keys orbit the camera.')} fallbackMessage={t('Pilih 2D untuk tampak bidang.','Select 2D for the planar view.')} cameraPosition={[1.25,.59,4.55]} fov={39} minDistance={2} maxDistance={8}
      labels={joints.map((j,i)=>({id:j,label:j,tex:labels[i],position:v([p[j][0]+tagOffset[i][0],p[j][1]+tagOffset[i][1]],.24)}))}>
      <Mechanism p={p} ink={ink}/>
      {quantities.flatMap(q=>shown[q]?tracked.map(j=><SpatialArrow key={q+j} color={colors[q]} dashed={q==='acceleration'} read={()=>{
        const [vx,vy]=motion[q][j], [dx,dy]=offset(q,[vx,vy],shown,.037);
        return {origin:v([p[j][0]+dx,p[j][1]+dy],.30), vector:[vx*vectorScales[q],vy*vectorScales[q],0]};
      }}/>):[])}
    </SpatialViewport>:<Plan p={p} motion={motion} shown={shown} colors={colors}/>}
    <KinematicLegend colors={colors} {...shown} velocityScale={t("0{,}85","0.85")} accelerationScale={t("0{,}36","0.36")} unit="u"/>
    <p className="text-xs text-muted-foreground">
      {t('Untuk lapisan vektor saja, anggap batang bawah bergerak dengan laju konstan', 'For the vector overlays only, assume the lower rocker turns at a constant rate of')}{' '}
      <MathExpression latex={String.raw`\pi/8\,\mathrm{rad/s}`}/>.{' '}
      {t('Panjang batang bawah = 1 u. Arah positif ke kanan dan ke atas.', 'The lower rocker is 1 u long. Positive directions are right and up.')}
      {shown.velocity&&shown.acceleration&&(' '+t('Pangkal panah sedikit dipisah agar terbaca.', 'Arrow tails are slightly offset for readability.'))}
    </p>
    {quantities.filter(q=>shown[q]).map(q=><div key={q} className="flex flex-wrap gap-x-3 gap-y-1 text-xs tabular-nums" aria-label={vectorRow(q)}>
      {tracked.map(j=><span key={j} className="whitespace-nowrap"><MathExpression latex={String.raw`\vec{${compass[q]}}_{P_${j[1]}}`}/>{' '}({sign(motion[q][j][0])}; {sign(motion[q][j][1])})</span>)}
    </div>)}
    <p className="text-sm">{t('Putar batang bawah dengan penggeser sudut. P₅ tetap; P₄ bergerak sepanjang rel. Peluncur P₄, batang pendek, dan batang penyangga bertemu pada satu pin, sehingga pin itu dihitung sebagai dua pasangan putar.', 'Change the lower rocker angle. P₅ is fixed; P₄ slides on the rail. The slider, short link and brace meet at P₄, so this one pin counts as two revolute pairs.')}</p>
    <p className="text-xs text-muted-foreground">{t('Model ideal satu peluncur. Ukuran, pemisahan lapisan dan batas sudut hanya untuk ilustrasi, bukan data ujian.','Single-slider idealization. Dimensions, layer spacing and angle limits illustrate the topology; they are not exam data.')}</p>
    <MathExpression latex={String.raw`M=3(6-1)-2(6_{\rm R}+1_{\rm P})=1`}/>
  </div>;
}
