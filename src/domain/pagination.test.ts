import { describe, expect, it } from 'vitest';
import { paginateItems } from './pagination';

describe('paginateItems', () => {
  it('slices items per page and clamps out-of-range page numbers', () => {
    const data = ['a', 'b', 'c', 'd', 'e'];

    const page2 = paginateItems(data, 2, 2);
    expect(page2).toEqual({ items: ['c', 'd'], currentPage: 2, totalPages: 3 });

    const clampedHigh = paginateItems(data, 99, 2);
    expect(clampedHigh).toEqual({ items: ['e'], currentPage: 3, totalPages: 3 });

    const clampedLow = paginateItems(data, 0, 2);
    expect(clampedLow).toEqual({ items: ['a', 'b'], currentPage: 1, totalPages: 3 });
  });

  it('handles empty arrays safely', () => {
    expect(paginateItems([], 2, 3)).toEqual({ items: [], currentPage: 1, totalPages: 1 });
  });
});
