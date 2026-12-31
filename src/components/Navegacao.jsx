import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import styled from "styled-components";
import { buscarItens } from "../lib/repertorios";
import BotaoPrimario from "./BotaoPrimario";

const Barra = styled.nav`
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
  ${({ $palco }) =>
    $palco && "position: fixed; top: 0; left: 0; z-index: 3;"}
`;

export default function Navegacao({ musicaId, palco }) {
  const [params] = useSearchParams();
  const repertorio = params.get("r");
  const navigate = useNavigate();
  const [ids, setIds] = useState([]);

  useEffect(() => {
    if (repertorio) buscarItens(repertorio).then(setIds).catch(console.error);
  }, [repertorio]);

  const i = ids.indexOf(musicaId);
  if (!repertorio || i < 0) return null;
  const ir = (s) => navigate(`/musica/${s}?r=${repertorio}`, { replace: true });

  return (
    <Barra $palco={palco}>
      <BotaoPrimario disabled={i === 0} onClick={() => ir(ids[i - 1])}>Anterior</BotaoPrimario>
      <BotaoPrimario disabled={i === ids.length - 1} onClick={() => ir(ids[i + 1])}>Próxima</BotaoPrimario>
    </Barra>
  );
}
