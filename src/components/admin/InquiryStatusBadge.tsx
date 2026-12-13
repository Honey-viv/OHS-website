import type { InquiryPriority, InquiryStatus } from '../../utils/auth';

const STATUS_META: Record<
  InquiryStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  new: {
    label: 'New',
    dotClass: 'bg-[#F27D16]',
    badgeClass:
      'border-[#F27D16]/25 bg-[#F27D16]/10 text-[#C25E07] dark:text-[#FDBA74]',
  },
  contacted: {
    label: 'Contacted',
    dotClass: 'bg-[#166880]',
    badgeClass:
      'border-[#166880]/25 bg-[#166880]/10 text-[#0D5C75] dark:text-[#6CC4DC]',
  },
  in_progress: {
    label: 'In Progress',
    dotClass: 'bg-amber-500',
    badgeClass:
      'border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
  resolved: {
    label: 'Resolved',
    dotClass: 'bg-emerald-500',
    badgeClass:
      'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  closed: {
    label: 'Closed',
    dotClass: 'bg-slate-400',
    badgeClass:
      'border-slate-400/30 bg-slate-500/10 text-slate-700 dark:text-slate-300',
  },
};

const PRIORITY_META: Record<
  InquiryPriority,
  { label: string; badgeClass: string }
> = {
  low: {
    label: 'Low',
    badgeClass:
      'border-[#DDE6EA] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] text-[#4A626D] dark:text-[#9AB1BC]',
  },
  medium: {
    label: 'Medium',
    badgeClass:
      'border-[#166880]/25 bg-[#166880]/10 text-[#0D5C75] dark:text-[#6CC4DC]',
  },
  high: {
    label: 'High',
    badgeClass:
      'border-[#F27D16]/30 bg-[#F27D16]/10 text-[#C25E07] dark:text-[#FDBA74]',
  },
  urgent: {
    label: 'Urgent',
    badgeClass:
      'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300',
  },
};

export function formatInquiryStatusLabel(status: InquiryStatus): string {
  return STATUS_META[status]?.label || status;
}

export function formatInquiryPriorityLabel(priority: InquiryPriority): string {
  return PRIORITY_META[priority]?.label || priority;
}

export function formatBranchLabel(branch: string): string {
  if (branch === 'una') return 'Una Branch';
  if (branch === 'all') return 'All Branches';
  return 'Gurugram HQ';
}

export function InquiryStatusBadge({ status }: { status: InquiryStatus }) {
  const meta = STATUS_META[status] || STATUS_META.new;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${meta.badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
}

export function InquiryPriorityBadge({ priority }: { priority: InquiryPriority }) {
  const meta = PRIORITY_META[priority] || PRIORITY_META.medium;
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide whitespace-nowrap ${meta.badgeClass}`}
    >
      {meta.label}
    </span>
  );
}
