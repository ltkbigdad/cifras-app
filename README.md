# Meu Repertório

App para músicos guardarem cifras e partituras em PDF, montar repertórios e usar no palco.

## Funcionalidades
- Login e dados isolados por usuário (Row Level Security)
- Cadastro, busca, edição e remoção de músicas com PDF
- Repertórios com ordem e navegação Anterior/Próxima
- Modo palco e instalação como app (precisa de internet)

## Tecnologias
React, Vite, styled-components, React Router e Supabase. Deploy na Vercel.

## Como rodar
1. `npm install`
2. Copie `.env.example` para `.env` e preencha a URL e a chave publishable do Supabase.
3. `npm run dev`

## Banco de dados
A tabela `songs` (titulo, artista, tom, bpm, youtube, arquivo_path, user_id) e o bucket privado `partituras` precisam existir. Depois rode `supabase/rls.sql` e `supabase/repertorios.sql` no SQL Editor.

Nunca coloque a chave secret ou service_role no front-end.
