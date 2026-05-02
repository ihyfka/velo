import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { createClient } from "@supabase/supabase-js";
import DOMPurify from "isomorphic-dompurify";
import slugify from "slugify";
import { nanoid } from "nanoid";
import { jwtVerify } from "jose";
import cookieParser from "cookie-parser";
import express from "express";
import { supabaseAdmin, supabaseClient } from "./src/config/supabase.js";
import { verifyOtp } from "./src/utils/userVerify.js";
import { requestOtp } from "./src/utils/reqOtp.js";
import { requestLimiter } from "./src/middleware/requestLimiter.js";
import { JWKS } from "./src/config/jose.js";
import { generateDraftToken } from "./src/config/draftToken.js";

const app = express();
const PORT = process.env.PORT || 3000;
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      process.env.CLIENT_URL,
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.set("trust proxy", 1);
app.use(cookieParser(process.env.COOKIE_SIGN));
app.use(express.json());

/* This catches the "invisible" errors that don't hit your try/catch */
process.on("unhandledRejection", (reason, promise) => {
  console.error("--- UNHANDLED REJECTION ---");
  console.error(reason);
});
process.on("uncaughtException", (err) => {
  console.error("--- UNCAUGHT EXCEPTION ---");
  console.error(err);
});
/* Ends the catch of "invisible" errors that don't hit your try/catch */

/* new user otp */
app.post(
  "/server/auth/isnewUser/send-otp",
  requestLimiter,
  async (req, res) => {
    try {
      const { email, fullName } = req.body;
      if (typeof email !== "string" || typeof fullName !== "string") {
        return res.status(400).json("Invalid input type");
      }
      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        fullName.trim().length > 30 ||
        !/^[a-zA-Z]+( [a-zA-Z]+)*$/.test(fullName)
      ) {
        return res.status(400).json("Invalid data format");
      }

      await requestOtp(email, fullName);
      res.status(200).json({
        success: true,
        message: "Mail sent",
      });
    } catch (err) {
      console.error("OTP send failed:", err);
      res.status(500).json({ success: false, message: "Otp not delivered" });
    }
  },
);

/* verify user otp */
app.post("/server/auth/verify-otp", async (req, res) => {
  try {
    const { email, userOtpInput, fullName } = req.body;
    if (typeof email !== "string" || typeof userOtpInput !== "string") {
      return res.status(400).json("Invalid input format");
    }
    if (!/^\d{6}$/.test(userOtpInput)) {
      return res.status(400).json("Invalid OTP format");
    }

    const verifyRes = await verifyOtp(email, userOtpInput, fullName);

    res.cookie("access_token", verifyRes.session.access_token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 1000 * 60 * 15,
    });

    res.cookie("refresh_token", verifyRes.session.refresh_token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 1000 * 60 * 60 * 24 * 20,
    });

    res.status(200).json({
      success: true,
      message: "Sign-in successful",
    });
  } catch (err) {
    console.error("OTP verification failed:", err);
  }
});

/* user signin */
app.post("/server/auth/sign-in/verify", requestLimiter, async (req, res) => {
  try {
    const { email } = req.body;
    if (
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return res.status(400).json("Invalid input type");
    }

    // query db
    const { data: existing, error: error } = await supabaseAdmin
      .from("profiles")
      .select("email")
      .eq("email", email)
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        error: "Internal server error.",
      });
    }

    if (!existing) {
      return res.status(404).json({
        error: "No user found with this email. Please sign up first.",
      });
    }
    await requestOtp(email);
    res.status(200).json({
      success: true,
      message: "Mail sent",
    });
  } catch (err) {
    console.error("OTP send failed:", err);
    if (err.response) {
      console.error("Api response:", err.response.data);
    }
    res.status(500).json({ success: false, message: "Sign in failed." });
  }
});

