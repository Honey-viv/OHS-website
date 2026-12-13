import bcrypt from 'bcryptjs';
import { Router } from 'express';
import mongoose from 'mongoose';
import { isDatabaseConnected } from '../config/db.js';
import {
  requireAdmin,
  requireStaff,
  requireSuperAdmin,
  resolveEffectiveAccess,
} from '../middleware/auth.js';
import { Inquiry } from '../models/Inquiry.js';
import { InquiryHistory } from '../models/InquiryHistory.js';
import { User } from '../models/User.js';
import {
  sendCustomerStatusEmail,
  sendStaffAssignmentEmail,
} from '../services/notificationService.js';

const VALID_STATUSES = new Set(['new', 'contacted', 'in_progress', 'resolved', 'closed']);
const EMPLOYEE_STATUSES = new Set(['contacted', 'in_progress', 'resolved']);
const VALID_PRIORITIES = new Set(['low', 'medium', 'high', 'urgent']);
const VALID_BRANCHES = new Set(['gurugram', 'una']);
const VALID_STAFF_ROLES = new Set(['employee', 'branch_manager', 'super_admin']);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function ensureDbReady(res) {
  if (!isDatabaseConnected()) {
    res.status(503).json({
      error: 'Database is not connected yet. Please check MONGO_URI in backend/.env.',
    });
    return false;
  }
  return true;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeStatusInput(raw) {
  if (typeof raw !== 'string') return '';
  const cleaned = raw.trim().toLowerCase().replace(/[\s-]+/g, '_');
  return VALID_STATUSES.has(cleaned) ? cleaned : '';
}

function normalizePriorityInput(raw) {
  if (typeof raw !== 'string') return '';
  const cleaned = raw.trim().toLowerCase();
  return VALID_PRIORITIES.has(cleaned) ? cleaned : '';
}

function buildBranchCondition(branch) {
  if (branch === 'una') {
    return { branch: 'una' };
  }
  if (branch === 'gurugram') {
    return {
      $or: [{ branch: 'gurugram' }, { branch: { $exists: false } }, { branch: null }],
    };
  }
  return null;
}

function buildScopeConditions(staffUser) {
  const conditions = [];
  if (staffUser.role === 'super_admin') {
    return conditions;
  }
  if (staffUser.role === 'branch_manager') {
    const branchCond = buildBranchCondition(staffUser.branch);
    if (!branchCond) {
      conditions.push({ _id: null });
    } else {
      conditions.push(branchCond);
    }
    return conditions;
  }
  conditions.push({ assignedTo: new mongoose.Types.ObjectId(staffUser.id) });
  if (VALID_BRANCHES.has(staffUser.branch)) {
    conditions.push(buildBranchCondition(staffUser.branch));
  }
  return conditions;
}

function canAccessInquiry(inquiryDoc, staffUser) {
  if (!inquiryDoc || !staffUser) return false;
  if (staffUser.role === 'super_admin') return true;
  const inquiryBranch = inquiryDoc.branch === 'una' ? 'una' : 'gurugram';
  if (staffUser.role === 'branch_manager') {
    return inquiryBranch === staffUser.branch;
  }
  const assignedId = inquiryDoc.assignedTo?._id
    ? String(inquiryDoc.assignedTo._id)
    : inquiryDoc.assignedTo
      ? String(inquiryDoc.assignedTo)
      : '';
  return assignedId === staffUser.id && (!VALID_BRANCHES.has(staffUser.branch) || inquiryBranch === staffUser.branch);
}

function combineConditions(conditions) {
  if (conditions.length === 0) return {};
  if (conditions.length === 1) return conditions[0];
  return { $and: conditions };
}

function deriveInitial(name) {
  const match = name.trim().match(/[A-Za-z0-9]/);
  return match ? match[0].toUpperCase() : 'S';
}

function formatStaffUser(doc) {
  const access = resolveEffectiveAccess(doc);
  return {
    id: String(doc._id),
    username: doc.username || doc.displayName,
    displayName: doc.displayName,
    initial: doc.initial,
    email: doc.email,
    phone: doc.phone || '',
    role: access.role,
    branch: access.branch,
    isActive: doc.isActive !== false,
    createdAt: doc.createdAt,
  };
}

function formatAdminInquiry(doc) {
  return {
    id: String(doc._id),
    fullName: doc.fullName,
    userEmail: doc.userEmail || '',
    userPhone: doc.userPhone || '',
    userId: doc.userId ? String(doc.userId) : null,
    service: doc.service,
    serviceId: doc.serviceId || '',
    message: doc.message,
    deskId: doc.deskId || 'primary',
    deskDisplay: doc.deskDisplay || '',
    branch: doc.branch === 'una' ? 'una' : 'gurugram',
    language: doc.language || 'en',
    source: doc.source || 'contact_form',
    status: doc.status || 'new',
    priority: doc.priority || 'medium',
    assignedTo: doc.assignedTo && typeof doc.assignedTo === 'object' && doc.assignedTo._id
      ? {
          id: String(doc.assignedTo._id),
          displayName: doc.assignedTo.displayName,
          email: doc.assignedTo.email,
          role: doc.assignedTo.role,
          branch: doc.assignedTo.branch || '',
        }
      : doc.assignedTo
        ? { id: String(doc.assignedTo), displayName: '', email: '', role: '', branch: '' }
        : null,
    assignedBy: doc.assignedBy && typeof doc.assignedBy === 'object' && doc.assignedBy._id
      ? {
          id: String(doc.assignedBy._id),
          displayName: doc.assignedBy.displayName,
          email: doc.assignedBy.email,
        }
      : null,
    internalNotesCount: Array.isArray(doc.internalNotes) ? doc.internalNotes.length : 0,
    internalNotes: Array.isArray(doc.internalNotes)
      ? doc.internalNotes.map((note) => ({
          id: String(note._id),
          text: note.text,
          authorId: String(note.authorId),
          authorName: note.authorName,
          authorEmail: note.authorEmail,
          createdAt: note.createdAt,
        }))
      : [],
    contactedAt: doc.contactedAt || null,
    resolvedAt: doc.resolvedAt || null,
    closedAt: doc.closedAt || null,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

async function recordHistory({ inquiryId, action, previousValue = '', newValue = '', staffUser }) {
  await InquiryHistory.create({
    inquiryId,
    action,
    previousValue: String(previousValue ?? ''),
    newValue: String(newValue ?? ''),
    actorId: staffUser?.id || null,
    actorName: staffUser?.displayName || 'System',
    actorEmail: staffUser?.email || '',
    actorRole: staffUser?.role || '',
  });
}

export function createAdminRouter({
  sendCustomerStatus = sendCustomerStatusEmail,
  sendStaffAssignment = sendStaffAssignmentEmail,
} = {}) {
  const router = Router();

  router.get('/dashboard', requireStaff, async (req, res) => {
  if (!ensureDbReady(res)) return;

  try {
    const scopeFilter = combineConditions(buildScopeConditions(req.staffUser));

    const [
      statusCountsRaw,
      serviceCountsRaw,
      branchCountsRaw,
      recentInquiriesRaw,
      pendingAttentionRaw,
    ] = await Promise.all([
      Inquiry.aggregate([
        { $match: scopeFilter },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Inquiry.aggregate([
        { $match: scopeFilter },
        { $group: { _id: '$service', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 8 },
      ]),
      Inquiry.aggregate([
        { $match: scopeFilter },
        {
          $group: {
            _id: { $ifNull: ['$branch', 'gurugram'] },
            count: { $sum: 1 },
          },
        },
      ]),
      Inquiry.find(scopeFilter)
        .populate('assignedTo', 'displayName email role branch')
        .sort({ createdAt: -1 })
        .limit(6)
        .lean(),
      Inquiry.find(
        combineConditions([
          ...buildScopeConditions(req.staffUser),
          {
            $or: [
              { status: 'new' },
              {
                status: { $in: ['contacted', 'in_progress'] },
                priority: { $in: ['high', 'urgent'] },
              },
            ],
          },
        ])
      )
        .populate('assignedTo', 'displayName email role branch')
        .sort({ createdAt: -1 })
        .limit(6)
        .lean(),
    ]);

    const statusCounts = {
      new: 0,
      contacted: 0,
      in_progress: 0,
      resolved: 0,
      closed: 0,
    };
    let total = 0;
    for (const row of statusCountsRaw) {
      if (row._id && Object.prototype.hasOwnProperty.call(statusCounts, row._id)) {
        statusCounts[row._id] = row.count;
      }
      total += row.count;
    }

    const byBranch = { gurugram: 0, una: 0 };
    for (const row of branchCountsRaw) {
      if (row._id === 'una') {
        byBranch.una += row.count;
      } else {
        byBranch.gurugram += row.count;
      }
    }

    let recentActivity = [];
    if (req.staffUser.role === 'super_admin') {
      recentActivity = await InquiryHistory.find({})
        .populate('inquiryId', 'fullName service branch status')
        .sort({ createdAt: -1 })
        .limit(10)
        .lean();
    } else {
      const accessibleIds = await Inquiry.find(scopeFilter).distinct('_id');
      recentActivity = await InquiryHistory.find({ inquiryId: { $in: accessibleIds } })
        .populate('inquiryId', 'fullName service branch status')
        .sort({ createdAt: -1 })
        .limit(10)
        .lean();
    }

    return res.json({
      stats: {
        total,
        ...statusCounts,
      },
      statusDistribution: [
        { status: 'new', count: statusCounts.new },
        { status: 'contacted', count: statusCounts.contacted },
        { status: 'in_progress', count: statusCounts.in_progress },
        { status: 'resolved', count: statusCounts.resolved },
        { status: 'closed', count: statusCounts.closed },
      ],
      byService: serviceCountsRaw.map((row) => ({
        service: row._id || 'Other',
        count: row.count,
      })),
      byBranch: [
        { branch: 'gurugram', label: 'Gurugram Head Office', count: byBranch.gurugram },
        { branch: 'una', label: 'Una Branch (HP)', count: byBranch.una },
      ],
      recentInquiries: recentInquiriesRaw.map(formatAdminInquiry),
      pendingAttention: pendingAttentionRaw.map(formatAdminInquiry),
      recentActivity: recentActivity.map((item) => ({
        id: String(item._id),
        inquiryId: item.inquiryId?._id ? String(item.inquiryId._id) : String(item.inquiryId || ''),
        inquiryName: item.inquiryId?.fullName || '',
        inquiryService: item.inquiryId?.service || '',
        action: item.action,
        previousValue: item.previousValue,
        newValue: item.newValue,
        actorName: item.actorName,
        actorEmail: item.actorEmail,
        actorRole: item.actorRole,
        createdAt: item.createdAt,
      })),
    });
  } catch (error) {
    console.error('[Admin] Dashboard error:', error);
    return res.status(500).json({ error: 'Failed to load dashboard overview.' });
  }
});

router.get('/inquiries', requireStaff, async (req, res) => {
  if (!ensureDbReady(res)) return;

  try {
    const conditions = buildScopeConditions(req.staffUser);

    const search = typeof req.query?.search === 'string' ? req.query.search.trim() : '';
    if (search) {
      const regex = new RegExp(escapeRegex(search), 'i');
      conditions.push({
        $or: [
          { fullName: regex },
          { userEmail: regex },
          { userPhone: regex },
          { service: regex },
        ],
      });
    }

    const serviceFilter = typeof req.query?.service === 'string' ? req.query.service.trim() : '';
    if (serviceFilter && serviceFilter !== 'all') {
      conditions.push({ service: serviceFilter });
    }

    const branchFilter = typeof req.query?.branch === 'string' ? req.query.branch.trim() : '';
    if (req.staffUser.role === 'super_admin' && VALID_BRANCHES.has(branchFilter)) {
      conditions.push(buildBranchCondition(branchFilter));
    }

    const statusFilter = normalizeStatusInput(req.query?.status);
    if (statusFilter) {
      conditions.push({ status: statusFilter });
    }

    const priorityFilter = normalizePriorityInput(req.query?.priority);
    if (priorityFilter) {
      conditions.push({ priority: priorityFilter });
    }

    const assignedFilter =
      typeof req.query?.assignedTo === 'string' ? req.query.assignedTo.trim() : '';
    if (assignedFilter && req.staffUser.role !== 'employee') {
      if (assignedFilter === 'unassigned') {
        conditions.push({ assignedTo: null });
      } else if (mongoose.Types.ObjectId.isValid(assignedFilter)) {
        conditions.push({ assignedTo: new mongoose.Types.ObjectId(assignedFilter) });
      }
    }

    const dateFrom = typeof req.query?.dateFrom === 'string' ? req.query.dateFrom.trim() : '';
    const dateTo = typeof req.query?.dateTo === 'string' ? req.query.dateTo.trim() : '';
    if (dateFrom || dateTo) {
      const range = {};
      if (dateFrom) {
        const fromDate = new Date(dateFrom);
        if (!Number.isNaN(fromDate.getTime())) {
          range.$gte = fromDate;
        }
      }
      if (dateTo) {
        const toDate = new Date(dateTo);
        if (!Number.isNaN(toDate.getTime())) {
          toDate.setHours(23, 59, 59, 999);
          range.$lte = toDate;
        }
      }
      if (Object.keys(range).length > 0) {
        conditions.push({ createdAt: range });
      }
    }

    const query = combineConditions(conditions);
    const page = Math.max(1, Number(req.query?.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query?.limit) || 12));
    const skip = (page - 1) * limit;

    const sortParam = typeof req.query?.sort === 'string' ? req.query.sort.trim() : 'newest';
    let sortSpec = { createdAt: -1 };
    if (sortParam === 'oldest') {
      sortSpec = { createdAt: 1 };
    } else if (sortParam === 'updated') {
      sortSpec = { updatedAt: -1 };
    } else if (sortParam === 'status') {
      sortSpec = { status: 1, createdAt: -1 };
    }

    const scopeOnlyQuery = combineConditions(buildScopeConditions(req.staffUser));

    const [total, inquiriesRaw, distinctServices] = await Promise.all([
      Inquiry.countDocuments(query),
      Inquiry.find(query)
        .populate('assignedTo', 'displayName email role branch')
        .populate('assignedBy', 'displayName email')
        .sort(sortSpec)
        .skip(skip)
        .limit(limit)
        .lean(),
      Inquiry.distinct('service', scopeOnlyQuery),
    ]);

    return res.json({
      inquiries: inquiriesRaw.map(formatAdminInquiry),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
      filterOptions: {
        services: distinctServices.filter(Boolean).sort(),
      },
    });
  } catch (error) {
    console.error('[Admin] List inquiries error:', error);
    return res.status(500).json({ error: 'Failed to load inquiries.' });
  }
});

router.get('/inquiries/:id', requireStaff, async (req, res) => {
  if (!ensureDbReady(res)) return;

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid inquiry ID.' });
  }

  try {
    const inquiry = await Inquiry.findById(req.params.id)
      .populate('assignedTo', 'displayName email role branch phone')
      .populate('assignedBy', 'displayName email')
      .lean();

    if (!inquiry) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    if (!canAccessInquiry(inquiry, req.staffUser)) {
      return res.status(403).json({ error: 'You do not have access to this inquiry.' });
    }

    const history = await InquiryHistory.find({ inquiryId: inquiry._id })
      .sort({ createdAt: -1 })
      .lean();

    return res.json({
      inquiry: formatAdminInquiry(inquiry),
      history: history.map((item) => ({
        id: String(item._id),
        inquiryId: String(item.inquiryId),
        action: item.action,
        previousValue: item.previousValue,
        newValue: item.newValue,
        actorId: item.actorId ? String(item.actorId) : null,
        actorName: item.actorName,
        actorEmail: item.actorEmail,
        actorRole: item.actorRole,
        createdAt: item.createdAt,
      })),
    });
  } catch (error) {
    console.error('[Admin] Get inquiry error:', error);
    return res.status(500).json({ error: 'Failed to load inquiry details.' });
  }
});

router.patch('/inquiries/:id/status', requireStaff, async (req, res) => {
  if (!ensureDbReady(res)) return;

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid inquiry ID.' });
  }

  const nextStatus = normalizeStatusInput(req.body?.status);
  if (!nextStatus) {
    return res.status(400).json({
      error: 'Status must be new, contacted, in_progress, resolved, or closed.',
    });
  }

  if (req.staffUser.role === 'employee' && !EMPLOYEE_STATUSES.has(nextStatus)) {
    return res.status(403).json({
      error: 'Employees can only update inquiries to contacted, in_progress, or resolved.',
    });
  }

  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    if (!canAccessInquiry(inquiry, req.staffUser)) {
      return res.status(403).json({ error: 'You do not have access to this inquiry.' });
    }

    const prevStatus = inquiry.status;
    if (prevStatus !== nextStatus) {
      inquiry.status = nextStatus;
      const now = new Date();
      if (nextStatus === 'contacted' && !inquiry.contactedAt) {
        inquiry.contactedAt = now;
      } else if (nextStatus === 'resolved') {
        inquiry.resolvedAt = now;
      } else if (nextStatus === 'closed') {
        inquiry.closedAt = now;
      }
      await inquiry.save();

      await recordHistory({
        inquiryId: inquiry._id,
        action:
          nextStatus === 'resolved'
            ? 'resolved'
            : nextStatus === 'closed'
              ? 'closed'
              : 'status_changed',
        previousValue: prevStatus,
        newValue: nextStatus,
        staffUser: req.staffUser,
      });

      void sendCustomerStatus({ inquiry, status: nextStatus }).catch((err) => {
        console.error('[Admin] Customer status email failed:', err);
      });
    }

    const updated = await Inquiry.findById(inquiry._id)
      .populate('assignedTo', 'displayName email role branch')
      .populate('assignedBy', 'displayName email')
      .lean();

    return res.json({ inquiry: formatAdminInquiry(updated) });
  } catch (error) {
    console.error('[Admin] Status update error:', error);
    return res.status(500).json({ error: 'Failed to update inquiry status.' });
  }
});

router.patch('/inquiries/:id/assign', requireAdmin, async (req, res) => {
  if (!ensureDbReady(res)) return;

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid inquiry ID.' });
  }

  const rawAssignedTo = req.body?.assignedTo;
  if (
    rawAssignedTo !== null &&
    rawAssignedTo !== '' &&
    !mongoose.Types.ObjectId.isValid(String(rawAssignedTo))
  ) {
    return res.status(400).json({ error: 'Invalid employee ID.' });
  }

  try {
    const inquiry = await Inquiry.findById(req.params.id).populate(
      'assignedTo',
      'displayName email'
    );
    if (!inquiry) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    if (!canAccessInquiry(inquiry, req.staffUser)) {
      return res.status(403).json({ error: 'You do not have access to this inquiry.' });
    }

    const prevAssigneeId = inquiry.assignedTo?._id
      ? String(inquiry.assignedTo._id)
      : inquiry.assignedTo
        ? String(inquiry.assignedTo)
        : '';
    const prevAssigneeLabel = inquiry.assignedTo?.displayName || inquiry.assignedTo?.email || 'Unassigned';

    let nextAssigneeDoc = null;
    if (rawAssignedTo) {
      nextAssigneeDoc = await User.findById(rawAssignedTo).lean();
      if (!nextAssigneeDoc || nextAssigneeDoc.isActive === false) {
        return res.status(404).json({ error: 'Target staff member not found or inactive.' });
      }
      const targetAccess = resolveEffectiveAccess(nextAssigneeDoc);
      if (targetAccess.role === 'customer') {
        return res.status(400).json({ error: 'Inquiries can only be assigned to staff members.' });
      }
      if (
        req.staffUser.role === 'branch_manager' &&
        targetAccess.branch !== req.staffUser.branch &&
        targetAccess.branch !== 'all'
      ) {
        return res.status(403).json({
          error: 'Branch managers can only assign inquiries to staff within their own branch.',
        });
      }
    }

    inquiry.assignedTo = nextAssigneeDoc ? nextAssigneeDoc._id : null;
    inquiry.assignedBy = new mongoose.Types.ObjectId(req.staffUser.id);
    await inquiry.save();

    const nextAssigneeLabel = nextAssigneeDoc
      ? nextAssigneeDoc.displayName || nextAssigneeDoc.email
      : 'Unassigned';

    if (prevAssigneeLabel !== nextAssigneeLabel) {
      await recordHistory({
        inquiryId: inquiry._id,
        action: 'assigned',
        previousValue: prevAssigneeLabel,
        newValue: nextAssigneeLabel,
        staffUser: req.staffUser,
      });
    }

    if (nextAssigneeDoc && String(nextAssigneeDoc._id) !== prevAssigneeId) {
      void sendStaffAssignment({
        inquiry,
        assignee: nextAssigneeDoc,
        assignedByName: req.staffUser.displayName,
      }).catch((err) => {
        console.error('[Admin] Staff assignment email failed:', err);
      });

      void sendCustomerStatus({ inquiry, status: 'assigned' }).catch((err) => {
        console.error('[Admin] Customer assignment email failed:', err);
      });
    }

    const updated = await Inquiry.findById(inquiry._id)
      .populate('assignedTo', 'displayName email role branch')
      .populate('assignedBy', 'displayName email')
      .lean();

    return res.json({ inquiry: formatAdminInquiry(updated) });
  } catch (error) {
    console.error('[Admin] Assign inquiry error:', error);
    return res.status(500).json({ error: 'Failed to assign inquiry.' });
  }
});

router.patch('/inquiries/:id/priority', requireStaff, async (req, res) => {
  if (!ensureDbReady(res)) return;

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid inquiry ID.' });
  }

  const nextPriority = normalizePriorityInput(req.body?.priority);
  if (!nextPriority) {
    return res.status(400).json({
      error: 'Priority must be low, medium, high, or urgent.',
    });
  }

  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    if (!canAccessInquiry(inquiry, req.staffUser)) {
      return res.status(403).json({ error: 'You do not have access to this inquiry.' });
    }

    const prevPriority = inquiry.priority || 'medium';
    if (prevPriority !== nextPriority) {
      inquiry.priority = nextPriority;
      await inquiry.save();

      await recordHistory({
        inquiryId: inquiry._id,
        action: 'priority_changed',
        previousValue: prevPriority,
        newValue: nextPriority,
        staffUser: req.staffUser,
      });
    }

    const updated = await Inquiry.findById(inquiry._id)
      .populate('assignedTo', 'displayName email role branch')
      .populate('assignedBy', 'displayName email')
      .lean();

    return res.json({ inquiry: formatAdminInquiry(updated) });
  } catch (error) {
    console.error('[Admin] Priority update error:', error);
    return res.status(500).json({ error: 'Failed to update inquiry priority.' });
  }
});

