import dotenv from "dotenv";
dotenv.config();
import { createClient } from "@supabase/supabase-js";

export const supabaseAdmin = createClient(
  process.env.SB_URL,
  process.env.SB_SRK,
);

export const supabaseClient = createClient(
  process.env.SB_URL,
  process.env.SB_AK,
);
