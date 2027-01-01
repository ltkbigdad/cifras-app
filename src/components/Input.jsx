import styled from "styled-components";

const Input = styled.input`
  width: 100%;
  min-height: 44px;
  padding: 0 14px;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  font-size: 0.9rem;
  &:focus { outline: none; border-color: ${({ theme }) => theme.colors.primary}; }
`;
export default Input;