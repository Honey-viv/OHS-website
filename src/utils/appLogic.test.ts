import test from 'node:test';
import assert from 'node:assert/strict';
import { buildHashRoute, NAV_ITEMS, parseHashRoute } from './navigation';
import { getNextTheme, resolveInitialTheme } from './theme';
import { getStaggerDelayMs, getThemeIconRotation } from './animations';
import {
  formatLocalDateLine,
  formatLocalDayLine,
  getClockHandAngles,
} from './liveClock';
import {
  getLogicalSlideIndex,
  getNextSlideIndex,
  getPrevSlideIndex,
  getSlideProgressPercent,
  resolveDragDirection,
  resolveDragSlideIndex,
} from './carousel';
import {
  buildServiceWhatsAppUrl,
  buildWhatsAppInquiryUrl,
  filterShowcaseProjects,
  hasWhatsAppValidationErrors,
  validateWhatsAppInquiry,
} from './showcaseAndForm';
import {
  createAuthUser,
  deriveDisplayNameFromEmail,
  deriveInitialFromEmail,
  hasAuthValidationErrors,
  parseStoredAuthUser,
  REMINDER_DELAY_MS,
  shouldShowSignInReminder,
  validateAuthCredentials,
} from './auth';
import {
  FAQ_ITEMS,
  SERVICES,
  SHOWCASE_PROJECTS,
  TEAM_MEMBERS,
  TESTIMONIALS,
} from '../data/siteData';
import { isConfiguredUrl, SITE_CONFIG } from '../config/siteConfig';
import {
  isSupportedLanguage,
  LANGUAGE_OPTIONS,
  resolveInitialLanguage,
  type Language,
} from '../i18n/types';
import { UI_TRANSLATIONS } from '../i18n/uiTranslations';
import {
  getLocalizedCoreValues,
  getLocalizedFaqs,
  getLocalizedLocations,
  getLocalizedPhoneLabel,
  getLocalizedServices,
  getLocalizedShowcaseProjects,
  getLocalizedTeamMembers,
  getLocalizedTestimonials,
  getLocalizedWhyChooseUs,
} from '../i18n/contentTranslations';

test('parseHashRoute handles empty, standard pages, service deep-links, and unknown hashes', () => {
  assert.deepEqual(parseHashRoute(''), { page: 'home' });
  assert.deepEqual(parseHashRoute('#about'), { page: 'about' });
  assert.deepEqual(parseHashRoute('#profile'), { page: 'profile' });
  assert.deepEqual(parseHashRoute('#admin/dashboard'), {
    page: 'admin',
    adminSection: 'dashboard',
  });
  assert.deepEqual(parseHashRoute('#admin/inquiries/abc123'), {
    page: 'admin',
    adminSection: 'inquiry-detail',
    inquiryId: 'abc123',
  });
  assert.deepEqual(parseHashRoute('#admin/staff'), {
    page: 'admin',
    adminSection: 'staff',
  });
  assert.deepEqual(parseHashRoute('#services/career-counselling'), {
    page: 'services',
    sectionId: 'career-counselling',
  });
  assert.deepEqual(parseHashRoute('#services/govt-services'), {
    page: 'services',
    sectionId: 'govt-services',
  });
  assert.deepEqual(parseHashRoute('#services/non-existent'), {
    page: 'services',
  });
  assert.deepEqual(parseHashRoute('#unknown-route'), { page: 'home' });
});

test('buildHashRoute formats page and service deep-link hashes consistently', () => {
  assert.equal(buildHashRoute('contact'), '#contact');
  assert.equal(
    buildHashRoute('services', 'govt-services'),
    '#services/govt-services'
  );
  assert.equal(buildHashRoute('admin', undefined, 'dashboard'), '#admin/dashboard');
  assert.equal(
    buildHashRoute('admin', undefined, 'inquiry-detail', 'xyz'),
    '#admin/inquiries/xyz'
  );
});

test('theme helpers prioritize saved preference and fall back to system default', () => {
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'light');
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
});

