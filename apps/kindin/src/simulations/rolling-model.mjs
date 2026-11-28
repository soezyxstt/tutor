// MS2105 Midterm II 2024, problem 3. SI, +x right, +rotation CCW.
// P acts through the axle. Static friction has equal/opposite signs at contact.
export const stopTime = 1.2;
export const radius = 0.2;
export const wheelRadius = 0.042; // display geometry only
export function rollingState(rawTime) {
  const t = Math.max(0, Math.min(stopTime, Number.isFinite(rawTime) ? rawTime : 0));
  const m = 9, M = 3, P = 15, I = 0.5 * m * radius ** 2;
  const f = (P / m) / (1 / M + 1 / m + radius ** 2 / I);
  const aA = (P - f) / m, aB = f / M, alpha = -f * radius / I;
  const vA = aA * t, vB = aB * t, omega = alpha * t;
  // Follow the material point that is at the bottom at this instant. Its
  // worldline curves upward, unlike the geometric contact locus along the deck.
  const aContactX = aA + radius * alpha, aContactY = radius * omega ** 2;
  return { t, xA: aA * t ** 2 / 2, xB: aB * t ** 2 / 2, angle: alpha * t ** 2 / 2,
    aA, aB, alpha, vA, vB, omega, vContact: vA + radius * omega, aContactX, aContactY, f };
}
