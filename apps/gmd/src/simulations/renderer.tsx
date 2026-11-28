import * as React from 'react';
import { AgentButton, MathExpression, useLanguage, type SimulationRendererProps } from '@tutor/core';
import { absorberResponse, dryFrictionResponse, forcedResponse, freeResponse, modalResponse, symmetricModes } from '../lib/models';
import { drawFbd, drawMechanism, type Colors, type State } from './drawing';
import { getScene, type Scene } from './scenes';

function modelWithControls(scene:Scene,params:Record<string,number>):Scene{
  const s={...scene,model:{...scene.model},values:{...scene.values}};
  if(params.zeta!==undefined)s.model.damping=2*params.zeta*Math.sqrt(s.model.mass*s.model.stiffness);
  if(params.amplitude!==undefined)s.amplitude=params.amplitude;
  if(params.ratio!==undefined){
    s.model.omega=params.ratio*Math.sqrt(s.model.stiffness/s.model.mass);
    if(s.values.unbalance)s.model.force=s.values.unbalance*s.model.omega**2*(s.geometry==='beam'?(s.values.L||1):1);
  }
  return s;
}

export function evaluateScene(scene:Scene,params:Record<string,number>,time:number):State{
  const s=modelWithControls(scene,params),mode=params.mode??1;
  const initial:State={q:0,q2:0,v:0,a:0,t:time,input:0,base:0,mode,phase:0,amplitude:s.amplitude,singular:false};
  if(s.motion==='modal'&&s.mass2&&s.stiffness2){
    const r=modalResponse(s.mass2,s.stiffness2,mode,time,s.amplitude);
    return {...initial,q:r.q[0],q2:r.q[1],v:r.v[0],a:r.a[0]};
  }
  if(s.motion==='absorber'){
    const r=absorberResponse(s.model.mass,s.model.stiffness,s.values.ma,s.values.ka,s.model.force||0,s.model.omega||0,time);
    return {...initial,q:r.q[0],q2:r.q[1],amplitude:Math.abs(r.amplitudes[0]),singular:r.singular};
  }
  if(s.motion==='forced'||s.motion==='base'){
    const r=forcedResponse(s.model,time);
    return {...initial,...r,q2:0,base:(s.model.base||0)*Math.sin((s.model.omega||0)*time)};
  }
  if(s.motion==='coulomb')return {...initial,...dryFrictionResponse(s.model.mass,s.model.stiffness,s.model.friction||0,time,s.amplitude)};
  return {...initial,...freeResponse(s.model,time,s.amplitude)};
}

function format(value:number,places=4){
  if(!Number.isFinite(value))return '∞';
  if(value!==0&&(Math.abs(value)<10**(-places)||Math.abs(value)>10000))return value.toExponential(2);
  return value.toLocaleString('en-US',{maximumFractionDigits:places});
}

function theme():Colors{
  const style=getComputedStyle(document.documentElement),get=(key:string,fallback:string)=>style.getPropertyValue(key).trim()||fallback;
  return {ink:get('--foreground','#1c1917'),muted:get('--muted-foreground','#57534e'),line:get('--border','#d6d3d1'),surface:get('--surface-subtle','#f5f5f4'),accent:get('--primary','#216750'),inertia:get('--muted-foreground','#57534e')};
}

export default function MechanicsRenderer(props:SimulationRendererProps){
  return props.spec?.data?.scene==='2025-uts2-q4-trace'?<BumpTrace {...props}/>:<MechanicalScene {...props}/>;
}

