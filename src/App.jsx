import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { supabase } from "./lib/supabase";
import { useAuth } from "./contexts/AuthContext";
import Abas from "./components/Abas";
import Header from "./components/Header";
import RotaProtegida from "./components/RotaProtegida";
import Home from "./pages/Home";
import Cifra from "./pages/Cifra";
import { ListaRepertorios, DetalheRepertorio } from "./pages/Repertorios";
import Login from "./pages/Login";

export default function App() {
  const [musicas, setMusicas] = useState([]);
  const [status, setStatus] = useState("carregando");
  const { user } = useAuth();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!user) return;

    async function carregarMusicas() {
      const { data, error } = await supabase
        .from("songs")
        .select("*")
        .order("titulo");

      if (error) {
        setStatus("erro");
        console.error("Erro ao buscar músicas:", error.message);
        return;
      }
      setMusicas(data);
      setStatus("pronto");
    }

    carregarMusicas();
    return () => {
      setMusicas([]);
      setStatus("carregando");
    };
  }, [user?.id]);

  return (
    <>
      <Toaster
        position="top-center"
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
        <Route path="/login" element={<Login />} />

        <Route element={<RotaProtegida />}>
          <Route
            path="/"
            element={
              status === "pronto" ? (
                <Home musicas={musicas} setMusicas={setMusicas} />
              ) : (
                <p style={{ padding: 16 }}>
                  {status === "erro"
                    ? "Não foi possível carregar. Recarregue a página."
                    : "Carregando..."}
                </p>
              )
            }
          />
          <Route path="/repertorios" element={<ListaRepertorios />} />
          <Route path="/repertorios/:id" element={<DetalheRepertorio musicas={musicas} />} />
          <Route path="/musica/:id" element={<Cifra musicas={musicas} />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {user && !pathname.startsWith("/musica/") && (
        <>
          <div style={{ height: 96 }} />
          <Abas />
        </>
      )}
    </>
  );
}