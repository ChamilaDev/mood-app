import { describe, expect, it } from 'vitest';
import { TODAY } from '@/data/demo';
import { addDays, daysBetween, isFuture, isToday, monthGrid, partOfDay, weekdayIndex, weekOf, WEEKDAYS } from './dates';

describe('dates', () => {
  it('treats the demo day as today', () => {
    expect(isToday('2026-12-17')).toBe(true);
    expect(isFuture('2026-12-17')).toBe(false);
    expect(isFuture('2026-12-18')).toBe(true);
    expect(WEEKDAYS[weekdayIndex(TODAY.iso)]).toBe('Thursday');
  });

  it('lists the week Monday to Sunday', () => {
    const week = weekOf();
    expect(week).toHaveLength(7);
    expect(week[0]).toBe('2026-12-14');
    expect(week[6]).toBe('2026-12-20');
    expect(weekOf('2026-12-20')).toEqual(week);
  });

  it('counts across months', () => {
    expect(addDays('2026-11-30', 1)).toBe('2026-12-01');
    expect(daysBetween('2026-11-17', '2026-12-17')).toBe(30);
  });

  it('starts December 2026 in the second column', () => {
    const grid = monthGrid(2026, 12);
    expect(grid).toHaveLength(35);
    expect(grid.indexOf('2026-12-01')).toBe(TODAY.firstCol);
    expect(grid.filter(Boolean)).toHaveLength(31);
    expect(grid.slice(-3)).toEqual([null, null, null]);
  });

  it('pads a month that starts on Sunday and handles leap years', () => {
    expect(monthGrid(2026, 11).indexOf('2026-11-01')).toBe(6);
    expect(monthGrid(2028, 2).filter(Boolean)).toHaveLength(29);
  });

  it('names the part of the day', () => {
    expect(['12:10 am', '9:10 am', '12:00 pm', '2:41 pm', '5:00 pm', '8:40 pm'].map(partOfDay)).toEqual(['morning', 'morning', 'afternoon', 'afternoon', 'evening', 'evening']);
  });
});
