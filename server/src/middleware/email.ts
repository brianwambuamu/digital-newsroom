import nodemailer from 'nodemailer';

export async function sendCredentials(to: string, name: string, password: string) {
  if (!process.env.SMTP_HOST) {
    console.log(`[EMAIL] Credentials for ${to} → password: ${password}`);
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: 'Your Digital Newsroom credentials',
    html: `
      <h2>Welcome, ${name}!</h2>
      <p>Your reporter account has been created.</p>
      <p><strong>Email:</strong> ${to}</p>
      <p><strong>Temporary Password:</strong> ${password}</p>
      <p>Please log in and change your password immediately.</p>
    `,
  });
}
