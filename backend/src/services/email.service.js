const {
  RESEND_API_KEY,
  CONTACT_FROM_EMAIL,
  CONTACT_RECIPIENT_EMAIL,
} = require('../config/env');

// Sends via Resend's HTTPS API (port 443). Render's free tier blocks outbound
// SMTP, so nodemailer + Gmail cannot be used there.
const RESEND_URL = 'https://api.resend.com/emails';

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/**
 * Sends a contact form submission to Ikageng's inbox.
 *
 * @param {{ fullName: string, email: string, mobileNumber: string, subject: string, message: string }} payload
 * @returns {Promise<void>}
 */
async function sendContactEmail(payload) {
  const { fullName, email, mobileNumber, subject, message } = payload;

  const response = await fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    signal: AbortSignal.timeout(10000),
    body: JSON.stringify({
      from:     CONTACT_FROM_EMAIL,
      to:       [CONTACT_RECIPIENT_EMAIL],
      reply_to: email,
      subject:  `[Portfolio Contact] ${subject}`,
      text: [
        `Name:    ${fullName}`,
        `Email:   ${email}`,
        `Mobile:  ${mobileNumber}`,
        `Subject: ${subject}`,
        ``,
        `Message:`,
        message,
      ].join('\n'),
      html: `
        <table style="font-family: sans-serif; font-size: 15px; color: #1f2328;">
          <tr><td><strong>Name</strong></td><td>${escapeHtml(fullName)}</td></tr>
          <tr><td><strong>Email</strong></td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td><strong>Mobile</strong></td><td>${escapeHtml(mobileNumber)}</td></tr>
          <tr><td><strong>Subject</strong></td><td>${escapeHtml(subject)}</td></tr>
        </table>
        <hr />
        <p style="font-family: sans-serif; font-size: 15px; white-space: pre-wrap;">${escapeHtml(message)}</p>
      `,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    const err = new Error(`Resend API ${response.status}: ${detail}`);
    err.code = `RESEND_${response.status}`;
    throw err;
  }
}

module.exports = { sendContactEmail };
