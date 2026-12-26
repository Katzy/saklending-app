-- SAK Lending — property market value + hide documents from bank portal
-- Run in Supabase SQL editor after 025_ground_up_horizontal_vertical.sql

alter table properties add column if not exists market_value numeric;

alter table documents add column if not exists hidden_from_banks boolean not null default false;
