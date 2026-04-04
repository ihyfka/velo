import { createRemoteJWKSet } from "jose";
const SUPABASE_URL = process.env.SUPABASE_URL;
export const JWKS = createRemoteJWKSet(
  new URL(`${SUPABASE_URL}/auth/v1/.well-known/jwks.json`),
  {
    timeoutDuration: 1000 * 60 * 0.5, // increase timeout - 30s
    cooldownDuration: 1000 * 60 * 1, // prevents repeated failed fetch spam - 60s
  },
);
