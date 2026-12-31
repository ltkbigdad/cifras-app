-- ANTES: exporte a tabela songs em CSV e mova os PDFs da raiz do bucket
-- para a pasta ID-DO-USUARIO, atualizando arquivo_path.
begin;

-- remove as políticas antigas (as permissivas se somam e anulariam as novas)
do $$
declare p record;
begin
  for p in select schemaname, tablename, policyname from pg_policies
    where (schemaname = 'public' and tablename = 'songs')
       or (schemaname = 'storage' and tablename = 'objects'
           and (concat(qual, with_check) like '%partituras%'
                or qual = 'true' or with_check = 'true'))
  loop
    execute format('drop policy %I on %I.%I', p.policyname, p.schemaname, p.tablename);
  end loop;
end $$;

alter table public.songs enable row level security;

create policy songs_select on public.songs for select to authenticated
  using (user_id = auth.uid());
create policy songs_insert on public.songs for insert to authenticated
  with check (user_id = auth.uid());
create policy songs_update on public.songs for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy songs_delete on public.songs for delete to authenticated
  using (user_id = auth.uid());

create policy pdf_select on storage.objects for select to authenticated
  using (bucket_id = 'partituras' and (storage.foldername(name))[1] = auth.uid()::text);
create policy pdf_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'partituras' and (storage.foldername(name))[1] = auth.uid()::text);
create policy pdf_update on storage.objects for update to authenticated
  using (bucket_id = 'partituras' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'partituras' and (storage.foldername(name))[1] = auth.uid()::text);
create policy pdf_delete on storage.objects for delete to authenticated
  using (bucket_id = 'partituras' and (storage.foldername(name))[1] = auth.uid()::text);

commit;

-- CONFERIR: só devem aparecer as 8 políticas acima (mais as de outros buckets)
select tablename, policyname, cmd, qual, with_check from pg_policies
where tablename in ('songs', 'objects');
