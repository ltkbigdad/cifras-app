import styled from "styled-components";
import BotaoPrimario from "../components/BotaoPrimario.jsx";
import { useState } from "react";
import Input from "../components/Input"
import CardMusica from "../components/CardMusica";

 const Conteudo = styled.main`
  padding: ${({ theme }) => theme.spacing.md};
`;


export default function Home({ musicas, setMusicas }) {
  const [titulo, setTitulo] = useState("");
  const [artista, setArtista] = useState("");
  const [tom, setTom] = useState("");
  const [cifra, setCifra] = useState("");
 
  function removerMusica(id) {
  
  setMusicas(musicas.filter((musica) => musica.id !== id));
 }


 function adicionarMusica(e) {
  e.preventDefault();

  const novaMusica = {
    id: Date.now(),
    titulo,
    artista,
    tom,
  };

  setMusicas([...musicas, novaMusica]);
  setTitulo("");
  setArtista("");
  setTom("");
}


  return (
    <Conteudo>
      <h2>Minhas músicas</h2>
      

      <form onSubmit={adicionarMusica}>
        <Input
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
        <Input
          placeholder="Artista"
          value={artista}
          onChange={(e) => setArtista(e.target.value)}
          required
        />
        <Input
          placeholder="Tom"
          value={tom}
          onChange={(e) => setTom(e.target.value)}
          required
        />
        <textarea
         placeholder="Cifra (acordes sobre a letra)"
          value={cifra}
          onChange={(e) => setCifra(e.target.value)}
        />
        {/* repita para artista e tom */}
        <BotaoPrimario type="submit">Adicionar música</BotaoPrimario>
      </form>
    
      <ul>
        {musicas.map((musica) => (
            <CardMusica 
              key={musica.id}
              musica={musica}
              onRemover={()=> removerMusica(musica.id)}/>
        ))}
      </ul>

      
    </Conteudo>
  );
}