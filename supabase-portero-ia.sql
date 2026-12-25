-- Taller POD — Contador diario del portero de la IA (api/ia.js)
-- Ejecutar UNA vez en Supabase > SQL Editor > Run (proyecto taller-pod).
-- Solo añade: no toca pod_project_sync ni tus datos. Se puede repetir sin daño.

begin;

create table if not exists public.ia_uso (
  user_id uuid not null references auth.users (id) on delete cascade,
  dia date not null,
  pedidos integer not null default 0,
  primary key (user_id, dia)
);

-- Nadie la lee ni la escribe directamente: solo la función de abajo.
alter table public.ia_uso enable row level security;
revoke all on table public.ia_uso from public, anon, authenticated;

-- Suma (o solo mira) los pedidos de hoy de quien tiene la sesión. No permite tocar los de otra persona ni restar.
create or replace function public.ia_contar(p_sumar boolean default true)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_quien uuid := (select auth.uid());
  v_dia date := (now() at time zone 'America/Bogota')::date;
  v_total integer;
begin
  if v_quien is null then
    raise exception 'sin sesion' using errcode = '42501';
  end if;
  if p_sumar then
    insert into public.ia_uso as u (user_id, dia, pedidos)
    values (v_quien, v_dia, 1)
    on conflict (user_id, dia) do update set pedidos = u.pedidos + 1
    returning u.pedidos into v_total;
    delete from public.ia_uso as viejo where viejo.user_id = v_quien and viejo.dia < v_dia - 60;
  else
    select u.pedidos into v_total from public.ia_uso as u where u.user_id = v_quien and u.dia = v_dia;
  end if;
  return coalesce(v_total, 0);
end
$$;

revoke all on function public.ia_contar(boolean) from public, anon;
grant execute on function public.ia_contar(boolean) to authenticated;

commit;
