import { Plus, Shield, UserCheck, UserX } from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { formatBranchLabel } from '../../components/admin/InquiryStatusBadge';
import { useAuth } from '../../context/AuthContext';
import {
  createAdminStaff,
  fetchAdminStaff,
  toggleAdminStaffStatus,
  updateAdminStaff,
  type AdminStaffMember,
} from '../../utils/adminApi';

interface AdminStaffPageProps {
  refreshSignal: number;
  currentUserId?: string;
}

export function AdminStaffPage({ refreshSignal, currentUserId }: AdminStaffPageProps) {
  const { showToast } = useAuth();
  const [staff, setStaff] = useState<AdminStaffMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<'employee' | 'branch_manager' | 'super_admin'>('employee');
  const [branch, setBranch] = useState<'gurugram' | 'una' | 'all'>('gurugram');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadStaff = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await fetchAdminStaff();
      setStaff(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load staff.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStaff();
  }, [loadStaff, refreshSignal]);

  const handleCreate = async (event: FormEvent) => {
    event.preventDefault();
    if (creating) return;
    setCreateError(null);
    setCreating(true);
    try {
      await createAdminStaff({
        username,
        email,
        password,
        phone,
        role,
        branch: role === 'super_admin' ? 'all' : branch === 'all' ? 'gurugram' : branch,
      });
      setUsername('');
      setEmail('');
      setPassword('');
      setPhone('');
      setRole('employee');
      setBranch('gurugram');
      setShowCreateForm(false);
      showToast('Staff member added');
      await loadStaff();
    } catch (err) {
      setCreateError(err instanceof Error ? err.message : 'Failed to add staff.');
    } finally {
      setCreating(false);
    }
  };

  const handleRoleBranchChange = async (
    member: AdminStaffMember,
    nextRole: 'employee' | 'branch_manager' | 'super_admin',
    nextBranch: 'gurugram' | 'una' | 'all'
  ) => {
    setBusyId(member.id);
    try {
      await updateAdminStaff(member.id, {
        role: nextRole,
        branch: nextRole === 'super_admin' ? 'all' : nextBranch === 'all' ? 'gurugram' : nextBranch,
      });
      showToast('Staff permissions updated');
      await loadStaff();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update staff.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleActive = async (member: AdminStaffMember) => {
    setBusyId(member.id);
    try {
      await toggleAdminStaffStatus(member.id, !member.isActive);
      showToast(member.isActive ? 'Staff access deactivated' : 'Staff access activated');
      await loadStaff();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update status.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#4A626D] dark:text-[#9AB1BC]">
          Manage branch managers, employees, branch access, and active status.
        </p>
        <button
          type="button"
          onClick={() => setShowCreateForm((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{showCreateForm ? 'Close Form' : 'Add Staff Member'}</span>
        </button>
      </div>

      {showCreateForm && (
        <form
          onSubmit={handleCreate}
          className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5 space-y-4"
        >
          <h2 className="font-display text-lg font-semibold text-[#0F242C] dark:text-white">
            Create Staff Account
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. Amit Kumar"
                className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-sm text-[#0F242C] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@oddhourssolutions.in"
                className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-sm text-[#0F242C] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1">
                Temporary Password (min 6 chars)
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-sm text-[#0F242C] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1">
                Phone / WhatsApp
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-sm text-[#0F242C] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1">
                Role
              </label>
              <select
                value={role}
                onChange={(e) =>
                  setRole(e.target.value as 'employee' | 'branch_manager' | 'super_admin')
                }
                className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-sm text-[#0F242C] dark:text-white"
              >
                <option value="employee">Employee</option>
                <option value="branch_manager">Branch Manager</option>
                <option value="super_admin">Super Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1">
                Branch
              </label>
              <select
                disabled={role === 'super_admin'}
                value={role === 'super_admin' ? 'all' : branch}
                onChange={(e) => setBranch(e.target.value as 'gurugram' | 'una' | 'all')}
                className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2 text-sm text-[#0F242C] dark:text-white disabled:opacity-60"
              >
                <option value="gurugram">Gurugram Head Office</option>
                <option value="una">Una Branch (HP)</option>
                {role === 'super_admin' && <option value="all">All Branches</option>}
              </select>
            </div>
          </div>

          {createError && (
            <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
              {createError}
            </p>
          )}

          <button
            type="submit"
            disabled={creating}
            className="rounded-lg bg-[#166880] hover:bg-[#0D5C75] px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {creating ? 'Creating...' : 'Create Staff Account'}
          </button>
        </form>
      )}

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-12 text-center text-sm text-[#4A626D] dark:text-[#9AB1BC]">
          Loading staff list...
        </div>
      ) : (
        <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#DDE6EA] dark:divide-[#1E343D] text-left">
              <thead className="bg-[#F8FAFB] dark:bg-[#0B1519]">
                <tr className="text-[11px] font-semibold uppercase tracking-wider text-[#4A626D] dark:text-[#9AB1BC]">
                  <th className="px-4 py-3">Staff Member</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Branch</th>
                  <th className="px-4 py-3">Assigned Inquiries</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Access</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE6EA] dark:divide-[#1E343D] text-sm">
                {staff.map((member) => {
                  const isSelf = member.id === currentUserId;
                  return (
                    <tr key={member.id}>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#166880] text-xs font-bold text-white shrink-0">
                            {member.initial}
                          </span>
                          <div>
                            <p className="font-semibold text-[#0F242C] dark:text-white">
                              {member.displayName}
                              {isSelf && (
                                <span className="ml-2 font-mono text-[10px] text-[#F27D16]">
                                  (You)
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-[#4A626D] dark:text-[#9AB1BC]">
                              {member.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          aria-label={`Role for ${member.displayName}`}
                          disabled={busyId === member.id || isSelf}
                          value={member.role}
                          onChange={(e) =>
                            void handleRoleBranchChange(
                              member,
                              e.target.value as 'employee' | 'branch_manager' | 'super_admin',
                              (member.branch || 'gurugram') as 'gurugram' | 'una' | 'all'
                            )
                          }
                          className="rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-2.5 py-1.5 text-xs font-medium text-[#0F242C] dark:text-white disabled:opacity-60"
                        >
                          <option value="employee">Employee</option>
                          <option value="branch_manager">Branch Manager</option>
                          <option value="super_admin">Super Admin</option>
                        </select>
                      </td>
                      <td className="px-4 py-3.5">
                        {member.role === 'super_admin' ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D5C75] dark:text-[#6CC4DC]">
                            <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{formatBranchLabel('all')}</span>
                          </span>
                        ) : (
                          <select
                            aria-label={`Branch for ${member.displayName}`}
                            disabled={busyId === member.id}
                            value={member.branch === 'una' ? 'una' : 'gurugram'}
                            onChange={(e) =>
                              void handleRoleBranchChange(
                                member,
                                member.role as 'employee' | 'branch_manager',
                                e.target.value as 'gurugram' | 'una'
                              )
                            }
                            className="rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-2.5 py-1.5 text-xs font-medium text-[#0F242C] dark:text-white"
                          >
                            <option value="gurugram">Gurugram HQ</option>
                            <option value="una">Una Branch</option>
                          </select>
                        )}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-[#0F242C] dark:text-white">
                        {member.activeAssigned ?? 0} active / {member.totalAssigned ?? 0} total
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            member.isActive
                              ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                              : 'border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-300'
                          }`}
                        >
                          {member.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          disabled={busyId === member.id || isSelf}
                          onClick={() => void handleToggleActive(member)}
                          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold disabled:opacity-40 ${
                            member.isActive
                              ? 'border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-500/10'
                              : 'border-emerald-500/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10'
                          }`}
                        >
                          {member.isActive ? (
                            <>
                              <UserX className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Deactivate</span>
                            </>
                          ) : (
                            <>
                              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Activate</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
