// The mood line's maths, from the approved design: a 314×170 box, Rough at the bottom line and Great at the top one.
export const CHART = { width: 314, height: 170, floor: 150, gridLines: [16, 70, 124] } as const;

export interface Point {
  x: number;
  y: number;
}

const round = (n: number) => Math.round(n * 10) / 10;

/** Moods (0–100), spread evenly over the width. The y scale is 27 a mood. */
export const pointsFor = (moods: number[]): Point[] =>
  moods.map((mood, i) => ({
    x: round(moods.length === 1 ? CHART.width / 2 : (i * CHART.width) / (moods.length - 1)),
    y: round(124 - (mood / 25) * 27)
  }));

/** A smooth curve through every point: flat at each one, so it never overshoots a mood */
export const linePath = (points: Point[]) =>
  points.reduce((path, { x, y }, i) => {
    if (i === 0) return `M${x} ${y}`;
    const from = points[i - 1];
    const middle = round((from.x + x) / 2);
    return `${path} C${middle} ${from.y} ${middle} ${y} ${x} ${y}`;
  }, '');

/** The line, closed down to the floor */
export const areaPath = (points: Point[]) => (points.length ? `${linePath(points)} L${points[points.length - 1].x} ${CHART.floor} L${points[0].x} ${CHART.floor} Z` : '');
