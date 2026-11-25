import { cn, formatCompactNumber, formatCurrency, formatPercent } from '@/lib/utils';

describe('cn', () => {
  it('merges tailwind classes and resolves conflicts', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });

  it('ignores falsy values', () => {
    expect(cn('text-sm', false && 'hidden', undefined, null)).toBe('text-sm');
  });
});

describe('formatCurrency', () => {
  it('formats USD amounts without decimals', () => {
    expect(formatCurrency(12400)).toBe('$12,400');
  });
});

describe('formatPercent', () => {
  it('adds an explicit sign', () => {
    expect(formatPercent(12.4)).toBe('+12.4%');
    expect(formatPercent(-0.6)).toBe('-0.6%');
  });
});

describe('formatCompactNumber', () => {
  it('compacts large numbers', () => {
    expect(formatCompactNumber(28940)).toBe('28.9K');
  });
});
