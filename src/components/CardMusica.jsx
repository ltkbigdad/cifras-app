import styled from "styled-components";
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

const Titulo = styled.strong`
  color: ${({ theme }) => theme.colors.text};
`;

const Detalhes = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export default function CardMusica({ musica, onRemover }) {
  return (
    <Container>
      <Info>
        <Titulo>{musica.titulo}</Titulo>
        <Detalhes>
          {musica.artista} · Tom: {musica.tom}
        </Detalhes>
      </Info>
      <BotaoPerigo onClick={onRemover}>Remover</BotaoPerigo>
    </Container>
  );
}