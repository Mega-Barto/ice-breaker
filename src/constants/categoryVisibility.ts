const DISABLED_CATEGORIES_STORAGE_KEY = 'disabled-categories';

export function readDisabledCategories(allowed?: readonly string[]): Set<string> {
  try {
    const raw = localStorage.getItem(DISABLED_CATEGORIES_STORAGE_KEY);
    if (!raw) return new Set();

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();

    const stored = new Set(
      parsed.filter((item): item is string => typeof item === 'string')
    );

    if (!allowed || allowed.length === 0) {
      return stored;
    }

    const allowedSet = new Set(allowed);
    const sanitized = new Set([...stored].filter((name) => allowedSet.has(name)));

    if (sanitized.size !== stored.size) {
      persistDisabledCategories(sanitized);
    }

    return sanitized;
  } catch {
    return new Set();
  }
}

export function persistDisabledCategories(disabled: Set<string>): void {
  try {
    localStorage.setItem(
      DISABLED_CATEGORIES_STORAGE_KEY,
      JSON.stringify([...disabled])
    );
  } catch {
    /* localStorage no disponible */
  }
}

export function isCategoryEnabled(category: string, disabled: Set<string>): boolean {
  return !disabled.has(category);
}