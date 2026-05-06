import { supabaseAdmin } from "../config/supabase.js";

export const requireAuth = async (req, res, next) => {
  try {
    const sessionId = req.cookies.vsid;
    if (!sessionId)
      return res
        .status(401)
        .json({ user: null, error: "Unauthorized. Please log in." });

    const { data: session, error } = await supabaseAdmin
      .from("sessions")
      .select("user_id, expires_at")
      .eq("session_token", sessionId)
      .single();

    if (error) {
      return res
        .status(503)
        .json({
          user: null,
          error: "Service temporarily unavailable. Please try again.",
        });
    }

    if (!session) {
      res.clearCookie("vsid");
      return res.status(401).json({ user: null, error: "Invalid session." });
    }

    if (new Date() > new Date(session.expires_at)) {
      await supabaseAdmin
        .from("sessions")
        .delete()
        .eq("session_token", sessionId);
      res.clearCookie("vsid");
      return res.status(401).json({ user: null, error: "Session expired." });
    }

    req.userId = session.user_id;
    req.sessionExpiry = session.expires_at;

    next();
  } catch (error) {
    return res.status(500).json({ error: "Internal server error." });
  }
};
