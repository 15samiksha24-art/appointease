const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendConfirmationEmail = async (booking) => {
  try {
    await transporter.sendMail({
      from: `"${process.env.BUSINESS_NAME}" <${process.env.EMAIL_USER}>`,
      to: booking.email,
      subject: `✅ Appointment Confirmed — ${booking.date} at ${booking.timeSlot}`,
      html: `
        <div style="font-family:sans-serif;max-width:500px;margin:auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
          <h2 style="color:#2563eb;">Appointment Confirmed! 🎉</h2>
          <p>Hello <strong>${booking.name}</strong>,</p>
          <p>Your appointment has been booked successfully. Here are your details:</p>
          <table style="width:100%;border-collapse:collapse;margin:16px 0;">
            <tr style="background:#f9fafb;">
              <td style="padding:10px;font-weight:bold;border:1px solid #e5e7eb;">Service</td>
              <td style="padding:10px;border:1px solid #e5e7eb;">${booking.service}</td>
            </tr>
            <tr>
              <td style="padding:10px;font-weight:bold;border:1px solid #e5e7eb;">Date</td>
              <td style="padding:10px;border:1px solid #e5e7eb;">${booking.date}</td>
            </tr>
            <tr style="background:#f9fafb;">
              <td style="padding:10px;font-weight:bold;border:1px solid #e5e7eb;">Time</td>
              <td style="padding:10px;border:1px solid #e5e7eb;">${booking.timeSlot}</td>
            </tr>
            <tr>
              <td style="padding:10px;font-weight:bold;border:1px solid #e5e7eb;">Phone</td>
              <td style="padding:10px;border:1px solid #e5e7eb;">${booking.phone}</td>
            </tr>
          </table>
          <p style="color:#6b7280;font-size:0.9rem;">If you need to cancel or reschedule, please call us directly.</p>
          <p style="margin-top:24px;">Thank you for choosing <strong>${process.env.BUSINESS_NAME}</strong>!</p>
        </div>
      `,
    });
    console.log("📧 Confirmation email sent to", booking.email);
  } catch (err) {
    console.error("❌ Email failed:", err.message);
    // Don't throw — booking still succeeds even if email fails
  }
};

module.exports = { sendConfirmationEmail };
