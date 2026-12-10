import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  sent: [] as { to: string; replyTo?: string; attachments?: { filename: string }[] }[],
  failFor: null as string | null,
  suppressed: null as string | null,
  files: [] as { kind: string; version: number; original_name: string; size_bytes: number; storage_path: string }[],
  submission: {
    id: "11111111-1111-4111-8111-111111111111",
    public_id: "JHTCS-2027-0042",
    title: "Proverbs in Translation",
    type: "research_article",
    status: "under_review",
    abstract: "An abstract.",
    keywords: ["proverbs"],
    citation_style: "apa7",
    received_at: "2027-01-14T10:00:00Z",
    submitted_at: "2027-01-14T10:00:00Z",
    category: { name: "Language" },
  },
}));

vi.mock("@/lib/email/send", () => ({
  sendEmail: vi.fn(async (i: { to: string; replyTo?: string; attachments?: { filename: string }[] }) => {
    if (i.to === state.failFor) throw new Error("provider down");
    if (i.to === state.suppressed) return "suppressed";
    state.sent.push({ to: i.to, replyTo: i.replyTo, attachments: i.attachments });
    return "sent";
  }),
}));

vi.mock("@/lib/supabase/clients", () => {
  const rows: Record<string, unknown> = {
    submissions: state.submission,
    submission_authors: [{ name: "Ada", affiliation: "UNN", email: "ada@example.com", is_corresponding: true }],
  };
  const query = (table: string) => {
    const q: Record<string, unknown> = {};
    for (const m of ["select", "eq", "in", "order"]) q[m] = () => q;
    q.maybeSingle = async () => ({ data: rows[table] });
    q.then = (res: (v: unknown) => void) => res({ data: table === "submission_files" ? state.files : rows[table] });
    return q;
  };
  return {
    userClient: async () => ({ from: query }),
    adminClient: () => ({
      storage: { from: () => ({ download: async () => ({ data: new Blob(["docx bytes"]), error: null }) }) },
    }),
  };
});

import { forwardSubmissionByEmail } from "@/lib/forward-submission";

const base = {
  submissionId: state.submission.id,
  note: "",
  attachFiles: true,
  sender: { name: "Editor", email: "editor@example.com" },
};

beforeEach(() => {
  state.sent.length = 0;
  state.failFor = null;
  state.suppressed = null;
  state.files = [
    { kind: "manuscript", version: 1, original_name: "old.docx", size_bytes: 1000, storage_path: "a/old.docx" },
    { kind: "manuscript", version: 2, original_name: "new.docx", size_bytes: 1000, storage_path: "a/new.docx" },
    { kind: "title_page", version: 1, original_name: "title.docx", size_bytes: 1000, storage_path: "a/title.docx" },
  ];
});

describe("forwardSubmissionByEmail", () => {
  it("sends one email per address, replies to the editor, and attaches the latest file of each kind", async () => {
    const r = await forwardSubmissionByEmail({ ...base, recipients: ["a@x.org", "b@y.com"] });
    expect(r).toMatchObject({ ok: true, sentTo: ["a@x.org", "b@y.com"] });
    expect(state.sent.map((s) => s.to)).toEqual(["a@x.org", "b@y.com"]);
    expect(state.sent.every((s) => s.replyTo === "editor@example.com")).toBe(true);
    expect(state.sent[0].attachments?.map((a) => a.filename)).toEqual(["new.docx", "title.docx"]);
  });

  it("sends the details only when the files are not attached", async () => {
    await forwardSubmissionByEmail({ ...base, recipients: ["a@x.org"], attachFiles: false });
    expect(state.sent[0].attachments).toEqual([]);
  });

  it("refuses files that are too large to attach, and sends nothing", async () => {
    state.files[0].size_bytes = 25 * 1024 * 1024;
    state.files[1].size_bytes = 25 * 1024 * 1024;
    const r = await forwardSubmissionByEmail({ ...base, recipients: ["a@x.org"] });
    expect(r.ok).toBe(false);
    expect(r.message).toMatch(/too large/);
    expect(state.sent).toEqual([]);
  });

  it("reports who it could not send to, and still sends to the rest", async () => {
    state.failFor = "bad@x.org";
    const r = await forwardSubmissionByEmail({ ...base, recipients: ["a@x.org", "bad@x.org"] });
    expect(r.ok).toBe(false);
    expect(r.sentTo).toEqual(["a@x.org"]);
    expect(r.message).toContain("bad@x.org");
  });

  it("does not count a blocked (bounced) address as sent", async () => {
    state.suppressed = "blocked@x.org";
    const r = await forwardSubmissionByEmail({ ...base, recipients: ["blocked@x.org"] });
    expect(r.ok).toBe(false);
    expect(r.sentTo).toEqual([]);
  });
});
