import { describe, expect, it } from 'vitest';
import { createApiSnapshotStore } from './apiSnapshotStore';
import type { StorageLike } from './evidenceStore';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const data = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}

describe('createApiSnapshotStore', () => {
  it('saves and reads a JSON response snapshot per endpoint id', () => {
    const store = createApiSnapshotStore(createMemoryStorage());

    store.save('ua-roas', {
      body: '{"table":"gold.ua_roas_daily","count":1}',
      savedAt: '12/12/2026',
    });

    expect(store.get('ua-roas')).toEqual({
      body: '{"table":"gold.ua_roas_daily","count":1}',
      savedAt: '12/12/2026',
    });
    expect(store.get('user-daily')).toBeUndefined();
  });

  it('clears a saved endpoint snapshot without affecting others', () => {
    const store = createApiSnapshotStore(createMemoryStorage());
    store.save('ua-roas', { body: '{"a":1}', savedAt: '12/12/2026' });
    store.save('revenue', { body: '{"b":2}', savedAt: '12/12/2026' });

    store.remove('ua-roas');

    expect(store.get('ua-roas')).toBeUndefined();
    expect(store.get('revenue')?.body).toBe('{"b":2}');
  });

  it('recovers cleanly from malformed storage JSON', () => {
    const store = createApiSnapshotStore(
      createMemoryStorage({ king_studio_api_snapshots_v1: '{broken' }),
    );
    expect(store.get('ua-roas')).toBeUndefined();
  });
});
