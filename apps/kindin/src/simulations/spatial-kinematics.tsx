import { useMemo, useRef, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3, type Group, type Mesh } from 'three';
import { AgentButton, MathExpression, useLanguage } from '@tutor/core';
import { useThemeRevision } from '@tutor/ui';

export type Quantity = 'velocity' | 'acceleration';
export type Tip = { origin: [number,number,number]; vector: [number,number,number] };
const swatches = { velocity: { light:'#00625a', dark:'#5de0cc' }, acceleration: { light:'#8c246e', dark:'#f3abdc' } };

export function useKinematicColors() {
  useThemeRevision();
  const dark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  return {velocity: swatches.velocity[dark?'dark':'light'], acceleration: swatches.acceleration[dark?'dark':'light']};
}

export function KinematicToggles({name, velocity, acceleration, set, colors, sample}:{
  name:string; velocity:boolean; acceleration:boolean; set:(key:Quantity,value:boolean)=>void; colors:Record<Quantity,string>;
  sample?:ReactNode;
}) {
  const {t}=useLanguage();
  return <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t('Lapisan vektor','Vector overlays')}>
    {(['velocity','acceleration'] as const).map((key)=>{
      const active=key==='velocity'?velocity:acceleration;
      const label=key==='velocity'?t('Kecepatan','Velocity'):t('Percepatan','Acceleration');
      return <AgentButton key={key} size="xs" variant={active?'secondary':'outline'} aria-pressed={active} aria-label={name+': '+label} onClick={()=>set(key,!active)}>
        <span aria-hidden="true" className="inline-block h-[3px] w-3 rounded-full" style={{background:colors[key]}}/>{label}
      </AgentButton>;
    })}
    {sample}
  </div>;
}

export function KinematicLegend({colors,velocity,acceleration,velocityScale,accelerationScale,unit='m'}:{
  colors:Record<Quantity,string>; velocity:boolean; acceleration:boolean; velocityScale:string; accelerationScale:string; unit?:string;
}) {
  const {t}=useLanguage();
  const arrows: [Quantity,string,string,string][]=[];
  if(velocity)arrows.push(['velocity','v',velocityScale,'s']);
  if(acceleration)arrows.push(['acceleration','a',accelerationScale,'s^2']);
  return <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground" data-kinematic-legend="">
    {arrows.map(([key,letter,scale,time])=><span key={key} className="flex items-center gap-1">
      <span aria-hidden="true" style={{color:colors[key]}}>⟶</span><MathExpression latex={String.raw`\vec ${letter}\!: ${scale}\,\mathrm{${unit}/${time}}`}/><span>{unit==='m'?t('per meter pada model','per model meter'):t('per panjang batang bawah','per lower-rocker length')}</span>
    </span>)}
  </div>;
}

export function SpatialArrow({color,read,dashed=false}:{color:string;read:()=>Tip|null;dashed?:boolean}) {
  const root=useRef<Group>(null), tip=useRef<Mesh>(null), shafts=useRef<(Mesh|null)[]>([]);
  const vector=useMemo(()=>new Vector3(),[]), up=useMemo(()=>new Vector3(0,1,0),[]);
  useFrame(()=>{
    if(!root.current||!tip.current)return;
    const data=read();
    if(!data){root.current.visible=false;return;}
    vector.fromArray(data.vector);const len=vector.length();
    root.current.visible=len>1e-5;
    if(!root.current.visible)return;
    root.current.position.fromArray(data.origin);
    root.current.quaternion.setFromUnitVectors(up,vector.multiplyScalar(1/len));
    const tipHeight=Math.min(.084,len*.40), headBase=len-tipHeight, width=Math.min(.031,len*.27);
    tip.current.position.y=headBase+tipHeight/2;
    tip.current.scale.set(width,tipHeight,width);
    const segments=dashed?3:1;
    for(let i=0;i<segments;i++){
      const shaft=shafts.current[i];if(!shaft)continue;
      const h=headBase/(dashed?4.1:1), a=i*(headBase-h)/Math.max(1,segments-1);
      shaft.position.y=a+h/2;
      shaft.scale.set(width*.34,h,width*.34);
    }
  });
  return <group ref={root} visible={false}>
    <mesh ref={tip} renderOrder={10}><coneGeometry args={[1,1,14]}/><meshBasicMaterial color={color} depthWrite={false} depthTest={false}/></mesh>
    {Array.from({length:dashed?3:1},(_,i)=><mesh key={i} ref={part=>{shafts.current[i]=part;}} renderOrder={10}>
      <cylinderGeometry args={[1,1,1,8]}/><meshBasicMaterial color={color} depthWrite={false} depthTest={false}/>
    </mesh>)}
  </group>;
}

export function SvgVector({a,b,color,dashed=false}:{a:[number,number];b:[number,number];color:string;dashed?:boolean}){
  const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
  if(len<.4)return null;
  const ux=dx/len,uy=dy/len,h=Math.min(9,len*.44),w=h*.48;
  const hx=b[0]-ux*h,hy=b[1]-uy*h;
  return <g aria-hidden="true">
    <path d={`M${a[0]} ${a[1]}L${hx} ${hy}`} stroke={color} strokeWidth="2.3" strokeDasharray={dashed?'4 2':undefined}/>
    <path d={`M${b[0]} ${b[1]}L${hx-uy*w} ${hy+ux*w}L${hx+uy*w} ${hy-ux*w}Z`} fill={color}/>
  </g>;
}
