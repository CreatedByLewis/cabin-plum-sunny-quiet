-- The marketing list: one row per email address that ticked the opt-in box on a form.
-- `consent_text` and `consent_at` are the record of what they agreed to and when (UK GDPR / PECR).
-- `resend_synced_at` is set once the contact is in the Resend segment used for broadcasts.
create table if not exists marketing_contacts (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email text not null,
  first_name text not null default '',
  last_name text not null default '',
  business text not null default '',
  phone text not null default '',
  source text not null default '',
  consent_text text not null default '',
  consent_at timestamptz not null default now(),
  resend_synced_at timestamptz
);
create unique index if not exists marketing_contacts_email_key on marketing_contacts (lower(email));
