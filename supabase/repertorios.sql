-- Cria tabelas novas; não altera nem apaga as existentes
begin;
create table public.repertorios (
  id bigint generated always as identity primary key,
  nome text not null,
  user_id uuid not null default auth.uid() references auth.users on delete cascade
);
create table public.repertorio_musicas (
  repertorio_id bigint not null references public.repertorios on delete cascade,
  song_id bigint not null references public.songs on delete cascade,
  posicao int not null,
  primary key (repertorio_id, song_id)
);
alter table public.repertorios enable row level security;
alter table public.repertorio_musicas enable row level security;

create policy rep_dono on public.repertorios for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- o item só vale se o repertório E a música forem do usuário
create policy item_dono on public.repertorio_musicas for all to authenticated
  using (exists (select 1 from public.repertorios r
    where r.id = repertorio_id and r.user_id = auth.uid()))
  with check (
    exists (select 1 from public.repertorios r
      where r.id = repertorio_id and r.user_id = auth.uid())
    and exists (select 1 from public.songs s
      where s.id = song_id and s.user_id = auth.uid()));
commit;
