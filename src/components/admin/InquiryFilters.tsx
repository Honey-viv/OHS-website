import { RotateCcw, Search } from 'lucide-react';
import type { AdminInquiriesQuery, AdminStaffMember } from '../../utils/adminApi';
import type { UserRole } from '../../utils/auth';

interface InquiryFiltersProps {
  filters: AdminInquiriesQuery;
  services: string[];
  staffList: AdminStaffMember[];
  userRole: UserRole;
  onChange: (next: AdminInquiriesQuery) => void;
  onReset: () => void;
}

export function InquiryFilters({
  filters,
  services,
  staffList,
  userRole,
  onChange,
  onReset,
}: InquiryFiltersProps) {
  const update = (patch: Partial<AdminInquiriesQuery>) => {
    onChange({ ...filters, ...patch, page: 1 });
  };

  return (
    <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-4 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative lg:col-span-2">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5D7580] dark:text-[#7D99A6]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={filters.search || ''}
            onChange={(e) => update({ search: e.target.value })}
            placeholder="Search customer name, email, phone, or service..."
            className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] pl-9 pr-3 py-2 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7A929D] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
          />
        </div>

        <select
          aria-label="Filter by status"
          value={filters.status || ''}
          onChange={(e) => update({ status: e.target.value })}
          className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none"
        >
          <option value="">All Statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>

        <select
          aria-label="Filter by priority"
          value={filters.priority || ''}
          onChange={(e) => update({ priority: e.target.value })}
          className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none"
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-center">
        <select
          aria-label="Filter by service"
          value={filters.service || ''}
          onChange={(e) => update({ service: e.target.value })}
          className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-xs sm:text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none"
        >
          <option value="">All Services</option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>

        {userRole === 'super_admin' && (
          <select
            aria-label="Filter by branch"
            value={filters.branch || ''}
            onChange={(e) => update({ branch: e.target.value })}
            className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-xs sm:text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none"
          >
            <option value="">All Branches</option>
            <option value="gurugram">Gurugram HQ</option>
            <option value="una">Una Branch (HP)</option>
          </select>
        )}

        {userRole !== 'employee' && (
          <select
            aria-label="Filter by assigned employee"
            value={filters.assignedTo || ''}
            onChange={(e) => update({ assignedTo: e.target.value })}
            className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-xs sm:text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none"
          >
            <option value="">All Assignees</option>
            <option value="unassigned">Unassigned</option>
            {staffList.map((member) => (
              <option key={member.id} value={member.id}>
                {member.displayName}
              </option>
            ))}
          </select>
        )}

        <input
          type="date"
          aria-label="From date"
          value={filters.dateFrom || ''}
          onChange={(e) => update({ dateFrom: e.target.value })}
          className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-xs sm:text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none"
        />

        <input
          type="date"
          aria-label="To date"
          value={filters.dateTo || ''}
          onChange={(e) => update({ dateTo: e.target.value })}
          className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-xs sm:text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none"
        />

        <div className="flex items-center gap-2">
          <select
            aria-label="Sort inquiries"
            value={filters.sort || 'newest'}
            onChange={(e) => update({ sort: e.target.value })}
            className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-xs sm:text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="updated">Recently Updated</option>
            <option value="status">By Status</option>
          </select>

          <button
            type="button"
            onClick={onReset}
            aria-label="Reset filters"
            title="Reset filters"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] text-[#4A626D] dark:text-[#9AB1BC] hover:border-[#F27D16] hover:text-[#F27D16] shrink-0 transition-colors"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
