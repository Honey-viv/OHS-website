import { useState } from 'react';
import { AdminNavbar } from '../../components/admin/AdminNavbar';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { useAuth } from '../../context/AuthContext';
import type { AdminSection } from '../../utils/navigation';
import type { ThemeMode } from '../../utils/theme';
import { AdminDashboardPage } from './AdminDashboardPage';
import { AdminInquiriesPage } from './AdminInquiriesPage';
import { AdminInquiryDetailsPage } from './AdminInquiryDetailsPage';
import { AdminLoginPage } from './AdminLoginPage';
import { AdminReviewsPage } from './AdminReviewsPage';
import { AdminStaffPage } from './AdminStaffPage';

interface AdminWorkspaceProps {
  section: AdminSection;
  inquiryId?: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigateAdmin: (section: AdminSection, inquiryId?: string) => void;
  onBackToSite: () => void;
}

const SECTION_TITLES: Record<AdminSection, string> = {
  login: 'Staff & Admin Sign In',
  dashboard: 'CRM Overview',
  inquiries: 'Customer Inquiries',
  'inquiry-detail': 'Inquiry Details',
  staff: 'Staff & Branch Management',
  reviews: 'Customer Review Moderation',
};

export function AdminWorkspace({
  section,
  inquiryId,
  theme,
  onToggleTheme,
  onNavigateAdmin,
  onBackToSite,
}: AdminWorkspaceProps) {
  const { user, authChecked, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [refreshSignal, setRefreshSignal] = useState(0);
  const [inquiryFilterStatus, setInquiryFilterStatus] = useState('');

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFB] dark:bg-[#0B1519] text-sm text-[#4A626D] dark:text-[#9AB1BC]">
        Verifying session...
      </div>
    );
  }

  const isStaff = Boolean(user && user.role && user.role !== 'customer');
  if (!user || !isStaff || section === 'login') {
    return (
      <AdminLoginPage
        onSuccess={() => onNavigateAdmin('dashboard')}
        onBackToSite={onBackToSite}
      />
    );
  }

  const effectiveRole = user.role || 'employee';

  const resolvedSection: AdminSection =
    section === 'staff' && effectiveRole !== 'super_admin'
      ? 'dashboard'
      : section === 'reviews' && effectiveRole === 'employee'
        ? 'dashboard'
        : section;

  return (
    <div className="min-h-screen flex bg-[#F8FAFB] dark:bg-[#0B1519] text-[#0F242C] dark:text-[#F1F6F8]">
      <AdminSidebar
        activeSection={resolvedSection}
        role={effectiveRole}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onSelectSection={(next) => {
          if (next === 'inquiries') {
            setInquiryFilterStatus('');
          }
          onNavigateAdmin(next);
        }}
        onBackToSite={onBackToSite}
        onSignOut={() => {
          signOut();
          onNavigateAdmin('login');
        }}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <AdminNavbar
          title={SECTION_TITLES[resolvedSection]}
          user={user}
          theme={theme}
          onToggleTheme={onToggleTheme}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onRefresh={() => setRefreshSignal((prev) => prev + 1)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {resolvedSection === 'dashboard' && (
            <AdminDashboardPage
              refreshSignal={refreshSignal}
              onOpenInquiry={(id) => onNavigateAdmin('inquiry-detail', id)}
              onOpenInquiriesFilter={(status) => {
                setInquiryFilterStatus(status || '');
                onNavigateAdmin('inquiries');
              }}
            />
          )}

          {resolvedSection === 'inquiries' && (
            <AdminInquiriesPage
              userRole={effectiveRole}
              initialStatus={inquiryFilterStatus}
              refreshSignal={refreshSignal}
              onSelectInquiry={(id) => onNavigateAdmin('inquiry-detail', id)}
            />
          )}

          {resolvedSection === 'inquiry-detail' && inquiryId && (
            <AdminInquiryDetailsPage
              inquiryId={inquiryId}
              userRole={effectiveRole}
              refreshSignal={refreshSignal}
              onBack={() => onNavigateAdmin('inquiries')}
            />
          )}

          {resolvedSection === 'reviews' && (
            <AdminReviewsPage refreshSignal={refreshSignal} />
          )}

          {resolvedSection === 'staff' && (
            <AdminStaffPage
              refreshSignal={refreshSignal}
              currentUserId={user.id}
            />
          )}
        </main>
      </div>
    </div>
  );
}
