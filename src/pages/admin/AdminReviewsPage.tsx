import { Check, Star, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  fetchAdminReviews,
  updateAdminReviewStatus,
  type AdminReviewItem,
} from '../../utils/adminApi';

interface AdminReviewsPageProps {
  refreshSignal: number;
}

export function AdminReviewsPage({ refreshSignal }: AdminReviewsPageProps) {
  const { showToast } = useAuth();
  const [statusFilter, setStatusFilter] = useState<'pending' | 'approved' | 'rejected' | ''>('pending');
  const [reviews, setReviews] = useState<AdminReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadReviews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await fetchAdminReviews(statusFilter);
      setReviews(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load reviews.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    void loadReviews();
  }, [loadReviews, refreshSignal]);

  const handleModerate = async (
    id: string,
    nextStatus: 'approved' | 'rejected' | 'pending'
  ) => {
    setBusyId(id);
    try {
      await updateAdminReviewStatus(id, nextStatus);
      showToast(`Review marked as ${nextStatus}`);
      await loadReviews();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update review.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] p-1">
        {(
          [
            { id: 'pending', label: 'Pending' },
            { id: 'approved', label: 'Approved' },
            { id: 'rejected', label: 'Rejected' },
            { id: '', label: 'All' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id || 'all'}
            type="button"
            onClick={() => setStatusFilter(tab.id)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              statusFilter === tab.id
                ? 'bg-[#166880] text-white'
                : 'text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#0F242C] dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-12 text-center text-sm text-[#4A626D] dark:text-[#9AB1BC]">
          Loading reviews...
        </div>
      ) : reviews.length === 0 ? (
        <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-12 text-center text-sm text-[#4A626D] dark:text-[#9AB1BC]">
          No reviews in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map((item) => (
            <div
              key={item._id}
              className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#F27D16] text-[#F27D16]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[11px] uppercase px-2 py-0.5 rounded-full border border-[#DDE6EA] dark:border-[#243E49] text-[#4A626D] dark:text-[#9AB1BC]">
                    {item.status}
                  </span>
                </div>

                <p className="mt-3 text-sm text-[#0F242C] dark:text-[#E6F1F5]">
                  “{item.quote}”
                </p>

                <div className="mt-3 text-xs text-[#4A626D] dark:text-[#9AB1BC] space-y-0.5">
                  <p className="font-semibold text-[#0F242C] dark:text-white">
                    {item.name} · {item.role}
                  </p>
                  <p>
                    {item.serviceTag} · {item.userEmail}
                    {item.hasInquiry ? ' · Verified Client' : ''}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#DDE6EA] dark:border-[#1E343D] flex flex-wrap gap-2">
                {item.status !== 'approved' && (
                  <button
                    type="button"
                    disabled={busyId === item._id}
                    onClick={() => void handleModerate(item._id, 'approved')}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Approve</span>
                  </button>
                )}
                {item.status !== 'rejected' && (
                  <button
                    type="button"
                    disabled={busyId === item._id}
                    onClick={() => void handleModerate(item._id, 'rejected')}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-500/10 px-3 py-1.5 text-xs font-semibold"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reject</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
