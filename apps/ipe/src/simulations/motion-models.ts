export const positiveModulo = (value: number, period: number) => ((value % period) + period) % period;

export function rotorAngle(initialDegrees: number, speedDegrees: number, time: number) {
  return positiveModulo(initialDegrees + speedDegrees * time, 360);
}

export function strokePosition(initial: number, range: number, frequency: number, time: number) {
  if (!(range > 0)) return 0;
  const phase = Math.asin(Math.max(-1, Math.min(1, initial / range)));
  return range * Math.sin(2 * Math.PI * frequency * time + phase);
}

export function harmonicState(frequency: number, gain: number, phaseRadians: number, time: number) {
  if (frequency === 0) return { input: 1, output: gain };
  const phase = 2 * Math.PI * frequency * time;
  return { input: Math.sin(phase), output: gain * Math.sin(phase + phaseRadians) };
}

export type FlowNode = { x: number; radius: number };
export function flowProfile(beta: number, jetBeta: number, venturi: boolean): FlowNode[] {
  const xs = venturi ? [0, .28, .5, .59, .81, 1] : [0, .28, .48, .52, .66, .91, 1];
  const radii = venturi ? [1, 1, beta, beta, 1, 1] : [1, 1, beta, beta, jetBeta, 1, 1];
  return xs.map((x, i) => ({ x, radius: radii[i] }));
}
const volumeBetween = (left: FlowNode, right: FlowNode) =>
  (right.x - left.x) * (left.radius ** 2 + left.radius * right.radius + right.radius ** 2) / 3;

export const flowAreaIntegral = (nodes: FlowNode[]) =>
  nodes.slice(1).reduce((sum, right, i) => sum + volumeBetween(nodes[i], right), 0);

export function flowPointAtVolume(nodes: FlowNode[], volume: number): FlowNode {
  let remaining = Math.max(0, Math.min(flowAreaIntegral(nodes), volume));
  for (let i = 1; i < nodes.length; i++) {
    const left = nodes[i - 1], right = nodes[i], segmentVolume = volumeBetween(left, right);
    if (remaining > segmentVolume && i < nodes.length - 1) { remaining -= segmentVolume; continue; }
    const width = right.x - left.x, r = left.radius, dr = right.radius - r;
    let low = 0, high = 1;
    for (let j = 0; j < 35; j++) {
      const u = (low + high) / 2;
      const integral = width * (r * r * u + r * dr * u * u + dr * dr * u ** 3 / 3);
      if (integral < remaining) low = u; else high = u;
    }
    const u = (low + high) / 2;
    return { x: left.x + width * u, radius: r + dr * u };
  }
  return nodes[nodes.length - 1];
}

/** The schematic length is four pipe diameters; volume coordinates enforce Q=A(x)v(x). */
export function flowParticles(nodes: FlowNode[], diameter: number, upstreamVelocity: number, time: number, count = 7) {
  const volume = flowAreaIntegral(nodes), shift = upstreamVelocity * time / (4 * diameter);
  return Array.from({ length: count }, (_, i) => flowPointAtVolume(nodes, positiveModulo((i + .25) / count * volume + shift, volume)));
}

export function ultrasonicPulse(roundTrip: number, time: number) {
  if (!(roundTrip > 0)) return { depthFraction: 0, returning: false };
  const progress = Math.max(0, Math.min(1, time / roundTrip));
  return { depthFraction: 1 - Math.abs(2 * progress - 1), returning: progress >= .5 };
}
