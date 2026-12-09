export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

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
export function createEvidenceStore(storage: StorageLike | null = getBrowserStorage()) {
  const readAll = (): EvidenceMap => {
    if (!storage) return {};
    try {
      const raw = storage.getItem(EVIDENCE_STORAGE_KEY);
      if (!raw) return {};
      const parsed: unknown = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? (parsed as EvidenceMap) : {};
    } catch {
      return {};
    }
  };

  const writeAll = (next: EvidenceMap): void => {
    if (!storage) return;
    try {
      storage.setItem(EVIDENCE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors so UI preview continues working
    }
  };

  return {
    getAll: readAll,
    save: (slotId: string, entry: EvidenceEntry): EvidenceMap => {
      const current = readAll()[slotId] ?? {};
      const next = { ...readAll(), [slotId]: { ...current, ...entry } };
      writeAll(next);
      return next;
    },
    remove: (slotId: string): EvidenceMap => {
      const next = { ...readAll() };
      delete next[slotId];
      writeAll(next);
      return next;
    },
    resolveSrc: (slotId: string, staticFallbackPath: string): string => {
      return readAll()[slotId]?.dataUrl ?? staticFallbackPath;
    },
  };
}

function getBrowserStorage(): StorageLike | null {
  return typeof window !== 'undefined' ? window.localStorage : null;
}
