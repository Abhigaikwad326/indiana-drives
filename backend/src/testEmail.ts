import "dotenv/config";
import transporter from "./config/mailer";

const sendTestEmail = async () => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "Indiana Drives - SMTP Test",
      text: "Congratulations! Your SMTP email configuration is working successfully.",
    });

    console.log("Test Email Sent Successfully!");
    console.log("Message ID:", info.messageId);
  } catch (error) {
    console.error("Email Sending Failed:", error);
  }
};

sendTestEmail();
