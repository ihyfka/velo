import crypto from "node:crypto";
import { supabaseAdmin } from "../config/supabase.js";

export const sessionManager = async (id) => {
  const session_id = crypto.randomBytes(32).toString("hex");
  const expiryDate = new Date(Date.now() + 1000 * 60 * 60 * 24 * 20);

  const { error: sessionError } = await supabaseAdmin.from("sessions").insert({
    session_token: session_id,
    user_id: id,
    expires_at: expiryDate,
  });

  if (sessionError)
    return { success: false, message: "Failed to create active session." };

  return {
    success: true,
    data: {
      userId: id,
      sessionId: session_id,
      expires_at: expiryDate,
    },
  };
};
