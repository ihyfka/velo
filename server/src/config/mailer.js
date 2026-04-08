import dotenv from "dotenv";
dotenv.config();
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  requireTLS: true,
  family: 4,
  auth: {
    user: process.env.STMP_USER,
    pass: process.env.STMP_PASS,
  },
  connectionTimeout: 7000,
  greetingTimeout: 7000,
  socketTimeout: 7000,
});

/**
 * @param {string} to - Recipient's email address.
 * @param {string} subject - Subject of the email.
 * @param {string} content - Body of the email, plain text or HTML.
 * @param {boolean} [isHtml=false] - Set to true to send content as HTML. Default is false.
 */

export const sendEmail = async (to, subject, content, isHtml = false) => {
  try {
    const mailOptions = {
      from: `"Velo" <${process.env.STMP_USER}>`,
      to,
      subject,
      [isHtml ? "html" : "text"]: content,
    };
    const info = await transporter.sendMail(mailOptions);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("send mail util error", error);
    throw error;
  }
};
