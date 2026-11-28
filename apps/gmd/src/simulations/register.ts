import { registerSimulation } from '@tutor/core';
import { getScene } from './scenes';
import { forcedResponse, symmetricModes } from '../lib/models';

registerSimulation('gmd-mechanics',()=>import('./renderer'),(spec,params,state)=>{
  const scene=getScene(String(spec.data?.scene??'free'),spec.data);
  const model={...scene.model};
  if(params.ratio!==undefined)model.omega=params.ratio*Math.sqrt(model.stiffness/model.mass);
  if(params.zeta!==undefined)model.damping=2*params.zeta*Math.sqrt(model.mass*model.stiffness);
  if(scene.values.unbalance)model.force=scene.values.unbalance*(model.omega??0)**2*(scene.geometry==='beam'?(scene.values.L||1):1);
  return {
    scene:spec.data?.scene,geometry:scene.geometry,model,sourceValues:scene.values,
    illustrativeParameters:!!scene.sample,motion:scene.motion,
    coordinate:scene.angle?'theta (rad)':'x (m)',equations:scene.equation,
    modes:scene.mass2&&scene.stiffness2?symmetricModes(scene.mass2,scene.stiffness2):undefined,
    steadyResponse:['forced','base'].includes(scene.motion)?forcedResponse(model,0):undefined,
    initialAmplitude:params.amplitude??scene.amplitude,selectedMode:params.mode,chart:state.chart??'time',
  };
});
