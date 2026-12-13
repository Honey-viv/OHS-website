import nodemailer from 'nodemailer';
import { Inquiry } from '../models/Inquiry.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getBranchLabel(branch) {
  if (branch === 'una') {
    return 'Una Branch, Himachal Pradesh';
  }
  return 'Gurugram Head Office';
}

export function resolveNotificationRecipients(branch) {
  const recipients = new Set();
  const addEmails = (raw) => {
    if (!raw || typeof raw !== 'string') return;
    for (const entry of raw.split(',')) {
      const cleaned = entry.trim().toLowerCase();
      if (cleaned) recipients.add(cleaned);
    }
  };

  addEmails(process.env.OHS_NOTIFICATION_EMAIL);
  if (branch === 'una') {
    addEmails(process.env.UNA_NOTIFICATION_EMAIL);
  } else {
    addEmails(process.env.GURUGRAM_NOTIFICATION_EMAIL);
  }

  return Array.from(recipients);
}

function buildDefaultTransporter() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT) || 465;
  const user = process.env.SMTP_USER?.trim();
  const pass = (process.env.SMTP_PASSWORD || process.env.SMTP_PASS || '').trim();

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 8000,
  });
}

export function createNotificationService({ transporterFactory = buildDefaultTransporter } = {}) {
  async function notifyNewInquiry(inquiryInput) {
    const inquiryId = inquiryInput?._id || inquiryInput?.id;
    if (!inquiryId) {
      return { sent: false, skipped: true, reason: 'missing_inquiry_id' };
    }

    const claimed = await Inquiry.findOneAndUpdate(
      { _id: inquiryId, notificationSentAt: null },
      { $set: { notificationSentAt: new Date(), notificationError: '' } },
      { new: true }
    ).lean();

    if (!claimed) {
      return { sent: false, skipped: true, reason: 'already_notified_or_missing' };
    }

    const branch = claimed.branch === 'una' ? 'una' : 'gurugram';
    const recipients = resolveNotificationRecipients(branch);
    const transporter = transporterFactory();

    if (!transporter || recipients.length === 0) {
      await Inquiry.updateOne(
        { _id: inquiryId },
        {
          $set: {
            notificationSentAt: null,
            notificationError: !transporter ? 'SMTP not configured' : 'No notification recipients configured',
          },
        }
      );
      return {
        sent: false,
        skipped: true,
        reason: !transporter ? 'smtp_unconfigured' : 'no_recipients',
      };
    }

    const baseUrl = (process.env.APP_BASE_URL || 'https://oddhourssolutions.in').replace(/\/+$/, '');
    const adminUrl = `${baseUrl}/#admin/inquiries/${String(claimed._id)}`;
    const submittedAt = new Date(claimed.createdAt || Date.now()).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
    });
    const branchLabel = getBranchLabel(branch);
    const fromAddress = process.env.SMTP_USER?.trim() || recipients[0];

    const textLines = [
      'New Customer Inquiry – Odd Hours Solutions',
      '',
      `Customer Name: ${claimed.fullName}`,
      `Customer Email: ${claimed.userEmail || 'Not provided'}`,
      `Customer Phone: ${claimed.userPhone || 'Not provided'}`,
      `Requested Service: ${claimed.service}`,
      `Preferred Branch: ${branchLabel}`,
      `Submission Time: ${submittedAt}`,
      '',
      'Message:',
      claimed.message,
      '',
      `Open in Admin Dashboard: ${adminUrl}`,
    ];

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #DDE6EA; border-radius: 12px; overflow: hidden; background: #FFFFFF;">
        <div style="background: #0D5C75; color: #FFFFFF; padding: 20px 24px;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #D6AEB6;">Odd Hours Solutions · 24×07×365</p>
          <h1 style="margin: 6px 0 0; font-size: 20px;">New Customer Inquiry</h1>
        </div>
        <div style="padding: 24px; color: #0F242C; font-size: 14px; line-height: 1.6;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 6px 0; color: #4A626D; width: 150px;">Customer Name</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(claimed.fullName)}</td></tr>
            <tr><td style="padding: 6px 0; color: #4A626D;">Customer Email</td><td style="padding: 6px 0;">${escapeHtml(claimed.userEmail || 'Not provided')}</td></tr>
            <tr><td style="padding: 6px 0; color: #4A626D;">Customer Phone</td><td style="padding: 6px 0;">${escapeHtml(claimed.userPhone || 'Not provided')}</td></tr>
            <tr><td style="padding: 6px 0; color: #4A626D;">Requested Service</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(claimed.service)}</td></tr>
            <tr><td style="padding: 6px 0; color: #4A626D;">Preferred Branch</td><td style="padding: 6px 0;">${escapeHtml(branchLabel)}</td></tr>
            <tr><td style="padding: 6px 0; color: #4A626D;">Submitted At</td><td style="padding: 6px 0;">${escapeHtml(submittedAt)}</td></tr>
          </table>
          <div style="margin-top: 16px; padding: 14px 16px; background: #F8FAFB; border: 1px solid #DDE6EA; border-radius: 8px;">
            <p style="margin: 0 0 6px; font-size: 12px; font-weight: 600; color: #4A626D; text-transform: uppercase;">Customer Message</p>
            <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(claimed.message)}</p>
          </div>
          <div style="margin-top: 20px;">
            <a href="${escapeHtml(adminUrl)}" style="display: inline-block; background: #F27D16; color: #FFFFFF; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: 600;">View Inquiry in Admin Dashboard</a>
          </div>
        </div>
      </div>
    `;

    try {
      await transporter.sendMail({
        from: `"Odd Hours Solutions" <${fromAddress}>`,
        to: recipients.join(', '),
        subject: 'New Customer Inquiry – Odd Hours Solutions',
        text: textLines.join('\n'),
        html,
      });

      return { sent: true, recipients };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown email error';
      console.error('[Notification] Email delivery failed:', message);
      await Inquiry.updateOne(
        { _id: inquiryId },
        {
          $set: {
            notificationSentAt: null,
            notificationError: message.slice(0, 300),
          },
        }
      );
      return { sent: false, error: message };
    }
  }

  async function sendPasswordResetOtp({ email, displayName, otp, expiresInMinutes = 10 }) {
    const transporter = transporterFactory();
    if (!transporter) {
      return { sent: false, reason: 'smtp_unconfigured' };
    }

    const fromAddress = process.env.SMTP_USER?.trim() || 'no-reply@oddhourssolutions.in';
    const recipientName = displayName || 'Member';

    const text = [
      `Hello ${recipientName},`,
      '',
      'We received a request to reset your Odd Hours Solutions account password.',
      `Your 6-digit verification code is: ${otp}`,
      '',
      `This code will expire in ${expiresInMinutes} minutes.`,
      'If you did not request a password reset, you can safely ignore this email.',
    ].join('\n');

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto; border: 1px solid #DDE6EA; border-radius: 12px; overflow: hidden; background: #FFFFFF;">
        <div style="background: #0D5C75; color: #FFFFFF; padding: 20px 24px;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #D6AEB6;">Odd Hours Solutions · 24×07×365</p>
          <h1 style="margin: 6px 0 0; font-size: 20px;">Password Reset Code</h1>
        </div>
        <div style="padding: 24px; color: #0F242C; font-size: 14px; line-height: 1.6;">
          <p style="margin: 0 0 12px;">Hello <strong>${escapeHtml(recipientName)}</strong>,</p>
          <p style="margin: 0 0 16px;">Use the 6-digit verification code below to reset your password:</p>
          <div style="text-align: center; padding: 16px; background: #F8FAFB; border: 1px solid #DDE6EA; border-radius: 10px; margin-bottom: 16px;">
            <span style="font-family: monospace; font-size: 28px; font-weight: 700; letter-spacing: 0.22em; color: #0D5C75;">${escapeHtml(otp)}</span>
          </div>
          <p style="margin: 0 0 8px; font-size: 13px; color: #4A626D;">This code expires in <strong>${escapeHtml(expiresInMinutes)} minutes</strong>.</p>
          <p style="margin: 0; font-size: 12px; color: #5D7580;">If you did not request a password reset, you can safely ignore this email.</p>
        </div>
      </div>
    `;

    try {
      await transporter.sendMail({
        from: `"Odd Hours Solutions" <${fromAddress}>`,
        to: email,
        subject: 'Password Reset Code – Odd Hours Solutions',
        text,
        html,
      });
      return { sent: true };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown email error';
      console.error('[Notification] Reset OTP email failed:', message);
      return { sent: false, error: message };
    }
  }

  async function sendCustomerStatusEmail({ inquiry, status }) {
    const recipient = typeof inquiry?.userEmail === 'string' ? inquiry.userEmail.trim() : '';
    if (!recipient) {
      return { sent: false, skipped: true, reason: 'no_customer_email' };
    }

    const statusCopy = {
      contacted: {
        label: 'Contacted',
        headline: 'OHS team has contacted you',
        detail: 'Our team has reviewed your request and reached out via phone or WhatsApp.',
      },
      in_progress: {
        label: 'In Progress',
        headline: 'Your request is being processed',
        detail: 'A specialist at Odd Hours Solutions is actively working on your request.',
      },
      resolved: {
        label: 'Resolved',
        headline: 'Your request has been completed',
        detail: 'Your request has been marked completed. You can review it anytime on your profile.',
      },
      closed: {
        label: 'Closed',
        headline: 'Request closed',
        detail: 'This inquiry has been closed. Submit a new request anytime if you need more help.',
      },
      assigned: {
        label: 'Assigned',
        headline: 'Assigned to an OHS team specialist',
        detail: 'Your request has been assigned to a dedicated team member and will be handled shortly.',
      },
    }[status];

    if (!statusCopy) {
      return { sent: false, skipped: true, reason: 'status_not_notifiable' };
    }

    const transporter = transporterFactory();
    if (!transporter) {
      return { sent: false, skipped: true, reason: 'smtp_unconfigured' };
    }

    const baseUrl = (process.env.APP_BASE_URL || 'https://oddhourssolutions.in').replace(/\/+$/, '');
    const profileUrl = `${baseUrl}/#profile`;
    const shortId = String(inquiry._id || inquiry.id || '').slice(-6).toUpperCase();
    const branchLabel = getBranchLabel(inquiry.branch === 'una' ? 'una' : 'gurugram');
    const fromAddress = process.env.SMTP_USER?.trim() || 'no-reply@oddhourssolutions.in';

    const text = [
      `Hello ${inquiry.fullName},`,
      '',
      `Status Update for Request #${shortId} (${inquiry.service}): ${statusCopy.label}`,
      statusCopy.headline,
      statusCopy.detail,
      '',
      `Branch: ${branchLabel}`,
      `Track your request: ${profileUrl}`,
    ].join('\n');

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #DDE6EA; border-radius: 12px; overflow: hidden; background: #FFFFFF;">
        <div style="background: #0D5C75; color: #FFFFFF; padding: 20px 24px;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #D6AEB6;">Odd Hours Solutions · Request #${escapeHtml(shortId)}</p>
          <h1 style="margin: 6px 0 0; font-size: 20px;">${escapeHtml(statusCopy.headline)}</h1>
        </div>
        <div style="padding: 24px; color: #0F242C; font-size: 14px; line-height: 1.6;">
          <p style="margin: 0 0 12px;">Hello <strong>${escapeHtml(inquiry.fullName)}</strong>,</p>
          <p style="margin: 0 0 16px;">${escapeHtml(statusCopy.detail)}</p>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
            <tr><td style="padding: 6px 0; color: #4A626D; width: 140px;">Request ID</td><td style="padding: 6px 0; font-family: monospace; font-weight: 600;">#${escapeHtml(shortId)}</td></tr>
            <tr><td style="padding: 6px 0; color: #4A626D;">Service</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(inquiry.service)}</td></tr>
            <tr><td style="padding: 6px 0; color: #4A626D;">Current Status</td><td style="padding: 6px 0; font-weight: 600; color: #0D5C75;">${escapeHtml(statusCopy.label)}</td></tr>
            <tr><td style="padding: 6px 0; color: #4A626D;">Office Branch</td><td style="padding: 6px 0;">${escapeHtml(branchLabel)}</td></tr>
          </table>
          <a href="${escapeHtml(profileUrl)}" style="display: inline-block; background: #F27D16; color: #FFFFFF; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: 600;">View My Request</a>
        </div>
      </div>
    `;

    try {
      await transporter.sendMail({
        from: `"Odd Hours Solutions" <${fromAddress}>`,
        to: recipient,
        subject: `Request Update (${statusCopy.label}) – Odd Hours Solutions`,
        text,
        html,
      });
      return { sent: true, to: recipient };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown email error';
      console.error('[Notification] Customer status email failed:', message);
      return { sent: false, error: message };
    }
  }

  async function sendStaffAssignmentEmail({ inquiry, assignee, assignedByName }) {
    const recipient = typeof assignee?.email === 'string' ? assignee.email.trim() : '';
    if (!recipient) {
      return { sent: false, skipped: true, reason: 'no_staff_email' };
    }

    const transporter = transporterFactory();
    if (!transporter) {
      return { sent: false, skipped: true, reason: 'smtp_unconfigured' };
    }

    const baseUrl = (process.env.APP_BASE_URL || 'https://oddhourssolutions.in').replace(/\/+$/, '');
    const inquiryId = String(inquiry._id || inquiry.id || '');
    const shortId = inquiryId.slice(-6).toUpperCase();
    const adminUrl = `${baseUrl}/#admin/inquiries/${inquiryId}`;
    const branchLabel = getBranchLabel(inquiry.branch === 'una' ? 'una' : 'gurugram');
    const fromAddress = process.env.SMTP_USER?.trim() || recipient;
    const assigneeName = assignee.displayName || assignee.username || 'Team Member';

    const text = [
      `Hello ${assigneeName},`,
      '',
      `Inquiry #${shortId} has been assigned to you by ${assignedByName || 'Admin'}.`,
      `Customer: ${inquiry.fullName}`,
      `Service: ${inquiry.service}`,
      `Priority: ${(inquiry.priority || 'medium').toUpperCase()}`,
      `Branch: ${branchLabel}`,
      '',
      'Message:',
      inquiry.message,
      '',
      `Open Inquiry: ${adminUrl}`,
    ].join('\n');

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #DDE6EA; border-radius: 12px; overflow: hidden; background: #FFFFFF;">
        <div style="background: #0D5C75; color: #FFFFFF; padding: 20px 24px;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #D6AEB6;">OHS CRM · Assignment</p>
          <h1 style="margin: 6px 0 0; font-size: 20px;">Inquiry #${escapeHtml(shortId)} Assigned to You</h1>
        </div>
        <div style="padding: 24px; color: #0F242C; font-size: 14px; line-height: 1.6;">
          <p style="margin: 0 0 12px;">Hello <strong>${escapeHtml(assigneeName)}</strong>, ${escapeHtml(assignedByName || 'an administrator')} assigned an inquiry to you:</p>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
            <tr><td style="padding: 5px 0; color: #4A626D; width: 130px;">Customer</td><td style="padding: 5px 0; font-weight: 600;">${escapeHtml(inquiry.fullName)}</td></tr>
            <tr><td style="padding: 5px 0; color: #4A626D;">Service</td><td style="padding: 5px 0; font-weight: 600;">${escapeHtml(inquiry.service)}</td></tr>
            <tr><td style="padding: 5px 0; color: #4A626D;">Priority</td><td style="padding: 5px 0; font-family: monospace; text-transform: uppercase;">${escapeHtml(inquiry.priority || 'medium')}</td></tr>
            <tr><td style="padding: 5px 0; color: #4A626D;">Branch</td><td style="padding: 5px 0;">${escapeHtml(branchLabel)}</td></tr>
          </table>
          <div style="margin-bottom: 18px; padding: 12px 14px; background: #F8FAFB; border: 1px solid #DDE6EA; border-radius: 8px;">
            <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(inquiry.message)}</p>
          </div>
          <a href="${escapeHtml(adminUrl)}" style="display: inline-block; background: #F27D16; color: #FFFFFF; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: 600;">Open Inquiry in Admin</a>
        </div>
      </div>
    `;

    try {
      await transporter.sendMail({
        from: `"Odd Hours Solutions" <${fromAddress}>`,
        to: recipient,
        subject: `Assigned Inquiry (#${shortId}) – Odd Hours Solutions`,
        text,
        html,
      });
      return { sent: true, to: recipient };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown email error';
      console.error('[Notification] Staff assignment email failed:', message);
      return { sent: false, error: message };
    }
  }

  return {
    notifyNewInquiry,
    sendPasswordResetOtp,
    sendCustomerStatusEmail,
    sendStaffAssignmentEmail,
  };
}

const defaultNotificationService = createNotificationService();

export async function notifyNewInquiry(inquiry) {
  return defaultNotificationService.notifyNewInquiry(inquiry);
}

export async function sendPasswordResetOtp(payload) {
  return defaultNotificationService.sendPasswordResetOtp(payload);
}

export async function sendCustomerStatusEmail(payload) {
  return defaultNotificationService.sendCustomerStatusEmail(payload);
}

export async function sendStaffAssignmentEmail(payload) {
  return defaultNotificationService.sendStaffAssignmentEmail(payload);
}
