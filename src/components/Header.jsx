import styled from "styled-components";
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";
import Logo from "./Logo";
import BotaoPerigo from "./BotaoPerigo";

const Container = styled.header`
  position: sticky;
  z-index: 10;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
  min-height: 44px;
  padding: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Titulo = styled.h1`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1rem;
`;

export default function Header() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <Container>
      <Titulo><Logo /> Meu Repertório</Titulo>
      {user && (
        <BotaoPerigo onClick={() => supabase.auth.signOut()}>Sair</BotaoPerigo>
      )}
    </Container>
  );
}