test('filterShowcaseProjects returns all projects or matching category subset', () => {
  const all = filterShowcaseProjects(SHOWCASE_PROJECTS, 'All');
  assert.equal(all.length, SHOWCASE_PROJECTS.length);

  const schoolOnly = filterShowcaseProjects(
    SHOWCASE_PROJECTS,
    'School Projects'
  );
  assert.ok(schoolOnly.length >= 2);
  assert.ok(schoolOnly.every((item) => item.category === 'School Projects'));

  const typingOnly = filterShowcaseProjects(
    SHOWCASE_PROJECTS,
    'Typing & Documentation'
  );
  assert.ok(typingOnly.length >= 2);
  assert.ok(
    typingOnly.every((item) => item.category === 'Typing & Documentation')
  );
});

test('validateWhatsAppInquiry flags empty fields and builds pre-filled WhatsApp URLs', () => {
  const emptyErrors = validateWhatsAppInquiry({
    fullName: '',
    service: '',
    message: 'hi',
  });
  assert.equal(hasWhatsAppValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.message);

  const validInput = {
    fullName: 'Rohan Sharma',
    service: 'Career Counselling',
    message: 'Need a Class 12 stream roadmap session.',
  };
  const validErrors = validateWhatsAppInquiry(validInput);
  assert.equal(hasWhatsAppValidationErrors(validErrors), false);

  const inquiryUrl = buildWhatsAppInquiryUrl('919810343222', validInput);
  assert.match(inquiryUrl, /^https:\/\/wa\.me\/919810343222\?text=/);
  assert.ok(decodeURIComponent(inquiryUrl).includes('Rohan Sharma'));
  assert.ok(decodeURIComponent(inquiryUrl).includes('Career Counselling'));

  const serviceUrl = buildServiceWhatsAppUrl(
    '919810343222',
    'Online Portal Service'
  );
  assert.match(serviceUrl, /^https:\/\/wa\.me\/919810343222\?text=/);
  assert.ok(decodeURIComponent(serviceUrl).includes('Online Portal Service'));
});

test('SITE_CONFIG locations configure Gurugram Head Office first and Himachal Pradesh Branch second', () => {
  assert.equal(SITE_CONFIG.domain, 'https://oddhourssolutions.in');
  assert.equal(SITE_CONFIG.supportMotif, '24×07×365');
  assert.equal(SITE_CONFIG.contact.emailDisplay, 'oddhourssolutions@gmail.com');
  assert.equal(SITE_CONFIG.contact.emailHref, 'mailto:oddhourssolutions@gmail.com');
  assert.deepEqual(
    SITE_CONFIG.contact.phones.map((p) => [p.display, p.telHref]),
    [
      ['+91 98103 43222', 'tel:+919810343222'],
      ['+91 97176 27935', 'tel:+919717627935'],
    ]
  );
  assert.match(SITE_CONFIG.contact.phones[0].whatsappHref, /https:\/\/wa\.me\/919810343222/);
  assert.match(SITE_CONFIG.contact.phones[1].whatsappHref, /https:\/\/wa\.me\/919717627935/);

  assert.equal(SITE_CONFIG.locations.length, 2);
  assert.equal(SITE_CONFIG.locations[0].id, 'gurugram');
  assert.equal(
    SITE_CONFIG.locations[0].address,
    'H.No. 829, Sector 23A, Near ITM College, Gurugram, Haryana'
  );
  assert.match(SITE_CONFIG.locations[0].mapEmbedUrl, /H\.No\+829/);
  assert.match(SITE_CONFIG.locations[0].directionsUrl, /H\.No\+829/);
  assert.equal(isConfiguredUrl(SITE_CONFIG.locations[0].mapEmbedUrl), true);
  assert.equal(isConfiguredUrl(SITE_CONFIG.locations[0].directionsUrl), true);

  assert.equal(SITE_CONFIG.locations[1].id, 'himachal');
  assert.equal(
    SITE_CONFIG.locations[1].address,
    'Mohalla Shewaali, Village Nangal Jarialan, Tehsil Ghanari, District Una, Himachal Pradesh, Pincode 177212'
  );
  assert.equal(isConfiguredUrl(SITE_CONFIG.locations[1].mapEmbedUrl), true);
  assert.equal(isConfiguredUrl(SITE_CONFIG.locations[1].directionsUrl), true);
});

