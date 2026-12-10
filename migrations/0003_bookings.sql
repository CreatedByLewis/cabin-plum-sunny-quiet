-- Calls booked through the site's own calendar. `starts_at` is UK wall time
-- ('YYYY-MM-DDTHH:MM'); the unique index is what stops a time being taken twice.
create table if not exists bookings (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  starts_at text not null,
  ref text not null default '',
  name text not null default '',
  email text not null default '',
  phone text not null default '',
  business text not null default '',
  about text not null default ''
);
create unique index if not exists bookings_starts_at_key on bookings (starts_at);
