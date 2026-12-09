import { describe, expect, it } from 'vitest';
import { createEvidenceStore, type StorageLike } from './evidenceStore';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const data = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}

describe('createEvidenceStore', () => {
  it('saves and retrieves an evidence snapshot and standalone notes by slot id', () => {
    const store = createEvidenceStore(createMemoryStorage());

    store.save('marketing', { note: 'Pending capture' });
    expect(store.getAll().marketing?.note).toBe('Pending capture');

    store.save('marketing', {
      dataUrl: 'data:image/png;base64,abc123',
      updatedAt: '09/12/2026',
    });

    expect(store.getAll().marketing).toEqual({
      dataUrl: 'data:image/png;base64,abc123',
      note: 'Pending capture',
      updatedAt: '09/12/2026',
    });
  });

  it('recovers gracefully when persisted JSON is corrupted', () => {
    const store = createEvidenceStore(
      createMemoryStorage({ king_studio_evidence_map_v1: '{invalid-json' }),
    );

    expect(store.getAll()).toEqual({});
  });

  it('removes a saved slot without affecting remaining slots', () => {
    const store = createEvidenceStore(createMemoryStorage());
    store.save('marketing', { dataUrl: 'data:image/png;base64,1', updatedAt: '09/12/2026' });
    store.save('airflow', { dataUrl: 'data:image/png;base64,2', updatedAt: '09/12/2026' });

    store.remove('marketing');

    expect(store.getAll().marketing).toBeUndefined();
    expect(store.getAll().airflow?.dataUrl).toBe('data:image/png;base64,2');
  });

  it('resolves uploaded dataUrl over static fallback path, and falls back when empty', () => {
    const store = createEvidenceStore(createMemoryStorage());
    expect(store.resolveSrc('marketing', '/evidence/superset-marketing.png')).toBe(
      '/evidence/superset-marketing.png',
    );

    store.save('marketing', { dataUrl: 'data:image/png;base64,custom', updatedAt: '09/12/2026' });
    expect(store.resolveSrc('marketing', '/evidence/superset-marketing.png')).toBe(
      'data:image/png;base64,custom',
    );
  });
});
