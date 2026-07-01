import nodemailer from "nodemailer";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Méthode non autorisée" });
  }

  try {
    const { name, email, telephone, message } = req.body;

    // 🔐 Vérification des variables d'environnement
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return res.status(500).json({
        error: "Variables EMAIL_USER ou EMAIL_PASS manquantes",
      });
    }

    // 📧 Transport SMTP Gmail
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 📩 Envoi email
    await transporter.sendMail({
      from: `"Contact Form" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // tu reçois le message toi-même
      replyTo: email, // important pour répondre au client
      subject: `Nouveau message de ${name}`,
      text: `
Nom: ${name}
Email: ${email}
Téléphone: ${telephone}

Message:
${message}
      `,
    });

    return res.status(200).json({ success: true });

  } catch (error: any) {
    console.error("EMAIL ERROR:", error);
    return res.status(500).json({ error: error.message });
  }
}