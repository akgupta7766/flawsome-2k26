import {
  APPS_SCRIPT_URL,
  AttendanceStatus,
  CourseOption,
  isAppsScriptConfigured,
  isValidInvitationCode,
  normalizeInvitationCode,
} from '../config/appConfig';

export interface RsvpPayload {
  studentName: string;
  course: CourseOption;
  invitationCode: string;
  attendanceStatus: AttendanceStatus;
  submissionToken: string;
}

export interface RsvpConfirmation {
  success: true;
  registrationId: string;
  studentName: string;
  course: CourseOption;
  attendanceStatus: AttendanceStatus;
  registrationDate: string;
  registrationTime: string;
  emailSent?: boolean;
}

interface AppsScriptErrorResponse {
  success: false;
  error?: string;
}

type AppsScriptResponse = RsvpConfirmation | AppsScriptErrorResponse;

export async function submitRsvp(payload: RsvpPayload): Promise<RsvpConfirmation> {
  const trimmedName = payload.studentName.replace(/\s+/g, ' ').trim();
  if (trimmedName.length < 2) {
    throw new Error('Please enter your full name before confirming.');
  }

  if (!isValidInvitationCode(payload.invitationCode)) {
    throw new Error('Invalid invitation code. Please verify your key and try again.');
  }

  if (!isAppsScriptConfigured()) {
    throw new Error(
      'The RSVP backend URL is not configured yet. Please set VITE_APPS_SCRIPT_URL to your deployed Google Apps Script Web App URL.'
    );
  }

  const requestBody = JSON.stringify({
    studentName: trimmedName,
    course: payload.course,
    invitationCode: normalizeInvitationCode(payload.invitationCode),
    attendanceStatus: payload.attendanceStatus,
    submissionToken: payload.submissionToken,
  });

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 20000);

  try {
    // Using text/plain avoids a CORS preflight OPTIONS request while still delivering
    // raw JSON to Google Apps Script's e.postData.contents.
    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: requestBody,
      redirect: 'follow',
      signal: controller.signal,
    });

    if (response.url && response.url.includes('accounts.google.com')) {
      throw new Error(
        'The Google Apps Script Web App requires sign-in. In Apps Script, set "Who has access" to "Anyone" (and "Execute as" to "Me"), then deploy a new version.'
      );
    }

    if (!response.ok) {
      throw new Error(
        `Server responded with status ${response.status}. Please try again.`
      );
    }

    const rawText = await response.text();
    let data: AppsScriptResponse;
    try {
      data = JSON.parse(rawText) as AppsScriptResponse;
    } catch {
      if (rawText.includes('ServiceLogin') || rawText.includes('accounts.google.com')) {
        throw new Error(
          'The Google Apps Script Web App requires sign-in. In Apps Script, set "Who has access" to "Anyone" (and "Execute as" to "Me"), then redeploy.'
        );
      }
      throw new Error(
        'Received an unexpected response from the registration server. Please check the Apps Script deployment permissions ("Who has access: Anyone").'
      );
    }

    if (!data.success) {
      throw new Error(
        data.error || 'Could not confirm your RSVP. Please verify your details and retry.'
      );
    }

    return data;
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error(
        'The registration request timed out. Please check your internet connection and try again.'
      );
    }
    if (err instanceof TypeError) {
      throw new Error(
        'Network error while reaching the RSVP server. Ensure your connection is active and the Apps Script URL is accessible.'
      );
    }
    throw err instanceof Error
      ? err
      : new Error('An unexpected error occurred while saving your RSVP.');
  } finally {
    window.clearTimeout(timeoutId);
  }
}
