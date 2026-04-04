import rateLimit from "express-rate-limit";
export const requestLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 4,
  message: {
    error: "Too many OTP requests. Please try again in 10 minutes.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});
