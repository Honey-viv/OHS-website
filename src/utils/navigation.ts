import type { ServiceId } from '../data/siteData';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'testimonials'
  | 'contact'
  | 'profile'
  | 'admin';

export type AdminSection =
  | 'login'
  | 'dashboard'
  | 'inquiries'
  | 'inquiry-detail'
  | 'staff'
  | 'reviews';

export interface RouteState {
  page: PageId;
  sectionId?: ServiceId;
  adminSection?: AdminSection;
  inquiryId?: string;
}

export const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'testimonials', label: 'Reviews & FAQ' },
  { id: 'contact', label: 'Contact' },
];

const VALID_PAGES = new Set<PageId>([
  'home',
  'about',
  'services',
  'projects',
  'testimonials',
  'contact',
  'profile',
  'admin',
]);

const VALID_SERVICE_IDS = new Set<ServiceId>([
  'govt-services',
  'career-counselling',
  'typing-work',
  'accounting',
  'school-projects',
]);

const VALID_ADMIN_SECTIONS = new Set<AdminSection>([
  'login',
  'dashboard',
  'inquiries',
  'staff',
  'reviews',
]);

export function parseHashRoute(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { page: 'home' };
  }

  const parts = cleaned.split('/').filter(Boolean);
  const rawPage = parts[0] || '';
  const page = VALID_PAGES.has(rawPage as PageId) ? (rawPage as PageId) : 'home';

  if (page === 'services' && parts[1] && VALID_SERVICE_IDS.has(parts[1] as ServiceId)) {
    return { page, sectionId: parts[1] as ServiceId };
  }

  if (page === 'admin') {
    const sub = parts[1] || 'dashboard';
    if (sub === 'inquiries' && parts[2]) {
      return { page: 'admin', adminSection: 'inquiry-detail', inquiryId: parts[2] };
    }
    if (VALID_ADMIN_SECTIONS.has(sub as AdminSection)) {
      return { page: 'admin', adminSection: sub as AdminSection };
    }
    return { page: 'admin', adminSection: 'dashboard' };
  }

  return { page };
}

export function buildHashRoute(
  page: PageId,
  sectionId?: ServiceId,
  adminSection?: AdminSection,
  inquiryId?: string
): string {
  if (page === 'services' && sectionId) {
    return `#services/${sectionId}`;
  }
  if (page === 'admin') {
    if (adminSection === 'inquiry-detail' && inquiryId) {
      return `#admin/inquiries/${inquiryId}`;
    }
    if (adminSection) {
      return `#admin/${adminSection}`;
    }
    return '#admin/dashboard';
  }
  return `#${page}`;
}
