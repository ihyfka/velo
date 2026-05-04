import bcrypt from "bcrypt";
import { supabaseAdmin, supabaseClient } from "../config/supabase.js";
import { sessionManager } from "./sessionAdmin.js";
import { generateDetPassword, generateDetUsername } from "../utils/hash.js";

/* verify otp */
export const verifyOtp = async (email, userOtpInput, fullName) => {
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
  let resolvedUserId;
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
    if (authError.status === 422 && authError.code === "email_exists") {
      const { data: existingProfile } = await supabaseAdmin
        .from("profiles")
        .select("id")
        .eq("email", email)
        .single();

      if (!existingProfile) {
        return { success: false, message: "User profile is missing!" };
      }
      resolvedUserId = existingProfile.id;
    } else {
      return { success: false, message: authError.message };
    }
  } else {
    resolvedUserId = authUser.user.id;
    const { error: profileError } = await supabaseAdmin
      .from("profiles")
      .insert({
        id: resolvedUserId,
        email,
        full_name: fullName,
        username: userName,
        bio: bio,
      });

    if (profileError) {
      if (profileError.code === "23505") {
        const retryUsername = generateDetUsername(email);
        const { error } = await supabaseAdmin.from("profiles").insert({
          id: resolvedUserId,
          email,
          full_name: fullName,
          username: retryUsername,
        });
        if (error) return { success: false, message: profileError.message };
        return { success: true, message: "Success" };
      } else {
        return { success: false, message: "Failed to create user profile." };
      }
    }
  }

  /* cleanup */
  await supabaseAdmin.from("email_otps").delete().eq("email", email);

  /* session creation */
  const sessionResult = await sessionManager(resolvedUserId);
  if (!sessionResult.success) return sessionResult;
  return {
    success: true,
    session: sessionResult.data,
  };
};
