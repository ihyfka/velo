import dotenv from "dotenv";
dotenv.config();
import { createClient } from "@supabase/supabase-js";
import { supabaseAdmin, supabaseClient } from "./src/config/supabase.js";
import { generateDetPassword, generateDetUsername } from "./src/utils/hash.js";
import { sendEmail } from "./src/config/mailer.js";
import { requestLimiter } from "./src/middleware/requestLimiter.js";
import { JWKS } from "./src/config/jose.js";
import cors from "cors";
import axios from "axios";
import bcrypt from "bcrypt";
import DOMPurify from "isomorphic-dompurify";
import slugify from "slugify";
import { nanoid } from "nanoid";
import { jwtVerify } from "jose";
import crypto from "node:crypto";
import cookieParser from "cookie-parser";
import express from "express";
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
  }),
);
app.set("trust proxy", 1);
app.use(cookieParser(process.env.COOKIE_SIGN));
app.use(express.json());

// This catches the "invisible" errors that don't hit your try/catch
process.on("unhandledRejection", (reason, promise) => {
  console.error("--- UNHANDLED REJECTION ---");
  console.error(reason);
});

process.on("uncaughtException", (err) => {
  console.error("--- UNCAUGHT EXCEPTION ---");
  console.error(err);
});
// Ends the catch of "invisible" errors that don't hit your try/catch

/* create otp */
const requestOtp = async (email, fullName) => {
  const otp = crypto.randomInt(0, 1000000).toString().padStart(6, "0");
  const saltRounds = 10;
  const hashedOtp = await bcrypt.hash(otp, saltRounds);
  const expiresAt = new Date(Date.now() + 7 * 60 * 1000);

  // rate limiting check
  const { data: existing } = await supabaseAdmin
    .from("email_otps")
    .select("expires_at")
    .eq("email", email)
    .maybeSingle();

  if (
    existing &&
    new Date(existing.expires_at).getTime() - Date.now() > 4 * 60 * 1000
  ) {
    throw new Error("OTP recently sent. Please wait.");
  }

  const { error } = await supabaseAdmin.from("email_otps").upsert({
    email,
    otp: hashedOtp,
    expires_at: expiresAt,
  });
  if (error) throw new Error(`Otp save error.`);

  // send otp to user via email
  try {
    await sendEmail(
      email,
      "Verify your email",
      `<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px 20px; color: #333;">
        <div style="max-width: 700px; margin: 0 auto; width: 100%; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 7px rgba(0,0,0,0.07);">
          <div style="padding: 30px; text-align: left;">
            <h3 style="margin-top: 0; font-size: 18px; color: #1f2937;">
              Hello,
            </h3>
            <p style="font-size: 16px; line-height: 1.6; color: #4b5563;">
              Please enter the verification code below to complete your secure
              login.
            </p>

            <div style="text-align: left; margin: 20px 0;">
              <span style="display: inline-block; background-color: #f3f4f6; padding: 15px 20px; font-size: 18px; font-weight: bold; letter-spacing: 5px; color: #111827; border-radius: 8px;">
                ${otp}
              </span>
            </div>

            <p style="font-size: 16px; line-height: 1.6; color: #4b5563;">
              Your code is valid for <strong>7 minutes</strong>. If you didn't
              request it, ignore it.
            </p>
            <p style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #4b556350; text-align: left; font-size: 13x; line-height: 1.6; color: #4b5563;">
              &#169; Velo 2026. All rights reserved.
            </p>
          </div>
        </div>
      </div>`,
      true,
    );
  } catch (error) {
    console.error(error);
    throw error;
  }
};