test('Founder and Team Members configure expected uploaded portrait paths', () => {
  assert.equal(
    SITE_CONFIG.contact.operatingHoursDisplay,
    '24×07×365'
  );
  assert.equal(
    SITE_CONFIG.founderPhotoUrl,
    '/assets/aistudio/image_81b221b6.png'
  );
  assert.equal(TEAM_MEMBERS.length, 4);
  assert.deepEqual(
    TEAM_MEMBERS.map((m) => [m.name, m.role, m.photoUrl]),
    [
      ['Mr. Vivaan Rekha', 'Manager', '/assets/aistudio/image_16342da6.png'],
      ['Ms. Tamanna', 'Co-ordinator', '/assets/aistudio/image_eb2b40fd.png'],
      ['Mr. Ashish', 'Co-ordinator', '/assets/aistudio/image_a4e32e95.png'],
      ['Ms. Deepika', 'Co-ordinator', '/assets/aistudio/image_7e5c800b.png'],
    ]
  );
});

test('No prohibited CSC or Common Service Centre terminology exists in site data', () => {
  const serialized = JSON.stringify({
    SERVICES,
    SHOWCASE_PROJECTS,
    TESTIMONIALS,
    FAQ_ITEMS,
    TEAM_MEMBERS,
    SITE_CONFIG,
  });
  assert.equal(/\bcsc\b/i.test(serialized), false);
  assert.equal(/common service cent/i.test(serialized), false);
  assert.equal(/all[- ]?time support/i.test(serialized), false);
  assert.equal(/non-financial/i.test(serialized), false);
  assert.equal(/finance and banking|finance or banking|banking and financial/i.test(serialized), false);
  assert.deepEqual(
    SERVICES.map((s) => s.title),
    [
      'Online Portal Service',
      'Career Counselling',
      'Typing Work',
      'Accounting Service',
      'School/College Projects',
    ]
  );
});

test('animation helpers compute bounded stagger delays and 180deg icon rotations', () => {
  assert.equal(getStaggerDelayMs(0), 0);
  assert.equal(getStaggerDelayMs(1), 75);
  assert.equal(getStaggerDelayMs(3), 225);
  assert.equal(getStaggerDelayMs(10), 450);
  assert.equal(getStaggerDelayMs(-2), 0);

  assert.equal(getThemeIconRotation(0), 0);
  assert.equal(getThemeIconRotation(1), 180);
  assert.equal(getThemeIconRotation(2), 360);
  assert.equal(getThemeIconRotation(-1), 0);
});

test('liveClock formats DD Month YYYY, Day, midnight rollover, and analog clock angles', () => {
  const beforeMidnight = new Date(2026, 11, 3, 23, 59, 59);
  const afterMidnight = new Date(2026, 11, 4, 0, 0, 0);

  assert.equal(formatLocalDateLine(beforeMidnight), '03 December 2026');
  assert.equal(formatLocalDayLine(beforeMidnight), 'Thursday');
  assert.equal(formatLocalDateLine(afterMidnight), '04 December 2026');
  assert.equal(formatLocalDayLine(afterMidnight), 'Friday');

  const janDoubleDigit = new Date(2026, 0, 25, 15, 0, 0);
  assert.equal(formatLocalDateLine(janDoubleDigit), '25 January 2026');
  assert.equal(formatLocalDayLine(janDoubleDigit), 'Sunday');

  const noon = getClockHandAngles(new Date(2026, 11, 4, 12, 0, 0));
  assert.deepEqual(noon, { hourDeg: 0, minuteDeg: 0 });

  const threeOClock = getClockHandAngles(new Date(2026, 11, 4, 3, 0, 0));
  assert.deepEqual(threeOClock, { hourDeg: 90, minuteDeg: 0 });

  const sixThirty = getClockHandAngles(new Date(2026, 11, 4, 6, 30, 0));
  assert.deepEqual(sixThirty, { hourDeg: 195, minuteDeg: 180 });
});

