import styled from "styled-components";
import { Link } from "react-router-dom";
import BotaoPrimario from "./BotaoPrimario";
import BotaoPerigo from "./BotaoPerigo";

const Container = styled.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  list-style: none;
`;

const Info = styled(Link)`
  flex: 1 1 200px;
  min-height: 44px;
  justify-content: center;
  text-decoration: none;
  display: flex;
  flex-direction: column;
`;


const Titulo = styled.strong`
  color: ${({ theme }) => theme.colors.text};
`;

const Detalhes = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export default function CardMusica({ musica, onEditar, onRemover }) {
  return (
    <Container>
      <Info to={`/musica/${musica.id}`}>
        <Titulo>{musica.titulo}</Titulo>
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