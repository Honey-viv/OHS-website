import 'dotenv/config';
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import { createCsrfOriginGuard } from '../middleware/auth.js';
import { Inquiry } from '../models/Inquiry.js';
import { InquiryHistory } from '../models/InquiryHistory.js';
import { User } from '../models/User.js';
import adminRoutes from '../routes/admin.js';
import authRoutes, { createAuthRouter } from '../routes/auth.js';
import inquiryRoutes from '../routes/inquiries.js';
import { createNotificationService } from '../services/notificationService.js';

const runId = Date.now();
const superAdminEmail = `crm-superadmin-${runId}@example.com`;
const customerAEmail = `crm-cust-a-${runId}@example.com`;
const customerBEmail = `crm-cust-b-${runId}@example.com`;
const unaManagerEmail = `crm-una-mgr-${runId}@example.com`;
const gurugramEmpEmail = `crm-ggn-emp-${runId}@example.com`;

const createdUserEmails = [
  superAdminEmail,
  customerAEmail,
  customerBEmail,
  unaManagerEmail,
  gurugramEmpEmail,
];
const createdInquiryIds = [];

let server;
let baseUrl = '';
let superAdminCookie = '';
let customerACookie = '';
let customerBCookie = '';
let unaManagerCookie = '';
let gurugramEmpCookie = '';
let gurugramEmpId = '';
let gurugramInquiryId = '';
let unaInquiryId = '';

before(async () => {
  process.env.ADMIN_EMAILS = superAdminEmail;
  const connected = await connectDatabase();
  assert.equal(connected, true, 'MongoDB Atlas must be connected for CRM tests');

  const allowedOrigins = ['http://localhost:3000'];
  const app = express();
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(null, false);
      },
      credentials: true,
    })
  );
  app.use(express.json());
  app.use('/api', createCsrfOriginGuard(allowedOrigins));
  app.use('/api/auth', authRoutes);
  app.use('/api/inquiries', inquiryRoutes);
  app.use('/api/admin', adminRoutes);

  server = app.listen(0);
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
  if (createdInquiryIds.length > 0) {
    await InquiryHistory.deleteMany({ inquiryId: { $in: createdInquiryIds } });
    await Inquiry.deleteMany({ _id: { $in: createdInquiryIds } });
  }
  await User.deleteMany({ email: { $in: createdUserEmails } });
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await mongoose.disconnect();
});

test('Customer signup, signin, inquiry submission, and strict customer isolation', async () => {
  const signupA = await fetch(`${baseUrl}/api/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'Customer Alpha',
      email: customerAEmail,
      password: 'Password123',
    }),
  });
  assert.equal(signupA.status, 201);
  customerACookie = signupA.headers.get('set-cookie').split(';')[0];

  const signupB = await fetch(`${baseUrl}/api/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'Customer Beta',
      email: customerBEmail,
      password: 'Password123',
    }),
  });
  assert.equal(signupB.status, 201);
  customerBCookie = signupB.headers.get('set-cookie').split(';')[0];

  const inqGgn = await fetch(`${baseUrl}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: customerACookie },
    body: JSON.stringify({
      fullName: 'Customer Alpha',
      service: 'Online Portal Service',
      serviceId: 'govt-services',
      message: 'Need Gurugram domicile portal help urgently.',
      branch: 'gurugram',
      phone: '+91 98103 11111',
    }),
  });
  assert.equal(inqGgn.status, 201);
  const ggnData = await inqGgn.json();
  gurugramInquiryId = ggnData.inquiry.id;
  createdInquiryIds.push(gurugramInquiryId);
  assert.equal(ggnData.inquiry.branch, 'gurugram');
  assert.equal(ggnData.inquiry.status, 'new');

  const inqUna = await fetch(`${baseUrl}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: customerBCookie },
    body: JSON.stringify({
      fullName: 'Customer Beta',
      service: 'School/College Projects',
      serviceId: 'school-projects',
      message: 'Need Una branch science project chart.',
      branch: 'una',
    }),
  });
  assert.equal(inqUna.status, 201);
  const unaData = await inqUna.json();
  unaInquiryId = unaData.inquiry.id;
  createdInquiryIds.push(unaInquiryId);
  assert.equal(unaData.inquiry.branch, 'una');

  const listA = await (await fetch(`${baseUrl}/api/inquiries`, {
    headers: { Cookie: customerACookie },
  })).json();
  assert.equal(listA.inquiries.length, 1);
  assert.equal(listA.inquiries[0].fullName, 'Customer Alpha');
  assert.equal(listA.inquiries[0].internalNotes, undefined);

  const custAdminRes = await fetch(`${baseUrl}/api/admin/dashboard`, {
    headers: { Cookie: customerACookie },
  });
  assert.equal(custAdminRes.status, 403);
});

