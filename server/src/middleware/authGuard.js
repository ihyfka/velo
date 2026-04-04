import { createClient } from "@supabase/supabase-js";

export const hasAuth = async (req, res, next) => {
  const token = req.cookies.access_token;
  if (!token) return res.status(401).json({ error: "Unauthorized: No session found" });

  const authenticatedSupabaseClient = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY,
    {
      global: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    },
  );
  req.supabase = authenticatedSupabaseClient;
  next();
};

