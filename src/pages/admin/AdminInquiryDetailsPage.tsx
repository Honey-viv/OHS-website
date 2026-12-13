import { ArrowLeft } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AssignEmployeeModal } from '../../components/admin/AssignEmployeeModal';
import { InquiryDetailsPanel } from '../../components/admin/InquiryDetailsPanel';
import { useAuth } from '../../context/AuthContext';
import {
  addAdminInquiryNote,
  assignAdminInquiry,
  fetchAdminInquiryDetail,
  fetchAdminInquiryHistory,
  fetchAssignableStaff,
  updateAdminInquiryPriority,
  updateAdminInquiryStatus,
  type AdminInquiry,
  type AdminStaffMember,
  type InquiryHistoryItem,
} from '../../utils/adminApi';
import type {
  InquiryPriority,
  InquiryStatus,
  UserRole,
} from '../../utils/auth';

interface AdminInquiryDetailsPageProps {
  inquiryId: string;
  userRole: UserRole;
  refreshSignal: number;
  onBack: () => void;
}

export function AdminInquiryDetailsPage({
  inquiryId,
  userRole,
  refreshSignal,
  onBack,
}: AdminInquiryDetailsPageProps) {
  const { showToast } = useAuth();
  const [inquiry, setInquiry] = useState<AdminInquiry | null>(null);
  const [history, setHistory] = useState<InquiryHistoryItem[]>([]);
  const [staffList, setStaffList] = useState<AdminStaffMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [assignModalOpen, setAssignModalOpen] = useState(false);

  const loadDetail = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAdminInquiryDetail(inquiryId);
      setInquiry(res.inquiry);
      setHistory(res.history);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load inquiry.');
    } finally {
      setLoading(false);
    }
  }, [inquiryId]);

  useEffect(() => {
    void loadDetail();
  }, [loadDetail, refreshSignal]);

  useEffect(() => {
    if (userRole === 'employee') return;
    void fetchAssignableStaff()
      .then(setStaffList)
      .catch(() => setStaffList([]));
  }, [userRole]);

  const refreshHistoryOnly = async () => {
    try {
      const nextHistory = await fetchAdminInquiryHistory(inquiryId);
      setHistory(nextHistory);
    } catch {
    }
  };

  const handleStatusChange = async (status: InquiryStatus) => {
    setBusyAction('status');
    try {
      const updated = await updateAdminInquiryStatus(inquiryId, status);
      setInquiry(updated);
      await refreshHistoryOnly();
      showToast(`Inquiry status updated to ${status.replace('_', ' ')}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update status.');
    } finally {
      setBusyAction(null);
    }
  };

  const handlePriorityChange = async (priority: InquiryPriority) => {
    setBusyAction('priority');
    try {
      const updated = await updateAdminInquiryPriority(inquiryId, priority);
      setInquiry(updated);
      await refreshHistoryOnly();
      showToast(`Priority updated to ${priority}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update priority.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleAssign = async (employeeId: string | null) => {
    setBusyAction('assign');
    try {
      const updated = await assignAdminInquiry(inquiryId, employeeId);
      setInquiry(updated);
      setAssignModalOpen(false);
      await refreshHistoryOnly();
      showToast('Inquiry assignment updated');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to assign inquiry.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleAddNote = async (text: string) => {
    setBusyAction('note');
    try {
      const updated = await addAdminInquiryNote(inquiryId, text);
      setInquiry(updated);
      await refreshHistoryOnly();
      showToast('Internal note added');
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#166880] dark:hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to All Inquiries</span>
      </button>

      {loading ? (
        <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-12 text-center text-sm text-[#4A626D] dark:text-[#9AB1BC]">
          Loading inquiry details...
        </div>
      ) : error || !inquiry ? (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-700 dark:text-red-300">
          {error || 'Inquiry not found.'}
        </div>
      ) : (
        <>
          <InquiryDetailsPanel
            inquiry={inquiry}
            history={history}
            userRole={userRole}
            busyAction={busyAction}
            onStatusChange={handleStatusChange}
            onPriorityChange={handlePriorityChange}
            onOpenAssignModal={() => setAssignModalOpen(true)}
            onAddNote={handleAddNote}
          />
          <AssignEmployeeModal
            open={assignModalOpen}
            currentAssigneeId={inquiry.assignedTo?.id || null}
            staffList={staffList}
            submitting={busyAction === 'assign'}
            onClose={() => setAssignModalOpen(false)}
            onAssign={handleAssign}
          />
        </>
      )}
    </div>
  );
}