router.post('/inquiries/:id/notes', requireStaff, async (req, res) => {
  if (!ensureDbReady(res)) return;

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid inquiry ID.' });
  }

  const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
  if (!text || text.length > 2000) {
    return res.status(400).json({ error: 'Note text is required (max 2000 characters).' });
  }

  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    if (!canAccessInquiry(inquiry, req.staffUser)) {
      return res.status(403).json({ error: 'You do not have access to this inquiry.' });
    }

    inquiry.internalNotes.push({
      text,
      authorId: new mongoose.Types.ObjectId(req.staffUser.id),
      authorName: req.staffUser.displayName,
      authorEmail: req.staffUser.email,
      createdAt: new Date(),
    });
    await inquiry.save();

    await recordHistory({
      inquiryId: inquiry._id,
      action: 'note_added',
      previousValue: '',
      newValue: text.length > 80 ? `${text.slice(0, 77)}...` : text,
      staffUser: req.staffUser,
    });

    const updated = await Inquiry.findById(inquiry._id)
      .populate('assignedTo', 'displayName email role branch')
      .populate('assignedBy', 'displayName email')
      .lean();

    return res.status(201).json({ inquiry: formatAdminInquiry(updated) });
  } catch (error) {
    console.error('[Admin] Add note error:', error);
    return res.status(500).json({ error: 'Failed to add internal note.' });
  }
});

