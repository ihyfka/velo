import dotenv from "dotenv";
dotenv.config();
import crypto from "node:crypto";

export const generateDetPassword = (email) => {
  const secret = process.env.SUPABASE_SECRET;
  return crypto
    .createHmac("sha256", secret)
    .update(email.toLowerCase())
    .digest("hex");
};

export const generateDetUsername = (email) => {
  let base = email
    .split("@")[0]
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  const suffix = Math.random().toString(36).slice(2, 10);
  return `${base}${suffix}`;
};
