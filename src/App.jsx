import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Cifra from "./pages/Cifra";

const musicasIniciais = [
  {
    id: 1,
    titulo: "Oceanos",
    artista: "Hillsong United",
    tom: "D",
    cifra: "D        A\nTua voz me chama\nBm       G\nSobre as águas",
  },
  {
    id: 2,
    titulo: "Trem Bala",
    artista: "Ana Vilela",
    tom: "G",
    cifra: "G      D\nNão é sobre ter\nEm     C\nTodas as pessoas",
  },
  {
    id: 3,
    titulo: "Sozinho",
    artista: "Caetano Veloso",
    tom: "C",
    cifra: "C       G\nÀs vezes no silêncio\nAm      F\nda noite",
  },
];

export default function App() {
  const [musicas, setMusicas] = useState(musicasIniciais);
  
  return (
    <>
      <Header />
       <Routes>
        <Route
          path="/"
          element={<Home musicas={musicas} setMusicas={setMusicas} />}
        />
         <Route path="/musica/:id" element={<Cifra musicas={musicas} />} />
        </Routes>
    </>
  );
}
