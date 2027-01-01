import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: Inter, system-ui, -apple-system, sans-serif;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    -webkit-tap-highlight-color: transparent;
  }

  input, select { font: inherit; }
  ul { list-style: none; }
  h2 { font-size: 1.5rem; letter-spacing: -0.02em; }
  @media (min-width: 768px) { #root:has(.abas) { padding-left: 16rem; } }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }

  button:disabled {
    opacity: 0.5;
    cursor: default;
  }

  button {
    font: inherit;
    cursor: pointer;
  }
`;