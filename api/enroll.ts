import type { IncomingMessage, ServerResponse } from 'http';
import nodemailer from 'nodemailer';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

interface EnrollPayload {
  studentName?: string;
  phone?: string;
  email?: string;
  programTitle?: string;
  subjectInterest?: string;
  message?: string;
}

const INSTRUCTOR_NAME = 'Mahbul Hasan Jim';
const BRAND_NAME = 'Jimverse';
const INSTRUCTOR_PHONE_DISPLAY = '+880 1704-876208';
const INSTRUCTOR_WHATSAPP = '8801704876208';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeWhatsAppDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/[^\d]/g, '');
  if (digits.startsWith('01') && digits.length === 11) {
    return `88${digits}`;
  }
  return digits;
}

function buildInstructorEmailHtml(data: {
  studentName: string;
  phone: string;
  email: string;
  programTitle: string;
  subjectInterest: string;
  message: string;
  submittedAt: string;
}): string {
  const safeName = escapeHtml(data.studentName);
  const safePhone = escapeHtml(data.phone);
  const safeEmail = escapeHtml(data.email || 'Not provided');
  const safeProgram = escapeHtml(data.programTitle);
  const safeSubject = escapeHtml(data.subjectInterest);
  const safeMessage = escapeHtml(data.message || 'No additional notes provided.').replace(
    /\n/g,
    '<br />'
  );
  const safeTime = escapeHtml(data.submittedAt);

  const studentWaDigits = normalizeWhatsAppDigits(data.phone);
  const waGreeting = encodeURIComponent(
    `Assalamu Alaikum ${data.studentName}, thank you for your inquiry on Jimverse regarding ${data.programTitle} (${data.subjectInterest}). Let's discuss your batch schedule!`
  );
  const waLink = studentWaDigits ? `https://wa.me/${studentWaDigits}?text=${waGreeting}` : '';
  const telLink = `tel:${data.phone.replace(/[^\d+]/g, '')}`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Enrollment Inquiry — ${BRAND_NAME}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F4F6F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0B172A;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F6F9;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;overflow:hidden;">
            <!-- Header -->
            <tr>
              <td style="background-color:#0B172A;padding:28px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td>
                      <p style="margin:0;font-size:20px;font-weight:700;letter-spacing:-0.01em;color:#FFFFFF;">
                        ${BRAND_NAME}
                      </p>
                      <p style="margin:4px 0 0;font-size:12px;color:#94A3B8;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">
                        Biology &amp; Chemistry Academy · ${INSTRUCTOR_NAME}
                      </p>
                    </td>
                    <td align="right" valign="middle">
                      <span style="display:inline-block;background-color:#0F6E6E;color:#FFFFFF;font-size:11px;font-weight:600;padding:6px 12px;border-radius:6px;">
                        New Inquiry
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Intro -->
            <tr>
              <td style="padding:28px 32px 16px;">
                <p style="margin:0;font-size:11px;font-weight:600;color:#0F6E6E;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;text-transform:uppercase;letter-spacing:0.06em;">
                  Student Enrollment Registration
                </p>
                <h1 style="margin:8px 0 0;font-size:22px;font-weight:600;color:#0B172A;line-height:1.3;">
                  ${safeName} wants to join ${safeProgram}
                </h1>
                <p style="margin:8px 0 0;font-size:13px;color:#64748B;">
                  Received on ${safeTime} (BST)
                </p>
              </td>
            </tr>

            <!-- Student Details Card -->
            <tr>
              <td style="padding:8px 32px 24px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8F9FB;border:1px solid #E2E8F0;border-radius:10px;overflow:hidden;">
                  <tr>
                    <td style="padding:12px 18px;border-bottom:1px solid #E2E8F0;width:38%;font-size:12px;color:#64748B;font-weight:500;">
                      Student Name
                    </td>
                    <td style="padding:12px 18px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0B172A;font-weight:600;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 18px;border-bottom:1px solid #E2E8F0;font-size:12px;color:#64748B;font-weight:500;">
                      Phone / WhatsApp
                    </td>
                    <td style="padding:12px 18px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0B172A;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">
                      ${safePhone}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 18px;border-bottom:1px solid #E2E8F0;font-size:12px;color:#64748B;font-weight:500;">
                      Email Address
                    </td>
                    <td style="padding:12px 18px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0B172A;">
                      ${safeEmail}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 18px;border-bottom:1px solid #E2E8F0;font-size:12px;color:#64748B;font-weight:500;">
                      Academic Program
                    </td>
                    <td style="padding:12px 18px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0F6E6E;font-weight:600;">
                      ${safeProgram}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 18px;font-size:12px;color:#64748B;font-weight:500;">
                      Subject Focus
                    </td>
                    <td style="padding:12px 18px;font-size:14px;color:#0B172A;font-weight:500;">
                      ${safeSubject}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message Box -->
            <tr>
              <td style="padding:0 32px 24px;">
                <p style="margin:0 0 8px;font-size:12px;font-weight:600;color:#64748B;">
                  School, College &amp; Notes
                </p>
                <div style="background-color:#FFFFFF;border:1px solid #E2E8F0;border-left:3px solid #0F6E6E;border-radius:8px;padding:14px 16px;font-size:14px;line-height:1.6;color:#3E4C63;">
                  ${safeMessage}
                </div>
              </td>
            </tr>

            <!-- Quick Actions -->
            <tr>
              <td style="padding:0 32px 32px;">
                <table role="presentation" cellspacing="0" cellpadding="0">
                  <tr>
                    ${
                      waLink
                        ? `<td style="padding-right:10px;">
                            <a href="${waLink}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background-color:#0F6E6E;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;padding:11px 18px;border-radius:8px;">
                              Reply on WhatsApp
                            </a>
                          </td>`
                        : ''
                    }
                    <td>
                      <a href="${telLink}" style="display:inline-block;background-color:#0B172A;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;padding:11px 18px;border-radius:8px;">
                        Call Student
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color:#F8F9FB;border-top:1px solid #E2E8F0;padding:18px 32px;text-align:center;">
                <p style="margin:0;font-size:12px;color:#64748B;">
                  Sent automatically from the <strong>${BRAND_NAME}</strong> enrollment portal.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildStudentConfirmationHtml(data: {
  studentName: string;
  programTitle: string;
  subjectInterest: string;
}): string {
  const safeName = escapeHtml(data.studentName);
  const safeProgram = escapeHtml(data.programTitle);
  const safeSubject = escapeHtml(data.subjectInterest);
  const instructorWaUrl = `https://wa.me/${INSTRUCTOR_WHATSAPP}?text=${encodeURIComponent(
    `Hello ${INSTRUCTOR_NAME}, I just submitted my enrollment inquiry on Jimverse for ${data.programTitle} (${data.subjectInterest}).`
  )}`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Enrollment Inquiry Received — ${BRAND_NAME}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F4F6F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0B172A;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F6F9;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;overflow:hidden;">
            <tr>
              <td style="background-color:#0B172A;padding:26px 32px;">
                <p style="margin:0;font-size:20px;font-weight:700;color:#FFFFFF;">${BRAND_NAME}</p>
                <p style="margin:4px 0 0;font-size:12px;color:#94A3B8;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">
                  Biology &amp; Chemistry Academy
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px;">
                <p style="margin:0;font-size:11px;font-weight:600;color:#0F6E6E;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;text-transform:uppercase;letter-spacing:0.06em;">
                  Inquiry Confirmed
                </p>
                <h1 style="margin:8px 0 0;font-size:22px;font-weight:600;color:#0B172A;">
                  Thank you, ${safeName}
                </h1>
                <p style="margin:14px 0 0;font-size:14px;line-height:1.65;color:#3E4C63;">
                  We have received your enrollment inquiry for <strong>${safeProgram}</strong> (${safeSubject}).
                  <strong>${INSTRUCTOR_NAME}</strong> (B.Pharm &amp; M.Pharm, JU) will review your details and contact you shortly with upcoming batch schedules.
                </p>
                <div style="margin-top:22px;">
                  <a href="${instructorWaUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background-color:#0F6E6E;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;padding:11px 18px;border-radius:8px;">
                    Message on WhatsApp (${INSTRUCTOR_PHONE_DISPLAY})
                  </a>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color:#F8F9FB;border-top:1px solid #E2E8F0;padding:16px 32px;text-align:center;">
                <p style="margin:0;font-size:12px;color:#64748B;">
                  © 2026 ${BRAND_NAME}. All Rights Reserved.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const gmailUser = process.env.GMAIL_USER || 'mahbuljim@gmail.com';
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

  if (!gmailAppPassword) {
    return res.status(503).json({
      code: 'EMAIL_NOT_CONFIGURED',
      error:
        'Email server is not configured yet. Add GMAIL_USER and GMAIL_APP_PASSWORD in Vercel Environment Variables.',
    });
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}) as EnrollPayload;
  const studentName = (body.studentName || '').trim();
  const phone = (body.phone || '').trim();
  const email = (body.email || '').trim();
  const programTitle = (body.programTitle || 'HSC Program & A Level Program').trim();
  const subjectInterest = (body.subjectInterest || 'Both Biology & Chemistry').trim();
  const message = (body.message || '').trim();

  if (!studentName || !phone) {
    return res.status(400).json({ error: 'Student name and phone number are required.' });
  }

  const submittedAt = new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Dhaka',
  }).format(new Date());

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  try {
    // 1. Send branded HTML notification to Mahbul Hasan Jim
    await transporter.sendMail({
      from: `"${BRAND_NAME} Enrollment" <${gmailUser}>`,
      to: gmailUser,
      replyTo: email || undefined,
      subject: `New Jimverse Enrollment — ${studentName} (${programTitle})`,
      text: [
        `New Jimverse Enrollment Inquiry`,
        `Student Name: ${studentName}`,
        `Phone / WhatsApp: ${phone}`,
        `Email: ${email || 'Not provided'}`,
        `Academic Program: ${programTitle}`,
        `Subject Focus: ${subjectInterest}`,
        `Notes: ${message || 'None'}`,
        `Submitted: ${submittedAt} (BST)`,
      ].join('\n'),
      html: buildInstructorEmailHtml({
        studentName,
        phone,
        email,
        programTitle,
        subjectInterest,
        message,
        submittedAt,
      }),
    });

    // 2. Send matching branded confirmation to the student if they provided an email
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      await transporter
        .sendMail({
          from: `"${BRAND_NAME} — ${INSTRUCTOR_NAME}" <${gmailUser}>`,
          to: email,
          subject: `Enrollment Inquiry Received — ${BRAND_NAME}`,
          text: `Thank you, ${studentName}. We have received your inquiry for ${programTitle} (${subjectInterest}). ${INSTRUCTOR_NAME} will contact you shortly.`,
          html: buildStudentConfirmationHtml({
            studentName,
            programTitle,
            subjectInterest,
          }),
        })
        .catch(() => {
          // Do not fail instructor notification if student email bounces
        });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Jimverse enrollment email error:', error);
    return res.status(500).json({
      error: 'Unable to send email right now. Please try WhatsApp or open your email app below.',
    });
  }
}
