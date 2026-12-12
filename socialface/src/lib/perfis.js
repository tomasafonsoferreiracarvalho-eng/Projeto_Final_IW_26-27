import { supabase } from "./supabase";

/* ----------------------------- Perfil ----------------------------- */

// Devolve o perfil, ou null se não existir
export async function obterPerfil(username) {
  const { data, error } = await supabase
    .from("perfis")
    .select("*")
    .eq("username", username.toLowerCase())
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function obterPerfilPorId(id) {
  const { data, error } = await supabase
    .from("perfis")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function atualizarPerfil(id, { nome, bio, localizacao }) {
  const { data, error } = await supabase
    .from("perfis")
    .update({ nome, bio, localizacao })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

/* ------------------------- Publicações e gostos ------------------------- */

// meuId é opcional: serve para saber quais as publicações a que já deste gosto
export async function listarPublicacoes(autorId, meuId) {
  const { data, error } = await supabase
    .from("publicacoes")
    .select("id, texto, criado_em, gostos(count)")
    .eq("autor_id", autorId)
    .order("criado_em", { ascending: false });
  if (error) throw error;

  let meusGostos = new Set();
  if (meuId && data.length > 0) {
    const r = await supabase
      .from("gostos")
      .select("publicacao_id")
      .eq("utilizador_id", meuId)
      .in("publicacao_id", data.map((p) => p.id));
    if (r.error) throw r.error;
    meusGostos = new Set(r.data.map((g) => g.publicacao_id));
  }

  return data.map((p) => ({
    id: p.id,
    texto: p.texto,
    criado_em: p.criado_em,
    gostos: p.gostos[0]?.count ?? 0,
    comentarios: 0, // ainda não há tabela de comentários
    gostei: meusGostos.has(p.id),
  }));
}

export async function criarPublicacao(autorId, texto) {
  const { data, error } = await supabase
    .from("publicacoes")
    .insert({ autor_id: autorId, texto })
    .select("id, texto, criado_em")
    .single();
  if (error) throw error;
  return { ...data, gostos: 0, comentarios: 0, gostei: false };
}

// Se já tinhas dado gosto, tira-o; se não, dá
export async function alternarGosto(publicacaoId, utilizadorId, jaGostou) {
  const query = jaGostou
    ? supabase
        .from("gostos")
        .delete()
        .eq("publicacao_id", publicacaoId)
        .eq("utilizador_id", utilizadorId)
    : supabase
        .from("gostos")
        .insert({ publicacao_id: publicacaoId, utilizador_id: utilizadorId });
  const { error } = await query;
  if (error) throw error;
}

/* ------------------------------ Amizades ------------------------------ */

// Lista os amigos (amizades aceites) de um perfil
export async function listarAmigos(perfilId) {
  const { data, error } = await supabase
    .from("amizades")
    .select("pedido_por, pedido_a")
    .eq("estado", "aceite")
    .or(`pedido_por.eq.${perfilId},pedido_a.eq.${perfilId}`);
  if (error) throw error;

  const ids = data.map((a) => (a.pedido_por === perfilId ? a.pedido_a : a.pedido_por));
  if (ids.length === 0) return [];

  const r = await supabase.from("perfis").select("id, nome, username").in("id", ids);
  if (r.error) throw r.error;
  return r.data;
}

// "nenhuma" | "enviado" | "recebido" | "amigos"
export async function estadoAmizade(meuId, outroId) {
  const { data, error } = await supabase
    .from("amizades")
    .select("pedido_por, estado")
    .or(
      `and(pedido_por.eq.${meuId},pedido_a.eq.${outroId}),` +
        `and(pedido_por.eq.${outroId},pedido_a.eq.${meuId})`
    )
    .maybeSingle();
  if (error) throw error;
  if (!data) return "nenhuma";
  if (data.estado === "aceite") return "amigos";
  return data.pedido_por === meuId ? "enviado" : "recebido";
}

export async function pedirAmizade(meuId, outroId) {
  const { error } = await supabase
    .from("amizades")
    .insert({ pedido_por: meuId, pedido_a: outroId });
  if (error) throw error;
}