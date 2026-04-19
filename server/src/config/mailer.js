import dotenv from "dotenv";
dotenv.config();

let cachedToken = null;
let tokenExpiry = 0;
const getAccessToken = async () => {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && now < tokenExpiry) return cachedToken;

  const response = await fetch(process.env.SP_RF_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      grant_type: "client_credentials",
      client_id: process.env.SP_ID,
      client_secret: process.env.SP_SECRET,
    }),
  });

  const data = await response.json();
  if (!response.ok)
    throw new Error(
      `Auth Failed: ${data.error_description || "Unknown error"}`,
    );

  cachedToken = data.access_token;
  tokenExpiry = now + data.expires_in - 60;
  return cachedToken;
};

export const sendEmail = async ({
  email,
  subject,
  templateId,
  variables = {},
}) => {
  try {
    const token = await getAccessToken();
    const res = await fetch(process.env.SP_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: {
          subject: subject,
          template: {
            id: templateId,
            variables: variables,
          },
          from: {
            name: process.env.SP_NAME,
            email: process.env.SP_EMAIL,
          },
          to: [{ email: email }],
        },
      }),
    });

    const result = await res.json();

    if (!res.ok) throw result;
    return result;
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
};
