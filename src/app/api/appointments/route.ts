import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendEmail, appointmentConfirmationEmail } from "@/lib/email";
import { BRANCHES, DOCTORS } from "@/lib/constants";
import { formatDate, formatTime } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      branchId,
      doctorId,
      serviceCategory,
      serviceName,
      date,
      timeSlot,
      isNewPatient,
      name,
      email,
      phone,
      gender,
      symptoms,
      notes,
    } = body;

    if (!branchId || !doctorId || !serviceName || !date || !timeSlot || !name || !phone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Find or create user
    let user = email
      ? await prisma.user.findUnique({ where: { email } })
      : null;

    if (!user && email) {
      user = await prisma.user.create({
        data: {
          name,
          email,
          phone,
          role: "PATIENT",
        },
      });
    }

    // Find or create patient
    let patient = user
      ? await prisma.patient.findUnique({ where: { userId: user.id } })
      : null;

    if (!patient && user) {
      patient = await prisma.patient.create({
        data: {
          userId: user.id,
          gender: gender as "MALE" | "FEMALE" | "OTHER" | undefined,
        },
      });
    }

    // Find branch and doctor in DB
    const dbBranch = await prisma.branch.findFirst({
      where: { name: { contains: BRANCHES.find((b) => b.id === branchId)?.name?.split(" ")[0] } },
    });
    const dbDoctor = await prisma.doctor.findFirst({
      where: { registrationNo: DOCTORS.find((d) => d.id === doctorId)?.registrationNo },
    });

    // If no DB records, create a contact message instead
    if (!dbBranch || !dbDoctor || !patient) {
      await prisma.contactMessage.create({
        data: {
          name,
          email: email || "",
          phone,
          subject: "Appointment Request",
          message: `Branch: ${branchId}\nDoctor: ${doctorId}\nService: ${serviceName}\nDate: ${date}\nTime: ${timeSlot}\nSymptoms: ${symptoms || "Not specified"}\nNew Patient: ${isNewPatient}`,
        },
      });

      // Send email notification
      if (email) {
        const branch = BRANCHES.find((b) => b.id === branchId);
        const doctor = DOCTORS.find((d) => d.id === doctorId);
        await sendEmail({
          to: email,
          subject: "Appointment Request Received — Shri Gajanan Clinic",
          html: appointmentConfirmationEmail({
            patientName: name,
            doctorName: doctor?.name || "Our Doctor",
            date: new Date(date).toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" }),
            time: timeSlot,
            branch: `${branch?.name}, ${branch?.city}` || "Nagpur",
            service: serviceName,
            appointmentNo: Date.now().toString(),
          }),
        });
      }

      return NextResponse.json({
        success: true,
        message: "Appointment request received. We'll call you to confirm.",
      });
    }

    // Create actual appointment
    const appointment = await prisma.appointment.create({
      data: {
        patientId: patient.id,
        doctorId: dbDoctor.id,
        branchId: dbBranch.id,
        date: new Date(date),
        startTime: timeSlot,
        endTime: timeSlot,
        isNewPatient: isNewPatient === "yes",
        symptoms,
        notes,
        status: "PENDING",
      },
    });

    // Create notification
    if (user) {
      await prisma.notification.create({
        data: {
          userId: user.id,
          title: "Appointment Booked",
          message: `Your appointment for ${serviceName} on ${date} at ${timeSlot} has been received.`,
          type: "appointment",
        },
      });
    }

    // Send confirmation email
    if (email) {
      const branch = BRANCHES.find((b) => b.id === branchId);
      const doctor = DOCTORS.find((d) => d.id === doctorId);
      await sendEmail({
        to: email,
        subject: "Appointment Confirmed — Shri Gajanan Clinic",
        html: appointmentConfirmationEmail({
          patientName: name,
          doctorName: doctor?.name || "Our Doctor",
          date: new Date(date).toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" }),
          time: timeSlot,
          branch: `${branch?.name}, ${branch?.city}` || "Nagpur",
          service: serviceName,
          appointmentNo: appointment.id,
        }),
      });
    }

    return NextResponse.json({
      success: true,
      appointmentId: appointment.id,
      message: "Appointment booked successfully!",
    });
  } catch (error) {
    console.error("Appointment booking error:", error);
    return NextResponse.json({ error: "Failed to book appointment" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const patientId = searchParams.get("patientId");
    const doctorId = searchParams.get("doctorId");
    const date = searchParams.get("date");
    const status = searchParams.get("status");

    const appointments = await prisma.appointment.findMany({
      where: {
        ...(patientId && { patientId }),
        ...(doctorId && { doctorId }),
        ...(date && { date: new Date(date) }),
        ...(status && { status: status as "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED" }),
      },
      include: {
        patient: { include: { user: true } },
        doctor: { include: { user: true } },
        branch: true,
        service: true,
      },
      orderBy: { date: "asc" },
    });

    return NextResponse.json({ appointments });
  } catch (error) {
    console.error("Get appointments error:", error);
    return NextResponse.json({ error: "Failed to get appointments" }, { status: 500 });
  }
}