test('CSRF guard rejects mismatched cross-origin mutations', async () => {
  const csrfRes = await fetch(`${baseUrl}/api/inquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://evil-site.example.com',
      Cookie: customerACookie,
    },
    body: JSON.stringify({
      fullName: 'Attacker',
      service: 'Typing Work',
      message: 'Should be blocked by CSRF origin guard.',
    }),
  });
  assert.equal(csrfRes.status, 403);
});

test('Super Admin manages staff, dashboard, filters, assignment, priority, notes, and history', async () => {
  const adminSignup = await fetch(`${baseUrl}/api/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'Satish Owner',
      email: superAdminEmail,
      password: 'AdminPassword123',
    }),
  });
  assert.equal(adminSignup.status, 201);
  const adminPayload = await adminSignup.json();
  assert.equal(adminPayload.user.role, 'super_admin');
  superAdminCookie = adminSignup.headers.get('set-cookie').split(';')[0];

  const createUnaMgr = await fetch(`${baseUrl}/api/admin/staff`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: superAdminCookie },
    body: JSON.stringify({
      username: 'Una Manager',
      email: unaManagerEmail,
      password: 'StaffPassword123',
      role: 'branch_manager',
      branch: 'una',
    }),
  });
  assert.equal(createUnaMgr.status, 201);
  const unaMgrData = await createUnaMgr.json();
  assert.equal(unaMgrData.staff.passwordHash, undefined);
  assert.equal(unaMgrData.staff.role, 'branch_manager');
  assert.equal(unaMgrData.staff.branch, 'una');

  const createGgnEmp = await fetch(`${baseUrl}/api/admin/staff`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: superAdminCookie },
    body: JSON.stringify({
      username: 'Gurugram Staff',
      email: gurugramEmpEmail,
      password: 'StaffPassword123',
      role: 'employee',
      branch: 'gurugram',
    }),
  });
  assert.equal(createGgnEmp.status, 201);
  const ggnEmpData = await createGgnEmp.json();
  gurugramEmpId = ggnEmpData.staff.id;

  const dashRes = await fetch(`${baseUrl}/api/admin/dashboard`, {
    headers: { Cookie: superAdminCookie },
  });
  assert.equal(dashRes.status, 200);
  const dash = await dashRes.json();
  assert.ok(dash.stats.total >= 2);
  assert.ok(Array.isArray(dash.byService));
  assert.ok(Array.isArray(dash.byBranch));

  const searchRes = await fetch(
    `${baseUrl}/api/admin/inquiries?search=${encodeURIComponent(customerAEmail)}&branch=gurugram&page=1&limit=5`,
    { headers: { Cookie: superAdminCookie } }
  );
  assert.equal(searchRes.status, 200);
  const searchData = await searchRes.json();
  assert.equal(searchData.inquiries.length, 1);
  assert.equal(searchData.inquiries[0].id, gurugramInquiryId);

  const assignRes = await fetch(`${baseUrl}/api/admin/inquiries/${gurugramInquiryId}/assign`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: superAdminCookie },
    body: JSON.stringify({ assignedTo: gurugramEmpId }),
  });
  assert.equal(assignRes.status, 200);
  const assignData = await assignRes.json();
  assert.equal(assignData.inquiry.assignedTo.id, gurugramEmpId);

  const priorityRes = await fetch(`${baseUrl}/api/admin/inquiries/${gurugramInquiryId}/priority`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: superAdminCookie },
    body: JSON.stringify({ priority: 'urgent' }),
  });
  assert.equal(priorityRes.status, 200);
  assert.equal((await priorityRes.json()).inquiry.priority, 'urgent');

  const noteRes = await fetch(`${baseUrl}/api/admin/inquiries/${gurugramInquiryId}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: superAdminCookie },
    body: JSON.stringify({ text: 'Called customer, waiting for Aadhaar scan.' }),
  });
  assert.equal(noteRes.status, 201);
  assert.equal((await noteRes.json()).inquiry.internalNotes.length, 1);

  const custAfterNotes = await (await fetch(`${baseUrl}/api/inquiries`, {
    headers: { Cookie: customerACookie },
  })).json();
  assert.equal(custAfterNotes.inquiries[0].internalNotes, undefined);

  const historyRes = await fetch(`${baseUrl}/api/admin/inquiries/${gurugramInquiryId}/history`, {
    headers: { Cookie: superAdminCookie },
  });
  assert.equal(historyRes.status, 200);
  const historyData = await historyRes.json();
  const actions = historyData.history.map((h) => h.action);
  assert.ok(actions.includes('created'));
  assert.ok(actions.includes('assigned'));
  assert.ok(actions.includes('priority_changed'));
  assert.ok(actions.includes('note_added'));
});

test('Branch Manager and Employee RBAC restrictions and deactivation enforcement', async () => {
  const unaLogin = await fetch(`${baseUrl}/api/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: unaManagerEmail, password: 'StaffPassword123' }),
  });
  assert.equal(unaLogin.status, 200);
  unaManagerCookie = unaLogin.headers.get('set-cookie').split(';')[0];

  const unaList = await (await fetch(`${baseUrl}/api/admin/inquiries`, {
    headers: { Cookie: unaManagerCookie },
  })).json();
  assert.ok(unaList.inquiries.every((i) => i.branch === 'una'));
  assert.equal(unaList.inquiries.some((i) => i.id === gurugramInquiryId), false);

  const crossBranchDetail = await fetch(`${baseUrl}/api/admin/inquiries/${gurugramInquiryId}`, {
    headers: { Cookie: unaManagerCookie },
  });
  assert.equal(crossBranchDetail.status, 403);

  const crossBranchAssign = await fetch(`${baseUrl}/api/admin/inquiries/${unaInquiryId}/assign`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: unaManagerCookie },
    body: JSON.stringify({ assignedTo: gurugramEmpId }),
  });
  assert.equal(crossBranchAssign.status, 403);

  const empLogin = await fetch(`${baseUrl}/api/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: gurugramEmpEmail, password: 'StaffPassword123' }),
  });
  assert.equal(empLogin.status, 200);
  gurugramEmpCookie = empLogin.headers.get('set-cookie').split(';')[0];

  const empUnassigned = await fetch(`${baseUrl}/api/admin/inquiries/${unaInquiryId}`, {
    headers: { Cookie: gurugramEmpCookie },
  });
  assert.equal(empUnassigned.status, 403);

  const empStaffList = await fetch(`${baseUrl}/api/admin/staff`, {
    headers: { Cookie: gurugramEmpCookie },
  });
  assert.equal(empStaffList.status, 403);

  const empCloseAttempt = await fetch(`${baseUrl}/api/admin/inquiries/${gurugramInquiryId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: gurugramEmpCookie },
    body: JSON.stringify({ status: 'closed' }),
  });
  assert.equal(empCloseAttempt.status, 403);

  const empResolve = await fetch(`${baseUrl}/api/admin/inquiries/${gurugramInquiryId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: gurugramEmpCookie },
    body: JSON.stringify({ status: 'resolved' }),
  });
  assert.equal(empResolve.status, 200);
  assert.equal((await empResolve.json()).inquiry.status, 'resolved');

  const deactivateRes = await fetch(`${baseUrl}/api/admin/staff/${gurugramEmpId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: superAdminCookie },
    body: JSON.stringify({ isActive: false }),
  });
  assert.equal(deactivateRes.status, 200);

  const deactivatedAccess = await fetch(`${baseUrl}/api/admin/dashboard`, {
    headers: { Cookie: gurugramEmpCookie },
  });
  assert.equal(deactivatedAccess.status, 403);
});

