import { useId } from 'react';
import { SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';
type Arrow=[string,string,number,number]; // path, math label and its centre
type Panel=[string,string,string[],Arrow[]];
const scenes:Record<string, Panel[]>={
'mm-uts1-2024-1':[['Rangka AD–CE–BE','Frame AD–CE–BE',['M85 30V125 M45 125H190 M85 62L190 125'],[['M85 30H47','A_x',47,14],['M47 62H83','P_1',48,46],['M190 125v32','P_2',212,147],['M45 125v-38','B_y',25,89],['M45 125h28','B_x',63,144]]],['Batang AD terpisah','Isolated member AD',['M103 30V128'],[['M103 30H65','A_x',65,14],['M65 65h38','P_1',65,51],['M103 65l38 26','T_{CE}',159,86],['M103 128v-28','D_y',82,102],['M103 128H75','D_x',75,145]]]],
'mm-uts1-2024-2':[['Tutup kaku yang diisolasi','Isolated rigid cap',['M55 77H190V91H55Z'],[['M122 27v47','P',142,36],['M70 137V94','N_a/2',56,151],['M174 137V94','N_a/2',181,151],['M122 133V94','N_c',123,149]]]],
'mm-uts1-2024-3':[['Poros terisolasi: torsi masuk dan keluar','Isolated shaft: input and output torque',['M64 66H176Q188 84 176 100H64Q52 85 64 66Z','M176 66Q165 85 176 100'],[['M67 111C36 111 35 56 62 54','T',35,39],['M179 55C207 56 208 110 179 113','T',205,128]]]],
'mm-uts2-2024-1':[['Elemen berotasi: s sepanjang las, n normal las','Rotated element: s along the seam, n normal to it',['M88 77L112 44L150 71L126 104Z'],[['M131 57l17-24','σ_s',162,26],['M138 89l23 16','σ_n',177,115],['M97 91l-17 25','σ_s',66,131],['M100 60L76 43','σ_n',62,32],['M138 84l11-16','τ',164,70],['M116 43l16 11','τ',104,24]]]],
'mm-uts2-2024-2':[['Potongan a-a dan gaya di ujung','Section a-a and the tip load',['M50 66l60 25v22l67 21-29 18'],[['M148 152v-55','F',159,88],['M50 66v38','V_z',53,122],['M48 83C21 88 21 53 39 49','M_x',23,108],['M64 51C84 42 92 77 73 80','T_y',100,54]]]],
'mm-uts1-2025-1':[['Batang sesudah celah tertutup','Rods after gap closure',['M45 65H119V100H45Z M122 73H190V92H122Z'],[['M17 82h27','F',24,60],['M218 82h-26','F',211,60],['M118 110H90','F',94,130],['M123 110h28','F',149,130]]]],
'mm-uts1-2025-2':[['Torsi luar dan reaksi jepit','Applied torques and clamp reaction',['M32 66H104V74H199V96H104V106H32Z M155 74V96'],[['M36 111C9 112 10 59 32 58','T_R',31,39],['M101 58C129 54 135 110 106 115','4',125,129],['M196 61C224 61 224 107 201 111','1.5',203,129]]]],
'mm-uts1-2025-3':[['Rel AB: gaya kontak pada rel','Rail AB: forces on the rail',['M26 84H210'],[['M26 86v35','0.75',28,141],['M86 83V45','1.5',85,27],['M119 83V45','1.5',122,27],['M172 84v36','6',172,139],['M210 83V45','3.75',209,27]]]],
'mm-uts2-2025-1':[['Potongan ujung bejana: gaya aksial dan momen','Vessel end cut: axial force and moments',['M70 59Q52 83 70 107H168Q187 84 168 59Z','M70 59Q88 84 70 107'],[['M71 84H34','N',29,66],['M168 84h39','pA_i',207,64],['M80 113Q48 135 45 105','M',36,140],['M165 52C195 45 202 109 172 116','T',189,133]]]],
'mm-uts2-2025-2':[['Braket: beban D menuju H dan reaksi penampang','Bracket: D-to-H load and section reactions',['M77 131V65H149L181 43','M149 129h-9'],[['M181 43l-23 61','P',189,82],['M77 131V97','N',57,98],['M77 131l-29 12','V_z',27,149],['M88 128Q113 150 115 120','M_z',118,152],['M89 107Q63 122 61 105','T_y',34,114]]]],
};
export default function MidtermFbd({spec}:SimulationRendererProps){
 const {t}=useLanguage();const key=useId().replace(/[^a-zA-Z0-9]/g,'');
 return <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,235px),1fr))',gap:'1rem'}}>
 {(scenes[String(spec?.data?.scene)]??[]).map(([id,en,lines,arrows],i)=><figure key={id} style={{margin:0,minWidth:0}}>
 <figcaption className="text-sm text-muted-foreground">{t(id,en)}</figcaption>
 <svg viewBox="0 0 242 172" role="img" aria-label={t(id,en)} style={{display:'block',width:'100%',maxHeight:'min(57vh,420px)'}}>
 <defs><marker id={key+i} viewBox="0 0 7 7" refX="6" refY="3.5" markerWidth="4.2" markerHeight="4.2" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="currentColor"/></marker></defs>
 {lines.map((d,j)=><path key={j} d={d} fill="none" stroke="var(--primary)" opacity=".7" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round"/>)}
 {arrows.map(([d,label,x,y],j)=><g key={j}><path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" markerEnd={'url(#'+key+i+')'}/><SvgMathLabel x={x} y={y} latex={label} width={44} height={24} anchor="middle" fontSize={12}/></g>)}
 </svg></figure>)}</div>
}
