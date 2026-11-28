import { useId } from 'react';
import { SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';

type Arrow = [number,number,number,number,string,number,number];
type Body = [string, 'rod'|'slider'|'block'|'disk'|'door'|'incline'|'assembly', Arrow[]];
// Each body has a separate drawing. Distinct tensions are essential for massive pulleys.
const weight = (label: string):Arrow => [110,83,110,126,label,124,130];
const up = (label:string):Arrow => [108,55,108,19,label,123,19];
const left = (label:string):Arrow => [87,83,39,83,label,47,67];
const right = (label:string):Arrow => [131,83,180,83,label,171,66];
const bearing=(g:string):Arrow[] => [weight(g),[116,82,116,32,'R_y',130,25],[110,84,150,84,'R_x',156,96]];
const drawings:Record<string,Body[]> = {
 '2024-1':[['AB','rod',[[52,49,94,49,'A_x',85,33],[52,49,52,15,'A_y',37,16],weight('mg'),[168,119,207,119,'F_s',197,103]]]],
 '2024-2':[['A','block',[up('T_A'),weight('m_Ag'),[81,102,81,141,'P',62,134]]],['B','incline',[[107,81,68,58,'T_B',54,54],[125,91,169,116,'f_k',175,126],[107,80,132,38,'N',143,34],weight('m_Bg')]],['C','disk',[...bearing('m_Cg'),[80,80,80,132,'T_A',57,128],[122,63,170,91,'T_B',181,87]]]],
 '2024-4':[['20m','slider',[right('T_1'),up('N'),weight('20mg')]],['2m+8m','assembly',[[80,75,80,27,'T_2',63,22],[140,75,140,27,'T_3',151,22],weight('10mg')]],['m','disk',[...bearing('mg'),[109,53,55,53,'T_1',53,36],[140,81,140,130,'T_2',155,128]]]],
 '2025-1':[['B','slider',[left('P'),[135,67,184,67,'T',190,53],[135,96,184,96,'T',189,106],up('N'),weight('m_Bg')]],['A','block',[up('T'),weight('m_Ag')]]],
 '2025-2':[['AB','slider',[]]], // custom inclined rod with centre collar
 '2025-3':[['AB','door',[[65,115,88,115,'A_x',103,116],[65,115,65,68,'A_y',48,67],[94,79,94,109,'mg',116,90],[65,128,142,128,'T_s',149,144]]]],
 '2025-4':[['D','block',[up('T_D'),weight('m_Dg')]],['E','block',[up('T_E'),weight('m_Eg')]],['A+B','disk',[...bearing('(m_A+m_B)g'),[80,81,80,128,'T_D',60,124],[110,61,168,61,'T',177,53]]],['C','disk',[...bearing('m_Cg'),[110,53,58,53,'T',51,41],[140,80,140,130,'T_E',156,132]]]],
};
function outline(kind:Body[1]){
 const paint={fill:'var(--muted)',stroke:'currentColor',strokeWidth:2};
 if(kind==='rod')return <line x1="52" y1="49" x2="168" y2="119" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/>;
 if(kind==='door')return <g {...paint}><path d="M61 112L119 39L129 47L70 118Z"/><circle cx="65" cy="115" r="13"/></g>;
 if(kind==='disk'||kind==='assembly')return <g {...paint}><circle cx="110" cy="83" r="30"/><circle cx="110" cy="83" r={kind==='disk'?21:4} fill="none"/>{kind==='assembly'&&<path d="M105 103v11h-8v22h26v-22h-8v-11"/>}</g>;
 return <rect x="82" y="60" width="56" height="44" rx="4" {...paint} transform={kind==='incline'?'rotate(30 110 83)':undefined}/>;
}
export default function Uts2Fbd({spec}: SimulationRendererProps){
 const {t}=useLanguage();const marker=useId().replace(/[^a-zA-Z0-9]/g,'');const key=String(spec?.data?.scene??'');
 const panels=drawings[key]??[];
 return <section><p className="text-sm text-muted-foreground">{t('Setiap gambar mengisolasi satu benda atau rakitan. Panah menunjukkan arah asumsi gaya, bukan skala besar gaya.','Each drawing isolates one body or assembly. Arrows show assumed force directions, not magnitudes.')}</p><div className="kindin-fbd-grid mt-3" data-single={panels.length === 1 || undefined}>{panels.map(([name,shape,arrows],i)=>{
 const isCollar=key==='2025-2'; const forces:Arrow[]=isCollar?[[53,120,53,74,'A_y',37,70],[111,80,161,80,'C_x',168,66],weight('mg')]:arrows;
 return <figure key={name} className="kindin-fbd-panel"><svg viewBox={shape === 'door' ? '13 22 167 148' : '-5 -4 230 178'} className="kindin-fbd-svg" role="img" aria-label={name+': '+forces.map(f=>f[4]).join(', ')}><defs><marker id={marker+i} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="currentColor"/></marker></defs>
 {isCollar?<><line x1="53" y1="120" x2="166" y2="38" stroke="currentColor" strokeWidth="8"/><circle cx="110" cy="82" r="5" fill="var(--background)" stroke="currentColor"/></>:outline(shape)}
 {forces.map(([x,y,X,Y,label,lx,ly])=><g key={label+x+y}><line x1={x} y1={y} x2={X} y2={Y} stroke="currentColor" strokeWidth="2.3" markerEnd={'url(#'+marker+i+')'}/><SvgMathLabel x={lx} y={ly} latex={label} anchor="middle" width={label.length>6?98:50} fontSize={14}/></g>)}
 <SvgMathLabel x={110} y={155} latex={name} width={110} anchor="middle" fontSize={15}/></svg></figure>;})}</div></section>;
}
