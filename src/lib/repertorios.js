import { supabase } from "./supabase";

export async function buscarItens(repertorioId) {
  const { data, error } = await supabase
    .from("repertorio_musicas")
    .select("song_id, posicao")
    .eq("repertorio_id", repertorioId)
    .order("posicao");
  if (error) throw error;
  return data.map((item) => item.song_id);
}
