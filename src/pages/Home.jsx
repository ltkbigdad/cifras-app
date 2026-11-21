import styled from "styled-components";
import BotaoPrimario from "../components/BotaoPrimario.jsx";
import { useState } from "react";
import Input from "../components/Input"
import CardMusica from "../components/CardMusica";
import { supabase } from "../lib/supabase";
import toast from "react-hot-toast";
import { useAuth } from "../contexts/AuthContext";

 const Conteudo = styled.main`
  padding: ${({ theme }) => theme.spacing.md};
`;

const Formulario = styled.form`
 display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.lg};

`

export default function Home({ musicas, setMusicas }) {
  const [titulo, setTitulo] = useState("");
  const [artista, setArtista] = useState("");
  const [tom, setTom] = useState("");
  const [bpm, setBpm] = useState("");
  const [youtube, setYoutube] = useState("");
  const [arquivo, setArquivo] = useState(null);
  const { user } = useAuth();
 
 async function removerMusica(id) {
  const { error } = await supabase.from("songs").delete().eq("id", id);

  if (error) {
    toast.error("Não foi possível remover a música.");
    console.error("Erro ao remover:", error.message);
    return;
  }

  setMusicas(musicas.filter((musica) => musica.id !== id));
  toast.success("Música removida.");
}

async function adicionarMusica(e) {
  e.preventDefault();

  let arquivoPath = null;

  if (arquivo) {
    const nome = `${user.id}/${gerarNomeArquivo(arquivo)}`;
    const { error: erroUpload } = await supabase.storage
      .from("partituras")
      .upload(nome, arquivo);

    if (erroUpload) {
      toast.error("Não foi possível enviar o PDF.");
      console.error("Erro no upload:", erroUpload.message);
      return;
    }
    arquivoPath = nome;
  }

  const { data, error } = await supabase
    .from("songs")
    .insert({
      titulo,
      artista,
      tom,
      bpm: bpm ? Number(bpm) : null,
      youtube,
      arquivo_path: arquivoPath,
    })
    .select()
    .single();

  if (error) {
    toast.error("Não foi possível salvar a música.");
    console.error("Erro ao salvar:", error.message);
    return;
  }

  setMusicas([...musicas, data]);
  setTitulo("");
  setArtista("");
  setTom("");
  setBpm("");
  setYoutube("");
  setArquivo(null);
  toast.success("Música cadastrada!");
}



function gerarNomeArquivo(file) {
  const nomeLimpo = file.name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9.]+/g, "-")
    .toLowerCase();
  return `${Date.now()}-${nomeLimpo}`;
}


  return (
    <Conteudo>
      <h2>Minhas músicas</h2>
      

      <Formulario onSubmit={adicionarMusica}>
        <Input
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
        <Input
          placeholder="Artista"
          value={artista}
          onChange={(e) => setArtista(e.target.value)}
          required
        />
        <Input
          placeholder="Tom"
          value={tom}
          onChange={(e) => setTom(e.target.value)}
          required
        />
        <Input
          type="number"
          placeholder="BPM"
          value={bpm}
          onChange={(e) => setBpm(e.target.value)}
        />
        <Input
          type="url"
          placeholder="Link do YouTube"
          value={youtube}
          onChange={(e) => setYoutube(e.target.value)}
        />
        <Input
          type="file"
          accept="application/pdf"
          onChange={(e) => setArquivo(e.target.files[0])}
        />
        {/* repita para artista e tom */}
        <BotaoPrimario type="submit">Adicionar música.</BotaoPrimario>
      </Formulario>
    
      <ul>
        {musicas.map((musica) => (
            <CardMusica 
              key={musica.id}
              musica={musica}
              onRemover={()=> removerMusica(musica.id)}/>
        ))}
      </ul>

      
    </Conteudo>
  );
}