/* verify otp */
const verifyOtp = async (email, userOtpInput, fullName) => {
  try {
  } catch {}
  const { data, error } = await supabaseAdmin
    .from("email_otps")
    .select("otp, expires_at")
    .eq("email", email)
    .single();

  if (error || !data) return { success: false, message: "OTP not found" };

  if (new Date() > new Date(data.expires_at)) {
    await supabaseAdmin.from("email_otps").delete().eq("email", email);
    return res.status(401).json({
      success: false,
      message: "OTP expired",
    });
  }

  const isValid = await bcrypt.compare(userOtpInput, data.otp);
  if (!isValid) return;

  const userPassword = generateDetPassword(email);
  const userName = generateDetUsername(email);
  const { data: authUser, error: authError } =
    await supabaseAdmin.auth.admin.createUser({
      email,
      email_confirm: true,
      password: userPassword,
      user_metadata: {
        full_name: fullName,
        username: userName,
      },
    });

  if (authError) {
    if (!(authError.status === 422 && authError.code === "email_exists")) {
      return { success: false, message: authError.message };
    }
  } else {
    const { error: profileError } = await supabaseAdmin
      .from("profiles")
      .insert({
        id: authUser.user.id,
        email,
        full_name: fullName,
        username: userName,
      });

    if (profileError) {
      if (profileError.code === "23505") {
        const retryUsername = generateDetUsername(email);
        const { data, error } = await supabaseAdmin.from("profiles").insert({
          id: authUser.user.id,
          email,
          full_name: fullName,
          username: retryUsername,
        });
        if (error) return { success: false, message: profileError.message };
        return { success: true, data: data };
      }
      return { success: false, message: "Failed to create user." };
    }
  }

  /* cleanup */
  await supabaseAdmin.from("email_otps").delete().eq("email", email);

  /* session creation */
  const { data: sessionData, error: sessionError } =
    await supabaseClient.auth.signInWithPassword({
      email: email,
      password: userPassword,
    });

  if (sessionError) {
    return { success: false, message: "Failed to generate session." };
  }
  return { success: true, session: sessionData.session };
};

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
        message: "Otp sent",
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
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 15,
    });

    res.cookie("refresh_token", verifyRes.session.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24 * 20,
    });

    res.status(200).json({
      success: true,
      user: {
        id: verifyRes.session.user.id,
        email: verifyRes.session.user.email,
        created_at: verifyRes.session.user.created_at,
        full_name: verifyRes.session.user.user_metadata.full_name,
        user_name: verifyRes.session.user.user_metadata.username,
      },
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
    res.status(500).json({ success: false, message: "Sign in failed." });

    console.error("Stack Trace:", error.stack); // This tells you exactly which line of code broke

    // Sometimes APIs (like Supabase or Resend) hide details inside a 'response' object
    if (err.response) {
      console.error("API Response Data:", err.response.data);
    }
  }
});

/* creating article */
app.post("/server/publish-new-article", async (req, res) => {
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

/* retrieving feed */
app.get("/server/api/feed", async (req, res) => {
  const token = req.cookies.access_token;
  if (!token || token === "undefined" || token === "null") {
    return res
      .status(401)
      .json({ error: "Unauthorized: Invalid or missing token" });
  } 
  const sbScopedClient = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY,
    {
      global: {
        headers: { Authorization: `Bearer ${token}` },
      },
    },
  );

  try {
    const { data: article, error } = await sbScopedClient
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
    return res.status(200).json(article);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch feed." });
  }
});


/* getting mock articles */
// app.get("/server/api/news", async (req, res) => {
//   try {
//     const apiResponse = await axios.get(process.env.ARTICLE_DATA_URL, {});
//     res.json(apiResponse.data);
//   } catch (error) {
//     if (error.response) {
//       res.status(error.response.status).json({
//         error: error.response.data,
//         message: error.response.status,
//       });
//     } else {
//       res.status(500).json({ message: "Internal server error" });
//     }
//   }
// });

/* init */
app.get("/server/user", async (req, res) => {
  const accessToken = req.cookies.access_token;
  const refreshToken = req.cookies.refresh_token;

  if (!accessToken && !refreshToken) {
    return res.status(401).json({ user: null });
  }
  if (accessToken) {
    try {
      const { payload: verifiedUser } = await jwtVerify(accessToken, JWKS);
      return res.status(200).json({
        success: true,
        user: {
          id: verifiedUser.sub,
          email: verifiedUser.email,
          created_at: verifiedUser.created_at,
          full_name: verifiedUser.user_metadata?.full_name,
          user_name: verifiedUser.user_metadata?.username,
        },
      });
    } catch (error) {
      console.log(error.name, error.message);

      if (
        error?.code === "ERR_JWKS_FETCH_TIMEOUT" ||
        error?.code === "ERR_JWKS_NO_RESPONSE" ||
        error?.message?.toLowerCase().includes("timeout")
      ) {
        return res.status(504).json({ error: "Temp auth unavailable" });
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
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 15,
    });

    res.cookie("refresh_token", data.session.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24 * 20,
    });
    return res.status(200).json({
      user: {
        id: data.session.user.sub,
        email: data.session.user.email,
        full_name: data.session.user.user_metadata?.full_name,
        user_name: data.session.user.user_metadata?.username,
      },
    });
  }
  res.clearCookie("access_token");
  return res.status(401).json({ user: null });
});

/* log-out */
app.post("/server/logout", async (req, res) => {
  // const handleLogout = async () => {
  //   try {
  //     const res = await fetch("/server/logout", {
  //       method: "POST",
  //       credentials: "include",
  //     });
  //     if (!res.ok) {
  //       const errMsg = await res.json();
  //       console.error(errMsg.message);
  //     }
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };
  const token = req.cookies.access_token;
  if (token) {
    await supabaseClient.auth.signOut(token);
    setUser(null);
  }

  res.clearCookie("access_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  res.cookie("refresh_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  return res
    .status(200)
    .json({ message: "Logged out successfully", user: null });
});

app.listen(PORT, () => {
  console.log(`Server is active: ${PORT}`);
});
