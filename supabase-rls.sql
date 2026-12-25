create table if not exists public.user_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  username text
);

alter table public.user_profiles
  add column if not exists username text;

create unique index if not exists user_profiles_username_ci_key
  on public.user_profiles (lower(username))
  where username is not null;

alter table public.user_fields
  alter column id set default gen_random_uuid(),
  alter column created_at set default now(),
  add column if not exists cameras jsonb not null default '[]'::jsonb;

alter table public.user_profiles enable row level security;
alter table public.admin_users enable row level security;
alter table public.user_fields enable row level security;

create table if not exists public.field_logs (
  id uuid primary key default gen_random_uuid(),
  field_id uuid not null references public.user_fields(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  operation_type text not null,
  log_date date not null,
  amount numeric(12,3),
  unit text,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.field_logs
  add column if not exists updated_at timestamptz not null default now();

alter table public.field_logs
  alter column user_id set default auth.uid();

do $$
declare
  constraint_name text;
begin
  foreach constraint_name in array array[
    'field_logs_operation_type_check',
    'field_logs_amount_check',
    'field_logs_unit_limit',
    'field_logs_note_limit'
  ]
  loop
    execute format(
      'alter table public.field_logs drop constraint if exists %I',
      constraint_name
    );
  end loop;
end;
$$;

alter table public.field_logs
  add constraint field_logs_operation_type_check
  check (operation_type in ('irrigation', 'pesticide', 'fertilizer', 'harvest', 'other'));

alter table public.field_logs
  add constraint field_logs_amount_check
  check (amount is null or amount >= 0);

alter table public.field_logs
  add constraint field_logs_unit_limit
  check (unit is null or length(unit) <= 40);

alter table public.field_logs
  add constraint field_logs_note_limit
  check (note is null or length(note) <= 1000);

alter table public.field_logs enable row level security;

grant select, insert, update, delete on public.field_logs to authenticated;

create index if not exists field_logs_field_date_idx
  on public.field_logs(field_id, log_date desc);

do $$
declare
  publication_covers_all_tables boolean;
begin
  select puballtables
  into publication_covers_all_tables
  from pg_publication
  where pubname = 'supabase_realtime';

  if not found then
    raise exception 'Supabase Realtime publication is unavailable.';
  end if;

  if publication_covers_all_tables then
    return;
  end if;

  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'user_fields'
  ) then
    execute 'alter publication supabase_realtime add table public.user_fields';
  end if;

  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'field_logs'
  ) then
    execute 'alter publication supabase_realtime add table public.field_logs';
  end if;
end;
$$;

drop policy if exists "MECMua users receive their private Duo Sync events" on realtime.messages;
create policy "MECMua users receive their private Duo Sync events"
  on realtime.messages
  for select
  to authenticated
  using (realtime.topic() = 'mecmua-duo:' || (select auth.uid()::text));

drop policy if exists "MECMua users send their private Duo Sync events" on realtime.messages;
create policy "MECMua users send their private Duo Sync events"
  on realtime.messages
  for insert
  to authenticated
  with check (realtime.topic() = 'mecmua-duo:' || (select auth.uid()::text));

grant select on public.user_profiles, public.admin_users, public.user_fields to authenticated;
grant insert, delete on public.user_fields to authenticated;

-- Rebuild policies on these authorization tables so older permissive rules cannot
-- grant users the ability to create or remove their own assignments.
do $$
declare
  existing_policy record;
begin
  for existing_policy in
    select schemaname, tablename, policyname
    from pg_policies
    where schemaname = 'public'
      and tablename in ('user_profiles', 'admin_users', 'user_fields', 'field_logs')
  loop
    execute format(
      'drop policy if exists %I on %I.%I',
      existing_policy.policyname,
      existing_policy.schemaname,
      existing_policy.tablename
    );
  end loop;
end;
$$;

create policy "Users can read their own admin status"
  on public.admin_users
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users and admins can read profiles"
  on public.user_profiles
  for select
  to authenticated
  using (
    (select auth.uid()) = id
    or exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

create policy "Users can read their assigned fields and admins can read all"
  on public.user_fields
  for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    or exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

create policy "Admins can assign fields"
  on public.user_fields
  for insert
  to authenticated
  with check (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

create policy "Admins can delete field assignments"
  on public.user_fields
  for delete
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

create policy "Users read logs for their assigned fields and admins read all logs"
  on public.field_logs
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.user_fields
      where user_fields.id = field_logs.field_id
        and (
          user_fields.user_id = (select auth.uid())
          or exists (
            select 1
            from public.admin_users
            where admin_users.user_id = (select auth.uid())
          )
        )
    )
  );

create policy "Users add logs to their assigned fields"
  on public.field_logs
  for insert
  to authenticated
  with check (
    field_logs.user_id = (select auth.uid())
    and exists (
      select 1
      from public.user_fields
      where user_fields.id = field_logs.field_id
        and user_fields.user_id = (select auth.uid())
    )
  );

create policy "Users manage their own field logs"
  on public.field_logs
  for update
  to authenticated
  using (
    field_logs.user_id = (select auth.uid())
    and exists (
      select 1
      from public.user_fields
      where user_fields.id = field_logs.field_id
        and user_fields.user_id = (select auth.uid())
    )
  )
  with check (
    field_logs.user_id = (select auth.uid())
    and exists (
      select 1
      from public.user_fields
      where user_fields.id = field_logs.field_id
        and user_fields.user_id = (select auth.uid())
    )
  );

