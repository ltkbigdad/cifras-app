import styled from "styled-components";
import { NavLink } from "react-router-dom";

const Barra = styled.nav`
  position: fixed;
  inset: auto 0 0 0;
  z-index: 11;
  display: flex;
  gap: 8px;
  padding: 8px 12px calc(8px + env(safe-area-inset-bottom));
  background: ${({ theme }) => theme.colors.background};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  @media (min-width: 768px) {
    inset: 0 auto 0 0;
    width: 16rem;
    flex-direction: column;
    padding: 72px 16px;
    border-top: 0;
    border-right: 1px solid ${({ theme }) => theme.colors.border};
    a { flex: 0; justify-content: flex-start; padding: 0 12px; }
  }
`;

const Aba = styled(NavLink)`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 44px;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radius};
  color: ${({ theme }) => theme.colors.textMuted};
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  &.active {
    color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.tint};
    border-color: rgba(245, 158, 11, 0.25);
  }
`;

export default function Abas() {
  return (
    <Barra className="abas">
      <Aba to="/" end>Músicas</Aba>
      <Aba to="/repertorios">Repertórios</Aba>
    </Barra>
  );
}
