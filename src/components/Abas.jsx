import styled from "styled-components";
import { NavLink } from "react-router-dom";

const Barra = styled.nav`
  position: fixed;
  inset: auto 0 0 0;
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const Aba = styled(NavLink)`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 48px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;

  &.active {
    color: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export default function Abas() {
  return (
    <Barra>
      <Aba to="/" end>Músicas</Aba>
      <Aba to="/repertorios">Repertórios</Aba>
    </Barra>
  );
}