test('Email notification service sends once, routes by branch, and handles SMTP failure safely', async () => {
  process.env.OHS_NOTIFICATION_EMAIL = 'mgmt@oddhourssolutions.in';
  process.env.GURUGRAM_NOTIFICATION_EMAIL = 'ggn@oddhourssolutions.in';
  process.env.UNA_NOTIFICATION_EMAIL = 'una@oddhourssolutions.in';
  process.env.SMTP_USER = 'mailer@oddhourssolutions.in';

  const sentPayloads = [];
  const successService = createNotificationService({
    transporterFactory: () => ({
      async sendMail(mail) {
        sentPayloads.push(mail);
        return { messageId: 'test-msg-1' };
      },
    }),
  });

  const inq = await Inquiry.create({
    fullName: 'Notify Test',
    service: 'Accounting Service',
    message: 'Testing email notification idempotency.',
    branch: 'una',
    userEmail: 'notify@example.com',
    userPhone: '+91 98103 22222',
  });
  createdInquiryIds.push(String(inq._id));

  const firstResult = await successService.notifyNewInquiry(inq);
  assert.equal(firstResult.sent, true);
  assert.equal(sentPayloads.length, 1);
  assert.match(sentPayloads[0].to, /mgmt@oddhourssolutions\.in/);
  assert.match(sentPayloads[0].to, /una@oddhourssolutions\.in/);
  assert.equal(sentPayloads[0].subject, 'New Customer Inquiry – Odd Hours Solutions');

  const dupResult = await successService.notifyNewInquiry(inq);
  assert.equal(dupResult.sent, false);
  assert.equal(dupResult.skipped, true);
  assert.equal(sentPayloads.length, 1);

  const failingService = createNotificationService({
    transporterFactory: () => ({
      async sendMail() {
        throw new Error('SMTP connection refused');
      },
    }),
  });

  const failInq = await Inquiry.create({
    fullName: 'Fail Safe Test',
    service: 'Typing Work',
    message: 'Inquiry must persist even when email fails.',
    branch: 'gurugram',
  });
  createdInquiryIds.push(String(failInq._id));

  const failResult = await failingService.notifyNewInquiry(failInq);
  assert.equal(failResult.sent, false);
  assert.match(failResult.error, /SMTP connection refused/);

  const persisted = await Inquiry.findById(failInq._id).lean();
  assert.ok(persisted);
  assert.equal(persisted.notificationSentAt, null);
  assert.match(persisted.notificationError, /SMTP connection refused/);
});

