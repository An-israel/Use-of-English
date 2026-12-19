-- The Call for Papers no longer has a submission deadline (the client asked for it to be removed completely).
-- The column stays, now optional and empty, so no history is lost and an older version of the site keeps working.
-- Reversal: supabase/rollbacks/20261218000100_remove_cfp_deadline.down.sql
alter table public.call_for_papers alter column submission_deadline drop not null;
update public.call_for_papers set submission_deadline = null where submission_deadline is not null;
