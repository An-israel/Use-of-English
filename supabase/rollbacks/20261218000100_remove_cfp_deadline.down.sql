-- Reverses 20261218000100_remove_cfp_deadline.sql. The deleted dates can't be recovered, so each call gets a
-- placeholder 30 days after it was created; edit them in Admin → Call for Papers.
update public.call_for_papers set submission_deadline = created_at + interval '30 days' where submission_deadline is null;
alter table public.call_for_papers alter column submission_deadline set not null;
