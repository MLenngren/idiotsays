create table public.submissions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  type text not null check (type in ('story', 'image', 'link', 'tool_idea')),
  title text not null,
  content text,
  url text,
  image_url text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz default now() not null
);

alter table public.submissions enable row level security;

create policy "Users can insert own submissions"
  on public.submissions for insert
  with check (auth.uid() = user_id);

create policy "Users can read own submissions"
  on public.submissions for select
  using (auth.uid() = user_id or status = 'approved');
