export const STEFAN_BOLTZMANN = 5.670374419e-8;
export const SPHERE_RADIUS = 0.01;
export const SOLID_DENSITY = 7800;
export const SOLID_HEAT_CAPACITY = 500;
export const PLAYBACK_SCALE = 60;
export const TRANSIENT_END = 1800;

export function wallState(k: number, length: number, deltaT: number, fraction = 0) {
  return { flux: k * deltaT / length, temperature: 20 + deltaT * (1 - fraction), gradient: -deltaT / length };
}

export function lumpedState(h: number, k: number, initial: number, ambient: number, time: number) {
  const characteristicLength = SPHERE_RADIUS / 3;
  const tau = SOLID_DENSITY * SOLID_HEAT_CAPACITY * characteristicLength / h;
  const biot = h * characteristicLength / k;
  const ratio = Math.exp(-Math.max(0, time) / tau);
  return { tau, biot, ratio, temperature: ambient + (initial - ambient) * ratio, valid: biot < 0.1 };
}

export function plateFlux(firstKelvin: number, secondKelvin: number, emissivity: number) {
  return STEFAN_BOLTZMANN * (firstKelvin ** 4 - secondKelvin ** 4) / (2 / emissivity - 1);
}

export function advanceThermalTime(time: number, elapsedSeconds: number) {
  return Math.min(TRANSIENT_END, Math.max(0, time) + Math.max(0, elapsedSeconds) * PLAYBACK_SCALE);
}
