import { absorberResponse, forcedResponse, symmetricModes } from '../lib/models';
import type { Scene } from './scenes';
import { modelWithControls } from './state';

export interface FrequencyValue {
  gain: number;
  amplitude: number;
  phase: number;
}

export interface FrequencyPoint {
  ratio: number;
  omega: number;
  main: FrequencyValue;
  absorber?: FrequencyValue;
  singular: boolean;
}

export interface FrequencyFeature {
  ratio: number;
  kind: 'peak' | 'pole' | 'zero';
}

export function frequencyKind(scene: Scene) {
  if (scene.motion === 'absorber') return 'absorber';
  if (scene.values.measurement) return 'relative';
  if (scene.motion === 'base') return 'base';
  return scene.values.unbalance ? 'unbalance' : 'force';
}

export function frequencyPoint(scene: Scene, params: Record<string, number>, ratio: number): FrequencyPoint {
  const active = modelWithControls(scene, { ...params, ratio });
  const { mass, stiffness, damping, omega = 0 } = active.model;
  const kind = frequencyKind(scene);
  if (kind === 'absorber') {
    const { ma, ka } = active.values;
    const response = absorberResponse(mass, stiffness, ma, ka, stiffness, omega, 0);
    const scale = Math.abs(active.model.force ?? 0) / stiffness;
    const value = (signed: number): FrequencyValue => ({
      gain: Math.abs(signed),
      amplitude: Math.abs(signed) * scale,
      phase: response.singular || signed === 0 ? NaN : signed < 0 ? Math.PI : 0,
    });
    const atZero = Math.abs(ka - ma * omega ** 2) <= 32 * Number.EPSILON * Math.max(ka, ma * omega ** 2);
    return {
      ratio, omega, singular: response.singular,
      main: value(!response.singular && atZero ? 0 : response.amplitudes[0]),
      absorber: value(response.amplitudes[1]),
    };
  }

  // Unit excitation retains each source's normalization, including relative base motion and unbalance torque.
  const response = forcedResponse({
    mass, stiffness, damping, omega,
    force: kind === 'force' ? stiffness : kind === 'relative' || kind === 'unbalance' ? mass * omega ** 2 : 0,
    base: kind === 'base' ? 1 : 0,
  }, 0);
  const scale = kind === 'base' || kind === 'relative'
    ? Math.abs(active.model.base ?? 0)
    : kind === 'unbalance'
      ? Math.abs(active.values.unbalance * (scene.geometry === 'beam' ? active.values.L || 1 : 1) / mass)
      : Math.abs(active.model.force ?? 0) / stiffness;
  return {
    ratio, omega, singular: response.singular,
    main: {
      gain: response.amplitude,
      amplitude: response.amplitude * scale,
      phase: response.amplitude === 0 ? NaN : response.phase === 0 ? 0 : response.phase,
    },
  };
}

export function frequencyFeatures(scene: Scene, params: Record<string, number>): FrequencyFeature[] {
  const active = modelWithControls(scene, params);
  const { mass, stiffness, damping } = active.model;
  const kind = frequencyKind(scene);
  if (kind === 'absorber') {
    const { ma, ka } = active.values;
    const wn = Math.sqrt(stiffness / mass);
    return [
      ...symmetricModes([mass, 0, ma], [stiffness + ka, -ka, ka]).map(({ omega }) => ({
        ratio: omega / wn, kind: 'pole' as const,
      })),
      { ratio: Math.sqrt(ka / ma) / wn, kind: 'zero' as const },
    ].sort((a, b) => a.ratio - b.ratio);
  }
  const zeta = damping / (2 * Math.sqrt(mass * stiffness));
  if (zeta === 0) return [{ ratio: 1, kind: 'pole' }];
  if (kind === 'base') return [{ ratio: Math.sqrt(2 / (1 + Math.sqrt(1 + 8 * zeta ** 2))), kind: 'peak' }];
  if (zeta >= Math.SQRT1_2) return [];
  const forcePeak = Math.sqrt(1 - 2 * zeta ** 2);
  return [{ ratio: kind === 'force' ? forcePeak : 1 / forcePeak, kind: 'peak' }];
}

export function frequencySweep(scene: Scene, params: Record<string, number>, maxRatio = 4) {
  const active = modelWithControls(scene, params);
  const wn = Math.sqrt(active.model.stiffness / active.model.mass);
  const selected = frequencyPoint(scene, params, params.ratio ?? (active.model.omega ?? wn) / wn);
  const xMax = Math.max(maxRatio, selected.ratio, 1);
  const features = frequencyFeatures(scene, params).filter(({ ratio }) => ratio >= 0 && ratio <= xMax);
  const poles = features.filter(({ kind }) => kind === 'pole').map(({ ratio }) => ratio);
  const boundaries = [0, ...poles.filter(ratio => ratio > 0 && ratio < xMax), xMax];
  const ratios = new Set([0, xMax, selected.ratio, ...features.map(({ ratio }) => ratio)]);
  const spacing = xMax / 480;
  for (let section = 1; section < boundaries.length; section++) {
    const left = boundaries[section - 1], right = boundaries[section];
    const count = Math.ceil((right - left) / spacing);
    for (let i = 1; i < count; i++) ratios.add(left + (right - left) * i / count);
  }
  const zeta = active.model.damping / (2 * Math.sqrt(active.model.mass * active.model.stiffness));
  for (const { ratio, kind } of features) {
    if (kind !== 'peak') continue;
    for (const offset of [.0625, .125, .25, .5, 1, 2, 4, 8, 16]) {
      for (const sign of [-1, 1]) {
        const nearby = ratio + sign * zeta * offset;
        if (nearby > 0 && nearby < xMax) ratios.add(nearby);
      }
    }
  }
  const points = [...ratios].sort((a, b) => a - b).map(ratio => frequencyPoint(scene, params, ratio));
  const values = points.flatMap(point => [point.main.gain, point.absorber?.gain ?? 0]).filter(Number.isFinite);
  const yMax = Math.max(1, ...values) * 1.08;
  return { points, selected, features, poles, xMax, yMax };
}

export function frequencyGainMath(scene: Scene) {
  if (scene.values.measurement) return String.raw`Z/Y`;
  if (scene.motion === 'base') return String.raw`X/Y`;
  if (scene.geometry === 'rotors') return scene.values.twoRotors ? String.raw`MX/(2m_ue)` : String.raw`MX/(m_ue)`;
  if (scene.values.unbalance && scene.angle) return String.raw`I_O\Theta/(mr_1L)`;
  if (scene.angle) return String.raw`K_\theta\Theta/T_0`;
  if (scene.geometry === 'pulley') return String.raw`k_{eq}X/F_0`;
  return String.raw`kX/F_0`;
}
