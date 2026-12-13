import { ArrowUpRight, ChevronLeft, ChevronRight, Inbox } from 'lucide-react';
import type { AdminInquiry } from '../../utils/adminApi';
import {
  formatBranchLabel,
  InquiryPriorityBadge,
  InquiryStatusBadge,
} from './InquiryStatusBadge';

interface InquiryTableProps {
  inquiries: AdminInquiry[];
  loading: boolean;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  onPageChange?: (nextPage: number) => void;
  onSelectInquiry: (id: string) => void;
}

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function InquiryTable({
  inquiries,
  loading,
  pagination,
  onPageChange,
  onSelectInquiry,
}: InquiryTableProps) {
  if (loading) {
    return (
      <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-12 text-center text-sm text-[#4A626D] dark:text-[#9AB1BC]">
        Loading inquiries...
      </div>
    );
  }

  if (inquiries.length === 0) {
    return (
      <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-12 text-center">
        <Inbox
          className="mx-auto h-8 w-8 text-[#166880] dark:text-[#6CC4DC]"
          aria-hidden="true"
        />
        <p className="mt-3 font-display text-lg font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
          No matching inquiries found
        </p>
        <p className="mt-1 text-sm text-[#4A626D] dark:text-[#9AB1BC]">
          Try adjusting your search or filter criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[#DDE6EA] dark:divide-[#1E343D] text-left">
          <thead className="bg-[#F8FAFB] dark:bg-[#0B1519]">
            <tr className="text-[11px] font-semibold uppercase tracking-wider text-[#4A626D] dark:text-[#9AB1BC]">
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Branch</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">Assigned To</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DDE6EA] dark:divide-[#1E343D] text-sm">
            {inquiries.map((item) => (
              <tr
                key={item.id}
                onClick={() => onSelectInquiry(item.id)}
                className="cursor-pointer hover:bg-[#F8FAFB] dark:hover:bg-[#142730] transition-colors"
              >
                <td className="px-4 py-3.5 align-top">
                  <p className="font-semibold text-[#0F242C] dark:text-white whitespace-nowrap">
                    {item.fullName}
                  </p>
                  <p className="text-xs text-[#4A626D] dark:text-[#9AB1BC] truncate max-w-[200px]">
                    {item.userEmail || item.userPhone || 'Guest'}
                  </p>
                </td>
                <td className="px-4 py-3.5 align-top">
                  <p className="font-medium text-[#0F242C] dark:text-[#E6F1F5] whitespace-nowrap">
                    {item.service}
                  </p>
                  <p className="font-mono text-[11px] text-[#5D7580] dark:text-[#8CA4B0]">
                    #{item.id.slice(-6).toUpperCase()}
                  </p>
                </td>
                <td className="px-4 py-3.5 align-top text-xs font-medium text-[#4A626D] dark:text-[#9AB1BC] whitespace-nowrap">
                  {formatBranchLabel(item.branch)}
                </td>
                <td className="px-4 py-3.5 align-top">
                  <InquiryStatusBadge status={item.status} />
                </td>
                <td className="px-4 py-3.5 align-top">
                  <InquiryPriorityBadge priority={item.priority} />
                </td>
                <td className="px-4 py-3.5 align-top text-xs text-[#2D454F] dark:text-[#CFE0E7] whitespace-nowrap">
                  {item.assignedTo?.displayName || (
                    <span className="text-[#7A929D]">Unassigned</span>
                  )}
                </td>
                <td className="px-4 py-3.5 align-top font-mono text-xs text-[#4A626D] dark:text-[#9AB1BC] whitespace-nowrap">
                  {formatShortDate(item.createdAt)}
                </td>
                <td className="px-4 py-3.5 align-top text-right">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectInquiry(item.id);
                    }}
                    className="inline-flex items-center gap-1 rounded-md border border-[#DDE6EA] dark:border-[#243E49] px-2.5 py-1 text-xs font-semibold text-[#0D5C75] dark:text-[#6CC4DC] hover:border-[#F27D16] hover:text-[#F27D16] transition-colors"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && pagination.totalPages > 1 && onPageChange && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#0B1519] px-4 py-3 text-xs text-[#4A626D] dark:text-[#9AB1BC]">
          <p className="font-mono">
            Page {pagination.page} of {pagination.totalPages} ({pagination.total} inquiries)
          </p>
          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              disabled={pagination.page <= 1}
              onClick={() => onPageChange(pagination.page - 1)}
              className="inline-flex items-center gap-1 rounded-md border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] px-2.5 py-1.5 font-semibold disabled:opacity-40 hover:border-[#166880]"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => onPageChange(pagination.page + 1)}
              className="inline-flex items-center gap-1 rounded-md border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] px-2.5 py-1.5 font-semibold disabled:opacity-40 hover:border-[#166880]"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
