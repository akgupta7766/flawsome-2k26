export type CourseOption = 'B.Sc Nursing' | 'GNM';
export type AttendanceStatus = 'Coming' | 'Not Coming';

export const EVENT_CONFIG = {
  eventName: 'FLAWSOME 2K26',
  eventType: 'Freshers Party',
  organizedBy: 'School of Nursing',
  theme: 'Healing with Heart, Shining like Stars',
  date: '21 December 2026',
  time: '10:00 AM – 2:00 PM',
  venue: 'Guru Hargobind Sahib Auditorium',
  courses: [
    {
      id: 'B.Sc Nursing' as CourseOption,
      title: 'B.Sc Nursing',
      subtitle: 'Bachelor of Science in Nursing',
      description: 'Four-year undergraduate nursing cohort stepping into the spotlight.',
    },
    {
      id: 'GNM' as CourseOption,
      title: 'GNM',
      subtitle: 'General Nursing and Midwifery',
      description: 'Dedicated diploma nursing cohort ready to celebrate new beginnings.',
    },
  ],
  acceptedCodes: ['FSN2026', 'FSN-2026'],
} as const;

/**
 * Google Apps Script Web App URL.
 * Configure via VITE_APPS_SCRIPT_URL in your .env / Vercel environment variables,
 * or replace the empty fallback below with your deployed Apps Script Web App URL.
 */
const FALLBACK_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxHclnOApCiMwPG0Ud7kYDn-PzLiBdFNrkki0Z5eUpe7DDAjWH9Jy5-ZMQPNo25cm0uXQ/exec';

export const APPS_SCRIPT_URL = (
  import.meta.env.VITE_APPS_SCRIPT_URL || FALLBACK_APPS_SCRIPT_URL
).trim();

export function isAppsScriptConfigured(): boolean {
  return (
    APPS_SCRIPT_URL.length > 0 &&
    APPS_SCRIPT_URL.startsWith('https://script.google.com/')
  );
}

export function normalizeInvitationCode(code: string): string {
  return code.trim().toUpperCase();
}

export function isValidInvitationCode(code: string): boolean {
  const normalized = normalizeInvitationCode(code);
  return (EVENT_CONFIG.acceptedCodes as readonly string[]).includes(normalized);
}
