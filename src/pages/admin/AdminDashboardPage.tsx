import {
  AlertCircle,
  Archive,
  CheckCircle2,
  ClipboardList,
  Clock,
  Layers,
  MapPin,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AdminStatCard } from '../../components/admin/AdminStatCard';
import {
  formatBranchLabel,
  formatInquiryStatusLabel,
  InquiryPriorityBadge,
  InquiryStatusBadge,
} from '../../components/admin/InquiryStatusBadge';
import {
  fetchAdminDashboard,
  type AdminDashboardResponse,
} from '../../utils/adminApi';

interface AdminDashboardPageProps {
  refreshSignal: number;
  onOpenInquiry: (id: string) => void;
  onOpenInquiriesFilter: (status?: string) => void;
}

function formatTimeAgo(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function AdminDashboardPage({
  refreshSignal,
  onOpenInquiry,
  onOpenInquiriesFilter,
}: AdminDashboardPageProps) {
  const [data, setData] = useState<AdminDashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAdminDashboard();
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard, refreshSignal]);

  if (loading) {
    return (
      <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-12 text-center text-sm text-[#4A626D] dark:text-[#9AB1BC]">
        Loading live CRM overview...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-700 dark:text-red-300">
        {error || 'Unable to load dashboard.'}
      </div>
    );
  }

  const maxServiceCount = Math.max(1, ...data.byService.map((s) => s.count));
  const totalForDist = Math.max(1, data.stats.total);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <AdminStatCard
          label="Total"
          value={data.stats.total}
          icon={ClipboardList}
          accent="teal"
          onClick={() => onOpenInquiriesFilter('')}
        />
        <AdminStatCard
          label="New"
          value={data.stats.new}
          icon={Sparkles}
          accent="orange"
          onClick={() => onOpenInquiriesFilter('new')}
        />
        <AdminStatCard
          label="Contacted"
          value={data.stats.contacted}
          icon={PhoneCall}
          accent="teal"
          onClick={() => onOpenInquiriesFilter('contacted')}
        />
        <AdminStatCard
          label="In Progress"
          value={data.stats.in_progress}
          icon={Clock}
          accent="amber"
          onClick={() => onOpenInquiriesFilter('in_progress')}
        />
        <AdminStatCard
          label="Resolved"
          value={data.stats.resolved}
          icon={CheckCircle2}
          accent="emerald"
          onClick={() => onOpenInquiriesFilter('resolved')}
        />
        <AdminStatCard
          label="Closed"
          value={data.stats.closed}
          icon={Archive}
          accent="slate"
          onClick={() => onOpenInquiriesFilter('closed')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5">
          <div className="flex items-center gap-2 mb-4">
            <Layers className="h-4 w-4 text-[#166880] dark:text-[#6CC4DC]" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-[#0F242C] dark:text-white">
              Inquiries by Service
            </h2>
          </div>

          {data.byService.length === 0 ? (
            <p className="text-xs text-[#5D7580]">No inquiries recorded yet.</p>
          ) : (
            <div className="space-y-3">
              {data.byService.map((item) => (
                <div key={item.service}>
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <span className="font-medium text-[#0F242C] dark:text-[#E6F1F5] truncate">
                      {item.service}
                    </span>
                    <span className="font-mono font-semibold text-[#0D5C75] dark:text-[#6CC4DC] tabular-nums">
                      {item.count}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#EEF4F6] dark:bg-[#0B1519] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#166880]"
                      style={{ width: `${Math.round((item.count / maxServiceCount) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-3 rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5 space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="h-4 w-4 text-[#F27D16]" aria-hidden="true" />
              <h2 className="font-display text-base font-semibold text-[#0F242C] dark:text-white">
                By Location
              </h2>
            </div>
            <div className="space-y-2.5">
              {data.byBranch.map((b) => (
                <div
                  key={b.branch}
                  className="flex items-center justify-between rounded-lg border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#0B1519] px-3.5 py-2.5"
                >
                  <span className="text-xs font-medium text-[#0F242C] dark:text-[#E6F1F5]">
                    {b.label}
                  </span>
                  <span className="font-mono text-sm font-bold text-[#0D5C75] dark:text-[#6CC4DC] tabular-nums">
                    {b.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#DDE6EA] dark:border-[#1E343D]">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#4A626D] dark:text-[#9AB1BC] mb-2.5">
              Status Distribution
            </h3>
            <div className="space-y-2">
              {data.statusDistribution.map((row) => (
                <div key={row.status} className="flex items-center justify-between text-xs">
                  <span className="text-[#4A626D] dark:text-[#9AB1BC]">
                    {formatInquiryStatusLabel(row.status)}
                  </span>
                  <span className="font-mono font-semibold text-[#0F242C] dark:text-white tabular-nums">
                    {row.count} ({Math.round((row.count / totalForDist) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="h-4 w-4 text-[#F27D16]" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-[#0F242C] dark:text-white">
              Pending Attention
            </h2>
          </div>

          {data.pendingAttention.length === 0 ? (
            <p className="text-xs text-[#5D7580]">All inquiries are handled.</p>
          ) : (
            <div className="space-y-2.5">
              {data.pendingAttention.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenInquiry(item.id)}
                  className="w-full rounded-lg border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#0B1519] hover:border-[#F27D16] p-3 text-left transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0F242C] dark:text-white truncate">
                      {item.fullName}
                    </span>
                    <InquiryPriorityBadge priority={item.priority} />
                  </div>
                  <p className="mt-1 text-xs text-[#4A626D] dark:text-[#9AB1BC] truncate">
                    {item.service} · {formatBranchLabel(item.branch)}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-display text-base font-semibold text-[#0F242C] dark:text-white">
              Recent Inquiries
            </h2>
            <button
              type="button"
              onClick={() => onOpenInquiriesFilter('')}
              className="text-xs font-semibold text-[#166880] dark:text-[#6CC4DC] hover:text-[#F27D16]"
            >
              View all
            </button>
          </div>

          {data.recentInquiries.length === 0 ? (
            <p className="text-xs text-[#5D7580]">No inquiries yet.</p>
          ) : (
            <div className="divide-y divide-[#DDE6EA] dark:divide-[#1E343D]">
              {data.recentInquiries.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenInquiry(item.id)}
                  className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFB] dark:hover:bg-[#142730] px-2 -mx-2 rounded-lg transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0F242C] dark:text-white truncate">
                      {item.fullName} — <span className="font-normal">{item.service}</span>
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#5D7580] dark:text-[#8CA4B0]">
                      {formatBranchLabel(item.branch)} · {formatTimeAgo(item.createdAt)}
                    </p>
                  </div>
                  <InquiryStatusBadge status={item.status} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5">
          <h2 className="font-display text-base font-semibold text-[#0F242C] dark:text-white mb-4">
            Recent Activity
          </h2>

          {data.recentActivity.length === 0 ? (
            <p className="text-xs text-[#5D7580]">No activity recorded yet.</p>
          ) : (
            <div className="space-y-3">
              {data.recentActivity.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => act.inquiryId && onOpenInquiry(act.inquiryId)}
                  className="w-full text-left rounded-lg border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#0B1519] p-3 hover:border-[#166880] transition-colors"
                >
                  <p className="text-xs font-semibold text-[#0F242C] dark:text-white truncate">
                    {act.inquiryName || 'Inquiry'} · {act.action.replace('_', ' ')}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#5D7580] dark:text-[#8CA4B0]">
                    {act.actorName} · {formatTimeAgo(act.createdAt)}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
