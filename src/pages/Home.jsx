import { useState } from "react";
import styled from "styled-components";
import toast from "react-hot-toast";
import { supabase } from "../lib/supabase";
import { enviarPdf, apagarPdf } from "../lib/arquivos";
import { useAuth } from "../contexts/AuthContext";
import Input from "../components/Input";
import BotaoPrimario from "../components/BotaoPrimario";
import BotaoPerigo from "../components/BotaoPerigo";
import CardMusica from "../components/CardMusica";
import Modal from "../components/Modal";
import FormularioMusica from "../components/FormularioMusica";

const Conteudo = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  max-width: 720px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.md};
`;

const Flutuante = styled(BotaoPrimario)`
  position: sticky;
  bottom: calc(88px + env(safe-area-inset-bottom));
  min-height: 48px;
`;

const Filtros = styled.div`
  display: flex;
  gap: 8px;
  button {
    padding: 6px 14px;
    border-radius: 99px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.textMuted};
  }
  button[aria-pressed="true"] { background: ${({ theme }) => theme.colors.primary}; color: #09090b; }
`;

const semAcento = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Home({ musicas, setMusicas }) {
  const { user } = useAuth();
  const [busca, setBusca] = useState("");
  const [editando, setEditando] = useState(null); // null, "nova" ou a música
  const [soPdf, setSoPdf] = useState(false);
  const [removendo, setRemovendo] = useState(null);

  // estado derivado: não precisa de outro useState
  const filtradas = musicas.filter((m) =>
    (!soPdf || m.arquivo_path) &&
    semAcento(`${m.titulo} ${m.artista} ${m.tom}`).includes(semAcento(busca))
  );

  async function salvar(dados, arquivo) {
    const atual = editando === "nova" ? null : editando;
    let novoPath = null;
    try {
      if (arquivo) novoPath = await enviarPdf(user.id, arquivo);
      const linha = novoPath ? { ...dados, arquivo_path: novoPath } : dados;
      const tabela = supabase.from("songs");
      const consulta = atual
        ? tabela.update(linha).eq("id", atual.id)
        : tabela.insert(linha);
      const { data, error } = await consulta.select().single();
      if (error) throw error;

      // só apaga o PDF antigo depois que a linha foi atualizada
      if (novoPath) await apagarPdf(atual?.arquivo_path);
      setMusicas((lista) =>
        atual ? lista.map((m) => (m.id === data.id ? data : m)) : [...lista, data]
      );
      setEditando(null);
      toast.success("Música salva.");
    } catch (error) {
      await apagarPdf(novoPath); // não deixa arquivo órfão
      toast.error("Não foi possível salvar a música.");
      console.error("Erro ao salvar:", error.message);
    }
  }

  async function remover() {
    const { id, arquivo_path } = removendo;
    setRemovendo(null);
    const { error } = await supabase.from("songs").delete().eq("id", id);
    if (error) {
      toast.error("Não foi possível remover a música.");
      console.error("Erro ao remover:", error.message);
      return;
    }
    await apagarPdf(arquivo_path);
    setMusicas((lista) => lista.filter((m) => m.id !== id));
    toast.success("Música removida.");
  }

  return (
    <Conteudo>
      <div>
        <h2>Músicas</h2>
        <small>{musicas.length} cadastradas</small>
      </div>
      <Input
        type="search"
        aria-label="Buscar por título ou artista"
        placeholder="Buscar por título ou artista"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />
      <Filtros>
        <button aria-pressed={!soPdf} onClick={() => setSoPdf(false)}>Todas</button>
        <button aria-pressed={soPdf} onClick={() => setSoPdf(true)}>Com PDF</button>
      </Filtros>
      {busca && <small>{filtradas.length} resultado(s)</small>}

      {musicas.length === 0 && <p>Seu repertório está vazio. Adicione a primeira música.</p>}
      {musicas.length > 0 && filtradas.length === 0 && <p>Nada encontrado para “{busca}”.</p>}

      <ul>
        {filtradas.map((m) => (
          <CardMusica
            key={m.id}
            musica={m}
            onEditar={() => setEditando(m)}
            onRemover={() => setRemovendo(m)}
          />
        ))}
      </ul>
      <Flutuante onClick={() => setEditando("nova")}>+ Nova música</Flutuante>

      {editando && (
        <Modal onFechar={() => setEditando(null)}>
          <FormularioMusica
            musica={editando === "nova" ? null : editando}
            onSalvar={salvar}
            onCancelar={() => setEditando(null)}
          />
        </Modal>
      )}

      {removendo && (
        <Modal onFechar={() => setRemovendo(null)}>
          <Conteudo as="div">
            <p>Remover “{removendo.titulo}” e o PDF dela?</p>
            <BotaoPerigo onClick={remover}>Remover</BotaoPerigo>
            <BotaoPrimario onClick={() => setRemovendo(null)}>Cancelar</BotaoPrimario>
          </Conteudo>
        </Modal>
      )}
    </Conteudo>
  );
}