create policy "Users delete their own field logs"
  on public.field_logs
  for delete
  to authenticated
  using (
    field_logs.user_id = (select auth.uid())
    and exists (
      select 1
      from public.user_fields
      where user_fields.id = field_logs.field_id
        and user_fields.user_id = (select auth.uid())
    )
  );

create or replace function public.sync_user_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  profile_username text;
begin
  profile_username := nullif(lower(btrim(new.raw_user_meta_data ->> 'username')), '');
  if profile_username is not null
    and profile_username !~ '^[a-z0-9_.]{3,24}$' then
    raise exception 'Username must be 3-24 lowercase letters, digits, dots, or underscores.';
  end if;

  insert into public.user_profiles (id, email, username)
  values (new.id, new.email, profile_username)
  on conflict (id) do update
    set email = excluded.email,
        username = coalesce(excluded.username, user_profiles.username);
  return new;
end;
$$;

drop trigger if exists sync_user_profile_after_auth_change on auth.users;
create trigger sync_user_profile_after_auth_change
  after insert or update on auth.users
  for each row execute function public.sync_user_profile();

insert into public.user_profiles (id, email, username)
select
  id,
  email,
  nullif(lower(btrim(raw_user_meta_data ->> 'username')), '')
from auth.users
on conflict (id) do update
  set email = excluded.email,
      username = coalesce(excluded.username, user_profiles.username);

create or replace function public.resolve_login_email(identifier text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select profile.email
  from public.user_profiles as profile
  where profile.username = lower(btrim(identifier))
    and profile.email is not null
  limit 1
$$;

revoke all on function public.resolve_login_email(text) from public;
grant execute on function public.resolve_login_email(text) to anon, authenticated;

create or replace function public.update_field_cameras(p_field_id uuid, p_cameras jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  saved_cameras jsonb;
begin
  if auth.uid() is null then
    raise exception 'Authentication is required to update field cameras.';
  end if;

  if jsonb_typeof(p_cameras) is distinct from 'array'
    or jsonb_array_length(p_cameras) > 25 then
    raise exception 'Camera list must be a JSON array containing at most 25 entries.';
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_cameras) as item(camera)
    where jsonb_typeof(item.camera) is distinct from 'object'
      or coalesce(item.camera ->> 'id', '') !~ '^[A-Za-z0-9_-]{1,80}$'
      or length(coalesce(item.camera ->> 'name', '')) not between 1 and 100
      or coalesce(item.camera ->> 'type', '') not in ('hls', 'mjpeg')
      or length(coalesce(item.camera ->> 'url', '')) not between 1 and 2048
      or coalesce(item.camera ->> 'url', '') !~* '^https?://'
  ) then
    raise exception 'Camera list contains an invalid entry.';
  end if;

  update public.user_fields as field
  set cameras = p_cameras
  where field.id = p_field_id
    and (
      field.user_id = auth.uid()
      or exists (
        select 1
        from public.admin_users
        where admin_users.user_id = auth.uid()
      )
    )
  returning field.cameras into saved_cameras;

  if not found then
    raise exception 'Field not found or camera update is not authorized.';
  end if;

  return saved_cameras;
end;
$$;

revoke all on function public.update_field_cameras(uuid, jsonb) from public;
grant execute on function public.update_field_cameras(uuid, jsonb) to authenticated;

create table if not exists public.ai_chat_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  user_email text not null,
  prompt text not null,
  response text not null,
  created_at timestamptz not null default now(),
  constraint ai_chat_logs_prompt_limit check (length(prompt) between 1 and 20000),
  constraint ai_chat_logs_response_limit check (length(response) between 1 and 100000)
);

alter table public.ai_chat_logs enable row level security;
grant select, insert on public.ai_chat_logs to authenticated;

create index if not exists ai_chat_logs_created_at_idx
  on public.ai_chat_logs(created_at desc);
create index if not exists ai_chat_logs_user_created_at_idx
  on public.ai_chat_logs(user_id, created_at desc);

drop policy if exists "Users create their own AI chat logs" on public.ai_chat_logs;
create policy "Users create their own AI chat logs"
  on public.ai_chat_logs
  for insert
  to authenticated
  with check (
    user_id = (select auth.uid())
    and user_email = (select auth.jwt() ->> 'email')
  );

drop policy if exists "Users and admins read AI chat logs" on public.ai_chat_logs;
create policy "Users and admins read AI chat logs"
  on public.ai_chat_logs
  for select
  to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