/* fetching drafts */
app.post("", async (req, res) => {
  try {
    const authenticatedUserId = req.session.userId;
    const token = await generateDraftToken(authenticatedUserId);

    const scopedClient = createClient(process.env.SB_URL, process.env.SB_AK, {
      global: { headers: { Authorization: `Bearer ${token}` } },
    });

    const { data: draft, error } = await scopedClient
      .from("drafts")
      .select("*")
      .eq("draft_id", req.params.draftId)
      .eq("author_id", authenticatedUserId)
      .single();

    if (error || !draft) {
      return res.status(403).json({ error: "Unauthorized or draft not found" });
    }

    return res.status(200).json(draft);
  } catch (err) {
    console.error("Draft fetch error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

/* pushing to drafts */
app.post("/server/push-new-article", async (req, res) => {
  if (req.method !== "POST") return res.status(405).send("Method conflict");

  try {
    const token = req.cookies.access_token;
    if (!token)
      return res
        .status(401)
        .json({ error: "Unauthorized: Missing session cookie" });
    let authorId;
    try {
      const { payload } = await jwtVerify(token, JWKS);
      authorId = payload.sub;
    } catch (err) {
      console.error("JWT Verification failed:", err.message);
      return res.status(403).json({ error: "Invalid or expired token" });
    }

    const { title, subtitle, content, thumbnail } = req.body;

    if (thumbnail) {
      try {
        const imageRes = await fetch(thumbnail, { method: "HEAD" });
        const type = imageRes.headers.get("content-type");
        if (!type || !type.startsWith("image/")) {
          return res
            .status(400)
            .json({ error: "Thumbnail is not type of image." });
        }
      } catch {
        return res.status(400).json({ error: "Could not verify image." });
      }
    }

    if (!title || title.trim().length < 5) {
      return res
        .status(400)
        .json({ error: "Title must be at least 5 characters." });
    }
    if (!content || content.trim().length < 50) {
      return res
        .status(400)
        .json({ error: "Article content must be at least 50 characters." });
    }

    const safeTitle = DOMPurify.sanitize(title);
    const safeSubtitle = DOMPurify.sanitize(subtitle);
    const safeMarkdown = DOMPurify.sanitize(content);

    const slug = `${slugify(safeTitle, { lower: true, strict: true })}-${nanoid(8)}`;
    const now = new Date().toISOString();

    const { data, error } = await supabaseAdmin
      .from("articles")
      .insert({
        title: safeTitle,
        subtitle: safeSubtitle,
        slug: slug,
        thumbnail_url: thumbnail,
        content: safeMarkdown,
        author_id: authorId,
        published: true,
        created_at: now,
        updated_at: now,
      })
      .select();

    if (error) {
      if (error.code === "23505") {
        return res
          .status(409)
          .json({ error: "An article with this title already exists." });
      }
      throw error;
    }
    return res.status(201).json({ message: "Article saved successful", data });
  } catch (error) {
    console.error("Save error:", error);
    return res.status(500).json({ error: "Failed to save article" });
  }
});

/* publishing article */
app.post("/server/drafts/:draftId/publish", async (req, res) => {
  if (req.method !== "POST") return res.status(405).send("Method conflict");

  try {
    const token = req.cookies.access_token;
    if (!token)
      return res
        .status(401)
        .json({ error: "Unauthorized: Missing session cookie" });
    let authorId;
    try {
      const { payload } = await jwtVerify(token, JWKS);
      authorId = payload.sub;
    } catch (err) {
      console.error("JWT Verification failed:", err.message);
      return res.status(403).json({ error: "Invalid or expired token" });
    }

    const { title, subtitle, content, thumbnail } = req.body;

    if (thumbnail) {
      try {
        const imageRes = await fetch(thumbnail, { method: "HEAD" });
        const type = imageRes.headers.get("content-type");
        if (!type || !type.startsWith("image/")) {
          return res
            .status(400)
            .json({ error: "Thumbnail is not type of image." });
        }
      } catch {
        return res.status(400).json({ error: "Could not verify image." });
      }
    }

    if (!title || title.trim().length < 5) {
      return res
        .status(400)
        .json({ error: "Title must be at least 5 characters." });
    }
    if (!content || content.trim().length < 50) {
      return res
        .status(400)
        .json({ error: "Article content must be at least 50 characters." });
    }

    const safeTitle = DOMPurify.sanitize(title);
    const safeSubtitle = DOMPurify.sanitize(subtitle);
    const safeMarkdown = DOMPurify.sanitize(content);

    const slug = `${slugify(safeTitle, { lower: true, strict: true })}-${nanoid(5)}`;
    const now = new Date().toISOString();

    const { data, error } = await supabaseAdmin
      .from("articles")
      .insert({
        title: safeTitle,
        subtitle: safeSubtitle,
        slug: slug,
        thumbnail_url: thumbnail,
        content: safeMarkdown,
        author_id: authorId,
        published: true,
        created_at: now,
        updated_at: now,
      })
      .select();

    if (error) {
      if (error.code === "23505") {
        return res
          .status(409)
          .json({ error: "An article with this title already exists." });
      }
      throw error;
    }
    return res.status(201).json({ message: "Article saved successful", data });
  } catch (error) {
    console.error("Save error:", error);
    return res.status(500).json({ error: "Failed to save article" });
  }
});

/* fetching feed */
app.get("/server/api/feed", async (req, res) => {
  const token = req.cookies.access_token;
  if (!token || token === "undefined" || token === "null") {
    return res
      .status(401)
      .json({ error: "Unauthorized: Invalid or missing token" });
  }
  const scopedClient = createClient(process.env.SB_URL, process.env.SB_AK, {
    global: {
      headers: { Authorization: `Bearer ${token}` },
    },
  });

  try {
    const { data: feed, error } = await scopedClient
      .from("articles")
      .select(
        `id, title, subtitle, slug, thumbnail_url, created_at, author:public_profiles!author_id (
        id,
        full_name,
        username,
        avatar_url
      )`,
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.error("feed", error.message);
      return res.status(404).json({ error: "Feed fetch error." });
    }
    return res.status(200).json(feed);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch feed." });
  }
});

/* retrieving specific article */
app.get("/server/article/:slug", async (req, res) => {
  const token = req.cookies.access_token;
  if (!token || token === "undefined" || token === "null") {
    return res
      .status(401)
      .json({ error: "Unauthorized: Invalid or missing token" });
  }
  const scopedClient = createClient(process.env.SB_URL, process.env.SB_AK, {
    global: {
      headers: { Authorization: `Bearer ${token}` },
    },
  });

  try {
    const { slug } = req.params;
    const { data: article, error } = await scopedClient
      .from("articles")
      .select(
        `id, title, subtitle, content, slug, thumbnail_url, created_at, author:public_profiles!author_id (
        id,
        full_name,
        username,
        avatar_url
      )`,
      )
      .eq("slug", slug)
      .single();

    if (error) {
      console.error("article", error.message);
      return res.status(404).json({ error: "fetch error." });
    }
    return res.status(200).json(article);
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong" });
  }
});

/* init */
app.get("/server/user", async (req, res) => {
  const accessToken = req.cookies.access_token;
  const refreshToken = req.cookies.refresh_token;

  if (!accessToken && !refreshToken) {
    res.clearCookie("access_token");
    res.clearCookie("refresh_token");
    return res.status(401).json({ user: null });
  }
  if (accessToken) {
    try {
      const { payload: verifiedUser } = await jwtVerify(accessToken, JWKS);
      return res.status(200).json({
        success: true,
        user: {
          id: verifiedUser.sub,
        },
      });
    } catch (error) {
      console.log(error.name, error.message);

      if (
        error?.code === "ERR_JWKS_FETCH_TIMEOUT" ||
        error?.code === "ERR_JWKS_NO_RESPONSE" ||
        error?.message?.toLowerCase().includes("timeout")
      ) {
        console.log("temp auth unavailable");
        // return res.status(504).json({ error: "Temp auth unavailable" });
      }

      if (error.name === "ERR_JWT_EXPIRED") {
        return res
          .status(401)
          .json({ user: null, error: "Invalid token format" });
      }
    }
  }
  if (refreshToken) {
    const { data, error } = await supabaseClient.auth.refreshSession({
      refresh_token: refreshToken,
    });

    if (error) {
      const isNetworkErr =
        !error.status || error.status === 0 || error.status >= 500;
      if (isNetworkErr) {
        return res
          .status(503)
          .json({ error: "Service temporarily unavailable. Try again." });
      }
      res.clearCookie("access_token");
      res.clearCookie("refresh_token");
      return res.status(401).json({ user: null });
    }

    if (!data?.session) {
      res.clearCookie("access_token");
      res.clearCookie("refresh_token");
      return res.status(401).json({ user: null });
    }

    res.cookie("access_token", data.session.access_token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 1000 * 60 * 15,
    });
    res.cookie("refresh_token", data.session.refresh_token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      // maxAge: 1000 * 60 * 60 * 24 * 20,
    });
    return res.status(200).json({
      success: true,
    });
  }

  res.clearCookie("access_token");
  res.clearCookie("refresh_token");
  return res.status(401).json({ user: null });
});

/* profile */
app.get("/server/profile/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { data: profile, error } = await supabaseClient
      .from("profiles")
      .select(
        `bio, author:public_profiles!author_id (
        id,
        full_name,
        username,
        avatar_url
      )`,
      )
      .eq("id")
      .single();

    if (error) {
      console.error("profile", error.message);
      return res.status(404).json({ error: "fetch error." });
    }
    return res.status(200).json(profile);
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong" });
  }
});

/* log-out */
app.post("/server/logout", async (req, res) => {
  const token = req.cookies.access_token;
  if (token) {
    await supabaseClient.auth.signOut(token);
    setUser(null);
  }

  res.clearCookie("access_token", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });
  res.cookie("refresh_token", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });
  return res
    .status(200)
    .json({ message: "Logged out successfully", user: null });
});

/* Warming */
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`Server is active: ${PORT}`);
});
