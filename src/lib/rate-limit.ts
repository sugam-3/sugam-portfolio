// A simple in-memory rate limiter ("fixed window counter").
//
// How it works: for each key (for example "contact:203.0.113.7") we count
// requests within a time window. Over the limit? Refuse until the window ends.
//
// Limitations (acceptable for a single-server portfolio):
//  - Counts are lost when the server restarts.
//  - It only works inside one server process. We will run ONE process.

type Entry = {
  count: number;
  resetAt: number; // timestamp (ms) when the window ends
};

// Stored on globalThis so that different parts of Next.js (route handlers,
// server actions, hot reloads) all share ONE counter instead of each
// getting their own copy of this module.
const globalForRateLimit = globalThis as unknown as {
  rateLimitStore: Map<string, Entry> | undefined;
};

const store = globalForRateLimit.rateLimitStore ?? new Map<string, Entry>();
globalForRateLimit.rateLimitStore = store;

const MAX_ENTRIES = 10_000;

// Remove expired entries so the map cannot grow forever.
function pruneExpired(now: number) {
  for (const [key, entry] of store) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }
}

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now();

  if (store.size > MAX_ENTRIES) {
    pruneExpired(now);
  }

  const entry = store.get(key);

  // First request, or the previous window has ended: start a new window.
  if (!entry || entry.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
  }

  // Limit reached: refuse, and say how long to wait.
  if (entry.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000),
    };
  }

  entry.count += 1;
  return {
    allowed: true,
    remaining: limit - entry.count,
    retryAfterSeconds: 0,
  };
}