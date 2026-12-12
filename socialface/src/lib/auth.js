import { supabase } from "./supabase";

// Cria a conta. O "nome" e o "username" seguem para o trigger que cria o perfil na BD.
export async function registar({ email, password, nome, username }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { nome, username: username.toLowerCase() } },
  });
  if (error) throw error;
  return data;
}

export async function entrar(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function sair() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

// Devolve o utilizador com sessão iniciada, ou null se ninguém entrou
export async function utilizadorAtual() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session?.user ?? null;
}