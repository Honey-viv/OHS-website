import type { LucideIcon } from 'lucide-react';

interface AdminStatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  accent?: 'teal' | 'orange' | 'emerald' | 'amber' | 'slate';
  hint?: string;
  onClick?: () => void;
}

const ACCENT_ICON_CLASSES: Record<NonNullable<AdminStatCardProps['accent']>, string> = {
  teal: 'bg-[#166880]/12 text-[#0D5C75] dark:bg-[#2C94B0]/20 dark:text-[#6CC4DC]',
  orange: 'bg-[#F27D16]/12 text-[#C25E07] dark:bg-[#F27D16]/20 dark:text-[#FDBA74]',
  emerald: 'bg-emerald-500/12 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  amber: 'bg-amber-500/12 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  slate: 'bg-slate-500/12 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300',
};

export function AdminStatCard({
  label,
  value,
  icon: Icon,
  accent = 'teal',
  hint,
  onClick,
}: AdminStatCardProps) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={`w-full rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-4 sm:p-5 text-left transition-colors ${
        onClick ? 'hover:border-[#166880] dark:hover:border-[#2C94B0] cursor-pointer' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#4A626D] dark:text-[#9AB1BC]">
          {label}
        </span>
        <span
          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg shrink-0 ${ACCENT_ICON_CLASSES[accent]}`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-3 font-mono text-2xl sm:text-3xl font-bold text-[#0F242C] dark:text-white tabular-nums">
        {value}
      </p>
      {hint && (
        <p className="mt-1 text-xs text-[#5D7580] dark:text-[#8CA4B0]">{hint}</p>
      )}
    </Tag>
  );
}