function BumpTrace(props:SimulationRendererProps){
  const {t}=useLanguage(),scene=React.useMemo(()=>getScene('2025-uts2-q4-trace'),[]);
  const marker=React.useRef<SVGCircleElement>(null),readout=React.useRef<HTMLSpanElement>(null),clock=React.useRef(0),latest=React.useRef(props);latest.current=props;
  const x=(time:number)=>28+time/scene.duration*490,y=(time:number)=>150-83*freeResponse(scene.model,time,1).q;
  const path=Array.from({length:241},(_,i)=>`${i?'L':'M'}${x(i/240*scene.duration)},${y(i/240*scene.duration)}`).join(' ');
  React.useEffect(()=>{props.setPlaying?.(false);},[]);
  React.useEffect(()=>{clock.current=0;},[props.resetSignal]);
  React.useEffect(()=>{if(props.playing&&clock.current>=scene.duration)clock.current=0;},[props.playing,scene.duration]);
  React.useEffect(()=>{let raf=0,last=performance.now();const tick=(now:number)=>{const dt=Math.min((now-last)/1000,.05);last=now;if(latest.current.playing&&!document.hidden){clock.current=Math.min(scene.duration,clock.current+dt*scene.duration/8);if(clock.current>=scene.duration)latest.current.setPlaying?.(false);}marker.current?.setAttribute('cx',String(x(clock.current)));marker.current?.setAttribute('cy',String(y(clock.current)));if(readout.current)readout.current.textContent=`t = ${format(clock.current*1000,1)} ms`;raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);},[scene]);
  return <div className="space-y-3">
    <svg viewBox="0 0 540 245" className="w-full" aria-label={t('Tiga puncak searah membatasi dua periode selama 67 milidetik.','Three same-direction peaks enclose two periods across 67 milliseconds.')}>
      <line x1="28" y1="150" x2="518" y2="150" stroke="var(--border)"/>
      <path d={path} fill="none" stroke="var(--primary)" strokeWidth="2"/>
      {[1,2,3].map(n=><g key={n}><line x1={x(n*.0335)} x2={x(n*.0335)} y1="45" y2={y(n*.0335)} stroke="var(--muted-foreground)" strokeDasharray="4 4"/><circle cx={x(n*.0335)} cy={y(n*.0335)} r="4" fill="var(--primary)"/><text x={x(n*.0335)} y="33" textAnchor="middle" fill="var(--foreground)" fontSize="15">{n}</text></g>)}
      <line x1={x(.0335)} x2={x(.1005)} y1="48" y2="48" stroke="var(--foreground)"/>
      <text x={(x(.0335)+x(.1005))/2} y="69" textAnchor="middle" fill="var(--foreground)" fontSize="15">67 ms = 2 T<tspan baselineShift="sub" fontSize="11">d</tspan></text>
      <text x="28" y="234" fill="var(--muted-foreground)" fontSize="14">{t('Respons ternormalisasi','Normalized response')}</text>
      <text x="518" y="234" fill="var(--muted-foreground)" fontSize="14" textAnchor="end">t (ms)</text>
      <circle ref={marker} cx={x(0)} cy={y(0)} r="5" fill="var(--foreground)"/>
    </svg>
    <div className="flex flex-wrap justify-between gap-2 text-sm"><span>{t('3 puncak searah, 2 selang waktu.','3 same-direction peaks, 2 intervals.')}</span><span ref={readout} className="tabular-nums"/></div>
    {scene.equation.map(formula=><MathExpression key={formula} latex={formula} display/>)}
    <p className="text-xs leading-relaxed text-muted-foreground">{t(...scene.note)}</p>
  </div>;
}

