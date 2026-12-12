// Small helpers for web addresses that come from the database.

// Only allow normal web links. Never put an unchecked value into an href:
// a "javascript:" link would run code when clicked.
export function safeHttpUrl(value?: string | null): string | undefined {
  return value && /^https?:\/\//i.test(value) ? value : undefined;
}

// "https://github.com/name/" becomes "github.com/name" for display.
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//i, "").replace(/\/$/, "");
}