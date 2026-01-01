-- Create tasks table
create table tasks (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  status text not null default 'todo' check (status in ('todo', 'in-progress', 'done')),
  assignee_id uuid references auth.users(id),
  user_id uuid references auth.users(id) not null,
  due_date timestamp with time zone,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table tasks enable row level security;

-- Create policies
create policy "Users can view all tasks" on tasks
  for select using (true);

create policy "Users can create tasks" on tasks
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own tasks or tasks assigned to them" on tasks
  for update using (
    auth.uid() = user_id or 
    auth.uid() = assignee_id
  );

create policy "Users can delete their own tasks" on tasks
  for delete using (auth.uid() = user_id);
