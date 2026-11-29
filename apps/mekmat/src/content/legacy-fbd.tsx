import {useId} from 'react';
import {useLanguage,type SimulationRendererProps} from '@tutor/core';
export default function LegacyFbd({spec}:SimulationRendererProps){
 const {t}=useLanguage(), marker='mmlegacy'+useId().replace(/:/g,''), id=spec?.id??'';
 const arrow=(x:number,y:number,X:number,Y:number)=><line x1={x} y1={y} x2={X} y2={Y} stroke="currentColor" strokeWidth="2.4" markerEnd={'url(#'+marker+')'}/>;
 const label=(x:number,y:number,s:string)=><text x={x} y={y} textAnchor="middle" fill="currentColor" fontSize="12">{s}</text>;
 const pin=(x:number,y:number)=><circle cx={x} cy={y} r="4" fill="var(--card)" stroke="currentColor"/>;
 return <svg viewBox="0 0 370 180" style={{width:'100%',maxWidth:660,margin:'auto',display:'block'}} role="img" aria-label={spec?.title}>
 <defs><marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="currentColor"/></marker></defs>
 {id.includes('u1-2')?<><path d="M61 76H260V145" fill="none" stroke="currentColor" strokeWidth="6"/>{pin(61,76)}{pin(260,76)}{pin(260,145)}
 {arrow(61,140,61,84)}{label(40,123,'N₁')}{arrow(327,145,268,145)}{label(305,132,'N₂')}{arrow(160,21,160,69)}{label(200,35,'10 kN')}{arrow(260,75,300,75)}{arrow(260,75,260,31)}{label(311,81,'Bₓ')}{label(279,34,'Bᵧ')}{label(53,62,'A')}{label(151,95,'D')}{label(244,65,'B')}{label(245,154,'C')}{label(112,100,'120 mm')}{label(208,100,'120 mm')}{label(220,124,'120 mm')}</>:
 id.includes('u1-3')?<><circle cx="132" cy="83" r="56" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="225" cy="83" r="37" fill="none" stroke="currentColor" strokeWidth="2"/>
 {pin(132,83)}{pin(225,83)}{label(109,89,'A')}{label(241,89,'C')}<path d="M132 83H225" stroke="currentColor" strokeDasharray="3 4"/>{label(154,73,'75')}{label(205,73,'50')}{arrow(181,83,181,121)}{arrow(194,83,194,45)}{label(173,146,'Fₜ')}{label(201,30,'Fₜ')}{label(185,174,t('Tampak atas • jari-jari dalam mm','Top view • radii in mm'))}</>:
 <><rect x="52" y="53" width="64" height="64" fill="none" stroke="currentColor"/>{arrow(120,83,153,83)}{arrow(49,83,17,83)}{arrow(84,50,84,20)}{arrow(84,119,84,147)}{arrow(122,57,122,77)}{arrow(46,108,46,88)}{arrow(106,47,87,47)}{arrow(61,123,80,123)}{label(149,68,'33')}{label(138,109,'13')}{label(102,28,'σᵧ')}
 <g transform="rotate(40.24 270 85)"><rect x="247" y="62" width="46" height="46" fill="none" stroke="currentColor"/>{arrow(295,85,328,85)}{arrow(245,85,212,85)}{arrow(270,60,270,30)}{arrow(270,110,270,140)}</g>{label(326,124,'44')}{label(321,42,'17.64')}{label(185,168,t('Tegangan dalam MPa • kanan: bidang utama','Stress in MPa • right: principal planes'))}</>}
 </svg>;
}