test('Forgot password OTP flow verifies, enforces attempt limits/expiry, and resets password', async () => {
  const capturedOtps = [];
  const testAuthApp = express();
  testAuthApp.use(express.json());
  testAuthApp.use(
    '/api/auth',
    createAuthRouter({
      sendResetOtp: async ({ email, otp }) => {
        capturedOtps.push({ email, otp });
        return { sent: true };
      },
    })
  );

  const otpServer = testAuthApp.listen(0);
  const otpBase = `http://127.0.0.1:${otpServer.address().port}`;

  try {
    // Non-existent email still returns 200 generic response
    const unknownRes = await fetch(`${otpBase}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'does-not-exist-anywhere@example.com' }),
    });
    assert.equal(unknownRes.status, 200);
    assert.equal(capturedOtps.length, 0);

    // Valid customer requests reset code
    const reqOtpRes = await fetch(`${otpBase}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: customerAEmail }),
    });
    assert.equal(reqOtpRes.status, 200);
    assert.equal(capturedOtps.length, 1);
    const issuedOtp = capturedOtps[0].otp;
    assert.match(issuedOtp, /^\d{6}$/);

    // 5 wrong attempts lock out the OTP
    const wrongOtp = issuedOtp === '000000' ? '111111' : '000000';
    for (let i = 0; i < 4; i += 1) {
      const badTry = await fetch(`${otpBase}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: customerAEmail,
          otp: wrongOtp,
          newPassword: 'ResetPassword99',
        }),
      });
      assert.equal(badTry.status, 400);
    }
    const fifthTry = await fetch(`${otpBase}/api/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: customerAEmail,
        otp: wrongOtp,
        newPassword: 'ResetPassword99',
      }),
    });
    assert.equal(fifthTry.status, 429);

    // Re-request fresh OTP and verify expired OTP is rejected
    const reqOtp2 = await fetch(`${otpBase}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: customerAEmail }),
    });
    assert.equal(reqOtp2.status, 200);
    assert.equal(capturedOtps.length, 2);
    const secondOtp = capturedOtps[1].otp;

    await User.updateOne(
      { email: customerAEmail },
      { $set: { resetOtpExpiresAt: new Date(Date.now() - 60000) } }
    );
    const expiredRes = await fetch(`${otpBase}/api/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: customerAEmail,
        otp: secondOtp,
        newPassword: 'ResetPassword99',
      }),
    });
    assert.equal(expiredRes.status, 400);

    // Request third OTP and complete password reset
    const reqOtp3 = await fetch(`${otpBase}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: customerAEmail }),
    });
    assert.equal(reqOtp3.status, 200);
    assert.equal(capturedOtps.length, 3);
    const finalOtp = capturedOtps[2].otp;

    const resetOk = await fetch(`${otpBase}/api/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: customerAEmail,
        otp: finalOtp,
        newPassword: 'ResetPassword99',
      }),
    });
    assert.equal(resetOk.status, 200);

    // Old password rejected, new password succeeds
    const oldPwdLogin = await fetch(`${otpBase}/api/auth/signin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: customerAEmail, password: 'Password123' }),
    });
    assert.equal(oldPwdLogin.status, 401);

    const newPwdLogin = await fetch(`${otpBase}/api/auth/signin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: customerAEmail, password: 'ResetPassword99' }),
    });
    assert.equal(newPwdLogin.status, 200);
  } finally {
    await new Promise((resolve) => otpServer.close(resolve));
  }
});

