import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const existing = await prisma.newsletter.findUnique({ where: { email } });
    if (existing) {
      if (!existing.isActive) {
        await prisma.newsletter.update({ where: { email }, data: { isActive: true } });
        return NextResponse.json({ success: true, message: "You've been re-subscribed!" });
      }
      return NextResponse.json({ success: true, message: "You're already subscribed!" });
    }

    await prisma.newsletter.create({ data: { email } });
    return NextResponse.json({ success: true, message: "Successfully subscribed to newsletter!" });
  } catch (error) {
    console.error("Newsletter error:", error);
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 });
  }
}
