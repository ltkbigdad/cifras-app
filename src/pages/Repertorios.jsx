import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import styled from "styled-components";
import toast from "react-hot-toast";
import { supabase } from "../lib/supabase";
import { buscarItens } from "../lib/repertorios";
import Input from "../components/Input";
import BotaoPrimario from "../components/BotaoPrimario";
import BotaoPerigo from "../components/BotaoPerigo";

const Conteudo = styled.main`
  max-width: 720px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.md};
`;

const Linha = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  align-items: center;
  margin: ${({ theme }) => theme.spacing.sm} 0;
  > :first-child { flex: 1; min-width: 0; }
`;

const Item = styled(Link)`
  display: flex;
  align-items: center;
  min-height: 44px;
  color: ${({ theme }) => theme.colors.text};
`;

const Seletor = styled(Input).attrs({ as: "select" })`
  width: 100%;
`;

function falhou(error) {
  toast.error("Não foi possível concluir. Tente de novo.");
  console.error("Erro no repertório:", error.message);
}

export function ListaRepertorios() {
  const [lista, setLista] = useState([]);
  const [nome, setNome] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    supabase.from("repertorios").select("*").order("nome")
      .then(({ data, error }) => (error ? falhou(error) : setLista(data)));
  }, []);

  async function criar(e) {
    e.preventDefault();
    const { data, error } = await supabase
      .from("repertorios").insert({ nome: nome.trim() }).select().single();
    if (error) return falhou(error);
    navigate(`/repertorios/${data.id}`);
  }

  return (
    <Conteudo>
      <h2>Repertórios</h2>
      <Linha as="form" onSubmit={criar}>
        <Input aria-label="Nome do repertório" placeholder="Nome do repertório"
          value={nome} onChange={(e) => setNome(e.target.value)} required />
        <BotaoPrimario type="submit">Criar</BotaoPrimario>
      </Linha>
      {lista.map((r) => (
        <Item key={r.id} to={`/repertorios/${r.id}`}>{r.nome}</Item>
      ))}
    </Conteudo>
  );
}

export function DetalheRepertorio({ musicas }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ids, setIds] = useState([]);
  const [ocupado, setOcupado] = useState(false);
  const itens = ids.map((s) => musicas.find((m) => m.id === s)).filter(Boolean);

  useEffect(() => {
    buscarItens(id).then(setIds).catch(falhou);
  }, [id]);

  // grava a nova ordem; a tela só muda se o banco aceitar
  async function salvarOrdem(novos) {
    setOcupado(true);
    const { error } = await supabase.from("repertorio_musicas").upsert(
      novos.map((song_id, posicao) => ({ repertorio_id: Number(id), song_id, posicao }))
    );
    if (error) falhou(error);
    else setIds(novos);
    setOcupado(false);
  }

  function mover(indice, passo) {
    const novos = [...ids];
    [novos[indice], novos[indice + passo]] = [novos[indice + passo], novos[indice]];
    salvarOrdem(novos);
  }

  async function tirar(songId) {
    const { error } = await supabase.from("repertorio_musicas").delete()
      .eq("repertorio_id", id).eq("song_id", songId);
    if (error) return falhou(error);
    setIds((atual) => atual.filter((s) => s !== songId));
  }

  async function excluir() {
    if (!window.confirm("Excluir este repertório? As músicas continuam salvas.")) return;
    const { error } = await supabase.from("repertorios").delete().eq("id", id);
    if (error) return falhou(error);
    navigate("/repertorios");
  }

  return (
    <Conteudo>
      <Item to="/repertorios">← Repertórios</Item>
      <Seletor value="" disabled={ocupado} aria-label="Adicionar música"
        onChange={(e) => salvarOrdem([...ids, Number(e.target.value)])}>
        <option value="" disabled>Adicionar música...</option>
        {musicas.filter((m) => !ids.includes(m.id)).map((m) => (
          <option key={m.id} value={m.id}>{m.titulo}</option>
        ))}
      </Seletor>
      {itens.map((m, i) => (
        <Linha key={m.id}>
          <Item to={`/musica/${m.id}?r=${id}`}>{i + 1}. {m.titulo}</Item>
          <BotaoPrimario aria-label="Subir" disabled={ocupado || i === 0}
            onClick={() => mover(i, -1)}>↑</BotaoPrimario>
          <BotaoPrimario aria-label="Descer" disabled={ocupado || i === itens.length - 1}
            onClick={() => mover(i, 1)}>↓</BotaoPrimario>
          <BotaoPerigo aria-label="Tirar da lista" onClick={() => tirar(m.id)}>✕</BotaoPerigo>
        </Linha>
      ))}
      <BotaoPerigo onClick={excluir}>Excluir repertório</BotaoPerigo>
    </Conteudo>
  );
}