create table if not exists public.admin_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  sender_role text not null check (sender_role in ('user', 'admin')),
  message text not null check (length(message) between 1 and 4000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.admin_messages
  add column if not exists metadata jsonb;

alter table public.admin_messages enable row level security;
grant select, insert, update on public.admin_messages to authenticated;

create index if not exists admin_messages_user_created_at_idx
  on public.admin_messages(user_id, created_at);
create index if not exists admin_messages_unread_idx
  on public.admin_messages(is_read, created_at desc);

drop policy if exists "Users and admins read admin messages" on public.admin_messages;
create policy "Users and admins read admin messages"
  on public.admin_messages
  for select
  to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Users send their own messages" on public.admin_messages;
create policy "Users send their own messages"
  on public.admin_messages
  for insert
  to authenticated
  with check (
    user_id = (select auth.uid())
    and sender_role = 'user'
    and is_read = false
  );

drop policy if exists "Admins reply to users" on public.admin_messages;
create policy "Admins reply to users"
  on public.admin_messages
  for insert
  to authenticated
  with check (
    sender_role = 'admin'
    and exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins mark messages as read" on public.admin_messages;
create policy "Admins mark messages as read"
  on public.admin_messages
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

create table if not exists public.field_diagnosis_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  field_id uuid references public.user_fields(id) on delete set null,
  field_name text not null,
  image_data_url text,
  ai_diagnosis text not null,
  severity text not null default 'unknown'
    check (severity in ('low', 'moderate', 'high', 'unknown')),
  notes text,
  created_at timestamptz not null default now(),
  constraint field_diagnosis_logs_field_name_limit check (length(field_name) between 1 and 200),
  constraint field_diagnosis_logs_image_limit check (image_data_url is null or length(image_data_url) <= 1600000),
  constraint field_diagnosis_logs_diagnosis_limit check (length(ai_diagnosis) between 1 and 20000),
  constraint field_diagnosis_logs_notes_limit check (notes is null or length(notes) <= 2000)
);

alter table public.field_diagnosis_logs enable row level security;
grant select, insert, update on public.field_diagnosis_logs to authenticated;

create index if not exists field_diagnosis_logs_user_field_created_idx
  on public.field_diagnosis_logs(user_id, field_id, created_at desc);

drop policy if exists "Users read their own field diagnoses" on public.field_diagnosis_logs;
create policy "Users read their own field diagnoses"
  on public.field_diagnosis_logs
  for select
  to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Users add diagnoses to their fields" on public.field_diagnosis_logs;
create policy "Users add diagnoses to their fields"
  on public.field_diagnosis_logs
  for insert
  to authenticated
  with check (
    user_id = (select auth.uid())
    and (
      field_id is null
      or exists (
        select 1
        from public.user_fields
        where user_fields.id = field_diagnosis_logs.field_id
          and user_fields.user_id = (select auth.uid())
      )
    )
  );

drop policy if exists "Users update their own field diagnoses" on public.field_diagnosis_logs;
create policy "Users update their own field diagnoses"
  on public.field_diagnosis_logs
  for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and (
      field_id is null
      or exists (
        select 1
        from public.user_fields
        where user_fields.id = field_diagnosis_logs.field_id
          and user_fields.user_id = (select auth.uid())
      )
    )
  );

create table if not exists public.field_finances (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  field_id uuid not null references public.user_fields(id) on delete cascade,
  field_name text not null,
  entry_type text not null check (entry_type in ('expense', 'income')),
  category text not null check (category in ('gübre', 'ilaç', 'mazot', 'sulama', 'işçilik', 'hasat', 'diğer')),
  amount numeric(14,2) not null check (amount > 0),
  area_dekar numeric(12,3) not null check (area_dekar > 0),
  note text,
  entry_date date not null default current_date,
  created_at timestamptz not null default now(),
  constraint field_finances_field_name_limit check (length(field_name) between 1 and 200),
  constraint field_finances_note_limit check (note is null or length(note) <= 1000)
);

alter table public.field_finances enable row level security;
grant select, insert, update, delete on public.field_finances to authenticated;

create index if not exists field_finances_user_field_date_idx
  on public.field_finances(user_id, field_id, entry_date desc);

drop policy if exists "Users manage finances for their assigned fields" on public.field_finances;
create policy "Users manage finances for their assigned fields"
  on public.field_finances
  for all
  to authenticated
  using (
    user_id = (select auth.uid())
    and exists (
      select 1
      from public.user_fields
      where user_fields.id = field_finances.field_id
        and user_fields.user_id = (select auth.uid())
    )
  )
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1
      from public.user_fields
      where user_fields.id = field_finances.field_id
        and user_fields.user_id = (select auth.uid())
    )
  );

create table if not exists public.field_alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  field_id uuid not null references public.user_fields(id) on delete cascade,
  alert_type text not null check (alert_type in ('frost', 'wind', 'moisture')),
  severity text not null check (severity in ('warning', 'critical')),
  message text not null,
  is_read boolean not null default false,
  alert_date date not null default current_date,
  created_at timestamptz not null default now(),
  constraint field_alerts_message_limit check (length(message) between 1 and 1000),
  constraint field_alerts_daily_unique unique (user_id, field_id, alert_type, alert_date)
);

alter table public.field_alerts enable row level security;
grant select, insert, update on public.field_alerts to authenticated;

create index if not exists field_alerts_user_created_idx
  on public.field_alerts(user_id, created_at desc);

drop policy if exists "Users manage alerts for their assigned fields" on public.field_alerts;
create policy "Users manage alerts for their assigned fields"
  on public.field_alerts
  for all
  to authenticated
  using (
    user_id = (select auth.uid())
    and exists (
      select 1
      from public.user_fields
      where user_fields.id = field_alerts.field_id
        and user_fields.user_id = (select auth.uid())
    )
  )
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1
      from public.user_fields
      where user_fields.id = field_alerts.field_id
        and user_fields.user_id = (select auth.uid())
    )
  );

create table if not exists public.field_telemetry_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  field_id uuid not null references public.user_fields(id) on delete cascade,
  field_name text not null,
  ndvi double precision,
  soil_moisture double precision,
  temperature double precision,
  wind_speed double precision,
  recorded_at timestamptz not null default now(),
  sample_date date not null default current_date,
  constraint field_telemetry_history_field_name_limit check (length(field_name) between 1 and 200),
  constraint field_telemetry_history_ndvi_range check (ndvi is null or ndvi between -1 and 1),
  constraint field_telemetry_history_moisture_range check (soil_moisture is null or soil_moisture between 0 and 100),
  constraint field_telemetry_history_unique_day unique (user_id, field_id, sample_date)
);

