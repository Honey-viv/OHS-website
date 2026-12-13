import {
  Clock,
  Mail,
  MessageCircle,
  Phone,
  User,
  UserPlus,
} from 'lucide-react';
import type { AdminInquiry, InquiryHistoryItem } from '../../utils/adminApi';
import type {
  InquiryPriority,
  InquiryStatus,
  UserRole,
} from '../../utils/auth';
import {
  formatBranchLabel,
  InquiryPriorityBadge,
  InquiryStatusBadge,
} from './InquiryStatusBadge';
import { InternalNotes } from './InternalNotes';

interface InquiryDetailsPanelProps {
  inquiry: AdminInquiry;
  history: InquiryHistoryItem[];
  userRole: UserRole;
  busyAction: string | null;
  onStatusChange: (status: InquiryStatus) => Promise<void>;
  onPriorityChange: (priority: InquiryPriority) => Promise<void>;
  onOpenAssignModal: () => void;
  onAddNote: (text: string) => Promise<void>;
}

function formatDateTime(iso?: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function buildAdminWhatsAppHref(inquiry: AdminInquiry): string {
  const digits = (inquiry.userPhone || '').replace(/\D/g, '');
  if (!digits) return '';
  const withCountry = digits.length === 10 ? `91${digits}` : digits;
  const text = `Hello ${inquiry.fullName}, this is Odd Hours Solutions regarding your ${inquiry.service} request (#${inquiry.id.slice(-6).toUpperCase()}).`;
  return `https://wa.me/${withCountry}?text=${encodeURIComponent(text)}`;
}

function formatHistoryLabel(item: InquiryHistoryItem): string {
  if (item.action === 'created') return 'Inquiry created';
  if (item.action === 'assigned') {
    return `Assigned: ${item.previousValue || 'Unassigned'} → ${item.newValue}`;
  }
  if (item.action === 'priority_changed') {
    return `Priority changed: ${item.previousValue} → ${item.newValue}`;
  }
  if (item.action === 'note_added') {
    return `Added internal note: "${item.newValue}"`;
  }
  if (item.action === 'resolved') {
    return `Marked resolved (from ${item.previousValue})`;
  }
  if (item.action === 'closed') {
    return `Closed inquiry (from ${item.previousValue})`;
  }
  return `Status changed: ${item.previousValue} → ${item.newValue}`;
}

export function InquiryDetailsPanel({
  inquiry,
  history,
  userRole,
  busyAction,
  onStatusChange,
  onPriorityChange,
  onOpenAssignModal,
  onAddNote,
}: InquiryDetailsPanelProps) {
  const whatsappHref = buildAdminWhatsAppHref(inquiry);
  const canAssign = userRole === 'super_admin' || userRole === 'branch_manager';
  const allowedStatuses: InquiryStatus[] =
    userRole === 'employee'
      ? ['contacted', 'in_progress', 'resolved']
      : ['new', 'contacted', 'in_progress', 'resolved', 'closed'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 space-y-6">
        <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#DDE6EA] dark:border-[#1E343D]">
            <div>
              <p className="font-mono text-xs text-[#9E747E] dark:text-[#D6AEB6]">
                Inquiry #{inquiry.id.slice(-6).toUpperCase()} · {formatBranchLabel(inquiry.branch)}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F242C] dark:text-white">
                {inquiry.service}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <InquiryStatusBadge status={inquiry.status} />
              <InquiryPriorityBadge priority={inquiry.priority} />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4A626D] dark:text-[#9AB1BC]">
              Customer Message
            </p>
            <div className="mt-2 rounded-lg border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#0B1519] p-4 text-sm leading-relaxed text-[#0F242C] dark:text-[#E6F1F5] whitespace-pre-wrap">
              {inquiry.message}
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-2">
            <div>
              <dt className="text-xs text-[#5D7580] dark:text-[#8CA4B0]">Inquiry ID</dt>
              <dd className="mt-0.5 font-mono text-xs text-[#0F242C] dark:text-[#F1F6F8] break-all">
                {inquiry.id}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5D7580] dark:text-[#8CA4B0]">Service ID</dt>
              <dd className="mt-0.5 font-mono text-xs text-[#0F242C] dark:text-[#F1F6F8]">
                {inquiry.serviceId || '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5D7580] dark:text-[#8CA4B0]">Preferred Desk</dt>
              <dd className="mt-0.5 text-xs font-medium text-[#0F242C] dark:text-[#F1F6F8]">
                {inquiry.deskDisplay || inquiry.deskId || 'Primary'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5D7580] dark:text-[#8CA4B0]">Language</dt>
              <dd className="mt-0.5 font-mono text-xs uppercase text-[#0F242C] dark:text-[#F1F6F8]">
                {inquiry.language}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5D7580] dark:text-[#8CA4B0]">Submitted At</dt>
              <dd className="mt-0.5 font-mono text-xs text-[#0F242C] dark:text-[#F1F6F8]">
                {formatDateTime(inquiry.createdAt)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5D7580] dark:text-[#8CA4B0]">Last Updated</dt>
              <dd className="mt-0.5 font-mono text-xs text-[#0F242C] dark:text-[#F1F6F8]">
                {formatDateTime(inquiry.updatedAt)}
              </dd>
            </div>
          </dl>
        </div>

        <InternalNotes
          notes={inquiry.internalNotes}
          submitting={busyAction === 'note'}
          onAddNote={onAddNote}
        />
      </div>

      <div className="lg:col-span-5 space-y-6">
        <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-[#166880] dark:text-[#6CC4DC]" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-[#0F242C] dark:text-white">
              Customer Information
            </h3>
          </div>

          <dl className="space-y-2.5 text-sm">
            <div>
              <dt className="text-xs text-[#5D7580] dark:text-[#8CA4B0]">Customer Name</dt>
              <dd className="font-semibold text-[#0F242C] dark:text-white">
                {inquiry.fullName}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5D7580] dark:text-[#8CA4B0]">Email</dt>
              <dd className="text-xs text-[#0F242C] dark:text-[#E6F1F5] break-all">
                {inquiry.userEmail || 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5D7580] dark:text-[#8CA4B0]">Phone / WhatsApp</dt>
              <dd className="font-mono text-xs text-[#0F242C] dark:text-[#E6F1F5]">
                {inquiry.userPhone || 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5D7580] dark:text-[#8CA4B0]">Customer ID</dt>
              <dd className="font-mono text-xs text-[#5D7580] dark:text-[#8CA4B0] break-all">
                {inquiry.userId || 'Guest'}
              </dd>
            </div>
          </dl>

          <div className="pt-3 border-t border-[#DDE6EA] dark:border-[#1E343D] flex flex-wrap gap-2">
            {inquiry.userPhone && (
              <a
                href={`tel:${inquiry.userPhone}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE6EA] dark:border-[#243E49] px-3 py-2 text-xs font-semibold text-[#0F242C] dark:text-white hover:border-[#166880]"
              >
                <Phone className="h-3.5 w-3.5 text-[#F27D16]" aria-hidden="true" />
                <span>Call</span>
              </a>
            )}
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#166880] hover:bg-[#0D5C75] px-3 py-2 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open WhatsApp</span>
              </a>
            )}
            {inquiry.userEmail && (
              <a
                href={`mailto:${inquiry.userEmail}?subject=${encodeURIComponent(
                  `Re: ${inquiry.service} — Odd Hours Solutions`
                )}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE6EA] dark:border-[#243E49] px-3 py-2 text-xs font-semibold text-[#0F242C] dark:text-white hover:border-[#166880]"
              >
                <Mail className="h-3.5 w-3.5 text-[#166880]" aria-hidden="true" />
                <span>Email</span>
              </a>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5 sm:p-6 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#0F242C] dark:text-white">
            Workflow Controls
          </h3>

          <div>
            <label
              htmlFor="admin-status-select"
              className="block text-xs font-semibold uppercase tracking-wider text-[#4A626D] dark:text-[#9AB1BC] mb-1.5"
            >
              Status
            </label>
            <select
              id="admin-status-select"
              disabled={busyAction === 'status'}
              value={inquiry.status}
              onChange={(e) => void onStatusChange(e.target.value as InquiryStatus)}
              className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-sm font-medium text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none"
            >
              {!allowedStatuses.includes(inquiry.status) && (
                <option value={inquiry.status}>{inquiry.status}</option>
              )}
              {allowedStatuses.map((st) => (
                <option key={st} value={st}>
                  {st === 'in_progress'
                    ? 'In Progress'
                    : st.charAt(0).toUpperCase() + st.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="admin-priority-select"
              className="block text-xs font-semibold uppercase tracking-wider text-[#4A626D] dark:text-[#9AB1BC] mb-1.5"
            >
              Priority
            </label>
            <select
              id="admin-priority-select"
              disabled={busyAction === 'priority'}
              value={inquiry.priority}
              onChange={(e) => void onPriorityChange(e.target.value as InquiryPriority)}
              className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-sm font-medium text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4A626D] dark:text-[#9AB1BC] mb-1.5">
              Assigned Employee
            </p>
            <div className="flex items-center justify-between gap-3 rounded-lg border border-[#DDE6EA] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2.5">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0F242C] dark:text-white truncate">
                  {inquiry.assignedTo?.displayName || 'Unassigned'}
                </p>
                {inquiry.assignedTo?.email && (
                  <p className="text-xs text-[#4A626D] dark:text-[#9AB1BC] truncate">
                    {inquiry.assignedTo.email}
                  </p>
                )}
              </div>
              {canAssign && (
                <button
                  type="button"
                  onClick={onOpenAssignModal}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-3 py-1.5 text-xs font-semibold text-white shrink-0"
                >
                  <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Assign</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-4 w-4 text-[#166880] dark:text-[#6CC4DC]" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-[#0F242C] dark:text-white">
              Audit History
            </h3>
          </div>

          {history.length === 0 ? (
            <p className="text-xs text-[#5D7580] dark:text-[#8CA4B0]">No history events yet.</p>
          ) : (
            <ol className="space-y-3 border-l border-[#DDE6EA] dark:border-[#243E49] pl-4">
              {history.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#166880] ring-2 ring-white dark:ring-[#112026]"
                  />
                  <p className="text-xs font-semibold text-[#0F242C] dark:text-white">
                    {formatHistoryLabel(item)}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#5D7580] dark:text-[#8CA4B0]">
                    {item.actorName} · {formatDateTime(item.createdAt)}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}
