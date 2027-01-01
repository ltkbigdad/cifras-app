import { useEffect, useRef } from "react";
import styled from "styled-components";

const Dialogo = styled.dialog`
  margin: auto;
  width: min(420px, 92vw);
  padding: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 16px !important;
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};

  &::backdrop {
    background: rgba(0, 0, 0, 0.7);
  }
`;

// <dialog> nativo: já prende o foco e fecha com Esc
export default function Modal({ onFechar, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo.open) dialogo.showModal();
  }, []);

  return (
    <Dialogo ref={ref} onCancel={(e) => { e.preventDefault(); onFechar(); }}>
      {children}
    </Dialogo>
  );
}