router.get('/inquiries/:id/history', requireStaff, async (req, res) => {
  if (!ensureDbReady(res)) return;

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid inquiry ID.' });
  }

  try {
    const inquiry = await Inquiry.findById(req.params.id).lean();
    if (!inquiry) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    if (!canAccessInquiry(inquiry, req.staffUser)) {
      return res.status(403).json({ error: 'You do not have access to this inquiry.' });
    }

    const history = await InquiryHistory.find({ inquiryId: inquiry._id })
      .sort({ createdAt: -1 })
      .lean();

    return res.json({
      history: history.map((item) => ({
        id: String(item._id),
        inquiryId: String(item.inquiryId),
        action: item.action,
        previousValue: item.previousValue,
        newValue: item.newValue,
        actorId: item.actorId ? String(item.actorId) : null,
        actorName: item.actorName,
        actorEmail: item.actorEmail,
        actorRole: item.actorRole,
        createdAt: item.createdAt,
      })),
    });
  } catch (error) {
    console.error('[Admin] History lookup error:', error);
    return res.status(500).json({ error: 'Failed to load inquiry history.' });
  }
});

router.get('/staff/assignable', requireAdmin, async (req, res) => {
  if (!ensureDbReady(res)) return;

  try {
    const query = {
      role: { $in: ['employee', 'branch_manager', 'super_admin'] },
      isActive: { $ne: false },
    };

    if (req.staffUser.role === 'branch_manager') {
      query.$or = [{ branch: req.staffUser.branch }, { branch: 'all' }];
    }

    const staffDocs = await User.find(query)
      .select('username displayName initial email role branch isActive')
      .sort({ displayName: 1 })
      .lean();

    return res.json({ staff: staffDocs.map(formatStaffUser) });
  } catch (error) {
    console.error('[Admin] Assignable staff error:', error);
    return res.status(500).json({ error: 'Failed to load assignable staff.' });
  }
});

