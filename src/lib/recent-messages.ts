import { createHash } from "node:crypto";

// Remembers (for a short time) which contact messages were already delivered,
// so a double-click or a repeated submission does not send the same email
// twice. It lives in memory: a restart forgets everything, which is fine.
//
// Only a one-way fingerprint of each message is kept, never the text itself.

// Stored on globalThis so that every part of the server shares one list.
const globalForMessages = globalThis as unknown as {
  recentMessages: Map<string, number> | undefined;
};

const recent = globalForMessages.recentMessages ?? new Map<string, number>();
globalForMessages.recentMessages = recent;

const MAX_ENTRIES = 5000;

// A short, fixed-length code that represents the message.
export function createFingerprint(parts: string[]): string {
  return createHash("sha256").update(parts.join("\u0000")).digest("hex");
}

function pruneExpired(now: number) {
  for (const [fingerprint, expiresAt] of recent) {
    if (expiresAt <= now) {
      recent.delete(fingerprint);
    }
  }
}

export function wasRecentlySeen(fingerprint: string): boolean {
  const expiresAt = recent.get(fingerprint);
  return expiresAt !== undefined && expiresAt > Date.now();
}

export function rememberMessage(fingerprint: string, windowMs: number): void {
  const now = Date.now();

  if (recent.size > MAX_ENTRIES) {
    pruneExpired(now);
  }

  recent.set(fingerprint, now + windowMs);
}