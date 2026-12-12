import { createClient } from "@supabase/supabase-js";

// Estas variáveis vêm do ficheiro .env.local (na pasta socialface, ao lado do package.json)
const url = process.env.REACT_APP_SUPABASE_URL;
const chave = process.env.REACT_APP_SUPABASE_PUBLISHABLE_KEY;

if (!url || !chave) {
  throw new Error(
    "Faltam REACT_APP_SUPABASE_URL ou REACT_APP_SUPABASE_PUBLISHABLE_KEY no .env.local. " +
      "Depois de os adicionares, pára e volta a correr o npm start."
  );
}

// Um único cliente para a app toda: importa sempre este
export const supabase = createClient(url, chave);