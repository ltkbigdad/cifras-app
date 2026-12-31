import styled from "styled-components";
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Navegacao from "../components/Navegacao";
import BotaoPrimario from "../components/BotaoPrimario";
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
  height: ${({ $palco }) => ($palco ? "calc(100dvh - 44px)" : "80vh")};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.colors.surface};
  ${({ $palco }) => $palco && "position: fixed; left: 0; bottom: 0; z-index: 2;"}
`;

const BotaoPalco = styled(BotaoPrimario)`
  display: block;
  ${({ $palco }) => $palco && "position: fixed; top: 0; right: 0; z-index: 3;"}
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
  const [assinada, setAssinada] = useState({ path: "", url: "" });
  // evita mostrar o PDF da música anterior ao trocar
  const urlArquivo = assinada.path === musica?.arquivo_path ? assinada.url : "";

  useEffect(() => {
  async function buscarUrl() {
    if (!musica?.arquivo_path) {
      return;
    }
    const { data, error } = await supabase.storage
      .from("partituras")
      .createSignedUrl(musica.arquivo_path, 3600);

    if (error) {
      console.error("Erro ao gerar link:", error.message);
      return;
    }
    setAssinada({ path: musica.arquivo_path, url: data.signedUrl });
  }
  buscarUrl();
}, [musica?.arquivo_path]);

  const [palco, setPalco] = useState(false);

  // modo palco: mantém a tela acesa (onde o navegador permitir)
  useEffect(() => {
    if (!palco) return;
    const trava = navigator.wakeLock?.request("screen").catch(() => null);
    return () => {
      trava?.then((t) => t?.release());
    };
  }, [palco]);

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

      <Navegacao musicaId={musica.id} palco={palco} />

      {urlArquivo ? (
        <>
          <BotaoPalco $palco={palco} onClick={() => setPalco(!palco)}>
            {palco ? "Sair do modo palco" : "Modo palco"}
          </BotaoPalco>
          <Visualizador $palco={palco} src={urlArquivo} title={musica.titulo} />
          <AbrirNovaAba href={urlArquivo} target="_blank" rel="noreferrer">
            Abrir em tela cheia
          </AbrirNovaAba>
        </>
      ) : (
        <p>{musica.arquivo_path ? "Carregando PDF..." : "Esta música ainda não tem arquivo."}</p>
      )}
    </Conteudo>
  );
}