import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      topic?: string;
      brief?: string;
    };

    if (
      !body.name ||
      body.name.trim().length < 2 ||
      !body.email ||
      !body.brief ||
      body.brief.trim().length < 10
    ) {
      return NextResponse.json(
        { ok: false, error: "Invalid brief fields" },
        { status: 400 }
      );
    }

    // Hook up Resend, Postmark, or Cloudflare Email Routing here for production delivery.
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed request" },
      { status: 400 }
    );
  }
}