alter table public.field_telemetry_history enable row level security;
grant select, insert, update on public.field_telemetry_history to authenticated;

create index if not exists field_telemetry_history_user_field_date_idx
  on public.field_telemetry_history(user_id, field_id, recorded_at desc);

drop policy if exists "Users manage telemetry for their assigned fields" on public.field_telemetry_history;
create policy "Users manage telemetry for their assigned fields"
  on public.field_telemetry_history
  for all
  to authenticated
  using (
    user_id = (select auth.uid())
    and exists (
      select 1
      from public.user_fields
      where user_fields.id = field_telemetry_history.field_id
        and user_fields.user_id = (select auth.uid())
    )
  )
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1
      from public.user_fields
      where user_fields.id = field_telemetry_history.field_id
        and user_fields.user_id = (select auth.uid())
    )
  );

create table if not exists public.agronomy_knowledge (
  id uuid primary key default gen_random_uuid(),
  region text not null default 'all',
  crop text not null default 'all',
  topic text not null,
  content text not null,
  source text not null,
  search_vector tsvector generated always as (
    to_tsvector('simple', coalesce(region, '') || ' ' || coalesce(crop, '') || ' ' ||
      coalesce(topic, '') || ' ' || coalesce(content, ''))
  ) stored,
  created_at timestamptz not null default now(),
  constraint agronomy_knowledge_topic_source_unique unique (region, crop, topic, source),
  constraint agronomy_knowledge_content_limit check (length(content) between 1 and 10000)
);

alter table public.agronomy_knowledge
  add column if not exists search_vector tsvector generated always as (
    to_tsvector('simple', coalesce(region, '') || ' ' || coalesce(crop, '') || ' ' ||
      coalesce(topic, '') || ' ' || coalesce(content, ''))
  ) stored;
alter table public.agronomy_knowledge enable row level security;
grant select on public.agronomy_knowledge to authenticated;

create index if not exists agronomy_knowledge_search_vector_idx
  on public.agronomy_knowledge using gin(search_vector);
create index if not exists agronomy_knowledge_region_crop_idx
  on public.agronomy_knowledge(region, crop);

drop policy if exists "Authenticated users can read agronomy knowledge" on public.agronomy_knowledge;
create policy "Authenticated users can read agronomy knowledge"
  on public.agronomy_knowledge
  for select
  to authenticated
  using (true);

insert into public.agronomy_knowledge (region, crop, topic, content, source)
values
  (
    'all', 'buğday', 'Gübreleme ve toprak analizi',
    'Buğdayda gübreleme planı toprak analizi, önceki ürün, hedef verim ve yerel önerilere göre hazırlanmalıdır. Azot uygulamalarını gelişme dönemlerine bölmek kayıpları azaltabilir. Toprak analizi olmadan kesin doz önermeyin; gübre etiketi ve yerel ziraat uzmanı tavsiyesine uyun.',
    'MECMua temel agronomi notu'
  ),
  (
    'all', 'all', 'İlaçlama ve rüzgâr güvenliği',
    'Bitki koruma uygulamasından önce ürün etiketi, hedef zararlı/hastalık, rüzgâr, yağış ve sıcaklık koşullarını kontrol edin. Rüzgâr 20 km/saat veya üzerindeyse sürüklenme riski nedeniyle uygulamayı erteleyin. Etken madde veya doz tahmin etmeyin; ruhsatlı ürün etiketi ve yerel uzman yönlendirmesi esas alınmalıdır.',
    'MECMua temel agronomi notu'
  ),
  (
    'all', 'all', 'Sulama ve toprak nemi',
    'Sulama kararını tek bir yüzey nem ölçümüne göre vermeyin; kök bölgesi, ürün gelişme dönemi, yağış beklentisi ve toprak bünyesini birlikte değerlendirin. Düşük nem ölçümünü doğrulayın, tarla gözlemi ve yerel sulama planı ile karşılaştırın; su kısıtında önceliği kritik gelişme dönemlerine verin.',
    'MECMua temel agronomi notu'
  ),
  (
    'icanadolu', 'buğday', 'İç Anadolu kuraklık takibi',
    'İç Anadolu buğday alanlarında yağış açığı ve yüksek buharlaşma dönemlerinde toprak nemini düzenli izleyin. Sulama planını yerel su hakkı, toprak bünyesi ve gelişme dönemine göre ayarlayın; yalnızca bölge adına bakarak sulama miktarı belirlemeyin.',
    'MECMua bölgesel saha notu'
  ),
  (
    'ege', 'zeytin', 'Ege zeytin su yönetimi',
    'Ege zeytinliklerinde su yönetimini toprak nemi, ağaç gelişimi ve mevsimsel yağışa göre planlayın. Uzun sıcak ve kurak dönemlerde düzenli saha kontrolü yapın; sulama miktarı ve aralığını toprak analizi ile yerel uzman önerisine göre belirleyin.',
    'MECMua bölgesel saha notu'
  )
on conflict (region, crop, topic, source) do nothing;

