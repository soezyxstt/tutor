import { useState } from 'react';
import { AgentButton, MathExpression, SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';
import { resolveColor, useThemeRevision } from '@tutor/ui';
import { SpatialViewport } from '@tutor/sim-3d/viewport';
import { supportsWebGL2 } from '@tutor/sim-3d/capabilities';
import { windowPose, type Point } from './window-model.mjs';

const joints=['P1','P2','P3','P4','P5'] as const;
const labels=['P_1','P_2','P_3','P_4','P_5'];
const frame='#64748b',brace='#248679',rocker='#c48932',coupler='#8963a6',sash='#418abb';
type Pose = ReturnType<typeof windowPose>;
const railOffset = .43, verticalOffset=-1.12;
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

function Plan({p}:{p:Pose}){
  const {t}=useLanguage();const X=(k:Point)=>185+k[0]*118,Y=(k:Point)=>286-k[1]*112;
  const line=(a:Point,b:Point,color:string,w=7)=><line x1={X(a)} y1={Y(a)} x2={X(b)} y2={Y(b)} stroke={color} strokeWidth={w} strokeLinecap="round"/>;
  const {P1,P2,P3,P4,P5}=p;const tail:Point=[P2[0]+.21*(P2[0]-P1[0]),P2[1]+.21*(P2[1]-P1[1])];
  const nudge=[[ -14,-15],[-21,0],[-8,17],[25,-7],[23,5]];
  return <svg viewBox="0 0 265 315" role="img" className="mx-auto h-[272px] w-full" aria-label={t('Di antara lima pin, P4 mempertemukan tiga batang termasuk peluncur; rel hanya mengizinkan gerak vertikal.','Of the five pins, P4 connects three links including the slider; the guide only permits vertical travel.')}>
    {[177,193].map(x=><line key={x} x1={x} y1="15" x2={x} y2="293" stroke={frame} strokeWidth="3"/>)}
    <rect x={X(P4)-5} y={Y(P4)-12} width="10" height="24" fill={frame}/>
    {line(P5,P2,rocker)}{line(P3,P4,brace)}{line(P4,P1,coupler)}{line(tail,P1,sash,9)}
    {joints.map((j,i)=><g key={j}><circle cx={X(p[j])} cy={Y(p[j])} r="4.5" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2"/><SvgMathLabel latex={labels[i]} x={X(p[j])+nudge[i][0]} y={Y(p[j])+nudge[i][1]} anchor="middle" fontSize={14} width={40}/></g>)}
  </svg>;
}

export default function WindowLinkage({params,contextState,setContextState,spec}:SimulationRendererProps){
  const {t}=useLanguage();useThemeRevision();
  const [gpu]=useState(supportsWebGL2);
  const view=contextState?.view==='2d'||!gpu?'2d':'3d';
  const p=windowPose(params.angle??55), title=spec?.title??t('Engsel jendela','Window linkage');
  const ink=resolveColor('var(--foreground)');
  const tagOffset=[[0,.14],[-.16,0],[-.10,-.09],[.30,.03],[.26,0]];
  return <div className="space-y-2">
    {gpu&&<div role="group" aria-label={t('Tampilan mekanisme','Mechanism view')} className="flex gap-1">
      {(['3d','2d'] as const).map(mode=><AgentButton key={mode} size="xs" variant={view===mode?'secondary':'ghost'} aria-label={title+': '+mode.toUpperCase()} aria-pressed={view===mode} onClick={()=>setContextState?.({view:mode})}>{mode.toUpperCase()}</AgentButton>)}
    </div>}
    {view==='3d'?<SpatialViewport className="relative h-[272px] w-full overflow-hidden rounded-md" ariaLabel={t('Engsel berlapis 3D. Tombol panah memutar kamera.','Layered 3D hinge. Arrow keys orbit the camera.')} fallbackMessage={t('Pilih 2D untuk tampak bidang.','Select 2D for the planar view.')} cameraPosition={[1.2,.53,3.8]} fov={39} minDistance={2} maxDistance={8}
      labels={joints.map((j,i)=>({id:j,label:j,tex:labels[i],position:v([p[j][0]+tagOffset[i][0],p[j][1]+tagOffset[i][1]],.24)}))}>
      <Mechanism p={p} ink={ink}/>
    </SpatialViewport>:<Plan p={p}/>}
    <p className="text-sm">{t('Putar batang bawah dengan penggeser sudut. P₅ tetap; P₄ bergerak sepanjang rel. Peluncur P₄, batang pendek, dan batang penyangga bertemu pada satu pin, sehingga pin itu dihitung sebagai dua pasangan putar.', 'Change the lower rocker angle. P₅ is fixed; P₄ slides on the rail. The slider, short link and brace meet at P₄, so this one pin counts as two revolute pairs.')}</p>
    <p className="text-xs text-muted-foreground">{t('Model ideal satu peluncur. Ukuran, pemisahan lapisan dan batas sudut hanya untuk ilustrasi, bukan data ujian.','Single-slider idealization. Dimensions, layer spacing and angle limits illustrate the topology; they are not exam data.')}</p>
    <MathExpression latex={String.raw`M=3(6-1)-2(6_{\rm R}+1_{\rm P})=1`}/>
  </div>;
}
