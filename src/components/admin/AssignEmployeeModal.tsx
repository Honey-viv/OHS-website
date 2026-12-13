import { UserCheck, X } from 'lucide-react';
import { useState } from 'react';
import type { AdminStaffMember } from '../../utils/adminApi';
import { formatBranchLabel } from './InquiryStatusBadge';

interface AssignEmployeeModalProps {
  open: boolean;
  currentAssigneeId: string | null;
  staffList: AdminStaffMember[];
  submitting: boolean;
  onClose: () => void;
  onAssign: (employeeId: string | null) => void;
}

export function AssignEmployeeModal({
  open,
  currentAssigneeId,
  staffList,
  submitting,
  onClose,
  onAssign,
}: AssignEmployeeModalProps) {
  const [selectedId, setSelectedId] = useState<string>(currentAssigneeId || '');

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Assign employee"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[1px] p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DDE6EA] dark:border-[#1E343D]">
          <div className="flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-[#F27D16]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-[#0F242C] dark:text-white">
              Assign Inquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#5D7580] hover:bg-[#EEF5F7] dark:text-[#9AB1BC] dark:hover:bg-[#182C34]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-2 max-h-64 overflow-y-auto">
          <label className="flex items-center gap-3 rounded-lg border border-[#DDE6EA] dark:border-[#243E49] p-3 cursor-pointer hover:border-[#166880]">
            <input
              type="radio"
              name="assignee"
              checked={selectedId === ''}
              onChange={() => setSelectedId('')}
              className="accent-[#166880]"
            />
            <span className="text-sm font-medium text-[#4A626D] dark:text-[#9AB1BC]">
              Unassigned
            </span>
          </label>

          {staffList.map((member) => (
            <label
              key={member.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-[#DDE6EA] dark:border-[#243E49] p-3 cursor-pointer hover:border-[#166880]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <input
                  type="radio"
                  name="assignee"
                  checked={selectedId === member.id}
                  onChange={() => setSelectedId(member.id)}
                  className="accent-[#166880]"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F242C] dark:text-white truncate">
                    {member.displayName}
                  </p>
                  <p className="text-xs text-[#4A626D] dark:text-[#9AB1BC] truncate">
                    {member.email}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] text-[#0D5C75] dark:text-[#6CC4DC] shrink-0">
                {formatBranchLabel(member.branch || 'gurugram')}
              </span>
            </label>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#DDE6EA] dark:border-[#243E49] px-4 py-2 text-xs font-semibold text-[#0F242C] dark:text-[#E6F1F5] hover:border-[#166880]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={() => onAssign(selectedId || null)}
            className="rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-4 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-50"
          >
            {submitting ? 'Saving...' : 'Save Assignment'}
          </button>
        </div>
      </div>
    </div>
  );
}
