-- 블로그 글 + 관리자 권한 (Supabase에 이미 적용됨. 기록용 사본)

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
-- admins 테이블은 정책 없음 = 사이트에서 읽기/쓰기 불가 (Supabase 대시보드/SQL로만 관리)

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke execute on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('career', 'leadership', 'car')),
  title text not null check (char_length(title) between 1 and 200),
  summary text not null default '',
  body text not null default '',
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists posts_list_idx on public.posts (category, published, created_at desc);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
drop trigger if exists posts_touch on public.posts;
create trigger posts_touch before update on public.posts
for each row execute function public.touch_updated_at();

alter table public.posts enable row level security;

create policy "공개 글은 누구나 읽기" on public.posts
  for select to anon, authenticated
  using (published or (select public.is_admin()));

create policy "관리자만 쓰기" on public.posts
  for insert to authenticated
  with check ((select public.is_admin()));

create policy "관리자만 수정" on public.posts
  for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "관리자만 삭제" on public.posts
  for delete to authenticated
  using ((select public.is_admin()));
