-- Calls booked through the site's own calendar. (Named call_bookings: the live database
-- already records an older, unrelated '0003_bookings' migration.) `starts_at` is UK wall time
-- ('YYYY-MM-DDTHH:MM'); the unique index is what stops a time being taken twice.
create table if not exists call_bookings (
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
create unique index if not exists call_bookings_starts_at_key on call_bookings (starts_at);
