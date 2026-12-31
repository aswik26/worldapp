-- QUERYA Government Services Platform — Initial Supabase PostgreSQL Schema

create extension if not exists "uuid-ossp";

-- 1. Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  phone text,
  location text,
  bio text,
  interests text[] default '{}',
  skills text[] default '{}',
  avatar_url text,
  share_location boolean default true,
  share_interests boolean default true,
  allow_connections boolean default true,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. User Roles
create table if not exists public.user_roles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('citizen', 'expert', 'admin')),
  assigned_at timestamptz default now(),
  unique (user_id)
);

-- 3. Service Categories
create table if not exists public.service_categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null unique,
  slug text not null unique,
  description text not null,
  icon_name text,
  created_at timestamptz default now()
);

-- 4. Questions
create table if not exists public.questions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  category text not null,
  title text not null,
  description text not null,
  location text,
  tags text[] default '{}',
  status text not null default 'Submitted' check (
    status in ('Submitted', 'Under Review', 'In Progress', 'Waiting for Information', 'Resolved', 'Closed')
  ),
  is_featured boolean default false,
  is_reported boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 5. Answers
create table if not exists public.answers (
  id uuid primary key default uuid_generate_v4(),
  question_id uuid not null references public.questions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  likes_count int default 0,
  is_helpful boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 6. Replies
create table if not exists public.replies (
  id uuid primary key default uuid_generate_v4(),
  answer_id uuid not null references public.answers(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  created_at timestamptz default now()
);

-- 7. Connections
create table if not exists public.connections (
  id uuid primary key default uuid_generate_v4(),
  requester_id uuid not null references public.profiles(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'rejected')),
  created_at timestamptz default now(),
  unique (requester_id, recipient_id)
);

-- 8. Messages
create table if not exists public.messages (
  id uuid primary key default uuid_generate_v4(),
  sender_id uuid not null references public.profiles(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- 9. Notifications
create table if not exists public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,
  title text not null,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- 10. Request Status History
create table if not exists public.request_status_history (
  id uuid primary key default uuid_generate_v4(),
  question_id uuid not null references public.questions(id) on delete cascade,
  status text not null,
  note text,
  changed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz default now()
);

-- 11. Attachments
create table if not exists public.attachments (
  id uuid primary key default uuid_generate_v4(),
  question_id uuid not null references public.questions(id) on delete cascade,
  file_name text not null,
  file_url text not null,
  uploaded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz default now()
);

-- 12. Reports
create table if not exists public.reports (
  id uuid primary key default uuid_generate_v4(),
  question_id uuid references public.questions(id) on delete cascade,
  reported_by uuid not null references public.profiles(id) on delete cascade,
  reason text not null,
  status text not null default 'open' check (status in ('open', 'reviewed', 'dismissed')),
  created_at timestamptz default now()
);

-- 13. Admin Activity Logs
create table if not exists public.admin_activity_logs (
  id uuid primary key default uuid_generate_v4(),
  admin_id uuid not null references public.profiles(id) on delete cascade,
  action text not null,
  target_type text,
  target_id text,
  created_at timestamptz default now()
);

-- Indexes
create index if not exists idx_questions_user_id on public.questions(user_id);
create index if not exists idx_questions_category on public.questions(category);
create index if not exists idx_questions_status on public.questions(status);
create index if not exists idx_answers_question_id on public.answers(question_id);
create index if not exists idx_messages_participants on public.messages(sender_id, recipient_id);
create index if not exists idx_notifications_user_id on public.notifications(user_id);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.service_categories enable row level security;
alter table public.questions enable row level security;
alter table public.answers enable row level security;
alter table public.replies enable row level security;
alter table public.connections enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;
alter table public.request_status_history enable row level security;
alter table public.attachments enable row level security;
alter table public.reports enable row level security;
alter table public.admin_activity_logs enable row level security;

-- Basic RLS Policies
create policy "Public profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

create policy "Categories are viewable by everyone" on public.service_categories for select using (true);

create policy "Questions are viewable by everyone" on public.questions for select using (true);
create policy "Authenticated users can create questions" on public.questions for insert with check (auth.uid() = user_id);
create policy "Users can update own questions" on public.questions for update using (auth.uid() = user_id);
create policy "Users can delete own questions" on public.questions for delete using (auth.uid() = user_id);

create policy "Answers are viewable by everyone" on public.answers for select using (true);
create policy "Authenticated users can create answers" on public.answers for insert with check (auth.uid() = user_id);
create policy "Users can update own answers" on public.answers for update using (auth.uid() = user_id);
create policy "Users can delete own answers" on public.answers for delete using (auth.uid() = user_id);

create policy "Users can view own notifications" on public.notifications for select using (auth.uid() = user_id);
create policy "Users can update own notifications" on public.notifications for update using (auth.uid() = user_id);

create policy "Users can view own messages" on public.messages for select using (auth.uid() = sender_id or auth.uid() = recipient_id);
create policy "Users can send messages" on public.messages for insert with check (auth.uid() = sender_id);
