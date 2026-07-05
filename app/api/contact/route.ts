import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Submit a contact message
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const message = String(body.message ?? '').trim();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email and message are required.' }, { status: 400 });
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email.' }, { status: 400 });
    }

    const rows = await query<{ id: number }>(
      'INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3) RETURNING id',
      [name, email, message],
    );
    return NextResponse.json({ ok: true, id: rows[0].id }, { status: 201 });
  } catch (err: any) {
    console.error('POST /api/contact failed:', err.message);
    return NextResponse.json({ error: 'Server error. Please try again later.' }, { status: 500 });
  }
}

// List submissions (used by the admin dashboard)
export async function GET() {
  try {
    const rows = await query(
      'SELECT id, name, email, message, created_at FROM contacts ORDER BY created_at DESC',
    );
    return NextResponse.json(rows);
  } catch (err: any) {
    console.error('GET /api/contact failed:', err.message);
    return NextResponse.json({ error: 'Server error.' }, { status: 500 });
  }
}