test('Customer status/assignment emails and safe isAssigned visibility work without leaking internal notes', async () => {
  const sentEmails = [];
  const notifService = createNotificationService({
    transporterFactory: () => ({
      async sendMail(mail) {
        sentEmails.push(mail);
        return { messageId: `msg-${sentEmails.length}` };
      },
    }),
  });

  const sampleInquiry = {
    _id: gurugramInquiryId,
    fullName: 'Customer Alpha',
    service: 'Online Portal Service',
    message: 'Need Gurugram domicile portal help urgently.',
    branch: 'gurugram',
    priority: 'urgent',
    userEmail: customerAEmail,
    internalNotes: [{ text: 'SECRET INTERNAL NOTE DO NOT LEAK' }],
  };

  const statusEmailRes = await notifService.sendCustomerStatusEmail({
    inquiry: sampleInquiry,
    status: 'resolved',
  });
  assert.equal(statusEmailRes.sent, true);
  assert.equal(sentEmails[0].to, customerAEmail);
  assert.match(sentEmails[0].subject, /Resolved/);
  assert.equal(sentEmails[0].text.includes('SECRET INTERNAL NOTE'), false);
  assert.equal(sentEmails[0].html.includes('SECRET INTERNAL NOTE'), false);

  const staffEmailRes = await notifService.sendStaffAssignmentEmail({
    inquiry: sampleInquiry,
    assignee: { email: gurugramEmpEmail, displayName: 'Gurugram Staff' },
    assignedByName: 'Satish Owner',
  });
  assert.equal(staffEmailRes.sent, true);
  assert.equal(sentEmails[1].to, gurugramEmpEmail);
  assert.match(sentEmails[1].subject, /Assigned Inquiry/);

  const custInqRes = await (await fetch(`${baseUrl}/api/inquiries`, {
    headers: { Cookie: customerACookie },
  })).json();
  assert.equal(custInqRes.inquiries[0].isAssigned, true);
  assert.equal(custInqRes.inquiries[0].assignedTo, undefined);
  assert.equal(custInqRes.inquiries[0].internalNotes, undefined);
});
