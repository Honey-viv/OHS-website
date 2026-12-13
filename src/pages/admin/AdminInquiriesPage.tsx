import { useCallback, useEffect, useState } from 'react';
import { InquiryFilters } from '../../components/admin/InquiryFilters';
import { InquiryTable } from '../../components/admin/InquiryTable';
import {
  fetchAdminInquiries,
  fetchAssignableStaff,
  type AdminInquiriesQuery,
  type AdminInquiriesResponse,
  type AdminStaffMember,
} from '../../utils/adminApi';
import type { UserRole } from '../../utils/auth';

interface AdminInquiriesPageProps {
  userRole: UserRole;
  initialStatus?: string;
  refreshSignal: number;
  onSelectInquiry: (id: string) => void;
}

export function AdminInquiriesPage({
  userRole,
  initialStatus = '',
  refreshSignal,
  onSelectInquiry,
}: AdminInquiriesPageProps) {
  const [filters, setFilters] = useState<AdminInquiriesQuery>({
    status: initialStatus,
    sort: 'newest',
    page: 1,
    limit: 12,
  });
  const [data, setData] = useState<AdminInquiriesResponse | null>(null);
  const [staffList, setStaffList] = useState<AdminStaffMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setFilters((prev) => ({ ...prev, status: initialStatus, page: 1 }));
  }, [initialStatus]);

  useEffect(() => {
    if (userRole === 'employee') return;
    void fetchAssignableStaff()
      .then(setStaffList)
      .catch(() => setStaffList([]));
  }, [userRole]);

  const loadInquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAdminInquiries(filters);
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load inquiries.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    void loadInquiries();
  }, [loadInquiries, refreshSignal]);

  return (
    <div className="space-y-4">
      <InquiryFilters
        filters={filters}
        services={data?.filterOptions.services || []}
        staffList={staffList}
        userRole={userRole}
        onChange={setFilters}
        onReset={() =>
          setFilters({
            sort: 'newest',
            page: 1,
            limit: 12,
          })
        }
      />

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs font-medium text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      <InquiryTable
        inquiries={data?.inquiries || []}
        loading={loading}
        pagination={data?.pagination}
        onPageChange={(nextPage) => setFilters((prev) => ({ ...prev, page: nextPage }))}
        onSelectInquiry={onSelectInquiry}
      />
    </div>
  );
}
