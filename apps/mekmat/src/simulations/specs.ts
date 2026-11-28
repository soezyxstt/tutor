import type { SimulationSpec } from '@tutor/core';
export function materialLabSpecs(topic:string, lang:'id'|'en'):SimulationSpec[] {
 const t=(id:string,en:string)=>lang==='en'?en:id;
 const param=(key:string,label:string,unit:string,min:number,max:number,step:number,defaultValue:number)=>({key,label,unit,min,max,step,defaultValue});
 const beam=['statics','shear','bending','deflection'].includes(topic), mohr=['stress','transformation'].includes(topic);
 if (!beam && !mohr && !['axial','strain','torsion','combined'].includes(topic)) return [];
 const type=beam?'beam':mohr?'mohr':'shaft';
 return [{id:'mekmat-'+topic+'-lab',type:'mekmat-'+type,playback:false,
 title:beam?t('Balok: beban, gaya dalam, dan lendutan','Beam: load, internal forces and deflection'):mohr?t('Bidang potong dan lingkaran Mohr','Cut orientation and Mohr’s circle'):t('Tegangan pada penampang poros','Stress on a shaft cross-section'),
 caption:beam?t('Model ilustratif: balok bertumpu sederhana, panjang 4 m; EI = 1 600 kN·m².','Illustrative simply supported beam: span 4 m; EI = 1,600 kN·m².'):mohr?t('Sudut θ diukur dari sumbu x ke normal bidang, berlawanan arah jarum jam.','Angle θ is measured counterclockwise from x to the plane normal.'):t('Poros pejal elastis, jauh dari ujung. Beban aksial positif berarti tarik.','Solid elastic shaft away from its ends. A positive axial force denotes tension.'),
 params:beam?[param('P',t('Beban ke bawah','Downward load'),'kN',1,24,1,12),param('a',t('Posisi beban','Load position'),'m',.25,3.75,.05,1.5),param('x',t('Lokasi penampang','Section location'),'m',0,4,.05,2)]:mohr?[param('sx','σx','MPa',-100,100,5,60),param('sy','σy','MPa',-100,100,5,-20),param('txy','τxy','MPa',-75,75,5,30),param('theta',t('Orientasi normal θ','Normal orientation θ'),'°',-90,90,1,25)]:[param('P',t('Gaya aksial','Axial force'),'kN',-60,60,2,20),param('T',t('Torsi','Torque'),'N·m',-500,500,10,250),param('d',t('Diameter','Diameter'),'mm',20,80,2,40),param('rho',t('Posisi radial r/R','Radial position r/R'),'',0,1,.05,.75)]}];
}
