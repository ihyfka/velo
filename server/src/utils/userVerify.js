import bcrypt from "bcrypt";
import { supabaseAdmin, supabaseClient } from "../config/supabase.js";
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
        bio: bio,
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
