import nodemailer from 'nodemailer';
import { parseContactMessage, toHtml, toText } from '@/lib/contact/message';

/** SMTP-Submission-Port mit STARTTLS */
const SMTP_PORT = 587;

// Usage: curl -X POST /api/contact --header 'Content-Type: application/json' \
//   --data '{"name":"Erika Musterfrau","email":"erika@host.tld","message":"Hallo, ich habe eine Anfrage."}'
export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid input' }, { status: 422 });
  }

  const contact = parseContactMessage(body);
  if (contact === null) {
    return Response.json({ error: 'Invalid input' }, { status: 422 });
  }

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error('Missing SMTP env vars');
    return Response.json({ error: 'Server misconfigured' }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.hostinger.com',
    port: SMTP_PORT,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Luka Dev Studio" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO ?? 'luka@luka-lta.dev',
      replyTo: { name: contact.name, address: contact.email },
      subject: `Kontaktanfrage: ${contact.name}`,
      headers: {
        'X-Mailer': 'Luka Dev Studio Mailer',
        'X-Priority': '3',
      },
      html: toHtml(contact),
      text: toText(contact),
    });
  } catch (err) {
    console.error('SMTP error:', err);
    return Response.json({ error: 'Failed to send email' }, { status: 500 });
  }

  return Response.json({ success: true });
}
