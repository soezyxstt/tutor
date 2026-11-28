import { registerSimulation } from '@tutor/core';
import { crankPoints, sliderCrank } from './crank-model';
import { rollingState } from './rolling-model.mjs';

registerSimulation('kindin-slider-crank', () => import('./crank'), (_spec, params, state) => ({
  model: 'Right-branch slider-crank; horizontal slider; constant input angular speed; SI units',
  angleRad: state.angle ?? 0, playback: state.playback ?? 'ping-pong',
  vectors: { velocity: state.showVelocity === true, acceleration: state.showAcceleration === true },
  points: crankPoints(Number(state.angle ?? 0), params.omega ?? 2),
  ...sliderCrank(Number(state.angle ?? 0), params.omega ?? 2),
}));
registerSimulation('kindin-rolling-carriage', () => import('./rolling-carriage'), () => ({
  model: 'Solid cylinder on moving carriage, no slip, +x right, +rotation CCW',
  endOfPush: rollingState(1.2),
}));
registerSimulation('kindin-window-linkage', () => import('./window-linkage'));
registerSimulation('kindin-uts1-fbd', () => import('../content/uts1-fbd'));
registerSimulation('kindin-uts2-fbd', () => import('../content/uts2-fbd'));
registerSimulation('kindin-uas-fbd', () => import('../content/uas-diagram'));
registerSimulation('kindin-legacy1-fbd', () => import('../content/legacy1-fbd'));
registerSimulation('kindin-legacy2-fbd', () => import('../content/legacy2-fbd'));
