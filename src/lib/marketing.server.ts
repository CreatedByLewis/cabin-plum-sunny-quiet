import { getSql } from "@/lib/db";
import { env } from "@/lib/env.server";
import { MARKETING_CONSENT_TEXT } from "@/lib/marketing";

export type MarketingContact = {
  id: number;
  createdAt: string;
  email: string;
  firstName: string;
  lastName: string;
  business: string;
  phone: string;
  source: string;
  consentAt: string;
  syncedAt: string | null;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Someone ticked the opt-in box. Saves them (or refreshes their details and consent time if
 * they're already on the list), then adds them to the Resend segment. Never throws: a list
 * problem must not break the form they actually came to send.
 */
export async function recordOptIn(input: {
  email: string;
  name: string;
  business?: string;
  phone?: string;
  source: string;
}) {
  const email = input.email.trim().toLowerCase();
  if (!EMAIL.test(email)) return;
  const [firstName, ...rest] = input.name.trim().split(/\s+/);
  const lastName = rest.join(" ");
  try {
    const sql = await getSql();
    await sql`
      insert into marketing_contacts (email, first_name, last_name, business, phone, source, consent_text)
      values (
        ${email}, ${firstName ?? ""}, ${lastName}, ${input.business ?? ""}, ${input.phone ?? ""},
        ${input.source}, ${MARKETING_CONSENT_TEXT}
      )
      on conflict (lower(email)) do update set
        first_name = excluded.first_name,
        last_name = excluded.last_name,
        business = case when excluded.business <> '' then excluded.business else marketing_contacts.business end,
        phone = case when excluded.phone <> '' then excluded.phone else marketing_contacts.phone end,
        consent_text = excluded.consent_text,
        consent_at = now()
    `;
    const synced = await syncToResend({ email, firstName: firstName ?? "", lastName });
    if (synced) await sql`update marketing_contacts set resend_synced_at = now() where lower(email) = ${email}`;
  } catch {
    // The enquiry itself has already been handled.
  }
}

/** True once the contact is in Resend (and in the segment, when one is set). */
async function syncToResend(contact: { email: string; firstName: string; lastName: string }) {
  const key = env("RESEND_API_KEY");
  if (!key) return false;
  const segment = env("RESEND_SEGMENT_ID");
  const headers = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  const person = { first_name: contact.firstName, last_name: contact.lastName, unsubscribed: false };

  try {
    const created = await fetch("https://api.resend.com/contacts", {
      method: "POST",
      headers,
      body: JSON.stringify({ email: contact.email, ...person, ...(segment ? { segments: [{ id: segment }] } : {}) }),
    });
    if (created.ok) return true;

    // Already a contact: they've opted in again, so resubscribe them and make sure they're in the segment.
    const address = encodeURIComponent(contact.email);
    const updated = await fetch(`https://api.resend.com/contacts/${address}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(person),
    });
    if (!updated.ok) return false;
    if (!segment) return true;
    const joined = await fetch(`https://api.resend.com/contacts/${address}/segments/${encodeURIComponent(segment)}`, {
      method: "POST",
      headers,
    });
    return joined.ok;
  } catch {
    return false;
  }
}

export async function listMarketingContacts(): Promise<MarketingContact[]> {
  const sql = await getSql();
  const rows = await sql<{
    id: number;
    created_at: string;
    email: string;
    first_name: string;
    last_name: string;
    business: string;
    phone: string;
    source: string;
    consent_at: string;
    resend_synced_at: string | null;
  }>`
    select id, created_at, email, first_name, last_name, business, phone, source, consent_at, resend_synced_at
    from marketing_contacts
    order by created_at desc
  `;
  return rows.map((row) => ({
    id: row.id,
    createdAt: String(row.created_at),
    email: row.email,
    firstName: row.first_name,
    lastName: row.last_name,
    business: row.business,
    phone: row.phone,
    source: row.source,
    consentAt: String(row.consent_at),
    syncedAt: row.resend_synced_at ? String(row.resend_synced_at) : null,
  }));
}

/** Retry anyone not yet in Resend, for example after the segment ID is first set. */
export async function syncPendingContacts() {
  const sql = await getSql();
  const rows = await sql<{ email: string; first_name: string; last_name: string }>`
    select email, first_name, last_name from marketing_contacts where resend_synced_at is null limit 200
  `;
  let synced = 0;
  for (const row of rows) {
    if (await syncToResend({ email: row.email, firstName: row.first_name, lastName: row.last_name })) {
      await sql`update marketing_contacts set resend_synced_at = now() where lower(email) = ${row.email.toLowerCase()}`;
      synced += 1;
    }
  }
  return { tried: rows.length, synced };
}
