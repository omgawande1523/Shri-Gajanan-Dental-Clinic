import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { sendEmail, otpEmail } from "@/lib/email";
import { generateOtp } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email and password are required" }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        password: hashedPassword,
        role: "PATIENT",
      },
    });

    // Create patient record
    await prisma.patient.create({
      data: { userId: user.id },
    });

    // Generate OTP for verification
    const otp = generateOtp();
    const expires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    await prisma.otpToken.create({
      data: { email, otp, expires },
    });

    // Send OTP email
    await sendEmail({
      to: email,
      subject: "Verify Your Email — Shri Gajanan Clinic",
      html: otpEmail(otp, name),
    });

    return NextResponse.json({
      success: true,
      userId: user.id,
      message: "Registration successful! Please check your email for OTP.",
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
