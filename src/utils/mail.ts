import nodemailer from "nodemailer";
import { getVerificationTemplate } from "./verificationEmailTemplate";

interface SendEmailOptions {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendEmail = async (options: SendEmailOptions) => {
  try {
    const info = await transporter.sendMail({
      from: `"Auth Service" <${process.env.SMTP_USER}>`,
      ...options,
    });
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error };
  }
};

// Verification Specific Helper
export const sendVerificationEmail = async (email: string, token: string) => {
  const verificationUrl = `http://localhost:4000/api/auth/verify-email?token=${token}`;

  return await sendEmail({
    to: email,
    subject: "Verify your email address",
    html: getVerificationTemplate(verificationUrl), // Template call yahan hogi
  });
};

export const sendResetPasswordEmail = async (email: string, token: string) => {
  const resetUrl = `http://localhost:4000/reset-password?token=${token}`;

  return await sendEmail({
    to: email,
    subject: "Reset your password",
    html: `<p>Click <a href="${resetUrl}">here</a> to reset your password. This link will expire in 15 min.</p>`,
  });
};
