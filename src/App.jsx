import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { supabase } from "./lib/supabase";
import { useAuth } from "./contexts/AuthContext";
import Header from "./components/Header";
import RotaProtegida from "./components/RotaProtegida";
import Home from "./pages/Home";
import Cifra from "./pages/Cifra";
import Login from "./pages/Login";

export default function App() {
  const [musicas, setMusicas] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setMusicas([]);
      return;
    }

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
  }, [user]);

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
            element={<Home musicas={musicas} setMusicas={setMusicas} />}
          />
          <Route path="/musica/:id" element={<Cifra musicas={musicas} />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}