import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email and message are required" }, { status: 400 });
    }

    await prisma.contactMessage.create({
      data: { name, email, phone, subject, message },
    });

    // Notify clinic
    await sendEmail({
      to: process.env.SMTP_USER || "",
      subject: `New Contact Message: ${subject || "General Inquiry"} from ${name}`,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
        <p><strong>Subject:</strong> ${subject || "General Inquiry"}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    // Auto-reply to user
    await sendEmail({
      to: email,
      subject: "We Received Your Message — Shri Gajanan Clinic",
      html: `
        <div style="font-family: Georgia, serif; max-width: 500px; margin: 0 auto; background: #fff;">
          <div style="background: #0a1628; padding: 32px; text-align: center;">
            <h2 style="color: #D4AF37; margin: 0;">Shri Gajanan Multispeciality Clinic</h2>
          </div>
          <div style="padding: 32px;">
            <p>Dear <strong>${name}</strong>,</p>
            <p>Thank you for reaching out to us. We have received your message and our team will get back to you within 24 hours.</p>
            <p>For urgent queries, please call us at <strong>+91 86239 50983</strong>.</p>
            <p>Best regards,<br/>Team Shri Gajanan Multispeciality Clinic</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
