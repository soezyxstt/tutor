import { absorberResponse, dryFrictionResponse, forcedResponse, freeResponse, modalResponse } from '../lib/models';
import type { State } from './drawing';
import type { Scene } from './scenes';

export function modelWithControls(scene:Scene,params:Record<string,number>):Scene{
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

