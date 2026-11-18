import styled from "styled-components";

const Input = styled.input`
 min-height: 44px;
 padding: 0 ${({ theme }) => theme.spacing.md};
 background: ${({ theme }) => theme.colors.surface};
 color: ${({ theme }) => theme.colors.text};
 border: 1px solid ${({ theme }) => theme.colors.border};
 border-radius: ${({ theme }) => theme.radius};
 font-size: 1rem;


 &:focus {
  outline: none;
  border-color: ${({ theme }) => theme.colors.primary};
 }
`;
export default Input;