router.get('/staff', requireSuperAdmin, async (req, res) => {
  if (!ensureDbReady(res)) return;

  try {
    const adminEmails = (process.env.ADMIN_EMAILS || '')
      .split(',')
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);

    const staffDocs = await User.find({
      $or: [
        { role: { $in: ['employee', 'branch_manager', 'super_admin'] } },
        ...(adminEmails.length > 0 ? [{ email: { $in: adminEmails } }] : []),
      ],
    })
      .select('-passwordHash')
      .sort({ createdAt: -1 })
      .lean();

    const assignedCountsRaw = await Inquiry.aggregate([
      { $match: { assignedTo: { $ne: null } } },
      {
        $group: {
          _id: '$assignedTo',
          totalAssigned: { $sum: 1 },
          activeAssigned: {
            $sum: {
              $cond: [{ $in: ['$status', ['new', 'contacted', 'in_progress']] }, 1, 0],
            },
          },
        },
      },
    ]);

    const countMap = new Map();
    for (const row of assignedCountsRaw) {
      countMap.set(String(row._id), {
        totalAssigned: row.totalAssigned,
        activeAssigned: row.activeAssigned,
      });
    }

    return res.json({
      staff: staffDocs.map((doc) => ({
        ...formatStaffUser(doc),
        ...(countMap.get(String(doc._id)) || { totalAssigned: 0, activeAssigned: 0 }),
      })),
    });
  } catch (error) {
    console.error('[Admin] List staff error:', error);
    return res.status(500).json({ error: 'Failed to load staff members.' });
  }
});

