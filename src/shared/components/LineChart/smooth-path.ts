export interface Point {
  x: number;
  y: number;
}

/**
 * Monotone cubic curve through the points: smooth, but never rises above or dips
 * below the real values. Returns the commands after "M x,y".
 */
const smoothSegments = (points: Point[]): string => {
  const n = points.length;
  if (n < 2) return "";

  const slopes = points
    .slice(1)
    .map((p, i) => (p.y - points[i].y) / (p.x - points[i].x || Number.EPSILON));

  const tangents = points.map((_, i) => {
    if (i === 0) return slopes[0];
    if (i === n - 1) return slopes[n - 2];
    const [a, b] = [slopes[i - 1], slopes[i]];
    // Local extremum -> flat tangent, otherwise the harmonic mean
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });

  return points
    .slice(1)
    .map((p, i) => {
      const from = points[i];
      const dx = (p.x - from.x) / 3;
      const c1 = `${from.x + dx},${from.y + tangents[i] * dx}`;
      const c2 = `${p.x - dx},${p.y - tangents[i + 1] * dx}`;
      return `C${c1} ${c2} ${p.x},${p.y}`;
    })
    .join("");
};

export const linePath = (points: Point[]) =>
  points.length ? `M${points[0].x},${points[0].y}${smoothSegments(points)}` : "";

/** Closed shape between two curves. */
export const bandPath = (a: Point[], b: Point[]) => {
  if (!a.length || !b.length) return "";
  const back = [...b].reverse();
  return `${linePath(a)}L${back[0].x},${back[0].y}${smoothSegments(back)}Z`;
};
