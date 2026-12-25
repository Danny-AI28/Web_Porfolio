import { createJsonStorageMap, type StorageLike } from './jsonStorageMap';

export type { StorageLike };

export interface CustomEvidenceItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  dataUrl: string;
  note?: string;
  updatedAt: string;
}

const CUSTOM_EVIDENCE_STORAGE_KEY = 'king_studio_custom_evidence_v1';

/**
 * Manages user-created custom evidence cards persisted in browser storage
 * so extra screenshots can be added dynamically beyond the built-in slots.
 */
export function createCustomEvidenceStore(storage?: StorageLike | null) {
  const mapStore = createJsonStorageMap<CustomEvidenceItem>(CUSTOM_EVIDENCE_STORAGE_KEY, storage);

  const list = (): CustomEvidenceItem[] => {
    return Object.values(mapStore.readAll());
  };

  return {
    list,
    add: (item: CustomEvidenceItem): CustomEvidenceItem => {
      const next = { [item.id]: item, ...mapStore.readAll() };
      mapStore.writeAll(next);
      return item;
    },
    updateNote: (id: string, note: string): CustomEvidenceItem[] => {
      const currentMap = mapStore.readAll();
      const target = currentMap[id];
      if (!target) return list();
      const next = { ...currentMap, [id]: { ...target, note } };
      mapStore.writeAll(next);
      return Object.values(next);
    },
    replaceImage: (id: string, dataUrl: string, updatedAt: string): CustomEvidenceItem[] => {
      const currentMap = mapStore.readAll();
      const target = currentMap[id];
      if (!target) return list();
      const next = { ...currentMap, [id]: { ...target, dataUrl, updatedAt } };
      mapStore.writeAll(next);
      return Object.values(next);
    },
    remove: (id: string): CustomEvidenceItem[] => {
      const next = { ...mapStore.readAll() };
      delete next[id];
      mapStore.writeAll(next);
      return Object.values(next);
    },
  };
}
