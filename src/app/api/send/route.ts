import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize Resend (API key will be in .env.local)
const resend = process.env.RESEND_API_KEY 
  ? new Resend(process.env.RESEND_API_KEY) 
  : null;
const TO_EMAIL = process.env.ALERT_TO_EMAIL;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const requestCounts = new Map<string, { count: number; expiresAt: number }>();

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const current = requestCounts.get(key);

  if (!current || current.expiresAt <= now) {
    requestCounts.set(key, { count: 1, expiresAt: now + WINDOW_MS });
    return false;
  }

  if (current.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  current.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
      return NextResponse.json({ success: false, error: 'Invalid content type' }, { status: 415 });
    }

    const host = request.headers.get('host');
    const origin = request.headers.get('origin');
    if (origin && host) {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return NextResponse.json({ success: false, error: 'Invalid origin' }, { status: 403 });
      }
    }

    const forwardedFor = request.headers.get('x-forwarded-for') ?? 'unknown';
    const clientIp = forwardedFor.split(',')[0]?.trim() || 'unknown';
    const rateLimitKey = `${clientIp}:${request.headers.get('user-agent') ?? 'unknown'}`;
    if (isRateLimited(rateLimitKey)) {
      return NextResponse.json({ success: false, error: 'Too many requests' }, { status: 429 });
    }

    const body = await request.json();
    const topic = typeof body.topic === 'string' ? body.topic.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!topic || !message) {
      return NextResponse.json({ success: false, error: 'Missing topic or message' }, { status: 400 });
    }
    if (topic.length > 120 || message.length > 5000) {
      return NextResponse.json({ success: false, error: 'Input too long' }, { status: 400 });
    }
    
    // Log to console for testing if email fails or no key
    console.log(`[New Message] Topic: ${topic} | Content: "${message}"`);

    if (resend && TO_EMAIL) {
      await resend.emails.send({
        from: 'Valentine Capsule <onboarding@resend.dev>',
        to: TO_EMAIL,
        subject: `❤️ She needs you: ${topic}`,
        html: `
          <h1>New Message from Capsule</h1>
          <p><strong>Topic:</strong> ${escapeHtml(topic)}</p>
          <div style="background:#f4f4f4; padding:20px; border-radius:10px;">
            <p>"${escapeHtml(message)}"</p>
          </div>
        `,
      });
    } else if (!TO_EMAIL) {
      console.warn('ALERT_TO_EMAIL is not set, skipping email send.');
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email Error:", error);
    return NextResponse.json({ success: false, error: 'Failed to process request' }, { status: 500 });
  }
}
