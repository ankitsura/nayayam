export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function hasControlChars(value: string): boolean {
  return /[\r\n\0]/.test(value);
}

export function isValidSlug(value: string): boolean {
  if (!value || value.length > 120 || value === "__placeholder__") {
    return false;
  }
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 200 || hasControlChars(trimmed)) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 30 || hasControlChars(trimmed)) {
    return false;
  }
  if (!/^[+\d\s().-]+$/.test(trimmed)) {
    return false;
  }
  const digitCount = trimmed.replace(/\D/g, "").length;
  return digitCount >= 6 && digitCount <= 16;
}

export function isValidHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 500 || hasControlChars(trimmed)) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function isValidSafeHref(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 500 || hasControlChars(trimmed)) {
    return false;
  }
  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//");
  }
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === "http:" ||
      parsed.protocol === "https:" ||
      parsed.protocol === "mailto:" ||
      parsed.protocol === "tel:"
    );
  } catch {
    return false;
  }
}

export function isValidAssetUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 1000 || hasControlChars(trimmed)) {
    return false;
  }
  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//");
  }
  return isValidHttpUrl(trimmed);
}

export function isValidIsoDate(value: string): boolean {
  const trimmed = value.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return false;
  const year = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10);
  const day = Number.parseInt(match[3], 10);
  const dt = new Date(Date.UTC(year, month - 1, day));
  return (
    dt.getUTCFullYear() === year &&
    dt.getUTCMonth() === month - 1 &&
    dt.getUTCDate() === day
  );
}

export function cleanStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
}

export function dedupeStrings(items: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of items) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(trimmed);
  }
  return result;
}

/**
 * Normalizes a positive integer display order index into zero-padded 2+ digit
 * canonical form ("1" -> "01", "002" -> "02", "10" -> "10"). Returns null
 * when invalid so zero-padded variants cannot bypass uniqueness checks.
 */
export function normalizeOrderIndex(raw: string): string | null {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const parsed = Number.parseInt(trimmed, 10);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 9999) {
    return null;
  }
  return String(parsed).padStart(2, "0");
}

export function compareOrderIndex(
  a: { index: string },
  b: { index: string },
  fallbackA = "",
  fallbackB = ""
): number {
  const cmp = a.index.localeCompare(b.index, undefined, { numeric: true });
  if (cmp !== 0) return cmp;
  return fallbackA.localeCompare(fallbackB);
}

export function getNextOrderIndex(
  items: ReadonlyArray<{ index: string }>
): string {
  let max = 0;
  for (const item of items) {
    const normalized = normalizeOrderIndex(item.index);
    if (!normalized) continue;
    const num = Number.parseInt(normalized, 10);
    if (num > max) max = num;
  }
  return String(max + 1).padStart(2, "0");
}

export function findDuplicateOrderIndex<
  T extends { slug: string; index: string },
>(
  items: readonly T[],
  candidateRawIndex: string,
  excludeSlug?: string
): T | undefined {
  const normalized = normalizeOrderIndex(candidateRawIndex);
  if (!normalized) return undefined;
  return items.find((item) => {
    if (excludeSlug && item.slug === excludeSlug) return false;
    const existingNorm = normalizeOrderIndex(item.index);
    return existingNorm
      ? existingNorm === normalized
      : item.index.trim() === candidateRawIndex.trim();
  });
}
