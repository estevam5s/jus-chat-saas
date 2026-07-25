-- ============================================================
-- JusChat — Schema (perfis, SaaS e chat jurídico)
-- ============================================================

create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ── profiles ──────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, trial_ends_at timestamptz,
  plan_slug text default 'inicial', is_demo boolean default true,
  created_at timestamptz default now(), updated_at timestamptz default now()
);
alter table public.profiles enable row level security;
drop policy if exists profiles_own on public.profiles;
create policy profiles_own on public.profiles for all using (id = auth.uid()) with check (id = auth.uid());

-- ── app_plans ─────────────────────────────────────────────
create table if not exists public.app_plans (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null, name text not null, description text,
  price_month integer not null default 0, price_year integer not null default 0,
  stripe_price_month text, stripe_price_year text,
  features jsonb not null default '[]'::jsonb, limits jsonb not null default '{}'::jsonb,
  highlighted boolean default false, active boolean default true, sort_order integer default 0
);
alter table public.app_plans enable row level security;
drop policy if exists app_plans_sel on public.app_plans;
create policy app_plans_sel on public.app_plans for select using (true);

-- ── app_subscriptions ─────────────────────────────────────
create table if not exists public.app_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan_slug text not null default 'inicial', status text not null default 'trialing',
  cycle text default 'month', stripe_customer_id text, stripe_subscription_id text,
  current_period_end timestamptz, cancel_at_period_end boolean default false,
  refund_eligible_until timestamptz, created_at timestamptz default now(), updated_at timestamptz default now()
);
alter table public.app_subscriptions enable row level security;
drop policy if exists app_subs_own on public.app_subscriptions;
create policy app_subs_own on public.app_subscriptions for select using (user_id = auth.uid());

-- ── app_payment_events ─────────────────────────────────────
create table if not exists public.app_payment_events (
  id text primary key, type text, payload jsonb, created_at timestamptz default now()
);
alter table public.app_payment_events enable row level security;

-- ── Domínio: conversas e mensagens (chat jurídico) ────────
create table if not exists public.conversations (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text default 'Nova conversa',
  created_at timestamptz default now(), updated_at timestamptz default now()
);
alter table public.conversations enable row level security;
drop policy if exists conv_own on public.conversations;
create policy conv_own on public.conversations for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create index if not exists idx_conv_user on public.conversations(user_id);

create table if not exists public.messages (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  conversation_id uuid references public.conversations(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null,
  created_at timestamptz default now()
);
alter table public.messages enable row level security;
drop policy if exists msg_own on public.messages;
create policy msg_own on public.messages for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create index if not exists idx_msg_conv on public.messages(conversation_id, created_at);
create index if not exists idx_msg_user_date on public.messages(user_id, created_at);

-- ── updated_at helper ─────────────────────────────────────
create or replace function public.app_touch_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end; $$;
drop trigger if exists trg_app_subs on public.app_subscriptions;
create trigger trg_app_subs before update on public.app_subscriptions for each row execute function public.app_touch_updated_at();
drop trigger if exists trg_conv on public.conversations;
create trigger trg_conv before update on public.conversations for each row execute function public.app_touch_updated_at();

-- ── handle_new_user: profile + trial 7d + subscription ────
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, full_name, trial_ends_at, is_demo, plan_slug)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name',''), now() + interval '7 days', true, 'inicial')
  on conflict (id) do nothing;
  insert into public.app_subscriptions (user_id, plan_slug, status, current_period_end)
  values (new.id, 'inicial', 'trialing', now() + interval '7 days')
  on conflict (user_id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ── Seed dos planos ───────────────────────────────────────
insert into public.app_plans (slug,name,description,price_month,price_year,stripe_price_month,stripe_price_year,features,limits,highlighted,sort_order) values
('inicial','Inicial','Estudante / testar',0,0,null,null,
 '["30 mensagens/mês","5 conversas salvas","3 documentos/mês","Modelo de IA básico","Histórico de 7 dias","Suporte da comunidade"]'::jsonb,
 '{"messages_month":30,"conversations":5,"documents_month":3,"model":"basic","history_days":7,"citations":false,"export":false,"templates":0,"team":1,"api":false,"sso":false}'::jsonb,
 false,0),
('starter','Starter','Autônomo',3900,37400,'price_1Tlqg3J6zI3LognzI8DVluNN','price_1Tlqg3J6zI3Lognz4gBuh96Y',
 '["500 mensagens/mês","Conversas ilimitadas","50 documentos/mês","Modelo de IA avançado","Citações e fontes","Exportar conversa (PDF)","10 modelos de prompt","Suporte por e-mail"]'::jsonb,
 '{"messages_month":500,"conversations":-1,"documents_month":50,"model":"advanced","history_days":-1,"citations":true,"export":true,"templates":10,"team":1,"api":false,"sso":false}'::jsonb,
 false,1),
('pro','Pro','Advogado(a) ativo',8900,85400,'price_1Tlqg4J6zI3LognzyPHaTmKX','price_1Tlqg5J6zI3LognzmpeUhmRJ',
 '["Mensagens ilimitadas","Documentos ilimitados","Modelo de IA avançado+","Base de conhecimento dedicada","Modelos de prompt ilimitados","3 usuários","API e integrações","Suporte prioritário"]'::jsonb,
 '{"messages_month":-1,"conversations":-1,"documents_month":-1,"model":"advanced+","history_days":-1,"citations":true,"export":true,"templates":-1,"team":3,"api":true,"sso":false}'::jsonb,
 true,2),
('enterprise','Enterprise','Escritório / equipe',24900,239000,'price_1Tlqg6J6zI3Lognz9N78Obwy','price_1Tlqg7J6zI3LognzRxmSjuh7',
 '["Tudo do Pro","Usuários ilimitados","SSO e auditoria completa","Base de conhecimento da equipe","Integrações personalizadas","Suporte dedicado (SLA)"]'::jsonb,
 '{"messages_month":-1,"conversations":-1,"documents_month":-1,"model":"advanced+","history_days":-1,"citations":true,"export":true,"templates":-1,"team":-1,"api":true,"sso":true}'::jsonb,
 false,3)
on conflict (slug) do update set
  name=excluded.name, description=excluded.description, price_month=excluded.price_month, price_year=excluded.price_year,
  stripe_price_month=excluded.stripe_price_month, stripe_price_year=excluded.stripe_price_year,
  features=excluded.features, limits=excluded.limits, highlighted=excluded.highlighted, sort_order=excluded.sort_order;
