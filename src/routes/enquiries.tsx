import { seo } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { listEnquiries, type EnquiryRecord } from "@/lib/enquiries";
import type { MarketingContact } from "@/lib/marketing.server";
import { Pill } from "@/components/ui/pill";

const KEY = "cbl-bookings";

const loadEnquiries = createServerFn({ method: "POST" })
  .inputValidator((input: { key: string }) => input)
  .handler(async ({ data }) => {
    if (data.key !== KEY) {
      return { ok: false as const, rows: [] as EnquiryRecord[], contacts: [] as MarketingContact[] };
    }
    const { listMarketingContacts } = await import("@/lib/marketing.server");
    const [rows, contacts] = await Promise.all([
      listEnquiries(),
      listMarketingContacts().catch(() => [] as MarketingContact[]),
    ]);
    return { ok: true as const, rows, contacts };
  });

const syncContacts = createServerFn({ method: "POST" })
  .inputValidator((input: { key: string }) => input)
  .handler(async ({ data }) => {
    if (data.key !== KEY) return { ok: false as const, tried: 0, synced: 0 };
    const { syncPendingContacts } = await import("@/lib/marketing.server");
    return { ok: true as const, ...(await syncPendingContacts()) };
  });

export const Route = createFileRoute("/enquiries")({
  head: () => seo({ title: "Enquiries | CreatedByLewis", path: "/enquiries", noindex: true }),
  component: EnquiriesPage,
});

const london = (value: string) => new Date(value).toLocaleString("en-GB", { timeZone: "Europe/London" });

function csvCell(value: string) {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

/** A CSV that imports straight into Resend, Mailchimp or Brevo. */
function downloadCsv(contacts: MarketingContact[]) {
  const header = ["email", "first_name", "last_name", "business", "phone", "source", "consent_at"];
  const lines = contacts.map((c) =>
    [c.email, c.firstName, c.lastName, c.business, c.phone, c.source, new Date(c.consentAt).toISOString()]
      .map(csvCell)
      .join(","),
  );
  const blob = new Blob([[header.join(","), ...lines].join("\n")], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `marketing-list-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function EnquiriesPage() {
  const [key, setKey] = useState("");
  const [rows, setRows] = useState<EnquiryRecord[] | null>(null);
  const [contacts, setContacts] = useState<MarketingContact[]>([]);
  const [tab, setTab] = useState<"enquiries" | "list">("enquiries");
  const [error, setError] = useState("");
  const [syncNote, setSyncNote] = useState("");

  async function open(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const result = await loadEnquiries({ data: { key } });
    if (!result.ok) {
      setRows(null);
      setError("That key is not right.");
      return;
    }
    setRows(result.rows);
    setContacts(result.contacts);
  }

  async function sync() {
    setSyncNote("Syncing…");
    const result = await syncContacts({ data: { key } });
    if (!result.ok) return setSyncNote("That key is not right.");
    setSyncNote(
      result.tried === 0
        ? "Everyone is already in Resend."
        : `Added ${result.synced} of ${result.tried} to Resend.${result.synced < result.tried ? " Check the Resend key and segment ID." : ""}`,
    );
    const fresh = await loadEnquiries({ data: { key } });
    if (fresh.ok) setContacts(fresh.contacts);
  }

  const unsynced = contacts.filter((c) => !c.syncedAt).length;

  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
      <h1 className="font-display text-4xl text-ink">Enquiries</h1>
      <p className="mt-3 text-muted">
        Bookings, estimates, orders, price requests and your marketing list. Not linked from the site.
      </p>
      <form onSubmit={open} className="mt-6 flex gap-3">
        <input
          type="password"
          value={key}
          onChange={(event) => setKey(event.target.value)}
          className="min-h-11 flex-1 rounded-full border border-line bg-paper px-4 text-ink"
          placeholder="Key"
          autoComplete="current-password"
        />
        <Pill asChild tone="light">
          <button type="submit">Open</button>
        </Pill>
      </form>
      {error ? <p className="mt-3 text-sm text-muted">{error}</p> : null}

      {rows ? (
        <>
          <div className="mt-8 flex gap-2" role="tablist">
            {(
              [
                ["enquiries", `Enquiries (${rows.length})`],
                ["list", `Marketing list (${contacts.length})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`min-h-11 rounded-full border px-4 text-sm ${tab === id ? "border-ink bg-ink text-paper" : "border-line text-ink"}`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "enquiries" ? (
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {rows.length === 0 ? <li className="py-4 text-muted">Nothing stored yet.</li> : null}
              {rows.map((row) => (
                <li key={row.id} className="py-4">
                  <p className="text-xs tracking-widest text-muted uppercase">
                    {row.kind} · {london(row.createdAt)}
                  </p>
                  <p className="mt-1 font-medium text-ink">
                    {row.name || "No name"}
                    {row.business ? ` · ${row.business}` : ""}
                  </p>
                  <p className="text-sm text-muted">
                    {row.email}
                    {row.phone ? ` · ${row.phone}` : ""}
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap text-sm text-ink">{row.message}</pre>
                </li>
              ))}
            </ul>
          ) : (
            <section className="mt-6">
              <p className="text-sm text-muted">
                People who ticked the opt-in box. Each one is synced to Resend so you can email them with a broadcast.
                {unsynced > 0 ? ` ${unsynced} not in Resend yet.` : ""}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Pill asChild tone="light">
                  <button type="button" onClick={() => downloadCsv(contacts)} disabled={contacts.length === 0}>
                    Download CSV
                  </button>
                </Pill>
                {unsynced > 0 ? (
                  <Pill asChild tone="light">
                    <button type="button" onClick={sync}>
                      Sync to Resend
                    </button>
                  </Pill>
                ) : null}
              </div>
              {syncNote ? <p className="mt-3 text-sm text-muted">{syncNote}</p> : null}
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {contacts.length === 0 ? <li className="py-4 text-muted">No sign-ups yet.</li> : null}
                {contacts.map((c) => (
                  <li key={c.id} className="py-4">
                    <p className="text-xs tracking-widest text-muted uppercase">
                      {c.source} · {london(c.consentAt)} · {c.syncedAt ? "In Resend" : "Not in Resend"}
                    </p>
                    <p className="mt-1 font-medium text-ink">
                      {[c.firstName, c.lastName].filter(Boolean).join(" ") || "No name"}
                      {c.business ? ` · ${c.business}` : ""}
                    </p>
                    <p className="text-sm text-muted">
                      {c.email}
                      {c.phone ? ` · ${c.phone}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      ) : null}
    </main>
  );
}
