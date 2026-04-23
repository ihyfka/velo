import dotenv from "dotenv";
dotenv.config();
import bcrypt from "bcrypt";
import crypto from "node:crypto";
import { sendEmail } from "../config/mailer.js";
import { supabaseAdmin } from "../config/supabase.js";

/* create otp */
export const requestOtp = async (email, fullName) => {
  const otp = crypto.randomInt(0, 1000000).toString().padStart(6, "0");
  const saltRounds = 10;
  const hashedOtp = await bcrypt.hash(otp, saltRounds);
  const expiresAt = new Date(Date.now() + 7 * 60 * 1000);

  /* rate limiting check */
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

  /* send otp to user via email */
  const firstName = fullName?.match(/^([^\s]+)/)?.[1] || fullName || "";
  try {
    await sendEmail({
      email: email,
      subject: "Verify your email",
      templateId: process.env.SP_STEMP_ID,
      variables: {
        name: firstName,
        code: otp,
        unsubscribe_url: "All rights reserved",
      },
    });
  } catch (error) {
    console.error(error);
    throw error;
  }
};
