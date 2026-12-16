import nodemailer from "nodemailer";
// A relative import (not "@/lib/env") so the test script in scripts/ can use this file too.
import { env } from "../lib/env";

export type ContactNotification = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type EmailConfig = {
  host: string;
  port: number;
  user: string;
  password: string;
  from: string;
  notifyTo: string;
};

// Returns the email settings, or undefined if email is not configured.
function getEmailConfig(): EmailConfig | undefined {
  if (
    !env.SMTP_HOST ||
    !env.SMTP_USER ||
    !env.SMTP_PASSWORD ||
    !env.EMAIL_FROM ||
    !env.CONTACT_NOTIFY_TO
  ) {
    return undefined;
  }

  return {
    host: env.SMTP_HOST,
    port: env.SMTP_PORT ?? 465,
    user: env.SMTP_USER,
    password: env.SMTP_PASSWORD,
    from: env.EMAIL_FROM,
    notifyTo: env.CONTACT_NOTIFY_TO,
  };
}

// Visitor text must never be put into HTML as-is, or a visitor could
// inject their own HTML into the email you read.
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Delivers a contact message to you.
//   "sent":    a real email was sent
//   "logged":  CONTACT_DELIVERY_MODE=log, so it was only printed (testing)
//   "skipped": email is not configured, so NOTHING was delivered
// It throws if the mail server refuses or cannot be reached.
export async function sendContactNotification(
  notification: ContactNotification,
): Promise<"sent" | "logged" | "skipped"> {
  const { name, email, subject, message } = notification;

  if (env.CONTACT_DELIVERY_MODE === "log") {
    console.info("[contact] Delivery mode is 'log': this message was NOT emailed.");
    console.info(`[contact] From:    ${name} <${email}>`);
    console.info(`[contact] Subject: ${subject}`);
    console.info(`[contact] Message: ${message}`);
    return "logged";
  }

  const config = getEmailConfig();

  if (!config) {
    return "skipped";
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    // Port 465 encrypts from the start. Other ports (587) upgrade with STARTTLS.
    secure: config.port === 465,
    auth: { user: config.user, pass: config.password },
    // Never let a slow mail server hang the visitor's request for long.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  const text = [
    "New message from your portfolio contact form",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    "",
    message,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #171717;">
      <h2 style="margin: 0 0 16px;">New message from your portfolio</h2>
      <p style="margin: 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <div style="padding: 12px 16px; border-left: 3px solid #315c9b; background: #f5f5f4;">
        ${escapeHtml(message).replace(/\n/g, "<br>")}
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: config.from,
    to: config.notifyTo,
    // "Reply" in your mail app addresses the visitor.
    replyTo: { name, address: email },
    subject: `[Portfolio] ${subject}`,
    text,
    html,
  });

  return "sent";
}