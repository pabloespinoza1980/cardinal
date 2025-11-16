import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  // TODO: wire to your email/CRM (Resend, Sendgrid, Airtable, etc.)
  console.log("Contact message:", body);
  return NextResponse.json({ ok: true });
}
