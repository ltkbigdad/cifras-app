import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import toast from "react-hot-toast";
import { supabase } from "../lib/supabase";
import Input from "../components/Input";
import Logo from "../components/Logo";
import BotaoPrimario from "../components/BotaoPrimario";

const Conteudo = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  max-width: 420px;
  margin: 0 auto;
  padding: 12vh ${({ theme }) => theme.spacing.md};
`;

const Titulo = styled.h2`
  font-size: 1.5rem;
  text-align: center;
`;

const Subtitulo = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  text-align: center;
`;

const Formulario = styled.form`
  padding: 24px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const Campo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Rotulo = styled.label`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const BotaoTexto = styled.button`
  min-height: 44px;
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.primary};
`;

export default function Login() {
  const [modo, setModo] = useState("entrar");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [enviando, setEnviando] = useState(false);
  const navigate = useNavigate();

  async function enviar(e) {
    e.preventDefault();
    setEnviando(true);

    if (modo === "entrar") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: senha,
      });

      if (error) {
        toast.error("E-mail ou senha incorretos.");
        console.error("Erro no login:", error.message);
      } else {
        navigate("/");
      }
    } else {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: senha,
      });

      if (error) {
        toast.error("Não foi possível criar a conta.");
        console.error("Erro no cadastro:", error.message);
      } else if (data.session) {
        // confirmação desligada: o cadastro já vem com a sessão aberta
        toast.success("Conta criada!");
        navigate("/");
      } else {
        toast.success("Conta criada! Confira seu e-mail para confirmar.");
        setModo("entrar");
        setSenha("");
      }
    }

    setEnviando(false);
  }

  return (
    <Conteudo>
      <div style={{ textAlign: "center" }}><Logo size={56} /></div>
      <Titulo>Meu Repertório</Titulo>
      <Subtitulo>
        {modo === "entrar"
          ? "Entre para acessar suas cifras e partituras"
          : "Crie sua conta para começar"}
      </Subtitulo>

      <Formulario onSubmit={enviar}>
        <Campo>
          <Rotulo htmlFor="email">E-mail</Rotulo>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Campo>

        <Campo>
          <Rotulo htmlFor="senha">Senha</Rotulo>
          <Input
            id="senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            minLength={6}
            required
          />
        </Campo>

        <BotaoPrimario type="submit" disabled={enviando}>
          {modo === "entrar" ? "Entrar" : "Criar conta"}
        </BotaoPrimario>
      </Formulario>

      <BotaoTexto
        type="button"
        onClick={() => setModo(modo === "entrar" ? "criar" : "entrar")}
      >
        {modo === "entrar"
          ? "Não tem conta? Criar conta"
          : "Já tenho conta. Entrar"}
      </BotaoTexto>
    </Conteudo>
  );
}