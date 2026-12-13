import { Lock, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { AdminInternalNote } from '../../utils/adminApi';

interface InternalNotesProps {
  notes: AdminInternalNote[];
  submitting: boolean;
  onAddNote: (text: string) => Promise<void>;
}

function formatDateTime(iso: string): string {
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

export function InternalNotes({ notes, submitting, onAddNote }: InternalNotesProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    if (!text.trim()) {
      setError('Please enter a note.');
      return;
    }
    setError(null);
    try {
      await onAddNote(text.trim());
      setText('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save note.');
    }
  };

  return (
    <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-[#F27D16]" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-[#0F242C] dark:text-white">
            Internal Staff Notes
          </h2>
        </div>
        <span className="rounded-full border border-[#F27D16]/25 bg-[#F27D16]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#C25E07] dark:text-[#FDBA74]">
          Private · Hidden from Customer
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-2.5">
        <textarea
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add follow-up remarks, document checklist notes, or handoff context..."
          className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3.5 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7A929D] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
        />
        {error && (
          <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-[#166880] hover:bg-[#0D5C75] px-4 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{submitting ? 'Adding Note...' : 'Add Internal Note'}</span>
        </button>
      </form>

      <div className="mt-5 space-y-3">
        {notes.length === 0 ? (
          <p className="text-xs text-[#5D7580] dark:text-[#8CA4B0]">
            No internal notes recorded yet.
          </p>
        ) : (
          notes
            .slice()
            .reverse()
            .map((note) => (
              <div
                key={note.id}
                className="rounded-lg border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#0B1519] p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#0F242C] dark:text-white">
                    {note.authorName || note.authorEmail}
                  </span>
                  <span className="font-mono text-[11px] text-[#5D7580] dark:text-[#8CA4B0]">
                    {formatDateTime(note.createdAt)}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#2D454F] dark:text-[#CFE0E7] whitespace-pre-wrap">
                  {note.text}
                </p>
              </div>
            ))
        )}
      </div>
    </div>
  );
}
