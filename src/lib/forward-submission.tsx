import "server-only";
import { randomUUID } from "node:crypto";
import { SubmissionForwarded } from "@/emails/templates";
import { sendEmail } from "@/lib/email/send";
import { FORWARDABLE_FILE_KINDS, MAX_FORWARD_ATTACHMENT_BYTES } from "@/lib/forward";
import { formatDate } from "@/lib/format";
import { adminClient, userClient } from "@/lib/supabase/clients";
import { ARTICLE_TYPE_LABEL, type ArticleType } from "@/lib/types";
import { STATUS_LABEL, type SubmissionStatus } from "@/lib/workflow";

export type ForwardOutcome = { ok: boolean; message: string; sentTo: string[] };

/**
 * Emails a submission's details (and, optionally, the author's files) to people outside the site. Reads go through
 * the viewer's own session, so RLS decides which submissions an editor may forward. One email is sent to each
 * address, with the sender as the reply-to, so each recipient can answer the editor directly.
 */
export async function forwardSubmissionByEmail(input: {
  submissionId: string;
  recipients: string[];
  note: string;
  attachFiles: boolean;
  sender: { name: string; email: string };
}): Promise<ForwardOutcome> {
  const db = await userClient();
  const { data: s } = await db
    .from("submissions")
    .select(
      "id, public_id, title, type, status, abstract, keywords, citation_style, received_at, submitted_at, category:categories ( name )",
    )
    .eq("id", input.submissionId)
    .maybeSingle();
  if (!s) return { ok: false, message: "Submission not found.", sentTo: [] };

  const [{ data: authors }, { data: files }] = await Promise.all([
    db
      .from("submission_authors")
      .select("name, affiliation, email, is_corresponding")
      .eq("submission_id", s.id)
      .order("position"),
    db
      .from("submission_files")
      .select("kind, version, original_name, size_bytes, storage_path")
      .eq("submission_id", s.id)
      .in("kind", [...FORWARDABLE_FILE_KINDS])
      .order("version", { ascending: false }),
  ]);

  // The latest version of each kind of file.
  const latest = new Map<string, NonNullable<typeof files>[number]>();
  for (const f of [...(files ?? [])].sort((a, b) => b.version - a.version))
    if (!latest.has(f.kind)) latest.set(f.kind, f);
  const chosen = [...latest.values()];
  const totalBytes = chosen.reduce((n, f) => n + f.size_bytes, 0);

  const attachments: { filename: string; content: Buffer }[] = [];
  if (input.attachFiles && chosen.length) {
    if (totalBytes > MAX_FORWARD_ATTACHMENT_BYTES) {
      return {
        ok: false,
        message: `The files are ${(totalBytes / 1024 / 1024).toFixed(1)} MB together, which is too large to attach. Untick “Attach the files” to send the details only.`,
        sentTo: [],
      };
    }
    const admin = adminClient();
    for (const f of chosen) {
      const { data: blob, error } = await admin.storage.from("submissions").download(f.storage_path);
      if (error || !blob)
        return { ok: false, message: `Couldn’t read ${f.original_name}. Please try again.`, sentTo: [] };
      attachments.push({ filename: f.original_name, content: Buffer.from(await blob.arrayBuffer()) });
    }
  }

  const element = (
    <SubmissionForwarded
      senderName={input.sender.name}
      senderEmail={input.sender.email}
      note={input.note}
      publicId={s.public_id}
      title={s.title}
      type={ARTICLE_TYPE_LABEL[s.type as ArticleType]}
      subject={(s.category as unknown as { name: string } | null)?.name ?? ""}
      status={STATUS_LABEL[s.status as SubmissionStatus]}
      receivedAt={formatDate(s.received_at ?? s.submitted_at)}
      authors={(authors ?? []).map((a) => ({
        name: a.name,
        affiliation: a.affiliation,
        email: a.email,
        corresponding: a.is_corresponding,
      }))}
      keywords={s.keywords as string[]}
      citationStyle={s.citation_style === "mla9" ? "MLA 9th edition" : "APA 7th edition"}
      abstract={s.abstract}
      attachments={attachments.map((a) => a.filename)}
    />
  );

  const sentTo: string[] = [];
  const failed: string[] = [];
  for (const to of input.recipients) {
    try {
      const result = await sendEmail({
        to,
        subject: `Forwarded submission ${s.public_id}: ${s.title}`.slice(0, 200),
        template: "submission_forwarded",
        element,
        relatedId: s.id,
        // A fresh key each time: forwarding the same submission again is allowed.
        dedupeKey: `forward:${s.id}:${randomUUID()}`,
        replyTo: input.sender.email,
        attachments,
      });
      if (result === "suppressed") failed.push(`${to} (this address bounced before and is blocked)`);
      else sentTo.push(to);
    } catch {
      failed.push(to);
    }
  }

  if (!failed.length) return { ok: true, message: `Sent to ${sentTo.join(", ")}.`, sentTo };
  if (!sentTo.length) return { ok: false, message: `Couldn’t send to ${failed.join(", ")}. Please try again.`, sentTo };
  return { ok: false, message: `Sent to ${sentTo.join(", ")}, but not to ${failed.join(", ")}.`, sentTo };
}
