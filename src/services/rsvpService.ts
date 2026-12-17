import {
  AttendanceStatus,
  CourseOption,
  isValidInvitationCode,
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
}

function generatePassId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  const stamp = String(Date.now()).slice(-4);
  return `FSN26-${stamp}-${suffix}`;
}

export async function submitRsvp(payload: RsvpPayload): Promise<RsvpConfirmation> {
  const trimmedName = payload.studentName.replace(/\s+/g, ' ').trim();
  if (trimmedName.length < 2) {
    throw new Error('Please enter your full name before confirming.');
  }

  if (!isValidInvitationCode(payload.invitationCode)) {
    throw new Error('Invalid invitation code. Please verify your key and try again.');
  }

  await new Promise((resolve) => window.setTimeout(resolve, 1100));

  const now = new Date();
  const registrationDate = now.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const registrationTime = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return {
    success: true,
    registrationId: generatePassId(),
    studentName: trimmedName,
    course: payload.course,
    attendanceStatus: payload.attendanceStatus,
    registrationDate,
    registrationTime,
  };
}