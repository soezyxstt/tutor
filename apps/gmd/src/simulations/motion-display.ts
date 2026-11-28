import { absorberResponse, forcedResponse, symmetricModes } from '../lib/models';
import type { Scene } from './scenes';

export interface MotionEnvelope {
  q: number;
  q2: number;
  base: number;
  singular: boolean;
}

/** Peak coefficients share one harmonic phase for a mode or an undamped absorber. */
export function motionEnvelope(scene: Scene, mode = 1): MotionEnvelope {
  if (scene.motion === 'modal' && scene.mass2 && scene.stiffness2) {
    const vector = symmetricModes(scene.mass2, scene.stiffness2)[Math.round(mode) - 1]?.vector ?? [0, 0];
    return { q: scene.amplitude * vector[0], q2: scene.amplitude * vector[1], base: 0, singular: false };
  }
  if (scene.motion === 'absorber') {
    const response = absorberResponse(scene.model.mass, scene.model.stiffness, scene.values.ma, scene.values.ka, scene.model.force ?? 0, scene.model.omega ?? 0, 0);
    return { q: response.amplitudes[0], q2: response.amplitudes[1], base: 0, singular: response.singular };
  }
  if (scene.motion === 'forced' || scene.motion === 'base') {
    const response = forcedResponse(scene.model, 0);
    return { q: response.amplitude, q2: 0, base: scene.model.base ?? 0, singular: response.singular };
  }
  return { q: scene.amplitude, q2: 0, base: 0, singular: false };
}

/** Lengths below are coordinates in the drawing's 300 × 190 reference frame. */
export function motionExtent(scene: Scene, envelope: MotionEnvelope): number {
  const { q, q2, base } = envelope, v = scene.values;
  switch (scene.geometry) {
    case 'beam': return 231 * Math.max(v.pivot ?? 0, 1 - (v.pivot ?? 0)) * Math.abs(q);
    case 'pendulum': return 125 * Math.abs(q);
    case 'disk': return 42 * Math.abs(q);
    case 'vertical-beam': return 105 * Math.abs(q);
    case 'bellcrank': return Math.max(102, 102 * v.l2 / v.l1) * Math.abs(q);
    case 'rack': return 77.5 / v.l * Math.abs(q);
    case 'incline': return 23 / v.r * Math.max(2 * Math.abs(q), Math.abs(q2));
    case 'torsion': return 40 * Math.max(Math.abs(q), Math.abs(q2));
    case 'pulley': return 35 / (2 * (v.r || .1)) * Math.abs(q);
    case 'rolling-pendulum': return Math.max(Math.abs(108 / v.L * q), Math.abs(108 / v.L * q - 108 * q2));
    case 'rotor-slide': return Math.max(Math.abs(33 / v.R * q), Math.abs(33 * q2));
    case 'free-beam': return Math.max(Math.abs(230 / (3 * v.l) * q), Math.abs(230 / (3 * v.l) * q + 230 * q2));
    case 'absorber': return 200 * Math.max(Math.abs(q), Math.abs(q2), Math.abs(q2 - q));
    default: return 200 * Math.max(Math.abs(q), Math.abs(q2), Math.abs(base));
  }
}

/**
 * One dimensionless gain multiplies every displacement and vibration angle.
 * It never depends on time. Free-response sliders retain a fixed scale, and
 * both modes use the same scale. Steady-response gain is selected only when
 * the parameters change; its visible label makes that change explicit.
 */
export function motionDisplay(scene: Scene, mode = 1, amplitudeMax = scene.amplitude) {
  const envelope = motionEnvelope(scene, mode);
  let extent: number;
  if (scene.motion === 'modal') {
    extent = Math.max(motionExtent(scene, motionEnvelope(scene, 1)), motionExtent(scene, motionEnvelope(scene, 2)));
  } else if (['free', 'coulomb'].includes(scene.motion)) {
    extent = motionExtent(scene, { q: Math.max(0, amplitudeMax), q2: 0, base: 0, singular: false });
  } else {
    extent = motionExtent(scene, envelope);
  }
  const target = scene.geometry === 'pulley' ? 14 : scene.geometry === 'torsion' || scene.geometry === 'disk' ? 14 : 24;
  const gain = Number.isFinite(extent) && extent > 0 ? target / extent : 1;
  return { gain, envelope, extent, displayedExtent: extent * gain };
}
