import {
  BRICK_EXAM_INPUTS, WIRE_EXAM_INPUTS, insulatedWire, prepareBrick, sphereGeneration,
  type Point3, type ThermalSpatialKind,
} from './spatial-models';

export interface ThermalFieldFrame {
  version: number;
  time: number;
  temperature: (point: Point3) => number | undefined;
  profile: Float64Array;
  probePoint: Point3;
  probeCoordinate: number;
  values: number[];
}

export interface ThermalField {
  kind: ThermalSpatialKind;
  /** Fixed surface boundary for the analytic generating-sphere model. */
  surfaceTemperature?: number;
  scale: number;
  outerRadius: number;
  innerRadius: number;
  halfLengths: Point3;
  temperatureRange: [number, number];
  coordinateRange: [number, number];
  coordinateTex: string;
  valueTex: string[];
  valueUnits: string[];
  sample: (time: number, probe: number) => Omit<ThermalFieldFrame, 'version'>;
}

function profile(temperature: (point: Point3) => number | undefined, point: (fraction: number) => Point3) {
  return Float64Array.from({ length: 81 }, (_, i) => temperature(point(i / 80)) ?? Number.NaN);
}

function sourceNumber(data: Record<string, string | number | number[]>, key: string, fallback: number): number {
  const value = data[key];
  if (value === undefined) return fallback;
  if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error('Invalid thermal source value: ' + key);
  return value;
}

export function createThermalField(
  kind: ThermalSpatialKind,
  params: Record<string, number>,
  data: Record<string, string | number | number[]> = {},
): ThermalField {
  if (kind === 'sphere') {
    const radius = sourceNumber(data, 'radius', 0.05);
    const generation = params.generation ?? sourceNumber(data, 'generation', 100000);
    const conductivity = params.conductivity ?? sourceNumber(data, 'conductivity', 10);
    const surfaceTemperature = sourceNumber(data, 'surfaceTemperature', 20);
    const temperatureMin = sourceNumber(data, 'temperatureMin', surfaceTemperature);
    const temperatureMax = sourceNumber(data, 'temperatureMax', surfaceTemperature + 25);
    if (!(radius > 0 && conductivity > 0 && generation >= 0 && temperatureMax > temperatureMin)
      || !Number.isFinite(generation) || !Number.isFinite(conductivity)) {
      throw new Error('Invalid generating-sphere geometry, properties, or color range');
    }
    const state = (r: number) => sphereGeneration(radius, generation, conductivity, surfaceTemperature, r);
    const temperature = ([x, y, z]: Point3) => state(Math.hypot(x, y, z)).temperature;
    const point = (fraction: number): Point3 => [radius * fraction, 0, 0];
    return {
      kind, surfaceTemperature, scale: 1.2 / radius, outerRadius: radius, innerRadius: 0, halfLengths: [radius, radius, radius],
      temperatureRange: [temperatureMin, temperatureMax], coordinateRange: [0, radius * 1000], coordinateTex: 'r\\;(\\mathrm{mm})',
      valueTex: ['T(r)', 'T_{\\max}', '\\dot Q', 'q^{\\prime\\prime}(r)'], valueUnits: ['°C', '°C', 'W', 'W/m²'],
      sample(time, probe) {
        const probePoint = point(probe / 100);
        const s = state(probePoint[0]);
        return { time, temperature, profile: profile(temperature, point), probePoint, probeCoordinate: probePoint[0] * 1000,
          values: [s.temperature, s.maximum, s.totalHeat, s.flux] };
      },
    };
  }
  if (kind === 'wire') {
    const input = { ...WIRE_EXAM_INPUTS, thickness: (params.thickness ?? 1) / 1000 };
    const base = insulatedWire(input);
    const temperature = ([x, , z]: Point3) => {
      const r = Math.hypot(x, z);
      return r < input.innerRadius * (1 - 1e-6) ? undefined : insulatedWire(input, r).temperature;
    };
    const point = (fraction: number): Point3 => [input.innerRadius + input.thickness * fraction, 0, 0];
    return {
      kind, scale: 1.18 / base.outerRadius, outerRadius: base.outerRadius, innerRadius: input.innerRadius,
      halfLengths: [base.outerRadius, base.outerRadius * 1.2, base.outerRadius],
      temperatureRange: [30, 85], coordinateRange: [input.innerRadius * 1000, base.outerRadius * 1000], coordinateTex: 'r\\;(\\mathrm{mm})',
      valueTex: ['T(r)', 'T_i', 'T_o', '\\dot Q'], valueUnits: ['°C', '°C', '°C', 'W'],
      sample(time, probe) {
        const probePoint = point(probe / 100);
        return { time, temperature, profile: profile(temperature, point), probePoint, probeCoordinate: probePoint[0] * 1000,
          values: [temperature(probePoint)!, base.interfaceTemperature, base.outerTemperature, input.power] };
      },
    };
  }
  const input = { ...BRICK_EXAM_INPUTS, convection: params.convection ?? 80 };
  const solver = prepareBrick(input);
  const point = (fraction: number): Point3 => [input.halfLengths[0] * fraction, 0, 0];
  return {
    kind, scale: 15, outerRadius: 0, innerRadius: 0, halfLengths: input.halfLengths,
    temperatureRange: [input.initial, input.ambient], coordinateRange: [0, input.halfLengths[0] * 1000], coordinateTex: 'x\\;(\\mathrm{mm}),\\ y=z=0',
    valueTex: ['T(x,0,0)', 'T_{\\mathrm{pusat}}', 'T_{\\mathrm{sudut}}', 't'], valueUnits: ['°C', '°C', '°C', 's'],
    sample(time, probe) {
      const state = solver.at(time);
      const probePoint = point(probe / 100);
      return { time, temperature: state.temperature, profile: profile(state.temperature, point), probePoint,
        probeCoordinate: probePoint[0] * 1000, values: [state.temperature(probePoint), state.center, state.corner, time] };
    },
  };
}
