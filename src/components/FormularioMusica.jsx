import { useState } from "react";
import styled from "styled-components";
import Input from "./Input";
import BotaoPrimario from "./BotaoPrimario";
import BotaoPerigo from "./BotaoPerigo";

const Formulario = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const campos = [
  { nome: "titulo", rotulo: "Título", required: true },
  { nome: "artista", rotulo: "Artista", required: true },
  { nome: "tom", rotulo: "Tom", required: true },
  { nome: "bpm", rotulo: "BPM", type: "number", min: 1 },
  { nome: "youtube", rotulo: "Link do YouTube", type: "url" },
];

export default function FormularioMusica({ musica, onSalvar, onCancelar }) {
  const [dados, setDados] = useState(() =>
    Object.fromEntries(campos.map(({ nome }) => [nome, musica?.[nome] ?? ""]))
  );
  const [arquivo, setArquivo] = useState(null);
  const [salvando, setSalvando] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    setSalvando(true);
    await onSalvar({ ...dados, bpm: dados.bpm ? Number(dados.bpm) : null }, arquivo);
    setSalvando(false);
  }

  return (
    <Formulario onSubmit={enviar}>
      <h3>{musica ? "Editar música" : "Nova música"}</h3>
      {campos.map(({ nome, rotulo, ...props }) => (
        <Input
          key={nome}
          {...props}
          aria-label={rotulo}
          placeholder={rotulo}
          value={dados[nome]}
          onChange={(e) => setDados({ ...dados, [nome]: e.target.value })}
        />
      ))}
      <Input
        type="file"
        accept="application/pdf"
        aria-label="PDF da cifra"
        onChange={(e) => setArquivo(e.target.files[0])}
      />
      <BotaoPrimario type="submit" disabled={salvando}>
        {salvando ? "Salvando..." : "Salvar música"}
      </BotaoPrimario>
      <BotaoPerigo type="button" onClick={onCancelar} disabled={salvando}>
        Cancelar
      </BotaoPerigo>
    </Formulario>
  );
}
