import nodemailer from "nodemailer";

const sendEmail = async (to, subject, text) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      }
    });

    await transporter.sendMail({
      from: `"Ali-Control" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text
    });

    console.log("📧 Correo enviado a:", to);
  } catch (error) {
    console.error("❌ Error enviando correo:", error.message);
  }
};

export default sendEmail;
