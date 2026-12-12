import { createJsonStorageMap, type StorageLike } from './jsonStorageMap';

export type { StorageLike };

export interface ApiResponseSnapshot {
  body: string;
  savedAt: string;
  gameFilter?: string;
}

const API_SNAPSHOT_STORAGE_KEY = 'king_studio_api_snapshots_v1';

/**
 * Persists captured FastAPI Gold Mart JSON responses per endpoint so reviewers
 * can inspect real Redshift query outputs even outside VM1 FinOps hours.
 */
export function createApiSnapshotStore(storage?: StorageLike | null) {
  const mapStore = createJsonStorageMap<ApiResponseSnapshot>(API_SNAPSHOT_STORAGE_KEY, storage);

  return {
    get: (endpointId: string): ApiResponseSnapshot | undefined => {
      return mapStore.readAll()[endpointId];
    },
    save: (endpointId: string, snapshot: ApiResponseSnapshot): ApiResponseSnapshot => {
      const next = { ...mapStore.readAll(), [endpointId]: snapshot };
      mapStore.writeAll(next);
      return snapshot;
    },
    remove: (endpointId: string): void => {
      const next = { ...mapStore.readAll() };
      delete next[endpointId];
      mapStore.writeAll(next);
    },
  };
}
