import {
  ArrowLeft,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Users,
  X,
} from 'lucide-react';
import type { UserRole } from '../../utils/auth';
import type { AdminSection } from '../../utils/navigation';

interface AdminSidebarProps {
  activeSection: AdminSection;
  role: UserRole;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectSection: (section: AdminSection) => void;
  onBackToSite: () => void;
  onSignOut: () => void;
}

export function AdminSidebar({
  activeSection,
  role,
  mobileOpen,
  onCloseMobile,
  onSelectSection,
  onBackToSite,
  onSignOut,
}: AdminSidebarProps) {
  const navItems: Array<{
    id: AdminSection;
    label: string;
    icon: typeof LayoutDashboard;
    visible: boolean;
  }> = [
    {
      id: 'dashboard',
      label: 'Overview',
      icon: LayoutDashboard,
      visible: true,
    },
    {
      id: 'inquiries',
      label: 'Inquiries',
      icon: ClipboardList,
      visible: true,
    },
    {
      id: 'reviews',
      label: 'Reviews',
      icon: MessageSquareQuote,
      visible: role === 'super_admin' || role === 'branch_manager',
    },
    {
      id: 'staff',
      label: 'Staff & Branches',
      icon: Users,
      visible: role === 'super_admin',
    },
  ];

  const isSelected = (id: AdminSection) => {
    if (id === 'inquiries' && activeSection === 'inquiry-detail') {
      return true;
    }
    return activeSection === id;
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white dark:bg-[#0E1C22] border-r border-[#DDE6EA] dark:border-[#1E343D]">
      <div>
        <div className="flex items-center justify-between gap-2 px-5 py-4 border-b border-[#DDE6EA] dark:border-[#1E343D]">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#F27D16]">
              OHS CRM
            </p>
            <p className="font-display text-base font-semibold text-[#0F242C] dark:text-white">
              Admin Workspace
            </p>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#4A626D] hover:bg-[#EEF5F7] dark:text-[#9AB1BC] dark:hover:bg-[#182C34]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="p-3 space-y-1">
          {navItems
            .filter((item) => item.visible)
            .map((item) => {
              const Icon = item.icon;
              const active = isSelected(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectSection(item.id);
                    onCloseMobile();
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#166880]/12 dark:bg-[#166880]/25 text-[#0D5C75] dark:text-white font-semibold'
                      : 'text-[#4A626D] dark:text-[#9AB1BC] hover:bg-[#F4F8FA] dark:hover:bg-[#142730] hover:text-[#0F242C] dark:hover:text-white'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'text-[#F27D16]' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
        </nav>
      </div>

      <div className="p-3 border-t border-[#DDE6EA] dark:border-[#1E343D] space-y-1">
        <button
          type="button"
          onClick={onBackToSite}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#4A626D] dark:text-[#9AB1BC] hover:bg-[#F4F8FA] dark:hover:bg-[#142730] hover:text-[#0F242C] dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Back to Public Website</span>
        </button>
        <button
          type="button"
          onClick={onSignOut}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 min-h-screen sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative w-64 max-w-[80vw] h-full z-10 shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
