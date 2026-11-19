import styled from "styled-components";
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

const Conteudo = styled.main`
  padding: ${({ theme }) => theme.spacing.md};
`;

const Voltar = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;
`;

const Detalhes = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Visualizador = styled.iframe`
  width: 100%;
  height: 80vh;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.colors.surface};
`;

const AbrirNovaAba = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: ${({ theme }) => theme.colors.primary};
`;

const LinkYoutube = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: ${({ theme }) => theme.colors.primary};
`;

export default function Cifra({ musicas }) {

  const { id } = useParams();
  const musica = musicas.find((m) => m.id === Number(id));
  const [urlArquivo, setUrlArquivo] = useState("");

  useEffect(() => {
  async function buscarUrl() {
    if (!musica?.arquivo_path) {
      setUrlArquivo("");
      return;
    }
    const { data, error } = await supabase.storage
      .from("partituras")
      .createSignedUrl(musica.arquivo_path, 3600);

    if (error) {
      console.error("Erro ao gerar link:", error.message);
      return;
    }
    setUrlArquivo(data.signedUrl);
  }
  buscarUrl();
}, [musica?.arquivo_path]);

  if (!musica) {
    return (
      <Conteudo>
        <Voltar to="/">← Voltar</Voltar>
        <p>Música não encontrada.</p>
      </Conteudo>
    );
  }

  



  return (
    <Conteudo>
      <Voltar to="/">← Voltar</Voltar>
      <h2>{musica.titulo}</h2>
      <Detalhes>
        {musica.artista} · Tom: {musica.tom}
        {musica.bpm && ` · ${musica.bpm} BPM`}
      </Detalhes>

      {musica.youtube && (
          <LinkYoutube href={musica.youtube} target="_blank" rel="noreferrer">
            ▶ Ouvir no YouTube
          </LinkYoutube>
        )}

      {urlArquivo ? (
        <>
          <Visualizador src={urlArquivo} title={musica.titulo} />
          <AbrirNovaAba href={urlArquivo} target="_blank" rel="noreferrer">
            Abrir em tela cheia
          </AbrirNovaAba>
        </>
      ) : (
        <p>Esta música ainda não tem arquivo.</p>
      )}
    </Conteudo>
  );
}