import styled from "styled-components";
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";
import BotaoPerigo from "./BotaoPerigo";

const Container = styled.header`
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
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
  const { user } = useAuth();

  return (
    <Container>
      <Titulo>🎸 Meu Repertório</Titulo>
      {user && (
        <BotaoPerigo onClick={() => supabase.auth.signOut()}>Sair</BotaoPerigo>
      )}
    </Container>
  );
}