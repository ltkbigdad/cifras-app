import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function RotaProtegida() {
  const { user, carregando } = useAuth();

  if (carregando) {
    return <p style={{ padding: 16 }}>Carregando...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}