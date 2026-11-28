export type Point3 = [number, number, number];
export type ThermalSpatialKind = 'sphere' | 'wire' | 'brick';

export function sphereGeneration(radius: number, generation: number, conductivity: number, surface: number, r: number) {
  const position = Math.min(radius, Math.max(0, r));
  return {
    temperature: surface + generation * (radius * radius - position * position) / (6 * conductivity),
    maximum: surface + generation * radius * radius / (6 * conductivity),
    flux: generation * position / 3,
    totalHeat: generation * 4 * Math.PI * radius ** 3 / 3,
  };
}

export interface WireInputs {
  innerRadius: number;
  thickness: number;
  length: number;
  power: number;
  conductivity: number;
  convection: number;
  ambient: number;
}

export function insulatedWire(input: WireInputs, radius = input.innerRadius) {
  const { innerRadius, thickness, length, power, conductivity, convection, ambient } = input;
  const outerRadius = innerRadius + thickness;
  const conductionResistance = Math.log(outerRadius / innerRadius) / (2 * Math.PI * conductivity * length);
  const convectionResistance = 1 / (2 * Math.PI * outerRadius * length * convection);
  const outerTemperature = ambient + power * convectionResistance;
  const interfaceTemperature = outerTemperature + power * conductionResistance;
  const r = Math.min(outerRadius, Math.max(innerRadius, radius));
  return {
    outerRadius, conductionResistance, convectionResistance,
    outerTemperature, interfaceTemperature,
    temperature: outerTemperature + power * Math.log(outerRadius / r) / (2 * Math.PI * conductivity * length),
    flux: power / (2 * Math.PI * r * length),
    criticalRadius: conductivity / convection,
  };
}

export interface BrickInputs {
  halfLengths: Point3;
  conductivity: number;
  density: number;
  heatCapacity: number;
  convection: number;
  initial: number;
  ambient: number;
}

interface WallSpectrum {
  length: number;
  biot: number;
  roots: Float64Array;
  coefficients: Float64Array;
}

export function planeWallSpectrum(length: number, conductivity: number, convection: number, terms = 80): WallSpectrum {
  const biot = convection * length / conductivity;
  const roots = new Float64Array(terms);
  const coefficients = new Float64Array(terms);
  for (let n = 0; n < terms; n += 1) {
    let low = n * Math.PI;
    let high = low + Math.PI / 2 - 1e-10;
    for (let iteration = 0; iteration < 55; iteration += 1) {
      const middle = (low + high) / 2;
      if (middle * Math.tan(middle) > biot) high = middle;
      else low = middle;
    }
    const root = (low + high) / 2;
    roots[n] = root;
    coefficients[n] = 4 * Math.sin(root) / (2 * root + Math.sin(2 * root));
  }
  return { length, biot, roots, coefficients };
}

export function prepareBrick(input: BrickInputs, terms = 80) {
  const alpha = input.conductivity / (input.density * input.heatCapacity);
  const spectra = input.halfLengths.map(length => planeWallSpectrum(length, input.conductivity, input.convection, terms));
  return {
    input, alpha, spectra,
    at(time: number) {
      const elapsed = Math.max(0, time);
      const factors = spectra.map(spectrum => {
        const fourier = alpha * elapsed / spectrum.length ** 2;
        const weights = spectrum.coefficients.map((coefficient, n) => coefficient * Math.exp(-(spectrum.roots[n] ** 2) * fourier));
        const cache = new Map<number, number>();
        return (coordinate: number) => {
          if (elapsed === 0) return 1;
          const normalized = Math.min(1, Math.abs(coordinate) / spectrum.length);
          const cached = cache.get(normalized);
          if (cached !== undefined) return cached;
          let ratio = 0;
          for (let n = 0; n < weights.length; n += 1) ratio += weights[n] * Math.cos(spectrum.roots[n] * normalized);
          cache.set(normalized, ratio);
          return ratio;
        };
      });
      const temperature = ([x, y, z]: Point3) => input.ambient + (input.initial - input.ambient) * factors[0](x) * factors[1](y) * factors[2](z);
      return {
        temperature,
        center: temperature([0, 0, 0]),
        corner: temperature(input.halfLengths),
        fourier: input.halfLengths.map(length => alpha * elapsed / length ** 2),
        biot: spectra.map(spectrum => spectrum.biot),
      };
    },
  };
}

export const BRICK_EXAM_INPUTS: BrickInputs = {
  halfLengths: [0.03, 0.05, 0.10], conductivity: 1.9, density: 2400,
  heatCapacity: 1130, convection: 80, initial: 30, ambient: 1200,
};

export const WIRE_EXAM_INPUTS: WireInputs = {
  innerRadius: 0.001, thickness: 0.001, length: 11, power: 80,
  conductivity: 0.15, convection: 24, ambient: 30,
};

export const THERMAL_PALETTE = ['#233a85', '#227caf', '#25b5b5', '#e9ba55', '#ed683b'];

function rgb(hex: string) {
  return [1, 3, 5].map(offset => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255);
}
const palette = THERMAL_PALETTE.map(rgb);

export function thermalColor(temperature: number, minimum: number, maximum: number): Point3 {
  const index = Math.min(1, Math.max(0, (temperature - minimum) / (maximum - minimum))) * (palette.length - 1);
  const low = Math.min(palette.length - 2, Math.floor(index));
  const mix = index - low;
  return palette[low].map((component, channel) => component + (palette[low + 1][channel] - component) * mix) as Point3;
}

export function advanceBrickTime(time: number, elapsedSeconds: number, end = 3600) {
  return Math.min(end, Math.max(0, time) + Math.max(0, elapsedSeconds) * 60);
}
