import nodemailer from "nodemailer";
import config from "../config";

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "gmail",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: config.smtp_user,
    pass: config.smtp_pass
  },
});

export const sendMail = async (to : string, subject : string, html: string)=>{
  try {
  const info = await transporter.sendMail({
    from: config.smtp_user, // sender address
    to, // list of recipients
    subject, // subject line
    text: "Reset your password within 10 minutes", // plain text body
    html, // HTML body
  });
} catch (err) {
  console.error("Error while sending mail:", err);
}
};