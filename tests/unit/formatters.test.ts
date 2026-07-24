import { describe, it, expect } from 'vitest';
import { formatGBP, formatDate, parseBoldText } from '../../src/utils/formatters';

describe('formatters utility', () => {
  it('formatGBP correctly formats numbers into British English currency (£)', () => {
    expect(formatGBP(149)).toBe('£149');
    expect(formatGBP(89.5)).toBe('£89.50');
    expect(formatGBP(0)).toBe('£0');
  });

  it('formatDate formats ISO strings into readable dates', () => {
    const formatted = formatDate('2026-07-28');
    expect(formatted).toContain('28');
    expect(formatted).toContain('July');
    expect(formatted).toContain('2026');
  });

  it('parseBoldText converts **text** markers into structured segments', () => {
    const input = 'Your order **TG-12345** is **in transit**.';
    const segments = parseBoldText(input);
    expect(segments).toEqual([
      { text: 'Your order ', isBold: false },
      { text: 'TG-12345', isBold: true },
      { text: ' is ', isBold: false },
      { text: 'in transit', isBold: true },
      { text: '.', isBold: false },
    ]);
  });
});
