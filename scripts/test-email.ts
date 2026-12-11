import "dotenv/config"; // must be first: loads .env before the email code reads it
import { sendContactNotification } from "../src/server/email";

// Sends one harmless test email to check your SMTP settings.
async function main() {
  const recipient = process.env.CONTACT_NOTIFY_TO || "(not configured)";
  console.log(`Sending a test email to ${recipient} ...`);

  try {
    const result = await sendContactNotification({
      name: "Email Test",
      email: "email-test@example.com",
      subject: "Test message from your portfolio",
      message: "If you can read this, your SMTP settings work.\n\nThis was sent by npm run email:test.",
    });
    console.log(`Result: ${result}`);
  } catch (error) {
    console.error("Sending failed:", error);
    process.exitCode = 1;
  }
}

main();