/**
 * The Unit asked for its name to be written with its article: "the Use of English Unit" (and "The Use of
 * English Unit" at the start of a line). Stored settings can still hold the older wording, so the site adds
 * the article wherever the name appears without one.
 */
export function withArticle(text: string): string {
  return text.replace(/(?<![Tt]he )Use of English Unit/g, (name, at: number) => (at === 0 ? "The " : "the ") + name);
}
