import { motion } from 'motion/react';
import { EVENT_CONFIG } from '../config/appConfig';

interface LoadingScreenProps {
  studentName: string;
}

export default function LoadingScreen({ studentName }: LoadingScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      aria-live="polite"
      className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-center px-6 py-12 text-center"
    >
      <div className="relative flex flex-col items-center max-w-md">
        <div className="relative mb-8 flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-[#D9AD61]/25" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#F4C875] border-r-[#D9AD61]/60"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
            className="h-14 w-14 rounded-full border border-transparent border-b-[#F4C875]/80 border-l-[#FFF2DC]/40"
          />
          <span className="font-serif-display text-lg font-semibold tracking-widest text-[#F4C875]">
            2K26
          </span>
        </div>

        <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#D9AD61]">
          Recording Your Invitation
        </p>

        <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#FFF2DC] text-balance">
          Preparing your premiere pass{studentName ? `, ${studentName.split(' ')[0]}` : ''}
        </h2>

        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#FFF2DC]/70">
          Confirming your RSVP for {EVENT_CONFIG.eventName}. Please wait a moment without refreshing.
        </p>
      </div>
    </motion.section>
  );
}
