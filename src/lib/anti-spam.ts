// Client-side bot gating for the public forms. Spam is dropped silently (the form
// still reports success), so these checks must not catch real visitors.

export const MIN_FILL_TIME_MS = 3000;

/**
 * A single "word" of 12+ letters that switches from lowercase to uppercase 3+ times,
 * e.g. "LiUpTrCJUbNhlpWvfywfO". Anything with spaces, digits or punctuation passes.
 */
export function isGibberish(value: string): boolean {
  const word = value.normalize('NFC').trim();
  if (!/^\p{L}{12,}$/u.test(word)) return false;
  return (word.match(/\p{Ll}(?=\p{Lu})/gu)?.length ?? 0) >= 3;
}

export function isLikelyBot({
  honeypot,
  elapsedMs,
  texts,
}: {
  honeypot: string;
  elapsedMs: number;
  texts: string[];
}): boolean {
  return honeypot !== '' || elapsedMs < MIN_FILL_TIME_MS || texts.some(isGibberish);
}
