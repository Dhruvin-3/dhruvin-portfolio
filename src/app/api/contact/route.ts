import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations/contact";
import { profile } from "@/data/profile";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted form fields.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message, companyWebsite } = parsed.data;

    // Silent drop for spam bots filling the hidden honeypot
    if (companyWebsite && companyWebsite.length > 0) {
      return NextResponse.json({ ok: true, mode: "accepted" });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || profile.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

    if (!apiKey) {
      const mailtoUrl = `mailto:${encodeURIComponent(
        toEmail
      )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `From: ${name} (${email})\n\n${message}`
      )}`;

      return NextResponse.json({
        ok: true,
        mode: "fallback",
        message:
          "Message validated! Configure RESEND_API_KEY to send directly, or use your email client.",
        mailtoUrl,
      });
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to dispatch email right now. Please try email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "sent",
      message: "Thanks for reaching out! Your message has been delivered.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
