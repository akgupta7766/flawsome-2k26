import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { EVENT_CONFIG } from '../config/appConfig';

interface StageShellProps {
  stepNumber: number;
  totalSteps?: number;
  stepLabel: string;
  onBack?: () => void;
  children: ReactNode;
}

export default function StageShell({
  stepNumber,
  totalSteps = 4,
  stepLabel,
  onBack,
  children,
}: StageShellProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 flex min-h-dvh w-full flex-col justify-between px-4 pt-16 pb-8 sm:px-8 sm:pt-20 sm:pb-12"
    >
      {/* Top quiet theatrical progress bar */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 py-2 text-xs sm:text-sm font-medium text-[#FFF2DC]/75 transition-colors hover:text-[#F4C875] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>
        ) : (
          <div className="min-h-[44px]" />
        )}

        <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#D9AD61]/85 tabular-nums">
          <span className="hidden sm:inline">{stepLabel}</span>
          <span aria-hidden="true" className="hidden sm:inline text-[#D9AD61]/40">
            ·
          </span>
          <span>
            {String(stepNumber).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Main centered theatrical stage */}
      <div className="mx-auto my-auto flex w-full max-w-4xl flex-col items-center py-6 sm:py-10">
        {/* Progress hairline */}
        <div
          className="mb-8 sm:mb-10 h-px w-full max-w-md bg-[#D9AD61]/20 overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scaleX: (stepNumber - 1) / totalSteps }}
            animate={{ scaleX: stepNumber / totalSteps }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="h-full w-full bg-gradient-to-r from-[#D9AD61] to-[#F4C875]"
          />
        </div>

        <div className="w-full rounded-3xl border border-[#D9AD61]/22 bg-[#1A0306]/80 backdrop-blur-md px-5 py-8 sm:px-12 sm:py-12 shadow-[0_30px_80px_rgba(9,6,6,0.8)]">
          {children}
        </div>
      </div>

      {/* Subtle spoiler-free footer line */}
      <footer className="mx-auto w-full max-w-4xl text-center text-xs tracking-wider text-[#FFF2DC]/50">
        {EVENT_CONFIG.eventName} · Exclusive Invitation
      </footer>
    </motion.section>
  );
}
