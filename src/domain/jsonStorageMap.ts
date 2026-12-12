export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

/**
 * Shared JSON-backed dictionary adapter over browser/in-memory storage
 * with malformed JSON recovery and quota-safe writes.
 */
export function createJsonStorageMap<T>(
  storageKey: string,
  storage: StorageLike | null = getBrowserStorage(),
) {
  const readAll = (): Record<string, T> => {
    if (!storage) return {};
    try {
      const raw = storage.getItem(storageKey);
      if (!raw) return {};
      const parsed: unknown = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, T>) : {};
    } catch {
      return {};
    }
  };

  const writeAll = (next: Record<string, T>): void => {
    if (!storage) return;
    try {
      storage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors so UI keeps working
    }
  };

  return {
    readAll,
    writeAll,
  };
}

function getBrowserStorage(): StorageLike | null {
  return typeof window !== 'undefined' ? window.localStorage : null;
}
