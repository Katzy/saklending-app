-- SAK Lending — manual document ordering (drag to reorder on loan page; bank portal uses same order)
-- Run in Supabase SQL editor after 026_property_market_value_doc_visibility.sql

alter table documents add column if not exists sort_order integer;