router.post('/staff', requireSuperAdmin, async (req, res) => {
  if (!ensureDbReady(res)) return;

  const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
  const role = typeof req.body?.role === 'string' ? req.body.role.trim() : 'employee';
  const rawBranch = typeof req.body?.branch === 'string' ? req.body.branch.trim() : 'gurugram';

  if (username.length < 2 || username.length > 40) {
    return res.status(400).json({ error: 'Username must be 2 to 40 characters.' });
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  }
  if (!VALID_STAFF_ROLES.has(role)) {
    return res.status(400).json({ error: 'Invalid staff role.' });
  }

  const branch = role === 'super_admin' ? 'all' : VALID_BRANCHES.has(rawBranch) ? rawBranch : '';
  if (role !== 'super_admin' && !branch) {
    return res.status(400).json({ error: 'Please assign a branch (gurugram or una).' });
  }

  try {
    const existing = await User.findOne({ email }).lean();
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const created = await User.create({
      username,
      email,
      passwordHash,
      displayName: username,
      initial: deriveInitial(username),
      phone,
      role,
      branch,
      isActive: true,
      mode: 'signup',
      lastSignedInAt: new Date(),
    });

    return res.status(201).json({
      staff: {
        ...formatStaffUser(created),
        totalAssigned: 0,
        activeAssigned: 0,
      },
    });
  } catch (error) {
    console.error('[Admin] Create staff error:', error);
    return res.status(500).json({ error: 'Failed to create staff member.' });
  }
});

