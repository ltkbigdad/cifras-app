import { useState, useEffect } from "react";
import {supabase} from "./lib/supabase"
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Cifra from "./pages/Cifra";
import { Toaster } from "react-hot-toast";
import Login from "./pages/Login";



export default function App() {
  const [musicas, setMusicas] = useState([]);

  useEffect(() => {
  async function carregarMusicas() {
    const { data, error } = await supabase
      .from("songs")
      .select("*")
      .order("titulo");

    if (error) {
      console.error("Erro ao buscar músicas:", error.message);
      return;
    }
    setMusicas(data);
  }

      carregarMusicas();
    }, []);
  
  return (
  <>
    <Toaster position="top-center"
      toastOptions={{
        style: {
          background: "#1a1a20",
          color: "#f2f2f2",
          border: "1px solid #2a2a33",
        },
      }} 
    />
    <Header />
    <Routes>
      <Route path="/" element={<Home musicas={musicas} setMusicas={setMusicas} />}/>
      <Route path="/musica/:id" element={<Cifra musicas={musicas} />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  </>
);
}
