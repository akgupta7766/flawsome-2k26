import { useCallback, useState } from 'react';
import { AttendanceStatus, CourseOption } from '../config/appConfig';
import { RsvpConfirmation, submitRsvp } from '../services/rsvpService';

export type InvitationStage =
  | 'welcome'
  | 'name'
  | 'course'
  | 'code'
  | 'rsvp'
  | 'submitting'
  | 'poster'
  | 'celebration';

function createSubmissionToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `tok-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function useInvitationFlow() {
  const [stage, setStage] = useState<InvitationStage>('welcome');
  const [studentName, setStudentName] = useState('');
  const [course, setCourse] = useState<CourseOption | null>(null);
  const [invitationCode, setInvitationCode] = useState('');
  const [attendanceStatus, setAttendanceStatus] = useState<AttendanceStatus | null>(null);
  const [submissionToken, setSubmissionToken] = useState<string>(() =>
    createSubmissionToken()
  );
  const [confirmation, setConfirmation] = useState<RsvpConfirmation | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const goToStage = useCallback((nextStage: InvitationStage) => {
    setSubmitError(null);
    setStage(nextStage);
  }, []);

  const confirmRsvp = useCallback(async () => {
    if (isSubmitting) return;
    const cleanedName = studentName.replace(/\s+/g, ' ').trim();
    if (!cleanedName || !course || !invitationCode.trim() || !attendanceStatus) {
      setSubmitError('Please complete all invitation details before confirming.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setStage('submitting');

    try {
      const result = await submitRsvp({
        studentName: cleanedName,
        course,
        invitationCode,
        attendanceStatus,
        submissionToken,
      });
      setConfirmation(result);
      setStage('poster');
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to record your RSVP right now. Please try again.';
      setSubmitError(message);
      setStage('rsvp');
    } finally {
      setIsSubmitting(false);
    }
  }, [
    attendanceStatus,
    course,
    invitationCode,
    isSubmitting,
    studentName,
    submissionToken,
  ]);

  const replayExperience = useCallback(() => {
    setStudentName('');
    setCourse(null);
    setInvitationCode('');
    setAttendanceStatus(null);
    setConfirmation(null);
    setSubmitError(null);
    setIsSubmitting(false);
    setSubmissionToken(createSubmissionToken());
    setStage('welcome');
  }, []);

  return {
    stage,
    studentName,
    setStudentName,
    course,
    setCourse,
    invitationCode,
    setInvitationCode,
    attendanceStatus,
    setAttendanceStatus,
    confirmation,
    submitError,
    setSubmitError,
    isSubmitting,
    goToStage,
    confirmRsvp,
    replayExperience,
  };
}
