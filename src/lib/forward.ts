import { z } from "zod";

/** At most this many addresses in one forward. */
export const MAX_FORWARD_RECIPIENTS = 10;
/** The most the attached files may weigh together (email providers refuse larger messages). */
export const MAX_FORWARD_ATTACHMENT_BYTES = 20 * 1024 * 1024;
/** The files an author uploaded; staff-only files (reports, reviewers' comments) are never forwarded. */
export const FORWARDABLE_FILE_KINDS = ["manuscript", "title_page", "cover_letter", "revision"] as const;

const email = z.email();

/**
 * Turns what was typed in the "Forward to" box into a list of addresses. Commas, semicolons, spaces and
 * new lines all separate addresses; capitals are ignored and repeats are dropped.
 */
export function parseRecipients(text: string): { valid: string[]; invalid: string[] } {
  const valid: string[] = [];
  const invalid: string[] = [];
  for (const raw of text.split(/[\s,;]+/)) {
    // Allow "Name <name@example.com>" pasted from a mail app.
    const token = raw.replace(/^<|>$/g, "").trim().toLowerCase();
    if (!token) continue;
    const list = email.safeParse(token).success ? valid : invalid;
    if (!list.includes(token)) list.push(token);
  }
  return { valid, invalid };
}
