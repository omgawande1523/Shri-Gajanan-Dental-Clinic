import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject,
      html,
    });
    return { success: true };
  } catch (error) {
    console.error("Email error:", error);
    return { success: false, error };
  }
}

export function appointmentConfirmationEmail(data: {
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  branch: string;
  service: string;
  appointmentNo: string;
}) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: 'Georgia', serif; background: #f8f9fa; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 40px rgba(0,0,0,0.08); }
    .header { background: linear-gradient(135deg, #0a1628 0%, #1e3a5f 100%); padding: 40px 48px; text-align: center; }
    .logo { color: #D4AF37; font-size: 22px; font-weight: bold; letter-spacing: 1px; }
    .tagline { color: rgba(255,255,255,0.7); font-size: 13px; margin-top: 4px; }
    .body { padding: 48px; }
    .greeting { font-size: 24px; color: #0a1628; margin-bottom: 16px; }
    .text { color: #555; line-height: 1.7; margin-bottom: 24px; }
    .card { background: #f8f9fa; border-left: 4px solid #D4AF37; border-radius: 8px; padding: 24px; margin: 24px 0; }
    .detail-row { display: flex; justify-content: space-between; margin-bottom: 12px; }
    .detail-label { color: #888; font-size: 13px; }
    .detail-value { color: #0a1628; font-weight: 600; font-size: 14px; }
    .appointment-no { text-align: center; background: #0a1628; color: #D4AF37; padding: 12px; border-radius: 8px; font-size: 18px; font-weight: bold; letter-spacing: 2px; margin: 24px 0; }
    .btn { display: block; width: fit-content; margin: 24px auto; background: linear-gradient(135deg, #D4AF37, #c9a227); color: #0a1628; padding: 14px 32px; border-radius: 50px; text-decoration: none; font-weight: bold; font-size: 15px; }
    .footer { background: #0a1628; padding: 32px 48px; text-align: center; color: rgba(255,255,255,0.5); font-size: 12px; }
    .footer a { color: #D4AF37; text-decoration: none; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">Shri Gajanan Multispeciality Clinic</div>
      <div class="tagline">Dental | Hair | Skin | Laser</div>
    </div>
    <div class="body">
      <div class="greeting">Appointment Confirmed ✓</div>
      <p class="text">Dear <strong>${data.patientName}</strong>, your appointment has been successfully booked. We look forward to seeing you!</p>

      <div class="appointment-no">APT#${data.appointmentNo.slice(-8).toUpperCase()}</div>

      <div class="card">
        <div class="detail-row">
          <span class="detail-label">Doctor</span>
          <span class="detail-value">${data.doctorName}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Service</span>
          <span class="detail-value">${data.service}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Date</span>
          <span class="detail-value">${data.date}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Time</span>
          <span class="detail-value">${data.time}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Branch</span>
          <span class="detail-value">${data.branch}</span>
        </div>
      </div>

      <p class="text">Please arrive <strong>10 minutes early</strong> and bring any previous medical reports. If you need to reschedule, please contact us at least 2 hours before your appointment.</p>

      <a href="${process.env.NEXT_PUBLIC_APP_URL}/patient/appointments" class="btn">View Appointment</a>
    </div>
    <div class="footer">
      <p>Shri Gajanan Multispeciality Clinic | Nagpur, Maharashtra</p>
      <p>📞 <a href="tel:+918623950983">+91 86239 50983</a></p>
      <p style="margin-top: 12px; font-size: 11px; color: rgba(255,255,255,0.3);">
        This is an automated email. Please do not reply to this message.
      </p>
    </div>
  </div>
</body>
</html>
  `;
}

export function otpEmail(otp: string, name: string) {
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Georgia, serif; background: #f8f9fa; }
    .container { max-width: 480px; margin: 40px auto; background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 40px rgba(0,0,0,0.08); }
    .header { background: linear-gradient(135deg, #0a1628, #1e3a5f); padding: 40px; text-align: center; }
    .logo { color: #D4AF37; font-size: 20px; font-weight: bold; }
    .body { padding: 48px; text-align: center; }
    .otp { font-size: 48px; font-weight: 900; color: #0a1628; letter-spacing: 12px; margin: 24px 0; background: #f8f9fa; padding: 20px; border-radius: 12px; border: 2px dashed #D4AF37; }
    .text { color: #666; line-height: 1.7; }
    .footer { background: #0a1628; padding: 24px; text-align: center; color: rgba(255,255,255,0.5); font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header"><div class="logo">Shri Gajanan Clinic</div></div>
    <div class="body">
      <p class="text">Hello <strong>${name}</strong>, your verification code is:</p>
      <div class="otp">${otp}</div>
      <p class="text">This code expires in <strong>10 minutes</strong>. Do not share this with anyone.</p>
    </div>
    <div class="footer">Shri Gajanan Multispeciality Clinic, Nagpur</div>
  </div>
</body>
</html>
  `;
}