test('carousel helpers handle wrap-around sliding, bidirectional 60px drag threshold, and progress fill', () => {
  assert.equal(getNextSlideIndex(0, 5), 1);
  assert.equal(getNextSlideIndex(4, 5), 0);
  assert.equal(getPrevSlideIndex(0, 5), 4);
  assert.equal(getPrevSlideIndex(3, 5), 2);

  // Dragging left past 60px advances (and wraps 05 -> 01)
  assert.equal(resolveDragSlideIndex(0, -60, 5), 1);
  assert.equal(resolveDragSlideIndex(4, -85, 5), 0);
  assert.equal(resolveDragDirection(-65), 1);

  // Dragging right past 60px goes back (and wraps 01 -> 05)
  assert.equal(resolveDragSlideIndex(0, 60, 5), 4);
  assert.equal(resolveDragSlideIndex(2, 95, 5), 1);
  assert.equal(resolveDragDirection(70), -1);

  // Sub-threshold drag snaps back to current slide
  assert.equal(resolveDragSlideIndex(2, -59, 5), 2);
  assert.equal(resolveDragSlideIndex(2, 59, 5), 2);
  assert.equal(resolveDragDirection(25), 0);

  // Cloned bookend track index [clone(4), 0, 1, 2, 3, 4, clone(0)]
  assert.equal(getLogicalSlideIndex(0, 5), 4);
  assert.equal(getLogicalSlideIndex(1, 5), 0);
  assert.equal(getLogicalSlideIndex(5, 5), 4);
  assert.equal(getLogicalSlideIndex(6, 5), 0);

  // Progress bar percentage from 1/5 (20%) to 5/5 (100%)
  assert.equal(getSlideProgressPercent(0, 5), 20);
  assert.equal(getSlideProgressPercent(2, 5), 60);
  assert.equal(getSlideProgressPercent(4, 5), 100);
});

test('i18n language helpers validate and resolve English, Punjabi, and Hindi', () => {
  assert.deepEqual(
    LANGUAGE_OPTIONS.map((opt) => opt.code),
    ['en', 'pa', 'hi']
  );

  assert.equal(isSupportedLanguage('en'), true);
  assert.equal(isSupportedLanguage('pa'), true);
  assert.equal(isSupportedLanguage('hi'), true);
  assert.equal(isSupportedLanguage('fr'), false);
  assert.equal(isSupportedLanguage(null), false);
  assert.equal(isSupportedLanguage(undefined), false);

  assert.equal(resolveInitialLanguage('en'), 'en');
  assert.equal(resolveInitialLanguage('pa'), 'pa');
  assert.equal(resolveInitialLanguage('hi'), 'hi');
  assert.equal(resolveInitialLanguage('invalid'), 'en');
  assert.equal(resolveInitialLanguage(null), 'en');
  assert.equal(resolveInitialLanguage(undefined), 'en');
});

test('liveClock formats localized Punjabi and Hindi date and weekday strings', () => {
  const decDate = new Date(2026, 11, 4, 10, 30, 0);
  assert.equal(formatLocalDateLine(decDate, 'pa'), '04 ਦਸੰਬਰ 2026');
  assert.equal(formatLocalDayLine(decDate, 'pa'), 'ਸ਼ੁੱਕਰਵਾਰ');
  assert.equal(formatLocalDateLine(decDate, 'hi'), '04 दिसंबर 2026');
  assert.equal(formatLocalDayLine(decDate, 'hi'), 'शुक्रवार');

  const janDate = new Date(2026, 0, 25, 15, 0, 0);
  assert.equal(formatLocalDateLine(janDate, 'pa'), '25 ਜਨਵਰੀ 2026');
  assert.equal(formatLocalDayLine(janDate, 'pa'), 'ਐਤਵਾਰ');
  assert.equal(formatLocalDateLine(janDate, 'hi'), '25 जनवरी 2026');
  assert.equal(formatLocalDayLine(janDate, 'hi'), 'रविवार');
});

