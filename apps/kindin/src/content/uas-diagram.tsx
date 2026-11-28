import { useId } from 'react';
import { SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';

// The neutral outline identifies the isolated body; solid arrows are actual loads,
// dashed arrows are kinematics or momentum, never additional external forces.
export default function UasDiagram({spec}:SimulationRendererProps) {
 const n=Number(spec?.data?.n), uid=useId().replace(/:/g,''), {t}=useLanguage();
 const body='var(--muted-foreground)', ink='var(--foreground)', accent='var(--primary)';
 const L=(x:number,y:number,X:number,Y:number,wide=4)=><line x1={x} y1={y} x2={X} y2={Y} stroke={body} strokeWidth={wide} strokeLinecap="round"/>;
 const C=(x:number,y:number,r:number)=><circle cx={x} cy={y} r={r} fill="none" stroke={body} strokeWidth={4}/>;
 const T=(x:number,y:number,latex:string)=><SvgMathLabel x={x} y={y} latex={latex} width={80} fontSize={13}/>;
 const A=(x:number,y:number,X:number,Y:number,label:string,lx:number,ly:number,kin=false)=><g><line x1={x} y1={y} x2={X} y2={Y} stroke={kin?accent:ink} strokeDasharray={kin?'5 3':undefined} strokeWidth={2} markerEnd={'url(#'+uid+(kin?'k':'f')+')'}/>{T(lx,ly,label)}</g>;
 const M=(x:number,y:number,label:string,kin=false)=><g><path d={'M '+(x+18)+' '+(y+7)+' A 19 19 0 1 0 '+(x-16)+' '+(y+11)} fill="none" stroke={kin?accent:ink} strokeDasharray={kin?'5 3':undefined} strokeWidth="2" markerEnd={'url(#'+uid+(kin?'k':'f')+')'}/>{T(x-8,y-26,label)}</g>;
 const pin=(x:number,y:number,label:string)=><>{C(x,y,4)}{T(x-18,y+14,label)}</>;
 const W=(x:number,y:number)=><>{A(x,y,x,y+46,'mg',x+5,y+35)}</>;
 const X=(x:number,y:number,l:string)=><>{A(x,y,x+42,y,l,x+18,y-10)}</>;
 const Y=(x:number,y:number,l:string)=><>{A(x,y,x,y-42,l,x+6,y-36)}</>;
 const G=(x:number,y:number)=><><circle cx={x} cy={y} r={3} fill={ink}/>{T(x+4,y-12,'G')}</>;
 let scene;
 if(n===1) scene=<>{L(40,134,235,134,2)}{C(126,90,44)}{W(126,90)}{A(133,134,133,99,'N',140,119)}{A(126,90,195,90,'v_B',180,76,true)}{T(104,145,'A')}{T(109,77,'B')}{T(220,100,'v_A=0')}</>;
 else if(n===2||n===4)scene=<>{L(65,115,199,52,7)}{pin(65,115,'A')}{pin(199,52,'B')}{W(132,83)}{A(64,115,33,90,'R_A',19,73)}{A(199,52,227,26,'R_B',234,22)}{n===2?A(65,115,87,64,'v_A',75,48,true):A(65,115,22,115,'a_A',21,131,true)}{A(199,52,n===2?241:155,n===2?88:53,n===2?'v_B':'a_B',n===2?238:134,n===2?99:44,true)}</>;
 else if(n===3||n===5)scene=<>{n===5?<rect x="90" y="40" width="78" height="104" fill="none" stroke={body} strokeWidth="3"/>:<path d="M90 144 Q68 99 124 51 Q186 22 193 65 Q199 111 90 144Z" fill="none" stroke={body} strokeWidth="3"/>}{pin(90,144,n===5?'A':'O')}{X(90,144,'R_x')}{Y(90,144,'R_y')}{G(129,92)}{W(129,92)}{n===3?<>{T(158,57,'A')}{A(164,61,102,130,'a_n',149,119,true)}</>:<>{A(129,92,102,129,'ma_n',148,123,true)}{A(129,92,94,65,'ma_t',45,54,true)}{T(198,57,'I_G\\alpha')}</>}</>;
 else if(n===6)scene=<>{L(54,94,208,94,7)}{pin(54,94,'P')}{X(54,94,'P_x')}{Y(54,94,'P_y')}{W(131,94)}{M(78,76,'M')}{G(131,94)}{A(139,90,199,90,'ma_x',171,81,true)}{A(132,87,132,39,'ma_y',138,45,true)}{T(220,96,'I_G\\alpha')}</>;
 else if(n===7)scene=<>{L(36,99,250,152,2)}{C(138,97,26)}{W(138,97)}{A(131,122,142,76,'N',152,72)}{A(131,122,78,109,'f_s',51,96)}{A(146,92,203,106,'v_G',196,91,true)}</>;
 else if(n===8)scene=<>{C(96,62,39)}{C(96,62,14)}{pin(96,62,'O')}{A(82,62,82,104,'T',45,92)}{L(82,106,82,122,1)}<rect x="69" y="121" width="26" height="20" fill="none" stroke={body}/>{A(83,121,83,106,'T',99,109)}{A(82,139,82,164,'mg',99,154)}{T(152,43,'H_{O,1}')}{A(201,72,235,72,'\\Delta t',194,59,true)}{T(162,110,'H_{O,2}=0')}</>;
 else if(n===9)scene=<>{L(133,38,133,141,8)}{pin(133,38,'A')}{X(133,38,'A_x')}{Y(133,38,'A_y')}{W(133,89)}{A(203,111,133,111,'P',180,102)}{T(98,150,'B')}</>;
 else if(n===10)scene=<>{C(137,63,13)}{W(137,63)}{A(197,39,197,130,'+q',205,85,true)}{T(71,62,'q=0')}</>;
 else if(n===11)scene=<>{L(66,52,216,139,8)}{L(58,26,58,141,2)}{L(216,20,216,136,2)}{pin(66,52,'A')}{pin(216,139,'B')}{X(66,52,'A_x')}{A(216,139,216,84,'T',226,98)}{G(141,95)}{W(141,95)}{A(67,58,67,115,'a_A',73,117,true)}{A(219,140,259,140,'a_B',240,124,true)}</>;
 else scene=<>{C(94,83,40)}{C(94,83,23)}{pin(94,83,'O')}{L(154,23,154,143,6)}{pin(154,143,'A')}{A(201,23,155,23,'P',180,14)}{A(132,83,101,83,'N',101,67)}{A(134,84,134,119,'f_k',109,125)}{A(70,84,70,122,'T',45,105)}{A(155,82,194,82,'N',181,69)}{A(155,82,155,46,'f_k',165,47)}{L(70,124,70,134,1)}<rect x="58" y="134" width="24" height="14" stroke={body} fill="none"/>{A(70,148,70,165,'mg',82,155)}{A(58,135,58,116,'T',35,120)}</>;

 // Read separately from left to right, exactly as the FBD → kinetic balance.
 if(n===5) scene=<>
   <rect x="44" y="54" width="54" height="72" fill="none" stroke={body} strokeWidth="3"/>
   {pin(44,126,'A')}{X(44,126,'A_x')}{Y(44,126,'A_y')}{G(71,90)}{W(71,90)}
   <rect x="178" y="54" width="54" height="72" fill="none" stroke={body} strokeWidth="3"/>
   {pin(178,126,'A')}{G(205,90)}{A(205,90,183,119,'ma_n',193,128,true)}
   {A(205,90,174,67,'ma_t',143,56,true)}{M(252,91,'I_G\\alpha',true)}{T(30,18,'\\mathrm{FBD}')}{T(185,18,'\\mathrm{KD}')}
 </>;
 if(n===6) scene=<>
   {L(24,96,120,96,6)}{pin(24,96,'P')}{X(24,96,'P_x')}{Y(24,96,'P_y')}{G(72,96)}
   {A(72,96,72,140,'W',77,137)}{M(77,57,'M')}
   {L(155,96,258,96,6)}{pin(155,96,'P')}{G(206,96)}{A(206,96,253,96,'ma_x',239,113,true)}
   {A(206,96,206,44,'ma_y',210,46,true)}{M(249,58,'I_G\\alpha',true)}{T(22,16,'\\mathrm{FBD}')}{T(165,16,'\\mathrm{KD}')}
 </>;
 return <figure><svg viewBox="0 0 300 177" role="img" aria-label={spec?.caption} className="mx-auto block w-full max-w-lg"><defs>{['f','k'].map(k=><marker key={k} id={uid+k} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill={k==='k'?accent:ink}/></marker>)}</defs>{scene}</svg><figcaption className="text-xs text-muted-foreground">{t('Garis utuh: benda atau beban. Panah putus-putus: gerak, bukan gaya. Diagram tidak berskala.','Solid lines: body or load. Dashed arrows: motion, not force. Not to scale.')}</figcaption></figure>;
}
