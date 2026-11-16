-- SAK Lending — DSCR landing page: lead source, ad attribution, DSCR showcase
-- Run in Supabase SQL editor after 023_property_image_paths.sql

-- Allow the DSCR landing page as a contact source
alter table contacts drop constraint if exists contacts_source_check;
alter table contacts add constraint contacts_source_check
  check (source in ('quote_form','contact_form','manual','dscr_lp'));

-- Ad attribution captured from the landing URL (Google Ads auto-tagging + UTMs)
alter table loans
  add column if not exists lead_source   text,
  add column if not exists utm_source    text,
  add column if not exists utm_medium    text,
  add column if not exists utm_campaign  text,
  add column if not exists utm_term      text,
  add column if not exists utm_content   text,
  add column if not exists gclid         text,
  add column if not exists monthly_rent  numeric,
  add column if not exists show_on_dscr_page boolean not null default false;

create index if not exists loans_dscr_page_idx on loans (show_on_dscr_page, stage)
  where show_on_dscr_page = true;
