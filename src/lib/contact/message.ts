export interface ContactMessage {
  name: string;
  email: string;
  phone: string | null;
  message: string;
}

/** Mindestlänge der Nachricht, identisch zur Prüfung im Kontaktformular */
const MESSAGE_MIN_LENGTH = 10;

/** Keine Leerzeichen, spitzen Klammern oder Anführungszeichen, damit nichts in HTML oder Header ausbricht */
const EMAIL_PATTERN = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

/** Parst den Request-Body; null bei ungültiger Eingabe */
export function parseContactMessage(body: unknown): ContactMessage | null {
  if (typeof body !== 'object' || body === null) return null;
  const { name, email, phone, message } = body as Record<string, unknown>;

  if (typeof name !== 'string' || name.trim().length === 0) return null;
  if (typeof email !== 'string' || !EMAIL_PATTERN.test(email.trim())) return null;
  if (typeof message !== 'string' || message.trim().length < MESSAGE_MIN_LENGTH) return null;
  if (phone !== undefined && phone !== null && typeof phone !== 'string') return null;

  const trimmedPhone = typeof phone === 'string' ? phone.trim() : '';
  return {
    name: name.trim(),
    email: email.trim(),
    phone: trimmedPhone.length > 0 ? trimmedPhone : null,
    message: message.trim(),
  };
}

const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ENTITIES[char]);
}

export function toHtml(contact: ContactMessage): string {
  return `
    <h2>Neue Anfrage über luka-lta.dev</h2>
    <p><b>Name:</b> ${escapeHtml(contact.name)}</p>
    <p><b>E-Mail:</b> ${escapeHtml(contact.email)}</p>
    <p><b>Telefon:</b> ${escapeHtml(contact.phone ?? '–')}</p>
    <hr>
    <p><b>Nachricht:</b></p>
    <p>${escapeHtml(contact.message)}</p>
  `;
}

export function toText(contact: ContactMessage): string {
  return `Name: ${contact.name}\nE-Mail: ${contact.email}\nTelefon: ${contact.phone ?? '–'}\n\n${contact.message}`;
}
