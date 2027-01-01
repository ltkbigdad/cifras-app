import { useState, useEffect, lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { supabase } from "./lib/supabase";
import { useAuth } from "./contexts/AuthContext";
import Abas from "./components/Abas";
import Header from "./components/Header";
import RotaProtegida from "./components/RotaProtegida";
import Home from "./pages/Home";
import Login from "./pages/Login";

// telas menos usadas só são baixadas quando abertas
const Cifra = lazy(() => import("./pages/Cifra"));
const repertorios = () => import("./pages/Repertorios");
const ListaRepertorios = lazy(() =>
  repertorios().then((m) => ({ default: m.ListaRepertorios }))
);
const DetalheRepertorio = lazy(() =>
  repertorios().then((m) => ({ default: m.DetalheRepertorio }))
);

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
    // recarrega só quando troca a conta, não a cada renovação do token
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#18181b",
            color: "#fafafa",
            border: "1px solid #27272a",
          },
        }}
      />
      <Header />
      <Suspense fallback={<p style={{ padding: 16 }}>Carregando...</p>}>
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
      </Suspense>
      {user && !pathname.startsWith("/musica/") && (
        <>
          <div style={{ height: 96 }} />
          <Abas />
        </>
      )}
    </>
  );
}