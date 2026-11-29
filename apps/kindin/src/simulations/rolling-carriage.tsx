import { useEffect, useId, useRef, useState, type RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { DoubleSide, MathUtils, PerspectiveCamera, type Group } from 'three';
import { AgentButton, MathExpression, SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';
import { resolveColor, useThemeRevision } from '@tutor/ui';
import { SpatialViewport } from '@tutor/sim-3d/viewport';
import { supportsWebGL2 } from '@tutor/sim-3d/capabilities';
import { rollingState, stopTime, radius, wheelRadius } from './rolling-model.mjs';
import { KinematicLegend, KinematicToggles, SpatialArrow, useKinematicColors, type Quantity } from './spatial-kinematics';

const overlayScale={velocity:1/4, acceleration:1/4};
const quantities=['velocity','acceleration'] as const;
const bodies=['A','B','C'] as const;
type Body = typeof bodies[number];
function modelVector(s:ReturnType<typeof rollingState>,q:Quantity,body:Body):[number,number] {
  if(body==='C') return q==='velocity'?[s.vContact,0]:[s.aContactX,s.aContactY];
  return q==='velocity'?[body==='A'?s.vA:s.vB,0]:[body==='A'?s.aA:s.aB,0];
}

// Axis x is horizontal, y up, +z out of the source diagram. Dimensions used
// for axle thickness, carriage and wheels are illustrative, not exam data.
type Clock = RefObject<number>;
type Wake = RefObject<(() => void) | null>;
const originA = -.54, originB = -.38, deck = .13;

// Protect the horizontal travel envelope in tall phone fullscreen. Camera
// orbit and physical geometry stay unchanged; only the perspective FOV fits.
function FitTravelEnvelope() {
  const { camera, size, invalidate }=useThree();
  useEffect(()=>{
    if(!(camera instanceof PerspectiveCamera)||!size.height||!size.width)return;
    const horizontal=MathUtils.degToRad(54);
    const fit=MathUtils.radToDeg(2*Math.atan(Math.tan(horizontal/2)/(size.width/size.height)));
    camera.fov=Math.max(40,fit);
    camera.updateProjectionMatrix();invalidate();
  },[camera,size.height,size.width,invalidate]);
  return null;
}

function AxialWheel({r, depth, color, hub}: {r: number; depth: number; color: string; hub: string}) {
  return <>
    <mesh rotation={[Math.PI/2, 0, 0]}><cylinderGeometry args={[r,r,depth,64]}/><meshStandardMaterial color={color} roughness={.55} metalness={.19}/></mesh>
    {[-1,1].map(side => <group key={side} position={[0,0,side*(depth/2+.002)]}>
      <mesh position={[0,r*.43,0]}><boxGeometry args={[r*.10,r*.74,.004]}/><meshStandardMaterial color={hub}/></mesh>
      <mesh rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[r*.14,r*.14,.016,24]}/><meshStandardMaterial color={hub}/></mesh>
    </group>)}
  </>;
}

function Mechanism({clock,wake,ink,accent,metal,floor,mark,wheelColor}: {clock:Clock; wake:Wake; ink:string; accent:string; metal:string; floor:string; mark:string; wheelColor:string}) {
  const cylinder=useRef<Group>(null), cart=useRef<Group>(null), rim=useRef<Group>(null);
  const wheels=useRef<(Group|null)[]>([]);
  const invalidate=useThree(s=>s.invalidate);
  useEffect(()=>{wake.current=invalidate; invalidate(); return ()=>{wake.current=null;};},[wake,invalidate]);
  useFrame(()=>{
    const s=rollingState(clock.current);
    if(cylinder.current) cylinder.current.position.x=originA+s.xA;
    if(rim.current) rim.current.rotation.z=s.angle;
    if(cart.current) cart.current.position.x=originB+s.xB;
    wheels.current.forEach(w=>{if(w)w.rotation.z=-s.xB/wheelRadius;});
  });
  return <>
    <mesh position={[0,-.013,0]}><boxGeometry args={[2.45,.025,.67]}/><meshStandardMaterial color={floor} roughness={1}/></mesh>
    {Array.from({length:23},(_,i)=><mesh key={i} position={[(i-11)*.1,.002,.3]}><boxGeometry args={[.003,.004,i%5===1?.05:.024]}/><meshBasicMaterial color={ink}/></mesh>)}
    <group ref={cart} position={[originB,0,0]}>
      <mesh position={[0,deck-.025,0]}><boxGeometry args={[1.04,.05,.55]}/><meshStandardMaterial color={metal} roughness={.6}/></mesh>
      {[-.4,.4].flatMap((x,i)=>[-.19,.19].map((z,j)=><group key={i*2+j} ref={v=>{wheels.current[i*2+j]=v;}} position={[x,wheelRadius,z]}>
        <AxialWheel r={wheelRadius} depth={.055} color={wheelColor} hub={mark}/>
      </group>))}
    </group>
    <group ref={cylinder} position={[originA,deck+radius,0]}>
      {/* C identifies which material point is currently at contact. The rim
          rotates under it; the marker is not fixed to the rotating spokes. */}
      <mesh position={[0,-radius,.182]} renderOrder={11}>
        <ringGeometry args={[.015,.036,28]}/>
        <meshBasicMaterial color="#17212b" side={DoubleSide} depthTest={false} depthWrite={false}/>
      </mesh>
      <mesh position={[0,-radius,.183]} renderOrder={12}>
        <ringGeometry args={[.018,.027,28]}/>
        <meshBasicMaterial color="#f8fafc" side={DoubleSide} depthTest={false} depthWrite={false}/>
      </mesh>
      <group ref={rim}><AxialWheel r={radius} depth={.35} color={accent} hub={mark}/></group>
      <group position={[0,0,.19]}>
        <mesh position={[.16,0,0]} rotation={[0,0,-Math.PI/2]}><cylinderGeometry args={[.007,.007,.32,12]}/><meshStandardMaterial color={ink}/></mesh>
        <mesh position={[.34,0,0]} rotation={[0,0,-Math.PI/2]}><coneGeometry args={[.025,.06,14]}/><meshStandardMaterial color={ink}/></mesh>
      </group>
    </group>
  </>;
}

function Loads() {
  const {t}=useLanguage(); const id=useId().replace(/[^a-zA-Z0-9]/g,'');
  const ink='var(--foreground)', inertia='var(--primary)';
  const defs=<defs>{[false,true].map(virtual=><marker key={String(virtual)} id={id+(virtual?'i':'r')} markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 0,5 Z" fill={virtual?inertia:ink}/></marker>)}</defs>;
  const arrow=(d:string,virtual=false)=><path d={d} fill="none" stroke={virtual?inertia:ink} strokeDasharray={virtual?'4 3':undefined} strokeWidth="2" markerEnd={`url(#${id}${virtual?'i':'r'})`}/>;
  const lab=(latex:string,x:number,y:number,virtual=false)=><SvgMathLabel latex={latex} x={x} y={y} fontSize={14} width={82} height={26} anchor="middle" color={virtual?inertia:ink}/>;
  return <section className="space-y-2">
    <p className="text-xs text-muted-foreground">{t('Diagram benda bebas · garis penuh: gaya nyata; garis putus: inersia D’Alembert. Arah positif: kanan dan berlawanan arah jarum jam.', 'Free-body diagrams · solid: real loads; dashed: D’Alembert inertia. Positive: right and counterclockwise.')}</p>
    <div className="grid gap-2 sm:grid-cols-2">
      <div><p className="text-xs font-semibold">{t('Silinder A','Cylinder A')}</p>
        <svg viewBox="0 0 270 164" role="img" aria-label={t('Gaya pusat ke kanan, gesek kontak ke kiri. Inersia translasi ke kiri, kopel inersia berlawanan arah jarum jam.','Axle force right, contact friction left. Translational inertia left, inertia couple counterclockwise.')}>
          {defs}<circle cx="129" cy="83" r="33" fill="var(--surface-subtle)" stroke={ink}/><circle cx="129" cy="83" r="2" fill={ink}/>
          {arrow('M129 83 H217')}{lab('P',213,66)}{arrow('M129 116 H61')}{lab('f',62,132)}
          {arrow('M129 83 V106')}{lab('m_Ag',164,101)}{arrow('M129 151 V119')}{lab('N',151,140)}
          {arrow('M129 83 H40',true)}{lab('-m_A a_A',47,68,true)}
          {arrow('M182 54 A61 61 0 0 0 94 32',true)}{lab('-I_A\\alpha',160,19,true)}
        </svg>
        <MathExpression latex={String.raw`P-f-m_Aa_A=0`}/><br/><MathExpression latex={String.raw`-fR-I_A\alpha=0`}/>
      </div>
      <div><p className="text-xs font-semibold">{t('Gerobak B','Carriage B')}</p>
        <svg viewBox="0 0 270 164" role="img" aria-label={t('Gesek ke kanan dan gaya normal ke bawah pada kontak; gaya berat di pusat, dua reaksi roda ke atas. Inersia gerobak ke kiri.','Rightward friction and downward normal at contact; weight at center, two upward wheel reactions. Carriage inertia points left.')}>
          <rect x="62" y="83" width="144" height="22" rx="3" fill="var(--surface-subtle)" stroke={ink}/>{[77,187].map(x=><circle key={x} cx={x} cy="112" r="7" fill="none" stroke={ink}/>)}
          {arrow('M114 83 H186')}{lab('f',194,76)}{arrow('M114 31 V80')}{lab('N',99,33)}
          {arrow('M136 96 V145')}{lab('m_Bg',157,147)}
          {arrow('M77 146 V120')}{lab('N_1',56,143)}{arrow('M187 146 V120')}{lab('N_2',211,142)}
          {arrow('M136 96 H40',true)}{lab('-m_B a_B',43,78,true)}
        </svg>
        <MathExpression latex={String.raw`f-m_Ba_B=0`}/><br/><MathExpression latex={String.raw`N_1+N_2-N-m_Bg=0`}/>
      </div>
    </div>
  </section>;
}

export default function RollingCarriage({playing,resetSignal,setPlaying,contextState,setContextState,spec}:SimulationRendererProps) {
  const {t}=useLanguage(); useThemeRevision();
  const [gpu]=useState(supportsWebGL2);
  const selectedView=contextState?.view??spec?.data?.defaultView;
  const view=selectedView==='2d'||!gpu?'2d':'3d';
  const clock=useRef(0),wake=useRef<(()=>void)|null>(null), nowOutput=useRef<HTMLOutputElement>(null);
  const flatCart=useRef<SVGGElement>(null),flatBody=useRef<SVGGElement>(null),flatRim=useRef<SVGGElement>(null);
  const flatWheels=useRef<(SVGGElement|null)[]>([]);
  const svgArrows=useRef<Record<string,SVGPathElement|null>>({});
  const id=useId().replace(/[^a-zA-Z0-9]/g,'')+'vector';
  const colors=useKinematicColors();
  const shown={velocity:contextState?.velocity===true, acceleration:contextState?.acceleration===true};
  const stop=useRef(setPlaying); stop.current=setPlaying;
  const label=spec?.title??t('Gelinding','Rolling');
  const contactText=useRef<HTMLOutputElement>(null), contactAccel=useRef<HTMLOutputElement>(null);
  const decimal=t(',','.');
  const path=(n:number,d:number)=>n.toFixed(d).replace('.',decimal);
  function paint(){
    const s=rollingState(clock.current);
    if(nowOutput.current)nowOutput.current.textContent=`t = ${path(s.t,2)} s   ·   A: ${path(s.vA,2)} m/s   ·   B: ${path(s.vB,2)} m/s`;
    if(contactText.current)contactText.current.textContent=path(s.vContact,2)+' m/s';
    if(contactAccel.current)contactAccel.current.textContent=`(${path(s.aContactX,2)}; ${path(s.aContactY,2)}) m/s²`;
    flatCart.current?.setAttribute('transform',`translate(${s.xB*188} 0)`);
    flatBody.current?.setAttribute('transform',`translate(${s.xA*188} 0)`);
    flatRim.current?.setAttribute('transform',`rotate(${-s.angle*180/Math.PI} 122 65)`);
    flatWheels.current.forEach((w,i)=>w?.setAttribute('transform',`rotate(${s.xB/wheelRadius*180/Math.PI} ${i===0?72:222} 119)`));
    for(const q of quantities)for(const body of bodies){
      const [vx,vy]=modelVector(s,q,body);
      const el=svgArrows.current[q+body]; if(!el) continue;
      const x=body==='A'?122+s.xA*188:body==='B'?148+s.xB*188:128+s.xA*188;
      const y=body==='A'?(q==='velocity'?57:72):body==='B'?(q==='velocity'?96:115):(q==='velocity'?106:102.6);
      const scale=overlayScale[q]*188;
      el.setAttribute('d',Math.hypot(vx,vy)<1e-5?'':`M${x} ${y}l${vx*scale} ${-vy*scale}`);
    }
    wake.current?.();
  }
  const repaint=useRef(paint); repaint.current=paint;
  useEffect(()=>{clock.current=0; repaint.current();},[resetSignal]);
  useEffect(()=>{repaint.current();},[view,decimal,shown.velocity,shown.acceleration]);
  useEffect(()=>{
    if(!playing)return;
    if(clock.current>=stopTime)clock.current=0;
    let raf=0,last:number|null=null;
    const tick=(n:number)=>{
      if(last!==null)clock.current=Math.min(stopTime,clock.current+Math.min(.05,(n-last)/1000));last=n;
      repaint.current();
      if(clock.current<stopTime)raf=requestAnimationFrame(tick);
      else stop.current?.(false);
    };raf=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(raf);
  },[playing,resetSignal]);
  const dark=typeof document!=='undefined'&&document.documentElement.classList.contains('dark');
  const ink=resolveColor('var(--foreground)'),floor=resolveColor('var(--border)');
  const metal=dark?'#74573f':'#c9a27e', accent=dark?'#375975':'#95bcdd', mark=dark?'#e8f4fa':'#152a42';
  const wheels=dark?'#6e7987':'#293444';
  return <div className="space-y-3">
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
    <KinematicToggles name={label} {...shown} colors={colors} set={(q,value)=>setContextState?.({[q]:value})}/>
    {gpu&&<div role="group" aria-label={t('Tampilan mekanisme','Mechanism view')} className="flex gap-1">
      {(['3d','2d'] as const).map(mode=><AgentButton key={mode} size="xs" variant={view===mode?'secondary':'ghost'} aria-pressed={view===mode} aria-label={label+': '+mode.toUpperCase()} onClick={()=>setContextState?.({view:mode})}>{mode.toUpperCase()}</AgentButton>)}
    </div>}
    </div>
    {view==='3d'?<SpatialViewport ariaLabel={t('Silinder dan gerobak. Cincin putih menandai titik kontak C. Putar kamera dengan tombol panah.','Cylinder and carriage. A white ring marks the instantaneous contact point C. Orbit with arrow keys.')} className="relative h-[var(--simulation-viewport-height,13rem)] w-full overflow-hidden rounded-md" fallbackMessage={t('Pilih 2D bila perender 3D tidak tersedia.','Choose 2D if the 3D renderer is unavailable.')} cameraPosition={[1.12,.95,2.15]} fov={40} minDistance={1.3} maxDistance={5.5}>
      <FitTravelEnvelope/>
      <Mechanism clock={clock} wake={wake} ink={ink} metal={metal} accent={accent} floor={floor} mark={mark} wheelColor={wheels}/>
      {quantities.flatMap(q=>shown[q]?bodies.map(body=><SpatialArrow key={q+body} color={colors[q]} dashed={q==='acceleration'} read={()=>{
        const s=rollingState(clock.current);
        const [vx,vy]=modelVector(s,q,body), scale=overlayScale[q];
        const x=body==='A'?originA+s.xA:body==='B'?originB+s.xB:originA+s.xA+.038;
        const y=body==='A'?deck+radius+(q==='velocity'?.04:-.04):body==='B'?deck+(q==='velocity'?.025:-.05):deck+(q==='velocity'?-.024:0);
        const z=body==='A'?.205:body==='B'?.29:.21;
        return {origin:[x,y,z],vector:[vx*scale,vy*scale,0]};
      }}/>):[])}
    </SpatialViewport>:<svg viewBox="0 -26 440 171" className="mx-auto h-[var(--simulation-viewport-height,auto)] w-full rounded-md bg-muted/40" role="img" aria-label={t('Tampak samping. Garis radial menandai putaran; cincin putih menandai titik kontak C.','Side view. A spoke marks rotation; a white ring marks the instantaneous contact point C.')}>
      <path d="M8 127H432" stroke="var(--foreground)"/>
      {Array.from({length:21},(_,i)=><path key={i} d={`M${12+i*20} 129v${i%5===0?8:4}`} stroke="var(--muted-foreground)"/>)}
      <g ref={flatCart}><rect x="50" y="102.6" width="194" height="10" rx="2" fill={metal} stroke="var(--foreground)"/>
        {[72,222].map((x,i)=><g key={x} ref={el=>{flatWheels.current[i]=el;}}><circle cx={x} cy="119" r="7.9" fill={wheels}/><path d={`M${x} 119v-6`} stroke="var(--background)"/></g>)}
      </g>
      <g ref={flatBody}><g ref={flatRim}><circle cx="122" cy="65" r="37.6" fill={accent} stroke={mark}/><path d="M122 65v-32" stroke={mark} strokeWidth="4"/></g>
        <circle cx="122" cy="65" r="4" fill="var(--foreground)"/><path d="M122 65h65l-7 -4m7 4l-7 4" fill="none" stroke="var(--foreground)" strokeWidth="2"/>
        <circle cx="122" cy="102.6" r="5" fill="#17212b" stroke="#f8fafc" strokeWidth="1.6"/>
        <SvgMathLabel latex="C" x={111} y={92} width={28} height={20} anchor="end" color={mark}/>
      </g>
      <defs>{quantities.map(q=><marker key={q} id={id+q} markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" refX="8" refY="4" orient="auto"><path d="M0 0 9 4 0 8Z" fill={colors[q]}/></marker>)}</defs>
      {quantities.flatMap(q=>shown[q]?bodies.map(body=><path key={q+body} data-kinematic-vector={q+body} ref={el=>{svgArrows.current[q+body]=el;}} fill="none" stroke={colors[q]} strokeWidth="2.5"
        strokeDasharray={q==='acceleration'?'4 2':undefined} markerEnd={`url(#${id+q})`}/>):[])}
    </svg>}
    <KinematicLegend colors={colors} {...shown} velocityScale="4" accelerationScale="4"/>
    <output ref={nowOutput} className="block text-xs font-mono tabular-nums" aria-live="off"/>
    {shown.acceleration&&<p className="text-xs"><MathExpression latex={t(String.raw`a_{A,x}=1{,}39\,\mathrm{m/s^2},\quad a_{B,x}=0{,}83\,\mathrm{m/s^2}`,String.raw`a_{A,x}=1.39\,\mathrm{m/s^2},\quad a_{B,x}=0.83\,\mathrm{m/s^2}`)}/></p>}
    <div className="space-y-1 text-xs">
      <p><MathExpression latex={String.raw`v_{C,x}=v_A+R\omega=`}/> <output ref={contactText} aria-live="off" className="font-mono tabular-nums"/></p>
      {shown.acceleration&&<p><MathExpression latex={String.raw`(a_{C,x};a_{C,y})=(a_A+R\alpha;R\omega^2)=`}/> <output ref={contactAccel} aria-live="off" className="font-mono tabular-nums"/></p>}
      <p className="text-muted-foreground">{t('C (cincin putih) ialah titik material yang sedang menyentuh gerobak. Saat silinder berputar, titik material berikutnya bergantian menjadi C. Karena itu, percepatan C punya komponen ke atas meski posisi geometris kontak tetap setinggi geladak.', 'C (white ring) is the material point currently touching the carriage. As the cylinder turns, successive material points become C. Its acceleration can point upward even though the geometric contact remains at deck height.')}</p>
    </div>
    <p className="text-xs text-muted-foreground">{t('Vektor diukur terhadap tanah. A = pusat silinder; B = gerobak. Pangkal panah digeser sedikit agar terbaca. Lebar dan tebal gerobak hanya untuk ilustrasi.', 'Vectors use the ground frame. A = cylinder center; B = carriage. Arrow tails are slightly offset for readability. Carriage dimensions are illustrative.')}</p>
    <Loads/>
  </div>;
}
