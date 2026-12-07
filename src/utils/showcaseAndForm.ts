import type { ProjectCategory, ShowcaseProject } from '../data/siteData';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'School Projects',
  'Typing & Documentation',
  'Counselling & Support',
];

export function filterShowcaseProjects(
  projects: ShowcaseProject[],
  category: ProjectCategory
): ShowcaseProject[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export interface WhatsAppInquiryInput {
  fullName: string;
  service: string;
  message: string;
}

export interface WhatsAppInquiryErrors {
  fullName?: string;
  service?: string;
  message?: string;
}

export interface WhatsAppValidationMessages {
  fullName: string;
  service: string;
  message: string;
}

const DEFAULT_VALIDATION_MESSAGES: WhatsAppValidationMessages = {
  fullName: 'Please enter your name (at least 2 characters).',
  service: 'Please select the service you need.',
  message: 'Please enter a brief message (at least 5 characters).',
};

export function validateWhatsAppInquiry(
  input: WhatsAppInquiryInput,
  messages: WhatsAppValidationMessages = DEFAULT_VALIDATION_MESSAGES
): WhatsAppInquiryErrors {
  const errors: WhatsAppInquiryErrors = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = messages.fullName;
  }

  if (!input.service.trim()) {
    errors.service = messages.service;
  }

  if (input.message.trim().length < 5) {
    errors.message = messages.message;
  }

  return errors;
}

export function hasWhatsAppValidationErrors(
  errors: WhatsAppInquiryErrors
): boolean {
  return Object.keys(errors).length > 0;
}

export function buildWhatsAppInquiryUrl(
  phoneDigits: string,
  input: WhatsAppInquiryInput
): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const lines = [
    'Hello Odd Hours Solutions,',
    `Name: ${input.fullName.trim()}`,
    `Service: ${input.service.trim()}`,
    `Message: ${input.message.trim()}`,
  ];
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildServiceWhatsAppUrl(
  phoneDigits: string,
  serviceTitle: string
): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const text = `Hello Odd Hours Solutions, I would like to inquire about ${serviceTitle}.`;
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(text)}`;
}
