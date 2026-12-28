-- Bloqueia o envio de arquivos por clientes (papel anon).
-- O cliente não envia mais arquivos: nem pelo formulário público, nem pelo chat público.
-- A equipe (authenticated) continua podendo enviar normalmente.

-- 1) Tabela lead_files: remove insert anônimo
drop policy if exists "Anonymous can insert lead files" on public.lead_files;

-- 2) Bucket lead-files: remove upload anônimo
drop policy if exists "Anonymous can upload lead files" on storage.objects;

-- 3) Bucket lead-chat-attachments: upload restrito à equipe
drop policy if exists "Anyone can upload chat attachments" on storage.objects;
create policy "Authenticated can upload chat attachments"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'lead-chat-attachments');

-- 4) Bucket lead-attachments (chat legado): upload restrito à equipe
drop policy if exists "Qualquer um pode enviar anexos" on storage.objects;
create policy "Authenticated can upload lead attachments"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'lead-attachments');
