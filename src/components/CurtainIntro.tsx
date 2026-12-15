import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EVENT_CONFIG } from '../config/appConfig';

interface CurtainIntroProps {
  onStartCurtain?: () => void;
  onReveal: () => void;
}

export default function CurtainIntro({
  onStartCurtain,
  onReveal,
}: CurtainIntroProps) {
  const [isOpening, setIsOpening] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onStartCurtain?.();
    const delay = prefersReducedMotion ? 120 : 1050;
    window.setTimeout(() => {
      onReveal();
    }, delay);
  };

  return (
    <section className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#1A0306] px-4 py-12 sm:px-8">
      {/* Ambient central spotlight */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isOpening ? 1 : 0.85,
          scale: isOpening ? 1.15 : 1,
        }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="stage-spotlight pointer-events-none absolute inset-0 z-0 animate-spotlight-breathe"
      />

      {/* Left Velvet Curtain */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%', rotateY: 0 }}
        animate={
          isOpening
            ? { x: '-104%', rotateY: prefersReducedMotion ? 0 : 14 }
            : { x: '0%', rotateY: 0 }
        }
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center', perspective: 1200 }}
        className="velvet-curtain-left will-change-transform pointer-events-none absolute inset-y-0 left-0 z-20 w-[52%] sm:w-[51%]"
      />

      {/* Right Velvet Curtain */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%', rotateY: 0 }}
        animate={
          isOpening
            ? { x: '104%', rotateY: prefersReducedMotion ? 0 : -14 }
            : { x: '0%', rotateY: 0 }
        }
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'right center', perspective: 1200 }}
        className="velvet-curtain-right will-change-transform pointer-events-none absolute inset-y-0 right-0 z-20 w-[52%] sm:w-[51%]"
      />

      {/* Top Theatre Valance Drape */}
      <motion.div
        aria-hidden="true"
        initial={{ y: 0 }}
        animate={isOpening ? { y: '-18%' } : { y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="velvet-valance will-change-transform pointer-events-none absolute inset-x-0 top-0 z-30 h-12 sm:h-16 border-b border-[#D9AD61]/40"
      />

      {/* Golden flash transition wash as curtains part */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpening ? 0.28 : 0 }}
        transition={{ duration: 0.85, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 z-10 bg-radial from-[#F4C875]/35 via-[#D9AD61]/10 to-transparent"
      />

      {/* Center Invitation Card / Typography */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={
          isOpening
            ? { opacity: 0, scale: 0.97, y: -12 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-40 mx-auto flex w-full max-w-3xl flex-col items-center text-center px-3 sm:px-10 py-8 sm:py-14"
      >
        {/* Subtle ornamental divider above kicker */}
        <div className="mb-5 flex items-center gap-4 text-[#D9AD61]/80" aria-hidden="true">
          <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#D9AD61]/70" />
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z"
              fill="#F4C875"
            />
          </svg>
          <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#D9AD61]/70" />
        </div>

        <p className="text-xs sm:text-sm font-semibold tracking-[0.34em] uppercase text-[#F4C875]">
          YOU ARE INVITED
        </p>

        <h1 className="mt-4 text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#FFF2DC] text-balance leading-[1.06]">
          Welcome to{' '}
          <span className="block sm:inline text-[#F4C875]">
            {EVENT_CONFIG.eventName}
          </span>
        </h1>

        <p className="mt-4 font-serif-display italic text-lg sm:text-2xl text-[#D9AD61]">
          “{EVENT_CONFIG.theme}”
        </p>

        <p className="mt-5 max-w-xl text-sm sm:text-lg leading-relaxed text-[#FFF2DC]/85 text-balance">
          An evening of new beginnings, unforgettable memories, and beautiful connections.
        </p>

        {/* Primary Premiere CTA */}
        <div className="mt-9 sm:mt-11 w-full sm:w-auto flex justify-center">
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            className="group relative inline-flex max-w-full min-h-[52px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D9AD61] via-[#F4C875] to-[#D9AD61] px-6 sm:px-8 py-4 text-xs sm:text-sm font-bold tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#1A0306] shadow-[0_14px_40px_rgba(217,173,97,0.32)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_18px_48px_rgba(244,200,117,0.45)] active:scale-[0.98] disabled:pointer-events-none whitespace-nowrap"
          >
            <span>TAKE ME TO THE REVEAL</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