router.patch('/staff/:id', requireSuperAdmin, async (req, res) => {
  if (!ensureDbReady(res)) return;

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid staff ID.' });
  }

  try {
    const staff = await User.findById(req.params.id);
    if (!staff) {
      return res.status(404).json({ error: 'Staff member not found.' });
    }

    if (typeof req.body?.username === 'string') {
      const username = req.body.username.trim();
      if (username.length < 2 || username.length > 40) {
        return res.status(400).json({ error: 'Username must be 2 to 40 characters.' });
      }
      staff.username = username;
      staff.displayName = username;
      staff.initial = deriveInitial(username);
    }

    if (typeof req.body?.phone === 'string') {
      staff.phone = req.body.phone.trim();
    }

    if (typeof req.body?.role === 'string') {
      const nextRole = req.body.role.trim();
      if (!VALID_STAFF_ROLES.has(nextRole)) {
        return res.status(400).json({ error: 'Invalid staff role.' });
      }
      if (String(staff._id) === req.staffUser.id && nextRole !== 'super_admin') {
        return res.status(400).json({ error: 'You cannot downgrade your own super admin role.' });
      }
      staff.role = nextRole;
      if (nextRole === 'super_admin') {
        staff.branch = 'all';
      }
    }

    if (typeof req.body?.branch === 'string') {
      const nextBranch = req.body.branch.trim();
      if (staff.role === 'super_admin') {
        staff.branch = 'all';
      } else if (VALID_BRANCHES.has(nextBranch)) {
        staff.branch = nextBranch;
      } else {
        return res.status(400).json({ error: 'Branch must be gurugram or una.' });
      }
    }

    await staff.save();

    return res.json({ staff: formatStaffUser(staff) });
  } catch (error) {
    console.error('[Admin] Update staff error:', error);
    return res.status(500).json({ error: 'Failed to update staff member.' });
  }
});

router.patch('/staff/:id/status', requireSuperAdmin, async (req, res) => {
  if (!ensureDbReady(res)) return;

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid staff ID.' });
  }

  if (typeof req.body?.isActive !== 'boolean') {
    return res.status(400).json({ error: 'isActive boolean is required.' });
  }

  if (String(req.params.id) === req.staffUser.id && req.body.isActive === false) {
    return res.status(400).json({ error: 'You cannot deactivate your own account.' });
  }

  try {
    const staff = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: req.body.isActive },
      { new: true }
    );
    if (!staff) {
      return res.status(404).json({ error: 'Staff member not found.' });
    }
    return res.json({ staff: formatStaffUser(staff) });
  } catch (error) {
    console.error('[Admin] Toggle staff status error:', error);
    return res.status(500).json({ error: 'Failed to update staff status.' });
  }
});

  return router;
}

export default createAdminRouter();
