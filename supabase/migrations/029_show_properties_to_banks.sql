-- SAK Lending — show/hide the borrower's Properties owned list on bank portal links
-- Run in Supabase SQL editor after 028_show_construction_to_banks.sql

alter table loans add column if not exists show_properties_to_banks boolean not null default true;
