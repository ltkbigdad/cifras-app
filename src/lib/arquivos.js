import { supabase } from "./supabase";

export async function enviarPdf(userId, file) {
  const nome = file.name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9.]+/g, "-")
    .toLowerCase();
  const path = `${userId}/${Date.now()}-${nome}`;
  const { error } = await supabase.storage.from("partituras").upload(path, file);
  if (error) throw error;
  return path;
}

export async function apagarPdf(path) {
  if (!path) return;
  const { error } = await supabase.storage.from("partituras").remove([path]);
  if (error) console.error("PDF não apagado:", error.message);
}
