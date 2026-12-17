import { describe, expect, it } from 'vitest';
import { areaPath, CHART, linePath, pointsFor } from './curve';

describe('mood line', () => {
  it('spreads the days over the full width', () => {
    const points = pointsFor([0, 50, 75, 25, 75, 100, 75]);
    expect(points[0]).toEqual({ x: 0, y: 124 });
    expect(points[5].y).toBe(16);
    expect(points[6].x).toBe(CHART.width);
  });

  it('puts Rough, Okay and Great on the grid lines', () => {
    expect(pointsFor([100, 50, 0]).map((p) => p.y)).toEqual([...CHART.gridLines]);
  });

  it('centres a single day', () => {
    expect(pointsFor([50])).toEqual([{ x: 157, y: 70 }]);
  });

  it('draws the cubic path from the design', () => {
    const points = pointsFor([0, 100]);
    expect(linePath(points)).toBe('M0 124 C157 124 157 16 314 16');
    expect(areaPath(points)).toBe('M0 124 C157 124 157 16 314 16 L314 150 L0 150 Z');
  });

  it('draws nothing without days', () => {
    expect(linePath([])).toBe('');
    expect(areaPath([])).toBe('');
  });
});
