export const PISTON_REFERENCE = {
  pressure: 100,
  temperature: 300,
  volume: 0.003,
  gasConstant: 0.287,
  heatCapacity: 0.7175,
  radius: 0.1,
};

export function polytropicPiston(ratio: number, exponent: number) {
  const reference = PISTON_REFERENCE;
  const volume = reference.volume * ratio;
  const pressure = reference.pressure * ratio ** (-exponent);
  const temperature = reference.temperature * ratio ** (1 - exponent);
  const mass = reference.pressure * reference.volume / (reference.gasConstant * reference.temperature);
  const logarithm = Math.log(ratio);
  const work = reference.pressure * reference.volume * (exponent === 1
    ? logarithm : Math.expm1((1 - exponent) * logarithm) / (1 - exponent));
  const internalEnergy = mass * reference.heatCapacity * (temperature - reference.temperature);
  const heat = internalEnergy + work;
  const area = Math.PI * reference.radius ** 2;
  return {
    volume, pressure, temperature, mass, work, internalEnergy, heat, area,
    height: volume / area,
    heatCapacityRatio: 1 + reference.gasConstant / reference.heatCapacity,
  };
}

export function pistonTemperatureColor(temperature: number): [number, number, number] {
  const ratio = Math.min(1, Math.max(0, (temperature - 150) / 750));
  const colors = [[0.15, 0.30, 0.61], [0.14, 0.64, 0.70], [0.91, 0.70, 0.31], [0.92, 0.36, 0.22]];
  const interval = ratio * (colors.length - 1);
  const low = Math.min(colors.length - 2, Math.floor(interval));
  return colors[low].map((value, channel) => value + (colors[low + 1][channel] - value) * (interval - low)) as [number, number, number];
}
