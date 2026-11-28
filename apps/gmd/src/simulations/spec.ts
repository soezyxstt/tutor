import type { SimulationSpec, SimulationParamDef } from '@tutor/core';
import { getScene } from './scenes';

export function mechanicsSpec(id: string, scene: string, overrides: Partial<SimulationSpec> = {}): SimulationSpec {
  const s = getScene(scene, overrides.data);
  const forced = ['forced','base','absorber'].includes(s.motion);
  const wn = Math.sqrt(Math.max(0, s.model.stiffness / s.model.mass));
  const ratio = wn > 0 ? (s.model.omega ?? wn) / wn : 1;
  const params: SimulationParamDef[] = s.geometry==='trace'?[]:s.motion === 'modal'
    ? [{ key:'mode',label:'Mode',min:1,max:2,step:1,defaultValue:1 }]
    : forced ? [{key:'ratio',label:'Rasio frekuensi r',min:.1,max:Math.max(4,Math.ceil(ratio)),step:.01,defaultValue:ratio}]
    : [{key:'amplitude',label:s.angle?'Sudut awal':'Simpangan awal',unit:s.angle?'rad':'m',min:0,max:Math.max(scene.match(/^20/)?1e-6:.1,s.amplitude*2),step:s.amplitude<.005?.0001:.001,defaultValue:s.amplitude}];
  if(!scene.match(/^20/) && !['coulomb','vertical-free'].includes(scene) && s.motion!=='modal' && s.motion!=='absorber') params.push({key:'zeta',label:'Rasio redaman ζ',min:0,max:1.5,step:.01,defaultValue:s.model.damping/(2*Math.sqrt(s.model.mass*s.model.stiffness))});
  return {
    id,type:'gmd-mechanics',title:s.title[0],
    caption:s.sample?'Nilai contoh untuk eksplorasi; gambar mengikuti susunan sistem. Panah FBD menyatakan arah acuan, bukan besar gaya.':'Panah FBD menyatakan arah acuan. Grafik dan gerak memakai waktu yang sama; pembesaran gerak hanya untuk tampilan.',
    params,...overrides,data:{scene,...overrides.data},
  };
}
