import { motion } from 'motion/react';
import { AlertCircle, Check, Sparkles, XCircle } from 'lucide-react';
import { AttendanceStatus, CourseOption } from '../config/appConfig';
import StageShell from './StageShell';

interface RSVPSelectionProps {
  studentName: string;
  course: CourseOption | null;
  attendanceStatus: AttendanceStatus | null;
  onSelectAttendance: (status: AttendanceStatus) => void;
  onConfirm: () => void;
  onBack: () => void;
  isSubmitting: boolean;
  submitError: string | null;
  onClickSound?: () => void;
}

const OPTIONS: Array<{
  value: AttendanceStatus;
  title: string;
  subtext: string;
}> = [
  {
    value: 'Coming',
    title: 'COUNT ME IN!',
    subtext: "I'll be there to celebrate.",
  },
  {
    value: 'Not Coming',
    title: "CAN'T MAKE IT",
    subtext: "I'll miss the celebration.",
  },
];

export default function RSVPSelection({
  studentName,
  course,
  attendanceStatus,
  onSelectAttendance,
  onConfirm,
  onBack,
  isSubmitting,
  submitError,
  onClickSound,
}: RSVPSelectionProps) {
  return (
    <StageShell stepNumber={4} stepLabel="RSVP Confirmation" onBack={onBack}>
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-[#D9AD61]">
          THE MOMENT OF TRUTH
        </p>

        <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-[#FFF2DC] text-balance leading-[1.12]">
          Will you be joining us?
        </h2>

        <p className="mt-3 text-sm sm:text-base text-[#FFF2DC]/75">
          {studentName} · {course}
        </p>

        <div
          role="radiogroup"
          aria-label="Attendance choice"
          className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-left"
        >
          {OPTIONS.map((option) => {
            const isSelected = attendanceStatus === option.value;
            const isComing = option.value === 'Coming';

            return (
              <motion.button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={isSubmitting}
                onClick={() => {
                  onSelectAttendance(option.value);
                  onClickSound?.();
                }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.18 }}
                className={`relative flex min-h-[144px] w-full flex-col justify-between rounded-2xl border p-6 transition-all duration-200 disabled:opacity-60 ${
                  isSelected
                    ? isComing
                      ? 'border-[#F4C875] bg-gradient-to-br from-[#310507] via-[#260407] to-[#1A0306] shadow-[0_0_38px_rgba(244,200,117,0.25)]'
                      : 'border-[#D9AD61]/75 bg-[#22070A] shadow-[0_0_24px_rgba(217,173,97,0.12)]'
                    : 'border-[#D9AD61]/22 bg-[#090606]/55 hover:border-[#D9AD61]/55 hover:bg-[#310507]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      isSelected
                        ? 'border-[#F4C875]/75 bg-[#F4C875]/15 text-[#F4C875]'
                        : 'border-[#D9AD61]/25 bg-[#1A0306]/70 text-[#D9AD61]/80'
                    }`}
                  >
                    {isComing ? (
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>

                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all ${
                      isSelected
                        ? 'border-[#F4C875] bg-[#F4C875] text-[#1A0306]'
                        : 'border-[#D9AD61]/30 text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                </div>

                <div className="mt-5">
                  <h3
                    className={`text-xl sm:text-2xl font-bold tracking-wide ${
                      isSelected ? 'text-[#F4C875]' : 'text-[#FFF2DC]'
                    }`}
                  >
                    {option.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#FFF2DC]/75">{option.subtext}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {submitError && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 rounded-2xl border border-rose-400/45 bg-rose-950/45 px-5 py-4 text-left text-sm text-rose-200"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" aria-hidden="true" />
              <div>
                <p className="font-semibold text-rose-100">Unable to confirm right now</p>
                <p className="mt-1 leading-relaxed text-rose-200/90">{submitError}</p>
              </div>
            </div>
          </motion.div>
        )}

        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            type="button"
            onClick={onConfirm}
            disabled={!attendanceStatus || isSubmitting}
            className="inline-flex w-full sm:w-auto min-h-[54px] min-w-[240px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D9AD61] via-[#F4C875] to-[#D9AD61] px-9 py-4 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#1A0306] shadow-[0_14px_38px_rgba(217,173,97,0.3)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:scale-100 whitespace-nowrap"
          >
            <span>
              {submitError ? 'RETRY CONFIRMATION' : 'CONFIRM MY RESPONSE'}
            </span>
          </button>
        </div>
      </div>
    </StageShell>
  );
}
