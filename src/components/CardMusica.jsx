import styled from "styled-components";
import { Link } from "react-router-dom";

const Container = styled.li`
  display: flex;
    align-items: center;
  gap: 12px;
  padding: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  list-style: none;
`;

const Info = styled(Link)`
  flex: 1;
  min-width: 0;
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

const Tom = styled.span`
  display: grid;
  place-items: center;
  flex: 0 0 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.colors.tint};
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700;
`;

const Icone = styled.button`
  width: 40px;
  height: 44px;
  background: none;
  border: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  &:hover { color: ${({ theme }) => theme.colors.primary}; }
`;

export default function CardMusica({ musica, onEditar, onRemover }) {
  return (
    <Container>
      <Tom title="Tom">{musica.tom}</Tom>
      <Info to={`/musica/${musica.id}`}>
        <Titulo>{musica.titulo}</Titulo>
        <Detalhes>
          {musica.artista}{musica.bpm && ` • ${musica.bpm} BPM`} • {musica.arquivo_path ? "PDF" : "Sem PDF"}
        </Detalhes>
      </Info>
      <Icone onClick={onEditar} aria-label="Editar">✎</Icone>
      <Icone onClick={onRemover} aria-label="Remover">✕</Icone>
    </Container>
  );
}
