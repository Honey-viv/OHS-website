import { Menu, Moon, RefreshCw, Shield, Sun } from 'lucide-react';
import type { AuthUser } from '../../utils/auth';
import type { ThemeMode } from '../../utils/theme';
import { formatBranchLabel } from './InquiryStatusBadge';

interface AdminNavbarProps {
  title: string;
  user: AuthUser;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onRefresh?: () => void;
}

function formatRoleLabel(role?: AuthUser['role']): string {
  if (role === 'super_admin') return 'Super Admin';
  if (role === 'branch_manager') return 'Branch Manager';
  if (role === 'employee') return 'Employee';
  return 'Staff';
}

export function AdminNavbar({
  title,
  user,
  theme,
  onToggleTheme,
  onOpenMobileMenu,
  onRefresh,
}: AdminNavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#DDE6EA] dark:border-[#1E343D] bg-white/95 dark:bg-[#0E1C22]/95 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-16">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open admin menu"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DDE6EA] dark:border-[#243E49] text-[#0F242C] dark:text-white hover:border-[#166880]"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
          <h1 className="font-display text-lg sm:text-xl font-semibold text-[#0F242C] dark:text-[#F1F6F8] truncate">
            {title}
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#166880]/25 bg-[#166880]/10 px-3 py-1 text-xs font-semibold text-[#0D5C75] dark:text-[#6CC4DC]">
            <Shield className="h-3.5 w-3.5 text-[#F27D16]" aria-hidden="true" />
            <span>{formatRoleLabel(user.role)}</span>
            {user.branch && (
              <>
                <span aria-hidden="true">·</span>
                <span>{formatBranchLabel(user.branch)}</span>
              </>
            )}
          </div>

          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              aria-label="Refresh view"
              title="Refresh"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] text-[#4A626D] dark:text-[#9AB1BC] hover:border-[#166880] hover:text-[#0F242C] dark:hover:text-white transition-colors"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] text-[#0F242C] dark:text-[#F1F6F8] hover:border-[#166880] transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#F27D16]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#166880]" aria-hidden="true" />
            )}
          </button>

          <div className="inline-flex items-center gap-2 rounded-lg border border-[#DDE6EA] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#112026] px-2.5 py-1.5">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#166880] text-xs font-bold text-white">
              {user.initial}
            </span>
            <span className="hidden md:inline text-xs font-semibold text-[#0F242C] dark:text-white max-w-[110px] truncate">
              {user.displayName}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
