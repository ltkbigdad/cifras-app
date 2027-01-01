import styled from "styled-components";

const BotaoPerigo = styled.button`
  min-height: 44px;
  padding: 0 14px;
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.danger};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  &:hover { border-color: ${({ theme }) => theme.colors.danger}; }
`;

export default BotaoPerigo;