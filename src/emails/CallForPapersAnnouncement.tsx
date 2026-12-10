/* eslint-disable @next/next/no-head-element -- email HTML, not a Next.js page */
import type { ReactNode } from "react";
import { categories, settings } from "@/content/journal";
import { siteUrl } from "@/lib/env";

/**
 * The call-for-papers announcement, laid out like a journal publisher's "Submit your paper to …"
 * mailing: a view-as-webpage bar, the journal's masthead, a short pitch with one clear button,
 * a "Prepare your paper" list of links, and a footer with the contact details.
 * Tables and inline styles only, so it renders in Gmail, Outlook and phone mail apps.
 * Details come from the flyer and from `src/content/journal.ts`.
 */
const serif = "Georgia, 'Times New Roman', serif";
const sans = "Arial, Helvetica, sans-serif";
const C = {
  forest: "#14452F",
  gold: "#E1B521",
  cream: "#FAF7EE",
  paper: "#FFFDF7",
  rule: "#E5DFCD",
  ink: "#1C211D",
  muted: "#6A6A5C",
  pale: "#E9E2C8",
};

/** The flyer's wording, so the email and the flyer always agree. */
export const CFP_SUBMISSION_EMAIL = "jhts.submissions@gmail.com";
const naira = (kobo: number) => `₦${(kobo / 100).toLocaleString("en-NG")}`;

const GUIDELINES: [string, string][] = [
  ["Referencing", "APA 7th Edition or MLA 9th Edition"],
  ["Font", "Times New Roman, size 12"],
  ["Line spacing", "Double-spaced"],
];

const PREPARE: { href: string; title: string; text: string }[] = [
  {
    href: "/aims-and-scope",
    title: "Aims & scope",
    text: "Review the journal’s aims and scope to learn more about the work we publish.",
  },
  { href: "/editorial-board", title: "Editorial board", text: "Meet the editors and consultants of JHTCS." },
  {
    href: "/author-guidelines",
    title: "Author guidelines",
    text: "Find the manuscript template, word limits and referencing rules before you submit.",
  },
  {
    href: "/fees",
    title: "Fees & payment",
    text: "Two transparent fees, paid by bank transfer. See how and when to pay.",
  },
];

const link = (path: string) => `${siteUrl}${path}`;

function H({ children }: { children: ReactNode }) {
  return (
    <p
      style={{
        margin: "0 0 12px",
        fontFamily: sans,
        fontSize: 13,
        fontWeight: "bold",
        letterSpacing: 1.5,
        textTransform: "uppercase",
        color: C.forest,
      }}
    >
      <span style={{ color: C.gold }}>◆</span>&nbsp; {children}
    </p>
  );
}