test('All languages provide complete translated datasets with zero prohibited terms', () => {
  const languages: Language[] = ['en', 'pa', 'hi'];

  for (const lang of languages) {
    const ui = UI_TRANSLATIONS[lang];
    const services = getLocalizedServices(lang);
    const whyChooseUs = getLocalizedWhyChooseUs(lang);
    const coreValues = getLocalizedCoreValues(lang);
    const team = getLocalizedTeamMembers(lang);
    const projects = getLocalizedShowcaseProjects(lang);
    const testimonials = getLocalizedTestimonials(lang);
    const faqs = getLocalizedFaqs(lang);
    const locations = getLocalizedLocations(lang);

    assert.equal(services.length, 5);
    assert.equal(whyChooseUs.length, 4);
    assert.equal(coreValues.length, 4);
    assert.equal(team.length, 4);
    assert.equal(projects.length, 8);
    assert.equal(testimonials.length, 6);
    assert.equal(faqs.length, 7);
    assert.equal(locations.length, 2);

    assert.ok(getLocalizedPhoneLabel('primary', lang).length > 0);
    assert.ok(getLocalizedPhoneLabel('support', lang).length > 0);

    // Localized validation uses language-specific messages when provided
    const errors = validateWhatsAppInquiry(
      { fullName: '', service: '', message: 'x' },
      ui.contact.validationErrors
    );
    assert.equal(errors.fullName, ui.contact.validationErrors.fullName);
    assert.equal(errors.service, ui.contact.validationErrors.service);
    assert.equal(errors.message, ui.contact.validationErrors.message);

    const serialized = JSON.stringify({
      ui,
      services,
      whyChooseUs,
      coreValues,
      team,
      projects,
      testimonials,
      faqs,
      locations,
    });
    assert.equal(/\bcsc\b/i.test(serialized), false);
    assert.equal(/common service cent/i.test(serialized), false);
    assert.equal(/all[- ]?time support/i.test(serialized), false);
    assert.equal(/non-financial/i.test(serialized), false);
    assert.equal(
      /finance and banking|finance or banking|banking and financial/i.test(serialized),
      false
    );
  }
});

test('auth helpers validate email/password, derive initials/names, parse storage safely, and gate reminders', () => {
  assert.equal(deriveDisplayNameFromEmail('rohan.sharma@gmail.com'), 'Rohan');
  assert.equal(deriveDisplayNameFromEmail('satish_jarial@oddhours.in'), 'Satish');
  assert.equal(deriveInitialFromEmail('rohan.sharma@gmail.com'), 'R');
  assert.equal(deriveInitialFromEmail('  ananya@example.com'), 'A');

  const emptyErrors = validateAuthCredentials({ email: '', password: '' });
  assert.equal(hasAuthValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.password);

  const invalidErrors = validateAuthCredentials({
    email: 'not-an-email',
    password: '123',
  });
  assert.equal(hasAuthValidationErrors(invalidErrors), true);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.password);

  const validErrors = validateAuthCredentials({
    email: 'client@oddhourssolutions.in',
    password: 'secret123',
  });
  assert.equal(hasAuthValidationErrors(validErrors), false);

  const missingUsernameErrors = validateAuthCredentials(
    { username: ' ', email: 'client@oddhourssolutions.in', password: 'secret123' },
    undefined,
    'signup'
  );
  assert.equal(hasAuthValidationErrors(missingUsernameErrors), true);
  assert.ok(missingUsernameErrors.username);

  const validSignupErrors = validateAuthCredentials(
    { username: 'Rohan Sharma', email: 'client@oddhourssolutions.in', password: 'secret123' },
    undefined,
    'signup'
  );
  assert.equal(hasAuthValidationErrors(validSignupErrors), false);

  const created = createAuthUser(
    '  Client.One@Example.COM ',
    'signup',
    new Date('2026-12-05T10:00:00.000Z')
  );
  assert.equal(created.email, 'client.one@example.com');
  assert.equal(created.displayName, 'Client');
  assert.equal(created.initial, 'C');
  assert.equal(created.mode, 'signup');

  const parsed = parseStoredAuthUser(JSON.stringify(created));
  assert.deepEqual(parsed, created);
  assert.equal(parseStoredAuthUser(null), null);
  assert.equal(parseStoredAuthUser('{broken-json'), null);
  assert.equal(parseStoredAuthUser(JSON.stringify({ email: 'bad' })), null);

  assert.equal(shouldShowSignInReminder(null, null), true);
  assert.equal(shouldShowSignInReminder(null, '1'), false);
  assert.equal(shouldShowSignInReminder(created, null), false);
  assert.equal(REMINDER_DELAY_MS, 10000);
});

test('Reviews & FAQ label is used consistently across navigation and page heading', () => {
  const navEntry = NAV_ITEMS.find((item) => item.id === 'testimonials');
  assert.equal(navEntry?.label, 'Reviews & FAQ');
  assert.equal(UI_TRANSLATIONS.en.navbar.links.testimonials, 'Reviews & FAQ');
  assert.equal(UI_TRANSLATIONS.en.testimonials.heading, 'Reviews & FAQ');
  assert.equal(/testimonials\s*&\s*faq/i.test(JSON.stringify(UI_TRANSLATIONS)), false);
});




