import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { EVENT_CONFIG } from '../config/appConfig';
import { RsvpConfirmation } from '../services/rsvpService';

interface FinalCelebrationProps {
  studentName: string;
  confirmation: RsvpConfirmation | null;
  onReplay: () => void;
}

export default function FinalCelebration({
  studentName,
  confirmation,
  onReplay,
}: FinalCelebrationProps) {
  const displayName = confirmation?.studentName || studentName.trim() || 'Junior';
  const isNotComing = confirmation?.attendanceStatus === 'Not Coming';

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="relative z-20 flex min-h-dvh w-full items-center justify-center overflow-hidden px-4 py-16 sm:px-8"
    >
      {/* Warm golden aura */}
      <div
        aria-hidden="true"
        className="stage-spotlight pointer-events-none absolute inset-0 z-0 animate-spotlight-breathe"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-full max-w-3xl rounded-3xl border border-[#D9AD61]/30 bg-gradient-to-b from-[#310507]/85 via-[#1A0306]/92 to-[#090606]/95 px-6 py-10 sm:px-12 sm:py-14 text-center shadow-[0_32px_90px_rgba(9,6,6,0.9)] backdrop-blur-md"
      >
        <p className="text-xs sm:text-sm font-semibold tracking-[0.32em] uppercase text-[#D9AD61]">
          {EVENT_CONFIG.eventName} · {EVENT_CONFIG.eventType}
        </p>

        <h1 className="mt-4 text-4xl sm:text-6xl font-semibold tracking-tight text-[#F4C875] text-balance leading-[1.08]">
          WE CAN&apos;T WAIT TO SEE YOU!
        </h1>

        <p className="mt-3 font-serif-display text-2xl sm:text-3xl italic text-[#FFF2DC]">
          Welcome to the Aagaz E Safar!
        </p>

        <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#FFF2DC]/90 text-balance">
          {isNotComing
            ? `Dear ${displayName}, thank you for sharing your response — you will always be warmly remembered as part of the Aaghaz E Safar Family.`
            : `Dear ${displayName}, get ready for an unforgettable celebration.`}
        </p>

        {/* Confirmed Invitation Summary */}
        {confirmation && (
          <div className="mx-auto mt-8 max-w-lg border-y border-[#D9AD61]/25 py-5 text-xs sm:text-sm text-[#FFF2DC]/80">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 tabular-nums">
              <span className="font-semibold text-[#F4C875]">
                {confirmation.registrationId}
              </span>
              <span aria-hidden="true" className="text-[#D9AD61]/50">·</span>
              <span>{confirmation.course}</span>
              <span aria-hidden="true" className="text-[#D9AD61]/50">·</span>
              <span>{confirmation.attendanceStatus}</span>
            </div>
            <p className="mt-2 text-xs text-[#FFF2DC]/65">
              {EVENT_CONFIG.date} · {EVENT_CONFIG.time} · {EVENT_CONFIG.venue}
            </p>
          </div>
        )}

        <div className="mt-9 space-y-1">
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D9AD61]">
            WITH LOVE,
          </p>
          <p className="font-serif-display text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#FFF2DC]">
            SCHOOL OF NURSING ❤️
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#D9AD61]/45 bg-[#090606]/70 px-7 py-3 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#F4C875] transition-all duration-200 hover:border-[#F4C875] hover:bg-[#310507]/70 active:scale-[0.98] whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>REPLAY EXPERIENCE</span>
          </button>
        </div>
      </motion.div>
    </motion.section>
  );
}
