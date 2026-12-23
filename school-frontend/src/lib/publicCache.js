/**
 * publicCache.js — lightweight stale-while-revalidate cache for PUBLIC content only.
 * Never store auth tokens, user profiles, or private records here.
 */

const PREFIX = "kjs_pub_v1:";
const memoryCache = new Map();

export function readPublicCache(key, maxAgeMs = 5 * 60 * 1000) {
  const fullKey = PREFIX + key;

  const mem = memoryCache.get(fullKey);
  if (mem && Date.now() - mem.ts < maxAgeMs) {
    return mem.data;
  }

  try {
    const raw = sessionStorage.getItem(fullKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      typeof parsed.ts === "number" &&
      Date.now() - parsed.ts < maxAgeMs &&
      "data" in parsed
    ) {
      memoryCache.set(fullKey, parsed);
      return parsed.data;
    }
    sessionStorage.removeItem(fullKey);
  } catch {
    // sessionStorage unavailable or corrupted JSON — ignore safely
  }

  return null;
}

export function writePublicCache(key, data) {
  const fullKey = PREFIX + key;
  const entry = { ts: Date.now(), data };
  memoryCache.set(fullKey, entry);

  try {
    sessionStorage.setItem(fullKey, JSON.stringify(entry));
  } catch {
    // quota exceeded or disabled — in-memory cache still works
  }
}

export function clearPublicCache(key) {
  const fullKey = PREFIX + key;
  memoryCache.delete(fullKey);
  try {
    sessionStorage.removeItem(fullKey);
  } catch {
    // ignore
  }
}

export function clearPublicCachePrefix(prefix) {
  const fullPrefix = PREFIX + prefix;
  for (const k of [...memoryCache.keys()]) {
    if (k.startsWith(fullPrefix)) memoryCache.delete(k);
  }
  try {
    const toRemove = [];
    for (let i = 0; i < sessionStorage.length; i++) {
      const k = sessionStorage.key(i);
      if (k && k.startsWith(fullPrefix)) toRemove.push(k);
    }
    toRemove.forEach((k) => sessionStorage.removeItem(k));
  } catch {
    // ignore
  }
}
