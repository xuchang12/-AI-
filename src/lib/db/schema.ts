export const agentSchemaSql = `
create table if not exists agent_runs (
  id text primary key,
  user_request text not null,
  status text not null,
  report_json text,
  created_at text not null default current_timestamp,
  updated_at text not null default current_timestamp
);

create table if not exists agent_tasks (
  id text primary key,
  run_id text not null,
  title text not null,
  type text not null,
  status text not null,
  files_json text not null default '[]',
  created_at text not null default current_timestamp,
  foreign key (run_id) references agent_runs(id)
);

create table if not exists skill_usage (
  id text primary key,
  run_id text not null,
  task_id text not null,
  skill_name text not null,
  confidence real not null,
  reason text not null,
  loaded_full_skill integer not null default 0,
  output_summary text not null,
  files_json text not null default '[]',
  created_at text not null default current_timestamp,
  foreign key (run_id) references agent_runs(id)
);
`;