create or replace function public.match_agronomy_knowledge(
  p_query text,
  p_region text default null,
  p_crop text default null,
  p_limit integer default 4
)
returns table (
  id uuid,
  region text,
  crop text,
  topic text,
  content text,
  source text
)
language sql
stable
security invoker
set search_path = ''
as $$
  with search_terms as (
    select plainto_tsquery('simple', left(coalesce(p_query, ''), 1200)) as query
  )
  select
    knowledge.id,
    knowledge.region,
    knowledge.crop,
    knowledge.topic,
    knowledge.content,
    knowledge.source
  from public.agronomy_knowledge as knowledge
  cross join search_terms
  where (lower(knowledge.region) = lower(coalesce(nullif(p_region, ''), 'all')) or knowledge.region = 'all')
    and (lower(knowledge.crop) = lower(coalesce(nullif(p_crop, ''), 'all')) or knowledge.crop = 'all')
  order by
    ts_rank(knowledge.search_vector, search_terms.query) desc,
    (lower(knowledge.region) = lower(coalesce(nullif(p_region, ''), 'all'))) desc,
    (lower(knowledge.crop) = lower(coalesce(nullif(p_crop, ''), 'all'))) desc,
    knowledge.created_at desc
  limit greatest(1, least(coalesce(p_limit, 4), 8))
$$;

revoke all on function public.match_agronomy_knowledge(text, text, text, integer) from public, anon;
grant execute on function public.match_agronomy_knowledge(text, text, text, integer) to authenticated;

-- Allow 'dron' expense category in field_finances without breaking existing rows.
do $$
begin
  if exists (
    select 1
    from pg_constraint
    where conname = 'field_finances_category_check'
      and conrelid = 'public.field_finances'::regclass
  ) then
    alter table public.field_finances drop constraint field_finances_category_check;
  end if;
  alter table public.field_finances
    add constraint field_finances_category_check
    check (category in ('gübre', 'ilaç', 'mazot', 'sulama', 'dron', 'işçilik', 'hasat', 'diğer'));
end;
$$;

alter table public.user_fields
  add column if not exists planted_crops text[] default '{}'::text[];

revoke update on public.user_fields from public, anon, authenticated;
grant update (planted_crops) on public.user_fields to authenticated;

