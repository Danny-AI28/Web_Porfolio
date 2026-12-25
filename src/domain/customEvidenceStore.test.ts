import { describe, expect, it } from 'vitest';
import { createCustomEvidenceStore } from './customEvidenceStore';
import type { StorageLike } from './jsonStorageMap';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const data = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}

describe('createCustomEvidenceStore', () => {
  it('adds, lists, updates note, and removes custom evidence items', () => {
    const store = createCustomEvidenceStore(createMemoryStorage());

    const added = store.add({
      id: 'custom-1',
      title: 'Grafana Container Dashboard',
      category: 'Observability',
      caption: 'Docker cAdvisor CPU/RAM chart',
      dataUrl: 'data:image/png;base64,custom123',
      updatedAt: '25/12/2026',
    });

    expect(added.id).toBe('custom-1');
    expect(store.list()).toHaveLength(1);
    expect(store.list()[0].title).toBe('Grafana Container Dashboard');

    store.updateNote('custom-1', 'Verified 2/3 Grafana');
    expect(store.list()[0].note).toBe('Verified 2/3 Grafana');

    store.remove('custom-1');
    expect(store.list()).toEqual([]);
  });

  it('recovers gracefully from corrupted storage JSON', () => {
    const store = createCustomEvidenceStore(
      createMemoryStorage({ king_studio_custom_evidence_v1: '{broken' }),
    );
    expect(store.list()).toEqual([]);
  });
});
