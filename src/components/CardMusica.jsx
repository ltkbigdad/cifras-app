import styled from "styled-components";
import { Link } from "react-router-dom";
import BotaoPrimario from "./BotaoPrimario";
import BotaoPerigo from "./BotaoPerigo";

const Container = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  list-style: none;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
`;


const TituloLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 700;
  text-decoration: none;
`;

const Detalhes = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export default function CardMusica({ musica, onEditar, onRemover }) {
  return (
    <Container>
      <Info>
        <TituloLink to={`/musica/${musica.id}`}>{musica.titulo}</TituloLink>
        <Detalhes>
          {musica.artista} · Tom: {musica.tom}
          {musica.bpm && ` · ${musica.bpm} BPM`}
        </Detalhes>
      </Info>
      <BotaoPrimario onClick={onEditar}>Editar</BotaoPrimario>
      <BotaoPerigo onClick={onRemover}>Remover</BotaoPerigo>
    </Container>
  );
}