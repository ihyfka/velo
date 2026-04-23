import { SignJWT } from "jose";

export const generateDraftToken = async (authorId) => {
  const secret = new TextEncoder().encode(process.env.SB_JSK);
  const token = await new SignJWT({
    role: "authenticated",
    sub: authorId,
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(secret);

  return token;
};

