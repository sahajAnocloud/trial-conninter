const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ── Welcome Email (on signup) ────────────────────────────────────────────────
const sendWelcomeEmail = async (user) => {
  await transporter.sendMail({
    from: `"Conninter Healthcare" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: '🎉 Welcome to Conninter Healthcare!',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px;border:1px solid #e5e7eb;border-radius:8px;">
        <h2 style="color:#1a56db;">Welcome, ${user.name}! 👋</h2>
        <p style="color:#374151;">Thank you for registering with <strong>Conninter Healthcare</strong>. Your account has been created successfully.</p>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0;" />
        <p style="color:#374151;"><strong>— The Conninter Team</strong></p>
      </div>`,
  }).then(() => console.log(`📧 Welcome email sent to ${user.email}`))
    .catch(err => console.error(`❌ Welcome email FAILED to ${user.email}:`, err.message));
};

// ── Contact Notification (to admin) ─────────────────────────────────────────
const sendContactNotification = async (contact) => {
  await transporter.sendMail({
    from: `"Conninter Website" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `📬 New Contact Form — ${contact.fullName}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px;border:1px solid #e5e7eb;border-radius:8px;">
        <h2 style="color:#1a56db;">New Contact Form Submission</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px;font-weight:bold;">Full Name</td><td style="padding:8px;color:#6b7280;">${contact.fullName}</td></tr>
          <tr style="background:#f9fafb;"><td style="padding:8px;font-weight:bold;">Email</td><td style="padding:8px;color:#6b7280;">${contact.email}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Phone</td><td style="padding:8px;color:#6b7280;">${contact.phone}</td></tr>
          <tr style="background:#f9fafb;"><td style="padding:8px;font-weight:bold;">Company</td><td style="padding:8px;color:#6b7280;">${contact.company || 'N/A'}</td></tr>
        </table>
        <p style="color:#6b7280;font-size:13px;margin-top:20px;">Submitted: ${new Date().toLocaleString('en-IN')}</p>
      </div>`,
  }).then(() => console.log(`📬 Contact notification sent to admin: ${process.env.ADMIN_EMAIL}`))
    .catch(err => console.error(`❌ Contact notification FAILED:`, err.message));
};

// ── Booking Confirmation (admin + user) ───────────────────────────────────────
const sendBookingConfirmation = async (booking) => {
  // Admin email
  await transporter.sendMail({
    from: `"Conninter Website" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `🏥 New Booking — ${booking.fullName} (${booking.department})`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px;border:1px solid #e5e7eb;border-radius:8px;">
        <h2 style="color:#1a56db;">New Hospital Booking</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px;font-weight:bold;">Full Name</td><td style="padding:8px;color:#6b7280;">${booking.fullName}</td></tr>
          <tr style="background:#f9fafb;"><td style="padding:8px;font-weight:bold;">Email</td><td style="padding:8px;color:#6b7280;">${booking.email || 'N/A'}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Phone</td><td style="padding:8px;color:#6b7280;">${booking.phone}</td></tr>
          <tr style="background:#f9fafb;"><td style="padding:8px;font-weight:bold;">Visit Type</td><td style="padding:8px;color:#6b7280;">${booking.visitType}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Date</td><td style="padding:8px;color:#6b7280;">${new Date(booking.date).toDateString()}</td></tr>
          <tr style="background:#f9fafb;"><td style="padding:8px;font-weight:bold;">Department</td><td style="padding:8px;color:#6b7280;">${booking.department}</td></tr>
        </table>
      </div>`,
  }).then(() => console.log(`🏥 Booking notification sent to admin: ${process.env.ADMIN_EMAIL}`))
    .catch(err => console.error(`❌ Booking notification FAILED:`, err.message));

  // User confirmation email
  if (booking.email) {
    await transporter.sendMail({
      from: `"Conninter Healthcare" <${process.env.EMAIL_USER}>`,
      to: booking.email,
      subject: '✅ Your Booking is Confirmed — Conninter Healthcare',
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px;border:1px solid #e5e7eb;border-radius:8px;">
          <h2 style="color:#1a56db;">Booking Confirmed! 🎉</h2>
          <p style="color:#374151;">Dear <strong>${booking.fullName}</strong>, your appointment is confirmed.</p>
          <table style="width:100%;border-collapse:collapse;margin-top:16px;">
            <tr><td style="padding:8px;font-weight:bold;">Department</td><td style="padding:8px;color:#6b7280;">${booking.department}</td></tr>
            <tr style="background:#f9fafb;"><td style="padding:8px;font-weight:bold;">Visit Type</td><td style="padding:8px;color:#6b7280;">${booking.visitType}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Date</td><td style="padding:8px;color:#6b7280;">${new Date(booking.date).toDateString()}</td></tr>
          </table>
          <p style="color:#374151;margin-top:20px;">Please arrive 15 minutes early. — <strong>Conninter Healthcare Team</strong></p>
        </div>`,
    });
  }
};

// ── Meeting Notification (to admin) ──────────────────────────────────────────
const sendMeetingNotification = async (meeting) => {
  await transporter.sendMail({
    from: `"Conninter Website" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `🗓️ New Meeting Request — ${meeting.user_name}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px;border:1px solid #e5e7eb;border-radius:8px;">
        <h2 style="color:#1a56db;">New Meeting Requested</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px;font-weight:bold;">Requested By</td><td style="padding:8px;color:#6b7280;">${meeting.user_name}</td></tr>
          <tr style="background:#f9fafb;"><td style="padding:8px;font-weight:bold;">Meeting With</td><td style="padding:8px;color:#6b7280;">${meeting.meeting_with}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Date & Time</td><td style="padding:8px;color:#6b7280;">${meeting.requested_date} at ${meeting.requested_time}</td></tr>
          <tr style="background:#f9fafb;"><td style="padding:8px;font-weight:bold;">Contact Method</td><td style="padding:8px;color:#6b7280;">${meeting.contact_method}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Phone/Email</td><td style="padding:8px;color:#6b7280;">${meeting.user_phone} / ${meeting.user_email}</td></tr>
        </table>
        <p style="color:#6b7280;font-size:13px;margin-top:20px;">Notes: ${meeting.notes || 'None'}</p>
      </div>`,
  });
};

// ── HCP Availability Registration (to admin) ──────────────────────────────────
const sendHcpNotification = async (hcp) => {
  await transporter.sendMail({
    from: `"Conninter Website" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `👨‍⚕️ New HCP Availability Registered — ${hcp.hcp_name}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px;border:1px solid #e5e7eb;border-radius:8px;">
        <h2 style="color:#1a56db;">HCP Availability Added</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px;font-weight:bold;">HCP Name</td><td style="padding:8px;color:#6b7280;">${hcp.hcp_name}</td></tr>
          <tr style="background:#f9fafb;"><td style="padding:8px;font-weight:bold;">Department</td><td style="padding:8px;color:#6b7280;">${hcp.department}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Available Date</td><td style="padding:8px;color:#6b7280;">${hcp.available_date}</td></tr>
          <tr style="background:#f9fafb;"><td style="padding:8px;font-weight:bold;">Available Time</td><td style="padding:8px;color:#6b7280;">${hcp.available_time}</td></tr>
        </table>
      </div>`,
  });
};

module.exports = { 
  sendWelcomeEmail, 
  sendContactNotification, 
  sendBookingConfirmation,
  sendMeetingNotification,
  sendHcpNotification
};