function MechanicalScene(props:SimulationRendererProps){
  const {params,playing,resetSignal,spec,setPlaying,contextState,setContextState}=props;
  const {t}=useLanguage();
  const scene=React.useMemo(()=>getScene(String(spec?.data?.scene??'free'),spec?.data),[spec?.data]);
  const canvasRef=React.useRef<HTMLCanvasElement>(null),readoutRef=React.useRef<HTMLDivElement>(null),noticeRef=React.useRef<HTMLParagraphElement>(null);
  const propsRef=React.useRef(props);propsRef.current=props;
  const timeRef=React.useRef(0);
  const chart=contextState?.chart==='frequency'?'frequency':'time';
  const forced=['forced','base','absorber'].includes(scene.motion);
  const active=modelWithControls(scene,params);
  const modes=scene.mass2&&scene.stiffness2?symmetricModes(scene.mass2,scene.stiffness2):null;
  const mode=modes?.[Math.round(params.mode??1)-1];
  const angular=scene.angle;
  const mixed=scene.geometry==='rolling-pendulum'||scene.geometry==='free-beam'||scene.geometry==='rotor-slide';
  const qName=angular?'θ':mixed&&scene.geometry==='free-beam'?'y':'x';
  const qUnit=angular?'rad':'m';
  const phaseComparison=!!scene.values.phaseCompare;
  const freeW=Math.sqrt(Math.max(0,active.model.stiffness/active.model.mass));
  const omega=mode?.omega??(forced?active.model.omega:freeW)??freeW;
  const duration=scene.motion==='modal'?(omega>0?4*2*Math.PI/omega:4):forced?(omega>0?4*2*Math.PI/omega:scene.duration):scene.duration;
  const speed=Math.min(1,duration/8);
  const positiveFrequency=omega>0;

  React.useEffect(()=>{setPlaying?.(false);},[]);
  React.useEffect(()=>{timeRef.current=0;},[resetSignal,JSON.stringify(params)]);
  React.useEffect(()=>{if(playing&&timeRef.current>=duration)timeRef.current=0;},[playing,duration]);

  React.useEffect(()=>{
    const canvas=canvasRef.current;if(!canvas)return;
    const ctx=canvas.getContext('2d');if(!ctx)return;
    let frame=0,last=performance.now(),lastReadout=0,dirty=true,visible=true;
    const observer=new ResizeObserver(()=>{dirty=true;});observer.observe(canvas);
    const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=performance.now();});intersection.observe(canvas);
    const mutation=new MutationObserver(()=>{dirty=true;});mutation.observe(document.documentElement,{attributes:true,attributeFilter:['class','style']});
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');if(reduced.matches)propsRef.current.setPlaying?.(false);
    const tick=(now:number)=>{
      const elapsed=Math.min((now-last)/1000,.05);last=now;
      if(visible&&!document.hidden){
        const running=propsRef.current.playing;
        if(running&&timeRef.current<duration){timeRef.current=Math.min(duration,timeRef.current+elapsed*speed);dirty=true;if(timeRef.current>=duration)propsRef.current.setPlaying?.(false);}
        const width=canvas.getBoundingClientRect().width,dpr=Math.min(devicePixelRatio||1,2),wide=width>=640;
        const tall=['incline','pendulum','vertical-beam','rolling-pendulum'].includes(scene.geometry);
        const panelHeight=tall?205:175,totalHeight=wide?panelHeight+155:panelHeight*2+157;
        if(canvas.width!==Math.round(width*dpr)||canvas.height!==Math.round(totalHeight*dpr)){
          canvas.width=Math.round(width*dpr);canvas.height=Math.round(totalHeight*dpr);canvas.style.height=`${totalHeight}px`;dirty=true;
        }
        if(dirty||now-lastReadout>200){
          const p=propsRef.current.params,u=evaluateScene(scene,p,timeRef.current),s=modelWithControls(scene,p),colors=theme();
          canvas.dataset.time=String(timeRef.current);canvas.dataset.displacement=String(u.q);canvas.dataset.secondDisplacement=String(u.q2);
          ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,totalHeight);
          ctx.font='13px system-ui, sans-serif';ctx.textBaseline='top';ctx.fillStyle=colors.muted;ctx.textAlign='left';ctx.fillText(t('Sistem','System'),9,0);ctx.fillText(t('Benda bebas · garis putus = inersia','Free body · dashed = inertia'),wide?width/2+9:9,wide?0:panelHeight+20);
          if(!u.singular){
            drawMechanism(ctx,[5,20,wide?width/2-10:width-10,panelHeight],s,u,colors);
            drawFbd(ctx,[wide?width/2+5:5,wide?20:panelHeight+40,wide?width/2-10:width-10,panelHeight],s,colors);
          }
          const plotY=wide?panelHeight+37:panelHeight*2+55,plotH=95,left=42,right=width-14,top=plotY+10,bottom=plotY+plotH;
          ctx.strokeStyle=colors.line;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(left,top);ctx.lineTo(left,bottom);ctx.lineTo(right,bottom);ctx.stroke();
          const axisText=(txt:string,x:number,y:number,align:CanvasTextAlign='left')=>{ctx.fillStyle=colors.muted;ctx.font='12px system-ui, sans-serif';ctx.textAlign=align;ctx.fillText(txt,x,y);};
          if(chart==='frequency'&&forced){
            const maxRatio=Math.max(4,propsRef.current.spec?.params.find(parameter=>parameter.key==='ratio')?.max??4),ymax=scene.geometry==='rotors'?5:4;
            const magnitude=(r:number)=>{
              const pp={...p,ratio:r},rr=evaluateScene(scene,pp,0);
              if(scene.values.measurement){const mm=modelWithControls(scene,pp).model;return mm.mass*(mm.omega||0)**2/Math.hypot(mm.stiffness-mm.mass*(mm.omega||0)**2,mm.damping*(mm.omega||0));}
              if(scene.motion==='base')return rr.amplitude/Math.max(scene.model.base||0,1e-12);
              if(scene.motion==='absorber')return rr.amplitude/(Math.abs(scene.model.force||1)/scene.model.stiffness);
              if(scene.values.unbalance)return rr.amplitude/(scene.values.unbalance*(scene.geometry==='beam'?(scene.values.L||1):1)/scene.model.mass);
              return rr.amplitude/(Math.abs(scene.model.force||1)/scene.model.stiffness);
            };
            ctx.strokeStyle=colors.accent;ctx.lineWidth=2;ctx.beginPath();let pen=false;
            for(let i=1;i<=240;i++){const r=i/240*maxRatio,value=magnitude(r);if(!Number.isFinite(value)||value>ymax){pen=false;continue;}const x=left+r/maxRatio*(right-left),y=bottom-value/ymax*(bottom-top);if(!pen)ctx.moveTo(x,y);else ctx.lineTo(x,y);pen=true;}ctx.stroke();
            const ratio=p.ratio??1,value=magnitude(ratio);if(Number.isFinite(value)&&value<=ymax){ctx.fillStyle=colors.accent;ctx.beginPath();ctx.arc(left+ratio/maxRatio*(right-left),bottom-value/ymax*(bottom-top),4,0,2*Math.PI);ctx.fill();}
            const gainLabel=scene.values.measurement?'Z/Y':scene.motion==='base'?'X/Y':scene.geometry==='rotors'?(scene.values.twoRotors?'X/(2mᵤe/M)':'X/(mᵤe/M)'):scene.values.unbalance&&scene.angle?'IₒΘ/(mr₁L)':scene.angle?'KθΘ/T₀':scene.geometry==='pulley'?'kₑqX/F₀':'kX/F₀';
            axisText('r = ω/ωₙ',(left+right)/2,bottom+9,'center');axisText(String(maxRatio),right,bottom+9,'right');axisText(String(ymax),left-7,top-4,'right');axisText('0',left-7,bottom-5,'right');axisText(gainLabel,left,top-13);axisText(t('Puncak di atas sumbu terpotong','Peaks above the axis are clipped'),right,top-13,'right');
          }else{
            const modal=scene.motion==='modal',baseState=evaluateScene(scene,{},0),baseline=forced?Math.max(baseState.amplitude,scene.amplitude):Math.max(scene.amplitude,propsRef.current.spec?.params.find(p=>p.key==='amplitude')?.max??scene.amplitude),modalVector=modal&&scene.mass2&&scene.stiffness2?symmetricModes(scene.mass2,scene.stiffness2)[Math.round(p.mode??1)-1].vector:null;
            const ymax=modal||phaseComparison?1.15:Math.max(baseline*1.15,scene.model.base?scene.model.base*1.2:0,.00001),center=(top+bottom)/2,scale=(bottom-top)/(2*ymax);
            ctx.strokeStyle=colors.line;ctx.beginPath();ctx.moveTo(left,center);ctx.lineTo(right,center);ctx.stroke();
            for(let series=0;series<(modal||phaseComparison||scene.motion==='absorber'||scene.motion==='base'?2:1);series++){
              ctx.strokeStyle=series?colors.muted:colors.accent;ctx.setLineDash(series?[5,3]:[]);ctx.lineWidth=1.8;ctx.beginPath();let pen=false;
              for(let i=0;i<=160;i++){const time=i/160*duration,point=evaluateScene(scene,p,time);let value=series?(scene.motion==='base'?point.base:point.q2):point.q;if(modal)value/=Math.max(scene.amplitude*Math.abs(modalVector?.[series]??1),1e-12);if(phaseComparison)value=series?Math.sin((s.model.omega??1)*time):point.q/Math.max(point.amplitude,1e-12);if(!Number.isFinite(value)||Math.abs(value)>ymax){pen=false;continue;}const x=left+i/160*(right-left),y=center-value*scale;if(!pen)ctx.moveTo(x,y);else ctx.lineTo(x,y);pen=true;}ctx.stroke();ctx.setLineDash([]);
            }
            const current=modal?u.q/Math.max(scene.amplitude*Math.abs(modalVector?.[0]??1),1e-12):phaseComparison?u.q/Math.max(u.amplitude,1e-12):u.q;
            if(Number.isFinite(current)&&Math.abs(current)<=ymax){ctx.fillStyle=colors.accent;ctx.beginPath();ctx.arc(left+timeRef.current/duration*(right-left),center-current*scale,4,0,2*Math.PI);ctx.fill();}
            axisText(modal?t('qᵢ / |Qᵢ| · dua koordinat','qᵢ / |Qᵢ| · two coordinates'):phaseComparison?'x/X · F/F₀ (···)':`${qName} (${qUnit})`,left,top-13);
            axisText(format(ymax,3),left-7,top-3,'right');axisText(`−${format(ymax,3)}`,left-7,bottom-6,'right');axisText(`${format(duration,3)} s`,right,bottom+9,'right');axisText('0',left,bottom+9);
          }
          if(now-lastReadout>120){
            lastReadout=now;
            if(readoutRef.current)readoutRef.current.textContent=`t = ${format(u.t,3)} s  ·  ${qName} = ${format(u.q)} ${qUnit}${scene.values.measurement?`  ·  z = ${format(u.q-u.base)} m`:''}${scene.motion==='modal'||scene.motion==='absorber'?`  ·  ${scene.geometry==='torsion'?'θ₂':mixed?'θ':'x₂'} = ${format(u.q2)} ${scene.geometry==='torsion'||mixed?'rad':'m'}`:''}${forced?`  ·  ${t('Amplitudo','Amplitude')} = ${format(u.amplitude)} ${qUnit}  ·  φ = ${format(u.phase*180/Math.PI,1)}°`:''}`;
            if(noticeRef.current)noticeRef.current.textContent=u.singular?t('Resonansi tanpa redaman: tidak ada respons tunak dengan amplitudo hingga. Ubah rasio frekuensi.','Undamped resonance: no finite steady response. Change the frequency ratio.'):angular&&Math.abs(u.q)>.1?t('Sudut melewati 0,1 rad. Persamaan sudut kecil kini hanya perkiraan; hasil sumber ini perlu dibaca dengan batas modelnya.','The angle exceeds 0.1 rad. The small-angle equation is now approximate; read the source result within its model limits.'):' ';
          }
          dirty=false;
        }
      }
      frame=requestAnimationFrame(tick);
    };frame=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();mutation.disconnect();};
  },[scene,chart,duration,speed,t,qName,qUnit,forced,angular,mixed,phaseComparison]);

  return <div className="space-y-2">
    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
      <span>{mode?`ωₙ = ${format(mode.omega)} rad/s · fₙ = ${format(mode.omega/(2*Math.PI))} Hz`:`ωₙ = ${format(freeW)} rad/s · ζ = ${format(active.model.damping/(2*Math.sqrt(active.model.mass*active.model.stiffness)))}`}</span>
      <span>{speed<.99?t(`Waktu × ${format(speed,4)}`,`Time × ${format(speed,4)}`):t('Waktu nyata','Real time')}</span>
    </div>
    {forced&&<div className="flex gap-1">
      <AgentButton size="xs" variant={chart==='time'?'secondary':'ghost'} aria-label={`${spec?.title}: ${t('Tampilkan respons waktu','Show time response')}`} aria-pressed={chart==='time'} onClick={()=>setContextState?.({chart:'time'})}>{t('Respons waktu','Time response')}</AgentButton>
      <AgentButton size="xs" variant={chart==='frequency'?'secondary':'ghost'} aria-label={`${spec?.title}: ${t('Tampilkan kurva frekuensi','Show frequency curve')}`} aria-pressed={chart==='frequency'} onClick={()=>setContextState?.({chart:'frequency'})}>{t('Kurva frekuensi','Frequency curve')}</AgentButton>
    </div>}
    <canvas ref={canvasRef} className="block w-full" style={{height:475}} aria-label={t('Gerak sistem, diagram benda bebas D’Alembert, dan grafik respons tersinkron.','System motion, D’Alembert free-body diagrams, and synchronized response graph.')} />
    <div ref={readoutRef} className="text-xs leading-relaxed tabular-nums text-foreground" aria-live="off" />
    <p ref={noticeRef} className="min-h-0 text-xs leading-relaxed text-destructive" />
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">{scene.legend.map((latex)=><MathExpression key={latex} latex={latex}/>)}</div>
    <div className="space-y-1 text-sm">{scene.equation.map((latex)=><MathExpression key={latex} latex={latex} display />)}</div>
    <p className="text-xs leading-relaxed text-muted-foreground">{t(...scene.note)} {t('Geometri gerak memakai pendekatan simpangan kecil. Panah benda bebas menunjukkan arah acuan.','Motion geometry uses the small-displacement approximation. Free-body arrows show reference directions.')}{forced?` ${t('Sumbu grafik tetap; bagian kurva di luar sumbu tidak ditampilkan. Angka amplitudo tetap utuh.','Plot axes remain fixed; curve segments outside them are omitted. The amplitude readout stays exact.')}`:''}{mode&&!positiveFrequency?` ${t('Mode nol tidak berosilasi.','The zero mode does not oscillate.')}`:''}</p>
  </div>;
}
