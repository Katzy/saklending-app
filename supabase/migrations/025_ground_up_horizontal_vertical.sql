-- SAK Lending — split Ground Up Construction into Horizontal and Vertical
-- Run in Supabase SQL editor after 024_dscr_landing.sql
-- 'ground_up' stays valid for unspecified leads (e.g. website quote form).

alter table loans drop constraint if exists loans_loan_program_check;
alter table loans add constraint loans_loan_program_check
  check (loan_program in ('bridge','permanent','rehab','ground_up','ground_up_horizontal','ground_up_vertical'));