export function CallForPapersAnnouncement({
  recipientEmail,
  unsubscribeUrl,
  deadline,
}: {
  /** Shown in the footer ("This message was sent to …"). */
  recipientEmail?: string;
  /** The one-click unsubscribe address. The UNSUBSCRIBE link is left out when this is not given. */
  unsubscribeUrl?: string;
  /** Optional submission deadline, already formatted (for example "30 April 2027"). */
  deadline?: string;
}) {
  const areas = categories.map((c) => c.name);
  const { fees, bankAccount, enquiries } = settings;
  return (
    <html lang="en-GB">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Submit your paper to the Journal of Humanities and Transcultural Studies</title>
        <style>{`
          @media only screen and (max-width: 520px) {
            .stack { display: block !important; width: 100% !important; box-sizing: border-box; }
            .col { padding-left: 0 !important; padding-right: 0 !important; }
            .fee1 { border-right: 0 !important; border-bottom: 6px solid ${C.paper} !important; }
            .pad { padding-left: 20px !important; padding-right: 20px !important; }
            .h1 { font-size: 26px !important; }
          }
          a { color: ${C.forest}; }
        `}</style>
      </head>
      <body style={{ margin: 0, background: C.cream, fontFamily: serif, color: C.ink }}>
        <div style={{ display: "none", maxHeight: 0, overflow: "hidden" }}>
          A call for original, unpublished manuscripts in the humanities and social sciences. Quarterly: March, June,
          September and December.
        </div>
        <table role="presentation" width="100%" cellPadding={0} cellSpacing={0} style={{ background: C.cream }}>
          <tbody>
            <tr>
              <td align="center" style={{ padding: "0 8px 32px" }}>
                <table role="presentation" width="100%" cellPadding={0} cellSpacing={0} style={{ maxWidth: 640 }}>
                  <tbody>
                    {/* View-as-webpage bar */}
                    <tr>
                      <td
                        style={{
                          padding: "14px 4px",
                          fontFamily: sans,
                          fontSize: 12,
                          color: C.muted,
                          textAlign: "center",
                        }}
                      >
                        <a href={link("/call-for-papers")} style={{ color: C.muted }}>
                          View as webpage
                        </a>
                        &nbsp;&nbsp;|&nbsp;&nbsp;
                        <a href={link("/submit")} style={{ color: C.muted }}>
                          Submit a paper
                        </a>
                      </td>
                    </tr>

                    <tr>
                      <td style={{ background: C.paper, border: `1px solid ${C.rule}` }}>
                        <table role="presentation" width="100%" cellPadding={0} cellSpacing={0}>
                          <tbody>
                            {/* Masthead */}
                            <tr>
                              <td
                                className="pad"
                                style={{
                                  background: C.forest,
                                  padding: "20px 32px",
                                  borderBottom: `4px solid ${C.gold}`,
                                }}
                              >
                                <table role="presentation" cellPadding={0} cellSpacing={0}>
                                  <tbody>
                                    <tr>
                                      <td style={{ paddingRight: 14, verticalAlign: "middle" }}>
                                        {/* eslint-disable-next-line @next/next/no-img-element -- email HTML */}
                                        <img
                                          src={link("/brand/emblem-512.png")}
                                          width={56}
                                          height={56}
                                          alt="JHTCS emblem"
                                          style={{ display: "block", border: 0 }}
                                        />
                                      </td>
                                      <td style={{ verticalAlign: "middle" }}>
                                        <div style={{ fontSize: 26, fontWeight: "bold", color: C.cream }}>JHTCS</div>
                                        <div
                                          style={{
                                            fontFamily: sans,
                                            fontSize: 10,
                                            letterSpacing: 2,
                                            color: C.pale,
                                            textTransform: "uppercase",
                                            marginTop: 4,
                                          }}
                                        >
                                          Journal of Humanities and Transcultural Studies
                                        </div>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>

                            {/* Pitch */}
                            <tr>
                              <td className="pad" style={{ padding: "36px 32px 8px" }}>
                                <p
                                  style={{
                                    margin: "0 0 10px",
                                    fontFamily: sans,
                                    fontSize: 12,
                                    letterSpacing: 2,
                                    textTransform: "uppercase",
                                    color: C.muted,
                                  }}
                                >
                                  Call for papers
                                </p>
                                <h1
                                  className="h1"
                                  style={{
                                    margin: "0 0 18px",
                                    fontSize: 32,
                                    lineHeight: 1.2,
                                    fontWeight: "normal",
                                    color: C.forest,
                                  }}
                                >
                                  Submit your paper to the Journal of Humanities and Transcultural Studies
                                </h1>
                                <p style={{ margin: "0 0 14px", fontSize: 16, lineHeight: 1.65 }}>
                                  JHTCS invites original and unpublished manuscripts from scholars, researchers and
                                  postgraduate students for its forthcoming issues.
                                </p>
                                {deadline ? (
                                  <p style={{ margin: "0 0 14px", fontSize: 16, lineHeight: 1.65 }}>
                                    <strong>Submission deadline:</strong> {deadline}
                                  </p>
                                ) : null}
                                <p style={{ margin: "22px 0 8px" }}>
                                  <a
                                    href={link("/submit")}
                                    style={{
                                      display: "inline-block",
                                      background: C.forest,
                                      color: C.paper,
                                      textDecoration: "none",
                                      fontFamily: sans,
                                      fontSize: 15,
                                      padding: "13px 26px",
                                      borderBottom: `3px solid ${C.gold}`,
                                    }}
                                  >
                                    Submit your manuscript
                                  </a>
                                </p>
                                <p style={{ margin: "0 0 8px", fontFamily: sans, fontSize: 13, color: C.muted }}>
                                  Or email it to{" "}
                                  <a href={`mailto:${CFP_SUBMISSION_EMAIL}`} style={{ color: C.forest }}>
                                    {CFP_SUBMISSION_EMAIL}
                                  </a>
                                </p>
                              </td>
                            </tr>

                            {/* Concept (comes before the areas of interest, as the Unit asked) */}
                            <tr>
                              <td className="pad" style={{ padding: "24px 32px 0" }}>
                                <table
                                  role="presentation"
                                  width="100%"
                                  cellPadding={0}
                                  cellSpacing={0}
                                  style={{ borderTop: `1px solid ${C.rule}` }}
                                >
                                  <tbody>
                                    <tr>
                                      <td style={{ padding: "24px 0 0" }}>
                                        <H>Concept</H>
                                        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65 }}>
                                          Journal of Humanities and Transcultural Studies (JHTCS), published by the Use
                                          of English Unit, School of General Studies, University of Nigeria, Nsukka, is
                                          a multidisciplinary peer-reviewed journal dedicated to interrogating the human
                                          experience across disciplines, cultures, regions, and epochs. Moving beyond
                                          the traditional boundaries of English studies alone, the journal embraces the
                                          full breadth of the humanities, social sciences and cultures. At its core,
                                          JHTCS champions comparative and transcultural scholarship.
                                        </p>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>

                            {/* Areas | Guidelines */}
                            <tr>
                              <td className="pad" style={{ padding: "24px 32px 8px" }}>
                                <table
                                  role="presentation"
                                  width="100%"
                                  cellPadding={0}
                                  cellSpacing={0}
                                  style={{ borderTop: `1px solid ${C.rule}` }}
                                >
                                  <tbody>
                                    <tr>
                                      <td
                                        className="stack col"
                                        valign="top"
                                        width="50%"
                                        style={{ padding: "24px 12px 8px 0" }}
                                      >
                                        <H>Areas of interest</H>
                                        <ul
                                          style={{
                                            margin: 0,
                                            padding: "0 0 0 18px",
                                            fontFamily: sans,
                                            fontSize: 14,
                                            lineHeight: 1.7,
                                          }}
                                        >
                                          {areas.map((a) => (
                                            <li key={a}>{a}</li>
                                          ))}
                                        </ul>
                                      </td>
                                      <td
                                        className="stack col"
                                        valign="top"
                                        width="50%"
                                        style={{ padding: "24px 0 8px 12px" }}
                                      >
                                        <H>Manuscript guidelines</H>
                                        <ul
                                          style={{
                                            margin: 0,
                                            padding: "0 0 0 18px",
                                            fontFamily: sans,
                                            fontSize: 14,
                                            lineHeight: 1.7,
                                          }}
                                        >
                                          {GUIDELINES.map(([k, v]) => (
                                            <li key={k}>
                                              <strong>{k}:</strong> {v}
                                            </li>
                                          ))}
                                          <li>Manuscripts must be original and unpublished</li>
                                          <li>All submissions are subject to editorial screening and peer review</li>
                                        </ul>
                                        <p
                                          style={{
                                            margin: "16px 0 0",
                                            fontFamily: sans,
                                            fontSize: 14,
                                            lineHeight: 1.6,
                                          }}
                                        >
                                          <strong style={{ color: C.forest }}>Published quarterly</strong>
                                          <br />
                                          March, June, September and December
                                        </p>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>

                            {/* Fees and payment */}
                            <tr>
                              <td className="pad" style={{ padding: "16px 32px 8px" }}>
                                <H>Publication fees</H>
                                <table role="presentation" width="100%" cellPadding={0} cellSpacing={0}>
                                  <tbody>
                                    <tr>
                                      <td
                                        className="stack fee1"
                                        valign="top"
                                        width="50%"
                                        style={{
                                          background: C.forest,
                                          padding: "16px 18px",
                                          borderRight: `6px solid ${C.paper}`,
                                        }}
                                      >
                                        <div style={{ fontSize: 28, color: C.gold }}>{naira(fees.reviewKobo)}</div>
                                        <div
                                          style={{
                                            fontFamily: sans,
                                            fontSize: 13,
                                            color: C.cream,
                                            marginTop: 4,
                                            lineHeight: 1.5,
                                          }}
                                        >
                                          <strong>Review fee</strong>
                                          <br />
                                          Manuscript review and plagiarism/similarity testing
                                        </div>
                                      </td>
                                      <td
                                        className="stack"
                                        valign="top"
                                        width="50%"
                                        style={{ background: C.forest, padding: "16px 18px" }}
                                      >
                                        <div style={{ fontSize: 28, color: C.gold }}>{naira(fees.publicationKobo)}</div>
                                        <div
                                          style={{
                                            fontFamily: sans,
                                            fontSize: 13,
                                            color: C.cream,
                                            marginTop: 4,
                                            lineHeight: 1.5,
                                          }}
                                        >
                                          <strong>Publication fee</strong>
                                          <br />
                                          For accepted manuscripts only
                                        </div>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                                <p style={{ margin: "14px 0 0", fontFamily: sans, fontSize: 14, lineHeight: 1.7 }}>
                                  <strong>Bank details:</strong> {bankAccount.accountName}
                                  <br />
                                  Account number <strong>{bankAccount.accountNumber}</strong> · {bankAccount.bankName}
                                </p>
                                <p style={{ margin: "6px 0 0", fontFamily: sans, fontSize: 12, color: C.muted }}>
                                  Payment of fees does not guarantee acceptance. All editorial decisions are based
                                  solely on scholarly merit.
                                </p>
                              </td>
                            </tr>

                            {/* Prepare your paper */}
                            <tr>
                              <td className="pad" style={{ padding: "28px 32px 8px" }}>
                                <table
                                  role="presentation"
                                  width="100%"
                                  cellPadding={0}
                                  cellSpacing={0}
                                  style={{ borderTop: `1px solid ${C.rule}` }}
                                >
                                  <tbody>
                                    <tr>
                                      <td style={{ padding: "24px 0 4px" }}>
                                        <h2 style={{ margin: 0, fontSize: 22, fontWeight: "normal", color: C.forest }}>
                                          Prepare your paper for submission
                                        </h2>
                                      </td>
                                    </tr>
                                    {PREPARE.map((p) => (
                                      <tr key={p.href}>
                                        <td style={{ padding: "12px 0" }}>
                                          <table role="presentation" cellPadding={0} cellSpacing={0}>
                                            <tbody>
                                              <tr>
                                                <td
                                                  valign="top"
                                                  style={{ width: 28, fontSize: 18, color: C.gold, lineHeight: 1.4 }}
                                                >
                                                  ◆
                                                </td>
                                                <td style={{ fontFamily: sans, fontSize: 15, lineHeight: 1.6 }}>
                                                  <a
                                                    href={link(p.href)}
                                                    style={{ color: C.forest, fontWeight: "bold" }}
                                                  >
                                                    {p.title}
                                                  </a>
                                                  <br />
                                                  {p.text}
                                                </td>
                                              </tr>
                                            </tbody>
                                          </table>
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </td>
                            </tr>

                            {/* Enquiries */}
                            <tr>
                              <td className="pad" style={{ padding: "16px 32px 8px" }}>
                                <H>Enquiries</H>
                                <table role="presentation" width="100%" cellPadding={0} cellSpacing={0}>
                                  <tbody>
                                    {enquiries.map((e) => (
                                      <tr key={e.name}>
                                        <td
                                          style={{
                                            padding: "6px 0",
                                            borderBottom: `1px solid ${C.rule}`,
                                            fontFamily: sans,
                                            fontSize: 14,
                                            lineHeight: 1.5,
                                          }}
                                        >
                                          <strong>{e.name}</strong>
                                          <br />
                                          <span style={{ color: C.muted }}>{e.role}</span> ·{" "}
                                          <a href={`tel:${e.phone.replace(/[^+\d]/g, "")}`} style={{ color: C.forest }}>
                                            {e.phone}
                                          </a>
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </td>
                            </tr>

                            {/* Closing line */}
                            <tr>
                              <td
                                className="pad"
                                style={{
                                  padding: "32px 32px 28px",
                                  textAlign: "center",
                                  fontStyle: "italic",
                                  fontSize: 18,
                                  color: C.forest,
                                }}
                              >
                                Your research matters… let it reach a wider audience!
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  background: C.forest,
                                  padding: "18px 32px",
                                  textAlign: "center",
                                  borderTop: `4px solid ${C.gold}`,
                                }}
                              >
                                <div style={{ fontSize: 17, color: C.cream }}>
                                  Submit your research. Contribute to knowledge.
                                </div>
                                <div
                                  style={{
                                    fontFamily: sans,
                                    fontSize: 12,
                                    letterSpacing: 1,
                                    color: C.gold,
                                    marginTop: 6,
                                  }}
                                >
                                  Knowledge · Cultures · Global Voices
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    {/* Footer */}
                    <tr>
                      <td
                        style={{
                          padding: "22px 12px 0",
                          textAlign: "center",
                          fontFamily: sans,
                          fontSize: 12,
                          letterSpacing: 1,
                          color: C.muted,
                        }}
                      >
                        <a href={link("/about")} style={{ color: C.muted }}>
                          ABOUT US
                        </a>
                        &nbsp;&nbsp;·&nbsp;&nbsp;
                        <a href={link("/contact")} style={{ color: C.muted }}>
                          CONTACT US
                        </a>
                        &nbsp;&nbsp;·&nbsp;&nbsp;
                        <a href={link("/policies/privacy")} style={{ color: C.muted }}>
                          PRIVACY POLICY
                        </a>
                        {unsubscribeUrl ? (
                          <>
                            &nbsp;&nbsp;·&nbsp;&nbsp;
                            <a href={unsubscribeUrl} style={{ color: C.muted }}>
                              UNSUBSCRIBE
                            </a>
                          </>
                        ) : null}
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{
                          padding: "14px 12px 0",
                          textAlign: "center",
                          fontFamily: sans,
                          fontSize: 12,
                          lineHeight: 1.7,
                          color: C.muted,
                        }}
                      >
                        {settings.journalName} (JHTCS) is published by
                        <br />
                        {settings.publisher}
                        {recipientEmail ? (
                          <>
                            <br />
                            <br />
                            This message was sent to {recipientEmail}.
                          </>
                        ) : null}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </html>
  );
}
