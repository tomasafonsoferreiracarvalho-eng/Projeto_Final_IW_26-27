export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  if (
    !process.env.CRON_SECRET ||
    req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`
  ) {
    return res.status(401).json({ error: "Não autorizado" });
  }

  try {
    const response = await fetch(
      `${process.env.REACT_APP_SUPABASE_URL}/rest/v1/perfis?select=*&limit=1`,
      {
        headers: {
          apikey: process.env.REACT_APP_SUPABASE_PUBLISHABLE_KEY
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Erro Supabase: ${response.status}`);
    }

    return res.status(200).json({
      message: "Supabase ativa!"
    });

  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
}