drop policy if exists "Users update crops for their assigned fields" on public.user_fields;
create policy "Users update crops for their assigned fields"
  on public.user_fields
  for update
  to authenticated
  using (
    user_fields.user_id = (select auth.uid())
    or exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  )
  with check (
    user_fields.user_id = (select auth.uid())
    or exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

create table if not exists public.user_plans (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free'
    check (plan in ('free', 'producer', 'advanced')),
  daily_ai_message_limit integer not null default 10
    check (daily_ai_message_limit between 0 and 100000),
  monthly_report_limit integer not null default 20
    check (monthly_report_limit between 0 and 100000),
  storage_limit_bytes bigint not null default 2147483648
    check (storage_limit_bytes between 0 and 1099511627776),
  max_observers integer not null default 4
    check (max_observers between 0 and 4),
  updated_at timestamptz not null default now()
);

alter table public.user_plans enable row level security;
revoke all on public.user_plans from public, anon;
grant select, update on public.user_plans to authenticated;

drop policy if exists "Users and admins read package limits" on public.user_plans;
create policy "Users and admins read package limits"
  on public.user_plans for select to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins update package limits" on public.user_plans;
create policy "Admins update package limits"
  on public.user_plans for update to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

create table if not exists public.usage_counters (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  metric text not null check (metric in ('ai_message', 'monthly_report')),
  period_start date not null,
  used_count integer not null default 0 check (used_count >= 0),
  updated_at timestamptz not null default now(),
  constraint usage_counters_period_unique unique (user_id, metric, period_start)
);

alter table public.usage_counters enable row level security;
revoke all on public.usage_counters from public, anon, authenticated;
grant select on public.usage_counters to authenticated;

drop policy if exists "Users and admins read usage counters" on public.usage_counters;
create policy "Users and admins read usage counters"
  on public.usage_counters for select to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

create index if not exists usage_counters_user_metric_period_idx
  on public.usage_counters(user_id, metric, period_start desc);

create or replace function public.ensure_user_plan()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.user_plans (user_id)
  values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists ensure_user_plan_after_auth_insert on auth.users;
create trigger ensure_user_plan_after_auth_insert
  after insert on auth.users
  for each row execute function public.ensure_user_plan();

insert into public.user_plans (user_id)
select id from auth.users
on conflict (user_id) do nothing;

create or replace function public.consume_ai_quota(p_metric text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller_id uuid := auth.uid();
  period_value date;
  limit_value integer;
  used_value integer;
  next_value integer;
  plan_value text;
begin
  if caller_id is null then
    raise exception 'Oturum açmanız gerekiyor.';
  end if;
  if p_metric is null or p_metric not in ('ai_message', 'monthly_report') then
    raise exception 'Geçersiz kullanım kotası türü.';
  end if;

  insert into public.user_plans (user_id)
  values (caller_id)
  on conflict (user_id) do nothing;

  if p_metric = 'ai_message' then
    period_value := current_date;
    select daily_ai_message_limit, plan into limit_value, plan_value
    from public.user_plans where user_id = caller_id for update;
  else
    period_value := date_trunc('month', current_date)::date;
    select monthly_report_limit, plan into limit_value, plan_value
    from public.user_plans where user_id = caller_id for update;
  end if;

  insert into public.usage_counters (user_id, metric, period_start)
  values (caller_id, p_metric, period_value)
  on conflict (user_id, metric, period_start) do nothing;

  select used_count into used_value
  from public.usage_counters
  where user_id = caller_id
    and metric = p_metric
    and period_start = period_value
  for update;

  if used_value >= limit_value then
    return jsonb_build_object(
      'allowed', false,
      'metric', p_metric,
      'used', used_value,
      'limit', limit_value,
      'plan', plan_value,
      'period_start', period_value
    );
  end if;

  next_value := used_value + 1;
  update public.usage_counters
  set used_count = next_value, updated_at = now()
  where user_id = caller_id
    and metric = p_metric
    and period_start = period_value;

  return jsonb_build_object(
    'allowed', true,
    'metric', p_metric,
    'used', next_value,
    'limit', limit_value,
    'plan', plan_value,
    'period_start', period_value
  );
end;
$$;

revoke all on function public.consume_ai_quota(text) from public, anon;
grant execute on function public.consume_ai_quota(text) to authenticated;

create or replace function public.get_my_usage_summary()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller_id uuid := auth.uid();
  plan_row public.user_plans%rowtype;
  daily_used integer;
  monthly_used integer;
  storage_used bigint;
begin
  if caller_id is null then
    raise exception 'Oturum açmanız gerekiyor.';
  end if;

  insert into public.user_plans (user_id)
  values (caller_id)
  on conflict (user_id) do nothing;
  select * into plan_row
  from public.user_plans where user_id = caller_id;

  select coalesce((
    select counter.used_count
    from public.usage_counters as counter
    where counter.user_id = caller_id
      and counter.metric = 'ai_message'
      and counter.period_start = current_date
  ), 0) into daily_used;

  select coalesce((
    select counter.used_count
    from public.usage_counters as counter
    where counter.user_id = caller_id
      and counter.metric = 'monthly_report'
      and counter.period_start = date_trunc('month', current_date)::date
  ), 0) into monthly_used;

  select coalesce(sum(octet_length(image_data_url)), 0)::bigint
  into storage_used
  from public.field_diagnosis_logs
  where user_id = caller_id
    and image_data_url is not null;

  return jsonb_build_object(
    'plan', plan_row.plan,
    'daily_used', coalesce(daily_used, 0),
    'daily_limit', plan_row.daily_ai_message_limit,
    'monthly_reports_used', coalesce(monthly_used, 0),
    'monthly_reports_limit', plan_row.monthly_report_limit,
    'storage_used_bytes', coalesce(storage_used, 0),
    'storage_limit_bytes', plan_row.storage_limit_bytes,
    'max_observers', plan_row.max_observers
  );
end;
$$;

revoke all on function public.get_my_usage_summary() from public, anon;
grant execute on function public.get_my_usage_summary() to authenticated;

create or replace function public.admin_update_user_plan(
  p_user_id uuid,
  p_plan text,
  p_daily_limit integer,
  p_monthly_limit integer,
  p_storage_limit_bytes bigint,
  p_max_observers integer
)
returns public.user_plans
language plpgsql
security definer
set search_path = ''
as $$
declare
  saved_plan public.user_plans%rowtype;
begin
  if auth.uid() is null or not exists (
    select 1 from public.admin_users
    where admin_users.user_id = auth.uid()
  ) then
    raise exception 'Yalnızca yöneticiler paket ve kota düzenleyebilir.';
  end if;
  if p_plan not in ('free', 'producer', 'advanced')
    or p_daily_limit not between 0 and 100000
    or p_monthly_limit not between 0 and 100000
    or p_storage_limit_bytes not between 0 and 1099511627776
    or p_max_observers not between 0 and 4 then
    raise exception 'Paket veya kota değerleri geçersiz.';
  end if;

  insert into public.user_plans (
    user_id, plan, daily_ai_message_limit, monthly_report_limit,
    storage_limit_bytes, max_observers, updated_at
  )
  values (
    p_user_id, p_plan, p_daily_limit, p_monthly_limit,
    p_storage_limit_bytes, p_max_observers, now()
  )
  on conflict (user_id) do update set
    plan = excluded.plan,
    daily_ai_message_limit = excluded.daily_ai_message_limit,
    monthly_report_limit = excluded.monthly_report_limit,
    storage_limit_bytes = excluded.storage_limit_bytes,
    max_observers = excluded.max_observers,
    updated_at = now()
  returning * into saved_plan;

  return saved_plan;
end;
$$;

revoke all on function public.admin_update_user_plan(uuid, text, integer, integer, bigint, integer)
  from public, anon;
grant execute on function public.admin_update_user_plan(uuid, text, integer, integer, bigint, integer)
  to authenticated;

create table if not exists public.field_members (
  id uuid primary key default gen_random_uuid(),
  field_id uuid not null references public.user_fields(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  member_user_id uuid not null references auth.users(id) on delete cascade,
  member_email text not null,
  role text not null check (role in ('manager', 'observer')),
  status text not null default 'active' check (status in ('active', 'revoked')),
  created_at timestamptz not null default now(),
  constraint field_members_unique_user unique (field_id, member_user_id),
  constraint field_members_email_limit check (length(member_email) between 3 and 320)
);

alter table public.field_members enable row level security;
revoke all on public.field_members from public, anon, authenticated;
grant select on public.field_members to authenticated;

create index if not exists field_members_user_status_idx
  on public.field_members(member_user_id, status);
create index if not exists field_members_field_status_role_idx
  on public.field_members(field_id, status, role);

drop policy if exists "Field owners members and admins read memberships" on public.field_members;
create policy "Field owners members and admins read memberships"
  on public.field_members for select to authenticated
  using (
    owner_id = (select auth.uid())
    or member_user_id = (select auth.uid())
    or exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

create or replace function public.list_my_member_fields()
returns setof public.user_fields
language sql
stable
security definer
set search_path = ''
as $$
  select field.*
  from public.user_fields as field
  join public.field_members as membership on membership.field_id = field.id
  where membership.member_user_id = auth.uid()
    and membership.status = 'active'
$$;

revoke all on function public.list_my_member_fields() from public, anon;
grant execute on function public.list_my_member_fields() to authenticated;

create or replace function public.invite_field_member(
  p_field_id uuid,
  p_member_email text,
  p_role text default 'observer'
)
returns public.field_members
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller_id uuid := auth.uid();
  field_owner uuid;
  target_id uuid;
  normalized_email text := lower(btrim(p_member_email));
  observer_limit integer;
  observer_count integer;
  saved_member public.field_members%rowtype;
begin
  if caller_id is null then
    raise exception 'Oturum açmanız gerekiyor.';
  end if;
  if p_role not in ('manager', 'observer')
    or normalized_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    raise exception 'E-posta veya ekip rolü geçersiz.';
  end if;
  select field.user_id into field_owner
  from public.user_fields as field
  where field.id = p_field_id
  for update;
  if field_owner is null then
    raise exception 'Parsel bulunamadı.';
  end if;
  if field_owner <> caller_id and not exists (
    select 1 from public.admin_users where admin_users.user_id = caller_id
  ) then
    raise exception 'Yalnızca parsel sahibi veya yönetici ekip üyesi ekleyebilir.';
  end if;

  select profile.id into target_id
  from public.user_profiles as profile
  where lower(profile.email) = normalized_email
  limit 1;
  if target_id is null then
    raise exception 'Bu e-posta adresiyle kayıtlı MECMua hesabı bulunamadı.';
  end if;
  if target_id = field_owner then
    raise exception 'Parsel sahibi kendisini ekip üyesi olarak ekleyemez.';
  end if;

  if p_role = 'observer' then
    select coalesce(plan.max_observers, 4) into observer_limit
    from public.user_plans as plan
    where plan.user_id = field_owner;
    observer_limit := coalesce(observer_limit, 4);
    select count(*) into observer_count
    from public.field_members as membership
    where membership.field_id = p_field_id
      and membership.role = 'observer'
      and membership.status = 'active'
      and membership.member_user_id <> target_id;
    if observer_count >= observer_limit then
      raise exception 'Bu parsel için gözlemci sınırına ulaşıldı (en fazla %).', observer_limit;
    end if;
  end if;

  insert into public.field_members (
    field_id, owner_id, member_user_id, member_email, role, status
  )
  values (p_field_id, field_owner, target_id, normalized_email, p_role, 'active')
  on conflict (field_id, member_user_id) do update set
    member_email = excluded.member_email,
    role = excluded.role,
    status = 'active'
  returning * into saved_member;
  return saved_member;
end;
$$;

revoke all on function public.invite_field_member(uuid, text, text) from public, anon;
grant execute on function public.invite_field_member(uuid, text, text) to authenticated;

create or replace function public.remove_field_member(p_member_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  membership public.field_members%rowtype;
begin
  if auth.uid() is null then
    raise exception 'Oturum açmanız gerekiyor.';
  end if;
  select * into membership
  from public.field_members
  where id = p_member_id;
  if not found then
    return false;
  end if;
  if membership.owner_id <> auth.uid() and not exists (
    select 1 from public.admin_users where admin_users.user_id = auth.uid()
  ) then
    raise exception 'Yalnızca parsel sahibi veya yönetici ekip üyesini kaldırabilir.';
  end if;
  update public.field_members set status = 'revoked' where id = p_member_id;
  return true;
end;
$$;

revoke all on function public.remove_field_member(uuid) from public, anon;
grant execute on function public.remove_field_member(uuid) to authenticated;

drop policy if exists "Users can read their assigned fields and admins can read all" on public.user_fields;
create policy "Users can read their assigned fields and admins can read all"
  on public.user_fields for select to authenticated
  using (
    user_fields.user_id = (select auth.uid())
    or exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
    or exists (
      select 1 from public.field_members as membership
      where membership.field_id = user_fields.id
        and membership.member_user_id = (select auth.uid())
        and membership.status = 'active'
    )
  );

drop policy if exists "Users read logs for their assigned fields and admins read all logs" on public.field_logs;
create policy "Users read logs for their assigned fields and admins read all logs"
  on public.field_logs for select to authenticated
  using (
    exists (
      select 1 from public.user_fields as field
      where field.id = field_logs.field_id
        and (
          field.user_id = (select auth.uid())
          or exists (
            select 1 from public.admin_users
            where admin_users.user_id = (select auth.uid())
          )
          or exists (
            select 1 from public.field_members as membership
            where membership.field_id = field.id
              and membership.member_user_id = (select auth.uid())
              and membership.status = 'active'
          )
        )
    )
  );

drop policy if exists "Users add logs to their assigned fields" on public.field_logs;
create policy "Users add logs to their assigned fields"
  on public.field_logs for insert to authenticated
  with check (
    field_logs.user_id = (select auth.uid())
    and exists (
      select 1 from public.user_fields as field
      where field.id = field_logs.field_id
        and (
          field.user_id = (select auth.uid())
          or exists (
            select 1 from public.field_members as membership
            where membership.field_id = field.id
              and membership.member_user_id = (select auth.uid())
              and membership.status = 'active'
          )
        )
    )
  );

drop policy if exists "Users read their own field diagnoses" on public.field_diagnosis_logs;
create policy "Users read their own field diagnoses"
  on public.field_diagnosis_logs for select to authenticated
  using (
    user_id = (select auth.uid())
    or (
      field_id is not null
      and (
        exists (
          select 1 from public.user_fields as field
          where field.id = field_diagnosis_logs.field_id
            and field.user_id = (select auth.uid())
        )
        or exists (
          select 1 from public.field_members as membership
          where membership.field_id = field_diagnosis_logs.field_id
            and membership.member_user_id = (select auth.uid())
            and membership.status = 'active'
        )
        or exists (
          select 1 from public.admin_users
          where admin_users.user_id = (select auth.uid())
        )
      )
    )
  );

drop policy if exists "Users add diagnoses to their fields" on public.field_diagnosis_logs;
create policy "Users add diagnoses to their fields"
  on public.field_diagnosis_logs for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (
      field_id is null
      or exists (
        select 1 from public.user_fields as field
        where field.id = field_diagnosis_logs.field_id
          and (
            field.user_id = (select auth.uid())
            or exists (
              select 1 from public.field_members as membership
              where membership.field_id = field.id
                and membership.member_user_id = (select auth.uid())
                and membership.status = 'active'
            )
          )
      )
    )
  );

create or replace function public.enforce_diagnosis_storage_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  limit_value bigint;
  current_bytes bigint;
begin
  if new.image_data_url is null then
    return new;
  end if;
  select storage_limit_bytes into limit_value
  from public.user_plans
  where user_id = new.user_id
  for update;
  limit_value := coalesce(limit_value, 2147483648);

  select coalesce(sum(octet_length(image_data_url)), 0)::bigint into current_bytes
  from public.field_diagnosis_logs
  where user_id = new.user_id
    and image_data_url is not null
    and id <> new.id;
  if current_bytes + octet_length(new.image_data_url) > limit_value then
    raise exception 'Depolama kotanız doldu; yeni fotoğraf kaydedilemedi.';
  end if;
  return new;
end;
$$;

drop trigger if exists enforce_diagnosis_storage_limit_before_write on public.field_diagnosis_logs;
create trigger enforce_diagnosis_storage_limit_before_write
  before insert or update of image_data_url, user_id on public.field_diagnosis_logs
  for each row execute function public.enforce_diagnosis_storage_limit();

create table if not exists public.carbon_evidence_logs (
  id uuid primary key default gen_random_uuid(),
  field_id uuid not null references public.user_fields(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  activity_type text not null
    check (activity_type in ('stubble_retention', 'minimum_tillage', 'green_manure')),
  evidence_date date not null default current_date,
  ndti_value double precision check (ndti_value is null or ndti_value between -1 and 1),
  crc_value double precision check (crc_value is null or crc_value between 0 and 100),
  source text not null default 'model' check (source in ('model', 'satellite')),
  photo_url text,
  evidence_note text,
  created_at timestamptz not null default now(),
  constraint carbon_evidence_photo_url_limit check (
    photo_url is null or (
      length(photo_url) <= 2048 and photo_url ~* '^https://'
    )
  ),
  constraint carbon_evidence_note_limit check (evidence_note is null or length(evidence_note) <= 2000)
);

alter table public.carbon_evidence_logs enable row level security;
revoke all on public.carbon_evidence_logs from public, anon;
grant select, insert on public.carbon_evidence_logs to authenticated;

create index if not exists carbon_evidence_field_date_idx
  on public.carbon_evidence_logs(field_id, evidence_date desc);

drop policy if exists "Field owners members and admins read carbon evidence" on public.carbon_evidence_logs;
create policy "Field owners members and admins read carbon evidence"
  on public.carbon_evidence_logs for select to authenticated
  using (
    exists (
      select 1 from public.user_fields as field
      where field.id = carbon_evidence_logs.field_id
        and (
          field.user_id = (select auth.uid())
          or exists (
            select 1 from public.field_members as membership
            where membership.field_id = field.id
              and membership.member_user_id = (select auth.uid())
              and membership.status = 'active'
          )
          or exists (
            select 1 from public.admin_users
            where admin_users.user_id = (select auth.uid())
          )
        )
    )
  );

drop policy if exists "Field owners members and admins add carbon evidence" on public.carbon_evidence_logs;
create policy "Field owners members and admins add carbon evidence"
  on public.carbon_evidence_logs for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.user_fields as field
      where field.id = carbon_evidence_logs.field_id
        and (
          field.user_id = (select auth.uid())
          or exists (
            select 1 from public.field_members as membership
            where membership.field_id = field.id
              and membership.member_user_id = (select auth.uid())
              and membership.status = 'active'
          )
        )
    )
  );

create table if not exists public.monthly_ai_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  field_id uuid not null references public.user_fields(id) on delete cascade,
  field_name text not null,
  report_month date not null,
  report_text text not null,
  source_summary jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint monthly_ai_reports_month_start check (extract(day from report_month) = 1),
  constraint monthly_ai_reports_text_limit check (length(report_text) between 1 and 100000),
  constraint monthly_ai_reports_field_name_limit check (length(field_name) between 1 and 200)
);

alter table public.monthly_ai_reports enable row level security;
revoke all on public.monthly_ai_reports from public, anon;
grant select, insert on public.monthly_ai_reports to authenticated;

create index if not exists monthly_ai_reports_user_month_idx
  on public.monthly_ai_reports(user_id, report_month desc);

drop policy if exists "Users and admins read monthly AI reports" on public.monthly_ai_reports;
create policy "Users and admins read monthly AI reports"
  on public.monthly_ai_reports for select to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Field owners save monthly AI reports" on public.monthly_ai_reports;
create policy "Field owners save monthly AI reports"
  on public.monthly_ai_reports for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.user_fields as field
      where field.id = monthly_ai_reports.field_id
        and field.user_id = (select auth.uid())
    )
  );
