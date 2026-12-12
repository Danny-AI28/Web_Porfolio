import { createJsonStorageMap, type StorageLike } from './jsonStorageMap';

export type { StorageLike };

export interface EvidenceEntry {
  dataUrl?: string;
  note?: string;
  updatedAt?: string;
}

export type EvidenceMap = Record<string, EvidenceEntry>;

const EVIDENCE_STORAGE_KEY = 'king_studio_evidence_map_v1';

/**
 * Deep module hiding Evidence Snapshot persistence, note persistence,
 * malformed JSON recovery, and uploaded-vs-static image resolution.
 */
export function createEvidenceStore(storage?: StorageLike | null) {
  const mapStore = createJsonStorageMap<EvidenceEntry>(EVIDENCE_STORAGE_KEY, storage);

  return {
    getAll: mapStore.readAll,
    save: (slotId: string, entry: EvidenceEntry): EvidenceMap => {
      const currentMap = mapStore.readAll();
      const merged = { ...(currentMap[slotId] ?? {}), ...entry };
      const next = { ...currentMap, [slotId]: merged };
      mapStore.writeAll(next);
      return next;
    },
    remove: (slotId: string): EvidenceMap => {
      const next = { ...mapStore.readAll() };
      delete next[slotId];
      mapStore.writeAll(next);
      return next;
    },
    resolveSrc: (slotId: string, staticFallbackPath: string): string => {
      return mapStore.readAll()[slotId]?.dataUrl ?? staticFallbackPath;
    },
  };
}
