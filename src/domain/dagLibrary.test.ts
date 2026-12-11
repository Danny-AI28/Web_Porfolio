import { describe, expect, it } from 'vitest';
import { DAG_MODULES } from '../data/dagFunctionLib';
import { filterModulesByQuery } from './dagLibrary';
import { paginateItems } from './pagination';

describe('dagLibrary & pagination', () => {
  it('filters modules by def-prefixed signature, path, or function body', () => {
    const ctasMatches = filterModulesByQuery(DAG_MODULES, 'def _atomic_ctas_swap');
    expect(ctasMatches).toHaveLength(1);
    expect(ctasMatches[0].id).toBe('load_silver');

    const goldPathMatches = filterModulesByQuery(DAG_MODULES, 'dags/gold/');
    expect(goldPathMatches.map((m) => m.id)).toEqual(['mart_builder']);

    const contractMatches = filterModulesByQuery(DAG_MODULES, 'check_data_contract');
    expect(contractMatches.map((m) => m.id)).toEqual(['mart_builder']);

    expect(filterModulesByQuery(DAG_MODULES, '   ')).toHaveLength(13);
  });

  it('paginates any array safely with clamped bounds', () => {
    const page1 = paginateItems(DAG_MODULES, 1, 1);
    expect(page1.totalPages).toBe(13);
    expect(page1.currentPage).toBe(1);
    expect(page1.items[0].id).toBe('alerts');

    const clamped = paginateItems(DAG_MODULES, 99, 1);
    expect(clamped.currentPage).toBe(13);
    expect(clamped.items[0].id).toBe('mart_builder');

    const empty = paginateItems([], 2, 3);
    expect(empty.totalPages).toBe(1);
    expect(empty.currentPage).toBe(1);
    expect(empty.items).toEqual([]);
  });
});
