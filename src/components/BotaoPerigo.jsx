import styled from "styled-components";

const BotaoPerigo = styled.button`
 min-height: 44px;
 background: transparent;
 color: ${({ theme }) => theme.colors.danger};
 border: 1px solid ${({ theme }) => theme.colors.danger};
 border-radius: ${({ theme }) => theme.radius};
 padding: 0 ${({ theme }) => theme.spacing.lg};

 &:active {
  background: ${({ theme }) => theme.colors.danger};
  color: ${({ theme }) => theme.colors.text};
 }
`;

export default BotaoPerigo;