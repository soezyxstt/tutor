type Point2 = { x: number; y: number };
type PlotBounds = { left: number; right: number; top: number; bottom: number };

/** Letterbox the narrower axis rather than stretching angles or circles. */
export function simulationViewport(width: number, height: number, xDomain: readonly number[], yDomain: readonly number[], axisScale: "equal" | "independent" = "equal") {
  const padding = { left: width < 360 ? 42 : 49, right: 28, top: 17, bottom: 30 };
  const availableWidth = width - padding.left - padding.right;
  const availableHeight = height - padding.top - padding.bottom;
  const dx = xDomain[1] - xDomain[0], dy = yDomain[1] - yDomain[0];
  if (availableWidth <= 0 || availableHeight <= 0 || !Number.isFinite(dx) || !Number.isFinite(dy) || dx <= 0 || dy <= 0) return null;
  const naturalX = availableWidth / dx, naturalY = availableHeight / dy;
  const shared = Math.min(naturalX, naturalY);
  const scaleX = axisScale === 'equal' ? shared : naturalX;
  const scaleY = axisScale === 'equal' ? shared : naturalY;
  if (![scaleX, scaleY].every(scale => Number.isFinite(scale) && scale > 0)) return null;
  const left = padding.left + (availableWidth - dx * scaleX) / 2;
  const top = padding.top + (availableHeight - dy * scaleY) / 2;
  const bounds = { left, right: left + dx * scaleX, top, bottom: top + dy * scaleY };
  return {
    bounds,
    toX: (x: number) => left + (x - xDomain[0]) * scaleX,
    toY: (y: number) => top + (yDomain[1] - y) * scaleY,
  };
}

/** Keep a head on the visible ray, flagging shortened shafts so the displayed
 * length is not mistaken for the true length. */
export function fitSimulationArrow(origin: Point2, tip: Point2, bounds: PlotBounds) {
  if (![origin.x, origin.y, tip.x, tip.y].every(Number.isFinite)) return null;
  if (origin.x < bounds.left || origin.x > bounds.right || origin.y < bounds.top || origin.y > bounds.bottom) return null;
  const dx = tip.x - origin.x, dy = tip.y - origin.y;
  const length = Math.hypot(dx, dy);
  if (!Number.isFinite(length) || length < 1) return null;
  const reach = Math.min(
    1,
    dx > 0 ? (bounds.right - origin.x) / dx : dx < 0 ? (bounds.left - origin.x) / dx : Infinity,
    dy > 0 ? (bounds.bottom - origin.y) / dy : dy < 0 ? (bounds.top - origin.y) / dy : Infinity,
  );
  if (reach * length < 1) return null;
  return {
    x: origin.x + dx * reach,
    y: origin.y + dy * reach,
    angle: Math.atan2(dy, dx),
    length: reach * length,
    clipped: reach < 1,
  };
}
