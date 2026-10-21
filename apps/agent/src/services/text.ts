/**
 * Cuts `text` to at most `max` UTF-16 code units on a grapheme boundary,
 * so a family emoji or flag at the cut never leaves a joiner or a lone surrogate in a stored title or name.
 */
export function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    let end = 0;
    for (const { segment } of segmenter.segment(text)) {
      if (end + segment.length > max) break;
      end += segment.length;
    }
    return text.slice(0, end);
  }
  const last = text.charCodeAt(Math.max(0, max - 1));
  return text.slice(0, last >= 0xd800 && last <= 0xdbff ? max - 1 : max);
}

/** One-line, length-capped form of a tool input or output for the owner's expandable chip. */
export function toolDetail(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined;
  let text: string;
  if (typeof value === "string") {
    text = value;
  } else {
    try {
      text = JSON.stringify(value) ?? String(value);
    } catch {
      text = String(value);
    }
  }
  const clean = text.replace(/\s+/g, " ").trim();
  return clean ? clip(clean, 500) : undefined;
}
