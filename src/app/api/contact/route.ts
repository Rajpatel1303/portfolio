import { NextResponse } from "next/server";
import { siteProfile } from "@/data/profile";

async function getSecret(key: string): Promise<string | undefined> {
  try {
    const cfWorkers = await import("cloudflare:workers");
    const envRecord = cfWorkers.env as unknown as Record<string, unknown>;
    if (typeof envRecord?.[key] === "string" && envRecord[key]) {
      return envRecord[key] as string;
    }
  } catch {
    // Running outside Cloudflare Workers (e.g., local next dev)
  }
  return process.env[key];
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      topic?: string;
      brief?: string;
    };

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const topic = body.topic?.trim() || "Project inquiry";
    const brief = body.brief?.trim() ?? "";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (brief.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Please write at least 10 characters in the brief." },
        { status: 400 }
      );
    }

    const resendApiKey = await getSecret("RESEND_API_KEY");
    if (!resendApiKey) {
      return NextResponse.json(
        {
          ok: false,
          error: `Email delivery is not configured yet (RESEND_API_KEY missing). Please email ${siteProfile.email} directly.`,
        },
        { status: 503 }
      );
    }

    const fromAddress =
      (await getSecret("CONTACT_FROM_EMAIL")) ||
      `${siteProfile.fullName} Portfolio <onboarding@resend.dev>`;

    const textBody = [
      `New brief from ${siteProfile.fullName} Portfolio`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Project Type: ${topic}`,
      "",
      "Brief:",
      brief,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #121210; max-width: 600px;">
        <p style="font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: #ff4a1c; margin-bottom: 8px;">New Portfolio Brief</p>
        <h2 style="margin: 0 0 16px;">${escapeHtml(topic)}</h2>
        <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        <hr style="border: none; border-top: 1px solid #e5e0d5; margin: 16px 0;" />
        <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(brief)}</p>
      </div>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [siteProfile.email],
        reply_to: email,
        subject: `Portfolio Brief (${topic}) — ${name}`,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendRes.ok) {
      const errDetail = await resendRes.text();
      return NextResponse.json(
        {
          ok: false,
          error: `Email provider error (${resendRes.status}). Please try emailing ${siteProfile.email} directly.`,
          detail: errDetail.slice(0, 200),
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process request." },
      { status: 400 }
    );
  }
}
