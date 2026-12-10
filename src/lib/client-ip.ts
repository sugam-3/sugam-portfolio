// Finds the visitor's IP address, used ONLY as a rate-limiting key.
// We never store it in the database.
//
// SECURITY NOTE: headers like X-Forwarded-For can be forged by a client.
// In production we run behind a reverse proxy (Nginx, Phase 15) that
// OVERWRITES this header with the real address, so it can be trusted there.
// On your laptop there is no proxy, so any header value is accepted. That
// is fine for development and is how our test script simulates visitors.
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");

  if (forwarded) {
    // "client, proxy1, proxy2": the first entry is the original client.
    const first = forwarded.split(",")[0]?.trim();
    if (first) {
      return first;
    }
  }

  return headers.get("x-real-ip")?.trim() || "unknown";
}