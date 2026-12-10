// Splits text on blank lines into paragraphs.
// The database stores long text as one string; the UI wants paragraphs.
export function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);
}