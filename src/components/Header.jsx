import styled from "styled-components";

const Container = styled.header`
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Titulo = styled.h1`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.primary};
`;

export default function Header() {
  return (
    <Container>
      <Titulo>🎸 Meu Repertório</Titulo>
    </Container>
  );
}