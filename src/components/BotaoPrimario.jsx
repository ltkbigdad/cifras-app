import styled from "styled-components";

const BotaoPrimario = styled.button`
  min-height: 44px;
  padding: 0 ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.background};
  border: none;
  border-radius: ${({ theme }) => theme.radius};
  font-weight: 700;
  font-size: 0.875rem;
`;

export default BotaoPrimario;