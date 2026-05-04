import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import DOMPurify from "isomorphic-dompurify";
import slugify from "slugify";
import { nanoid } from "nanoid";
import cookieParser from "cookie-parser";
import express from "express";
import { supabaseAdmin, supabaseClient } from "./src/config/supabase.js";
import { verifyOtp } from "./src/utils/userVerify.js";
import { requestOtp } from "./src/utils/reqOtp.js";
import { requestLimiter } from "./src/middleware/requestLimiter.js";
import { generateDraftToken } from "./src/config/draftToken.js";
import { requireAuth } from "./src/middleware/authGuard.js";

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



/* fetching drafts */
app.post(
  "",
  /*requireAuth,*/ async (req, res) => {
    try {
      const authenticatedUserId = req.session.userId;
      const token = await generateDraftToken(authenticatedUserId);

      const { data: draft, error } = await scopedClient
        .from("drafts")
        .select("*")
        .eq("draft_id", req.params.draftId)
        .eq("author_id", authenticatedUserId) // use req.userId as bouncer
        .single();

      if (error || !draft) {
        return res
          .status(403)
          .json({ error: "Unauthorized or draft not found" });
      }

      return res.status(200).json(draft);
    } catch (err) {
      console.error("Draft fetch error:", err);
      return res.status(500).json({ error: "Internal server error" });
    }
  },
);

/* pushing to drafts */
app.post("/server/push-new-article", requireAuth, async (req, res) => {
  if (req.method !== "POST") return res.status(405).send("Method conflict");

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
});

/* user profile */
app.get(
  "/server/profile", requireAuth, 
  async (req, res) => {
     const user = req.userId;
    try {
      const { data: profile, error } = await supabaseAdmin
        .from("profiles")
        .select("id, full_name, email, username, avatar_url, bio")
        .eq("id", user)
        .single();

      if (req.userId !== profile.id) return res.status(403);

      if (!profile) return res.status(404).json({ error: "Profile not found" });

      if (error) {
        console.error("profile", error.message);
        return res.status(404).json({ error: "Error" });
      }
      return res.status(200).json(profile);
    } catch (error) {
      return res.status(500).json({ error: "Something went wrong" });
    }
  },
);

/* general profile */
// useEffect(() => {
//     if (!user) return;

//     const fetchProfile = async () => {
//       const res = await fetch(`${base_url}/server/profile/${user.id}`, {
//         credentials: "include",
//       });
//       const data = await res.json();
//       setProfile(data.profile);
//     };

//     fetchProfile();
//   }, [user]);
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
      .eq("id") //use req.userId as bouncer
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


/* new user */
app.post("/server/auth/onboarding", requestLimiter, async (req, res) => {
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
});

/* user verification */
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
    if (!verifyRes || !verifyRes.session) {
      return res.status(400).json({
        success: false,
        message: "Session expired or invalid. Please request a new OTP.",
      });
    }

    const { sessionId, expires_at } = verifyRes.session;
    res.cookie("vsid", sessionId, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      expires: new Date(expires_at),
    });
    res.status(200).json({
      success: true,
      message: "Sign-in successful",
    });
  } catch (err) {
    res.status(500).json({message: "Verification failed"})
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

/* fetching feed */
app.get(
  "/server/api/feed",
  requireAuth, async (req, res) => {
    try {
      const { data: feed, error } = await supabaseAdmin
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
  },
);

/* retrieving specific article */
app.get(
  "/server/article/:slug",
  requireAuth, async (req, res) => {
    try {
      const { slug } = req.params;
      const { data: article, error } = await supabaseAdmin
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
  },
);

/* init */
app.get("/server/user", requireAuth, async (req, res) => {
  return res.status(200).json({
    success: true,
    user: {
      id: req.userId,
    },
    accessTokenExpiresAt: new Date(req.sessionExpiry).getTime(),
  });
});

/* pushing drafts */
app.post("/server/drafts/push", requireAuth, async (req, res) => {
  if (req.method !== "POST") return res.status(405).send("Method conflict");
  const authorId = req.userId;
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

  const safeTitle = DOMPurify.sanitize(title);
  const safeSubtitle = DOMPurify.sanitize(subtitle);
  const safeMarkdown = DOMPurify.sanitize(content);
  const now = new Date().toISOString();

  const { data, error } = await supabaseAdmin
    .from("drafts")
    .insert({
      title: safeTitle,
      subtitle: safeSubtitle,
      cover_image_url: thumbnail,
      content: safeMarkdown,
      author_id: authorId,
      created_at: now,
      last_saved_at: now,
    })
    .select();

  if (error) {
    if (error.code === "23505") {
      return res
        .status(409)
        .json({ error: "An draft with this id already exists." });
    }
    throw error;
  }
  return res.status(201).json({ message: "Draft saved successful", data });
});

/* log-out */
app.post("/server/logout", async (req, res) => {
  res.clearCookie("vsid", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });
  return res
    .status(200)
    .json({ message: "Logged out successfully", user: null });
});

/* warming */
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`Server is active: ${PORT}`);
});
