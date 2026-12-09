-- ECAT Study Companion Pro: private per-user cloud snapshot
create table if not exists public.study_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.study_data enable row level security;

drop policy if exists "Users can read their own study data" on public.study_data;
create policy "Users can read their own study data"
on public.study_data for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can insert their own study data" on public.study_data;
create policy "Users can insert their own study data"
on public.study_data for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own study data" on public.study_data;
create policy "Users can update their own study data"
on public.study_data for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

grant select, insert, update on public.study_data to authenticated;

-- Enable Realtime for cross-device updates.
do $$
begin
  alter publication supabase_realtime add table public.study_data;
exception when duplicate_object then null;
when undefined_object then
  raise notice 'If supabase_realtime publication is not present, enable Realtime for study_data in the Supabase dashboard.';
end $$;
