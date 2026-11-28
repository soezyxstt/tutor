import { useId, type ReactNode } from 'react';
import { MathExpression, SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';

export default function FinalDiagram({spec,params}:SimulationRendererProps){
 const {t}=useLanguage(),uid=useId().replace(/:/g,''),old=spec?.data?.year===2024,shaft=spec?.data?.n===1;
 const position=Math.max(0,Math.min(1,(params.station??50)/100));
 const ink='var(--foreground)',muted='var(--muted-foreground)',blue='var(--primary)';
 const tx=(x:number,y:number,latex:string,size=15)=><SvgMathLabel x={x} y={y} latex={latex} width={145} height={30} anchor="middle" fontSize={size}/>;
 const line=(x:number,y:number,X:number,Y:number,w=2,color=muted)=><line x1={x} y1={y} x2={X} y2={Y} stroke={color} strokeWidth={w} strokeLinecap="round"/>;
 const arrow=(x:number,y:number,X:number,Y:number)=><line x1={x} y1={y} x2={X} y2={Y} stroke={ink} strokeWidth="2" markerEnd={'url(#'+uid+')'}/>;
 const panel=(title:string,body:ReactNode,h=155)=><figure className="min-w-0 rounded-lg border bg-background p-2"><figcaption className="px-1 text-xs font-medium">{title}</figcaption><svg viewBox={'0 0 420 '+h} style={{display:'block',width:'100%',height:'auto'}} role="img" aria-label={title}>{body}</svg></figure>;
 const x=(u:number)=>38+344*u;
 const marks=shaft?(old?['A','B','C','D']:['B','C','D']):(old?['A','B','C']:['A','C','B']);
 const us=shaft?(old?[0,.25,.75,1]:[0,4/9,1]):[0,old?6/13:.5,1];
 const post=us[1],udlEnd=old?post:1;
 const fbd=<><defs><marker id={uid} viewBox="0 0 8 8" markerWidth="6" markerHeight="6" refX="7" refY="4" orient="auto"><path d="M0 1L7 4L0 7Z" fill={ink}/></marker></defs>
 {line(x(0),82,x(1),82,shaft?8:6)}{us.map((u,i)=><g key={u}>{tx(x(u)+(shaft?(!old&&i===2?-22:0):i===2?-17:-14),96,marks[i],12)}</g>)}
 {shaft?old?<>{[.25,.75].map((u,i)=><g key={u}>{arrow(x(u),39,x(u),76)}{tx(x(u),24,i?'1300\\,\\mathrm N':'2400\\,\\mathrm N')}</g>)}{[0,1].map((u,i)=><g key={u}>{arrow(x(u),137,x(u),104)}{tx(x(u)+(i?-39:44),130,i?'1575\\,\\mathrm N':'2125\\,\\mathrm N',12)}</g>)}</>:<>{arrow(x(0),40,x(0),75)}{arrow(x(4/9),40,x(4/9),75)}{tx(x(0)+5,25,'500\\,\\mathrm N')}{tx(x(4/9),25,'1250\\,\\mathrm N')}{line(x(1)+5,49,x(1)+5,111,4)}{[0,1,2,3,4].map(i=><g key={i}>{line(x(1)+6,54+12*i,x(1)+14,47+12*i,1)}</g>)}{arrow(x(1)-8,127,x(1)-8,89)}{tx(x(1)-58,121,'1750\\,\\mathrm N',12)}{tx(210,130,'T_B=90\\,\\mathrm{N\\,m}')}</>
 :<>{line(x(0),40,x(udlEnd),40,1)}{Array.from({length:old?7:13},(_,i)=><g key={i}>{arrow(x(udlEnd*i/(old?6:12)),40,x(udlEnd*i/(old?6:12)),74)}</g>)}{tx((x(0)+x(udlEnd))/2,22,old?'w':'15\\,\\mathrm{kN/m}')}{[0,1].map((u,i)=><g key={u}>{arrow(x(u),124,x(u),88)}{tx(x(u)+(i?-22:22),121,i?(old?'R_C':'R_B'):'R_A',12)}</g>)}{line(x(post)-4,105,x(post)-4,136,2)}{line(x(post)+4,105,x(post)+4,136,2)}{line(x(post)-16,137,x(post)+16,137,3)}{arrow(x(post)+20,127,x(post)+20,88)}{tx(x(post)+49,118,old?'R_B':'R_C')}</>}</>;
 const diagram=(title:string,fn:(u:number)=>number,range:number,unit:string,axis:string,read:(u:number)=>string,breaks:number[]=[])=>{
 const baseline=77, ordinate=(v:number)=>baseline-v/range*47;
 const stops=[0,...breaks,1]; const segments=stops.slice(0,-1).map((a,j)=>Array.from({length:45},(_,i)=>{const u=a+(stops[j+1]-a)*i/44; const fromInside=i===0?Math.min(1,u+1e-8):i===44?Math.max(0,u-1e-8):u;return x(u)+','+ordinate(fn(fromInside));}).join(' '));
 return panel(title,<>{line(x(0),baseline,x(1),baseline,1)}{segments.map((d,j)=><polyline key={j} points={d} fill="none" stroke={blue} strokeWidth="3"/>)}{breaks.map(b=><g key={b}>{line(x(b),ordinate(fn(b-1e-8)),x(b),ordinate(fn(b+1e-8)),2,blue)}</g>)}{us.map((u,i)=><g key={u}>{tx(x(u),143,marks[i],12)}</g>)}<line x1={x(position)} y1="31" x2={x(position)} y2="131" stroke={muted} strokeDasharray="3 4"/><circle cx={x(position)} cy={ordinate(fn(position))} r="4" fill={blue}/>{tx(210,16,axis+'='+read(position)+'\\,'+unit,14)}</>,158);};
 const M=(u:number)=>old?u<.25?2125*.6*u:u<.75?318.75-275*.6*(u-.25):1575*.6*(1-u):500*.36*u+1250*Math.max(0,.36*u-.16);
 const bm=(u:number)=>{const d=12*Math.min(u,1-u);return 33.772968*d-7.5*d*d;};
 const shear=(u:number)=>33.772968-180*u+(u>=.5?112.454064:0);
 const moment=shaft?M:bm, torque=(u:number)=>old?(u>=.25&&u<.75?108:0):90;
 const sourceMohr=old?{sigma:32*318750/(Math.PI*20**3),tau:16*108000/(Math.PI*20**3)}:{sigma:32*430000/(Math.PI*25**3),tau:16*90000/(Math.PI*25**3)};
 const center=sourceMohr.sigma/2,r=Math.hypot(center,sourceMohr.tau);
 const circle=panel(t('Lingkaran Mohr di serat tarik kritis','Mohr circle at the critical tensile fibre'),<>{line(78,85,330,85,1)}{line(160-46*center/r,25,160-46*center/r,147,1)}<circle cx="160" cy="85" r="46" fill="none" stroke={blue} strokeWidth="2"/>{line(160-46*center/r,85+46*sourceMohr.tau/r,160+46*center/r,85-46*sourceMohr.tau/r,2,blue)}{[-1,1].map(k=><circle key={k} cx={160+k*46*center/r} cy={85-k*46*sourceMohr.tau/r} r="3" fill={ink}/>)}{tx(312,70,'\\sigma')}{tx(160-46*center/r,15,'\\tau')}{tx(287,110,'r='+r.toFixed(2)+'\\,\\mathrm{MPa}',13)}{tx(281,132,'c='+center.toFixed(2)+'\\,\\mathrm{MPa}',13)}</>,155);
 const num=(f:(u:number)=>number)=>(u:number)=>f(u).toFixed(2);
 const virtual=(u:number)=>u<=6/13?7*u:6*(1-u);
 return <div className="grid w-full gap-3 p-2 sm:grid-cols-2">{panel(t('Benda bebas: beban dan tumpuan','Free body: loading and supports'),fbd)}
 {shaft?<>{diagram(t('Besar momen lentur','Bending moment magnitude'),moment,old?320:430,'\\mathrm{N\\,m}','|M|',num(moment))}{diagram(t('Besar momen puntir','Torque magnitude'),torque,old?108:90,'\\mathrm{N\\,m}','|T|',num(torque),old?[.25,.75]:[])}{circle}</>:old?diagram(t('Diagram momen akibat gaya satuan di B','Moment diagram for a unit force at B'),virtual,42/13,'','m/L',num(virtual)):<>{diagram(t('Gaya geser sepanjang balok','Beam shear force'),shear,57,'\\mathrm{kN}','V',num(shear),[.5])}{diagram(t('Momen lentur sepanjang balok','Bending moment along the beam'),bm,68,'\\mathrm{kN\\,m}','M',num(bm))}<div className="flex flex-col justify-center gap-3 rounded-lg border p-4 text-sm"><span>{t('Di serat atas C','At the top fibre of C')}</span><MathExpression latex={'\\sigma_1=216.97\\,\\mathrm{MPa}'}/><MathExpression latex={'\\sigma_2=0,\\quad \\tau_{xy}=0'}/></div></>}</div>;
}
