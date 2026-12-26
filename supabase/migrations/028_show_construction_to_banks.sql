-- SAK Lending — show/hide the Construction / Rehab box on bank portal links
-- Run in Supabase SQL editor after 027_document_sort_order.sql

alter table loans add column if not exists show_construction_to_banks boolean not null default true;
