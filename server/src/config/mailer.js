import dotenv from "dotenv";
dotenv.config();
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USERNAME,
    pass: process.env.MAIL_PASS,
  },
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
      from: `"Velo" <${process.env.MAIL_USERNAME}>`,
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
