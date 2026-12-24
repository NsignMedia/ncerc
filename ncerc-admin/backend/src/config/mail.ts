import { env, isProd } from './env';
import { maskEmail } from '../utils/logger';

export { otpEmail, passwordResetEmail, welcomeEmail } from './mailTemplates';

interface MailInput {
  to: string;
  subject: string;
  html: string;
  /** plain-text alternative (better deliverability, and used by clients that block HTML) */
  text?: string;
  /** printed to the console when mail is not configured (development only) */
  devPreview?: string;
}

const MAILJET_API = 'https://api.mailjet.com';
const apiKey = env.MAIL_API_KEY?.trim();
const secretKey = env.SECRET_MAIL_KEY?.trim();

/** Mailjet over HTTPS (port 443) works on Render; SMTP ports are blocked there. */
export const isMailConfigured = Boolean(apiKey && secretKey);
const auth = isMailConfigured ? Buffer.from(`${apiKey}:${secretKey}`).toString('base64') : '';

/** "NCERC Admin <no-reply@x.in>" -> { name, email }; a bare address works too. */
const parseFrom = (value: string): { name?: string; email: string } => {
  const clean = value.trim().replace(/^(["'])(.*)\1$/, '$2').trim();
  const m = clean.match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/);
  return m ? { name: m[1].trim() || undefined, email: m[2].trim() } : { email: clean };
};

/** Call once at startup so wrong keys or sender show up immediately, not on the first email. */
export const verifyMail = async (): Promise<void> => {
  if (!isMailConfigured) {
    console.error(
      isProd
        ? '❌ Mail is NOT configured: set MAIL_API_KEY and SECRET_MAIL_KEY (Mailjet) in the environment.'
        : '📧 Mail not configured: emails will be printed to the console',
    );
    return;
  }
  try {
    const res = await fetch(`${MAILJET_API}/v3/REST/apikey`, {
      headers: { Authorization: `Basic ${auth}` },
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) {
      console.error(`❌ Mailjet keys rejected (HTTP ${res.status}). Check MAIL_API_KEY (API key) and SECRET_MAIL_KEY (secret key).`);
      return;
    }
    console.log('📧 Mailjet API ready (HTTPS)');

    // best effort: the sender address must be validated in Mailjet, otherwise every send fails
    const sender = parseFrom(env.MAIL_FROM).email.toLowerCase();
    const domain = sender.split('@')[1];
    const list = await fetch(`${MAILJET_API}/v3/REST/sender?Limit=200`, {
      headers: { Authorization: `Basic ${auth}` },
      signal: AbortSignal.timeout(8_000),
    });
    if (list.ok) {
      const data = ((await list.json()) as { Data?: { Email: string; Status: string }[] }).Data ?? [];
      const match = data.find((s) => s.Email.toLowerCase() === sender || s.Email.toLowerCase() === `*@${domain}`);
      if (!match || match.Status !== 'Active') {
        console.warn(
          `⚠️  MAIL_FROM (${sender}) is not an active sender in Mailjet (status: ${match?.Status ?? 'not found'}). ` +
          'Validate it under Mailjet > Account settings > Sender domains & addresses.',
        );
      }
    }
  } catch (err) {
    console.error('❌ Mailjet API unreachable:', (err as Error).message);
  }
};

/** Throws when the email could not be sent, so callers decide whether that matters (OTP: yes, reset: no). */
export const sendMail = async ({ to, subject, html, text, devPreview }: MailInput): Promise<void> => {
  if (!isMailConfigured) {
    if (isProd) throw new Error('Mail is not configured (set MAIL_API_KEY and SECRET_MAIL_KEY)');
    console.log(`\n📧 [mail disabled] To: ${to}\n   Subject: ${subject}\n   ${devPreview ?? ''}\n`);
    return;
  }
  const from = parseFrom(env.MAIL_FROM);
  if (from.email.endsWith('.local')) throw new Error('MAIL_FROM is not set: add your validated Mailjet sender in the environment');
  const res = await fetch(`${MAILJET_API}/v3.1/send`, {
    method: 'POST',
    headers: { Authorization: `Basic ${auth}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      Messages: [
        {
          From: { Email: from.email, Name: from.name ?? env.MAIL_USER_NAME?.trim() ?? 'NCERC' },
          To: [{ Email: to }],
          Subject: subject,
          HTMLPart: html,
          ...(text ? { TextPart: text } : {}),
        },
      ],
    }),
    signal: AbortSignal.timeout(10_000),
  });

  const body = await res.text();
  if (!res.ok) throw new Error(`Mailjet API ${res.status}: ${body.slice(0, 300)}`);

  let message: { Status?: string; To?: { MessageHref?: string }[] } | undefined;
  try {
    message = (JSON.parse(body) as { Messages?: typeof message[] }).Messages?.[0];
  } catch {
    /* a 2xx answer without JSON: treat as accepted */
  }
  if (message?.Status && message.Status !== 'success') throw new Error(`Mailjet rejected the message: ${body.slice(0, 300)}`);

  // the link shows what Mailjet did with this exact message (sent / bounce / blocked / spam)
  console.log(`📧 Mailjet accepted mail for ${maskEmail(to)} ${message?.To?.[0]?.MessageHref ?? ''}`);
};