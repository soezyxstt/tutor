import { useId } from 'react';
import { SvgMathLabel, useLanguage } from '@tutor/core';

export default function LegacySliderFbd(){
 const marker=useId().replace(/[^a-zA-Z0-9]/g,'');
 const {t}=useLanguage();
 const arrow=(x:number,y:number,X:number,Y:number,latex:string,lx:number,ly:number)=><g><line x1={x} y1={y} x2={X} y2={Y} stroke="currentColor" strokeWidth="2" markerEnd={'url(#'+marker+')'}/><SvgMathLabel x={lx} y={ly} latex={latex} anchor="middle" width={55}/></g>;
 return <figure className="space-y-2"><svg className="w-full" viewBox="0 0 480 215" role="img" aria-label={t('Diagram terpisah: batang, torak, dan engkol.','Separate free bodies: connecting rod, piston, and crank.')}><defs><marker id={marker} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8Z" fill="currentColor"/></marker></defs>
 <path d="M43 94L160 133 M330 111L412 63" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round"/>
 <rect x="204" y="99" width="75" height="35" rx="4" fill="var(--muted)" stroke="currentColor"/>
 {arrow(43,94,88,94,'B_x',92,84)}{arrow(43,94,43,44,'B_y',38,34)}
 {arrow(160,133,188,133,'C_x',179,153)}{arrow(160,133,160,79,'C_y',159,70)}
 {arrow(100,113,100,162,'m_3g',115,170)}
 {arrow(230,115,192,115,'-C_x',196,104)}{arrow(230,116,230,153,'-C_y',221,163)}
 {arrow(246,116,246,66,'N',245,59)}{arrow(260,117,260,162,'m_4g',275,170)}
 {arrow(330,111,361,111,'A_x',375,119)}{arrow(330,111,330,65,'A_y',320,55)}
 {arrow(412,63,378,63,'-B_x',375,38)}{arrow(412,63,412,112,'-B_y',425,123)}
 <path d="M316 139A23 23 0 0 0 353 137" stroke="currentColor" strokeWidth="2" fill="none" markerEnd={'url(#'+marker+')'}/><SvgMathLabel x={336} y={159} latex="T_2" anchor="middle" width={48}/>
 <text x="100" y="197" textAnchor="middle" fill="currentColor" fontSize="14">{t('Batang','Connecting rod')}</text>
 <text x="245" y="197" textAnchor="middle" fill="currentColor" fontSize="14">{t('Torak','Piston')}</text>
 <text x="370" y="197" textAnchor="middle" fill="currentColor" fontSize="14">{t('Engkol','Crank')}</text>
 </svg><figcaption className="text-sm text-muted-foreground">{t('Pose ilustratif; panah adalah arah positif percobaan, bukan arah hasil hitung.','Illustrative pose; arrows indicate trial sign directions, not computed directions.')}</figcaption></figure>;
}
