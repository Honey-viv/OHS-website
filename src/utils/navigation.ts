import type { ServiceId } from '../data/siteData';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'testimonials'
  | 'contact'
  | 'profile';

export interface RouteState {
  page: PageId;
  sectionId?: ServiceId;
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
]);

const VALID_SERVICE_IDS = new Set<ServiceId>([
  'govt-services',
  'career-counselling',
  'typing-work',
  'accounting',
  'school-projects',
]);

export function parseHashRoute(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { page: 'home' };
  }

  const [rawPage, rawSection] = cleaned.split('/');
  const page = VALID_PAGES.has(rawPage as PageId)
    ? (rawPage as PageId)
    : 'home';

  if (
    page === 'services' &&
    rawSection &&
    VALID_SERVICE_IDS.has(rawSection as ServiceId)
  ) {
    return { page, sectionId: rawSection as ServiceId };
  }

  return { page };
}

export function buildHashRoute(page: PageId, sectionId?: ServiceId): string {
  if (page === 'services' && sectionId) {
    return `#services/${sectionId}`;
  }
  return `#${page}`;
}
