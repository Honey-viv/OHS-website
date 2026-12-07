/**
 * ============================================================================
 * ODD HOURS SOLUTIONS (OHS) — CENTRALIZED SITE CONFIGURATION
 * ============================================================================
 * Update your brand assets, contact details, office locations, and GIF paths
 * right here. Every page reads from this single source of truth.
 */

export const SITE_CONFIG = {
  companyName: 'Odd Hours Solutions',
  shortName: 'OHS',
  domain: 'https://oddhourssolutions.in',
  domainDisplay: 'oddhourssolutions.in',
  ownerName: 'Mr. Satish Jarial',
  ownerTitle: 'Founder & Owner',
  tagline: 'COMMITMENT WITH EXCELLENCE',
  supportBadge: '24×07×365',
  supportMotif: '24×07×365',

  // --------------------------------------------------------------------------
  // 1. BRAND LOGOS
  // Replace with 'assets/logo-light.png' and 'assets/logo-dark.png' when ready.
  // Currently linked to your uploaded OHS logo asset.
  // --------------------------------------------------------------------------
  logos: {
    light: '/assets/aistudio/OHS_logo_297c3ed6.jfif', // Drop assets/logo-light.png into /public/assets/
    dark: '/assets/aistudio/OHS_logo_297c3ed6.jfif',  // Drop assets/logo-dark.png into /public/assets/
    fallbackText: 'OHS | Odd Hours Solutions',
  },

  // --------------------------------------------------------------------------
  // 2. SERVICE GIF MEDIA FILES
  // Drop your animated .gif files into /public/assets/gifs/ and switch
  // `useExternalGifs` to `true`. Until then, bespoke animated brand SVG
  // illustrations render automatically with zero broken links.
  // --------------------------------------------------------------------------
  useExternalGifs: false,

  // --------------------------------------------------------------------------
  // 3. TEAM & FOUNDER PHOTOS
  // Linked directly to your uploaded portrait photos.
  // Clean brand-colored initials avatars render automatically if any fail to load.
  // --------------------------------------------------------------------------
  founderPhotoUrl: '/assets/aistudio/image_81b221b6.png',

  // --------------------------------------------------------------------------
  // 4. CONTACT DETAILS (LIVE NUMBERS & EMAIL)
  // --------------------------------------------------------------------------
  contact: {
    phones: [
      {
        id: 'primary',
        label: 'Owner & Support Desk',
        display: '+91 98103 43222',
        digits: '919810343222',
        telHref: 'tel:+919810343222',
        whatsappHref:
          'https://wa.me/919810343222?text=Hello%20Odd%20Hours%20Solutions%2C%20I%20would%20like%20to%20inquire%20about%20a%20service.',
      },
      {
        id: 'support',
        label: 'Customer Support Desk',
        display: '+91 97176 27935',
        digits: '919717627935',
        telHref: 'tel:+919717627935',
        whatsappHref:
          'https://wa.me/919717627935?text=Hello%20Odd%20Hours%20Solutions%2C%20I%20would%20like%20to%20inquire%20about%20a%20service.',
      },
    ] as const,
    phoneDisplay: '+91 98103 43222 / +91 97176 27935',
    phoneHref: 'tel:+919810343222',
    whatsappNumber: '+91 98103 43222',
    whatsappHref:
      'https://wa.me/919810343222?text=Hello%20Odd%20Hours%20Solutions%2C%20I%20would%20like%20to%20inquire%20about%20a%20service.',
    emailDisplay: 'oddhourssolutions@gmail.com',
    emailHref: 'mailto:oddhourssolutions@gmail.com',
    addressDisplay:
      'H.No. 829, Sector 23A, Near ITM College, Gurugram, Haryana',
    operatingHoursDisplay: '24×07×365',
  },

  // --------------------------------------------------------------------------
  // 5. OFFICE LOCATIONS & GOOGLE MAPS EMBEDS
  // --------------------------------------------------------------------------
  locations: [
    {
      id: 'gurugram',
      tabLabel: 'Head Office — Gurugram',
      name: 'Head Office (Gurugram)',
      badge: 'Primary',
      address: 'H.No. 829, Sector 23A, Near ITM College, Gurugram, Haryana',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=H.No+829,+Sector+23A,+near+ITM+College,+Gurugram,+Haryana&t=&z=16&ie=UTF8&iwloc=&output=embed',
      mapTitle: 'Odd Hours Solutions - Head Office (Gurugram)',
      directionsUrl:
        'https://www.google.com/maps/search/?api=1&query=H.No+829,+Sector+23A,+near+ITM+College,+Gurugram,+Haryana',
    },
    {
      id: 'himachal',
      tabLabel: 'Branch — Himachal Pradesh',
      name: 'Branch Office (Himachal Pradesh)',
      badge: 'Branch',
      address:
        'Mohalla Shewaali, Village Nangal Jarialan, Tehsil Ghanari, District Una, Himachal Pradesh, Pincode 177212',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=31.721861,75.992167&t=&z=15&ie=UTF8&iwloc=&output=embed',
      mapTitle: 'Odd Hours Solutions - Himachal Pradesh Location',
      directionsUrl: 'https://www.google.com/maps?q=31.721861,75.992167',
    },
  ] as const,
} as const;

export function isConfiguredUrl(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.length > 0 &&
    !trimmed.startsWith('[') &&
    (trimmed.startsWith('https://') || trimmed.startsWith('http://'))
  );
}
