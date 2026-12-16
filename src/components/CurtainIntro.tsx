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
    const delay = prefersReducedMotion ? 160 : 1250;
    window.setTimeout(() => {
      onReveal();
    }, delay);
  };

  return (
    <section className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#120204] px-4 py-14 sm:px-8 sm:py-16">
      {/* Ambient central golden spotlight */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isOpening ? 1 : 0.85,
          scale: isOpening ? 1.14 : 1,
        }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="stage-spotlight pointer-events-none absolute inset-0 z-0 animate-spotlight-breathe"
      />

      {/* Subtle golden glow wash as the envelope opens */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpening ? 0.35 : 0 }}
        transition={{ delay: 0.3, duration: 0.9, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 z-10 bg-radial from-[#F4C875]/35 via-[#D9AD61]/10 to-transparent"
      />

      {/* 3D Luxury Envelope Stage */}
      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={
          isOpening
            ? { opacity: 0, y: -10, scale: 0.99 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{
          opacity: isOpening
            ? { delay: prefersReducedMotion ? 0 : 0.95, duration: 0.32 }
            : { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
          y: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
          scale: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
        }}
        style={{ perspective: 1400 }}
        className="relative z-20 mx-auto w-full max-w-[390px] sm:max-w-[560px] md:max-w-[640px]"
      >
        {/* Inner Ivory Invitation Card emerging from inside the envelope */}
        <motion.div
          aria-hidden="true"
          initial={{ y: 28, opacity: 0, scale: 0.94 }}
          animate={
            isOpening
              ? {
                  y: prefersReducedMotion ? 0 : -110,
                  opacity: 1,
                  scale: 1.02,
                }
              : { y: 28, opacity: 0, scale: 0.94 }
          }
          transition={{
            delay: prefersReducedMotion ? 0 : 0.38,
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="pointer-events-none absolute inset-x-4 sm:inset-x-8 top-4 z-10 rounded-2xl border border-[#D9AD61]/70 bg-gradient-to-b from-[#FFF2DC] via-[#F9E7C4] to-[#EBD09B] px-6 py-8 text-center shadow-[0_24px_60px_rgba(9,6,6,0.75)]"
        >
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#5E2A16]">
            A SECRET AWAITS
          </p>
          <p className="mt-2 font-serif-display text-2xl sm:text-3xl font-semibold text-[#310507]">
            A Grand Surprise
          </p>
          <p className="mt-1 font-serif-display italic text-sm sm:text-base text-[#5E2A16]/85">
            Step inside to unlock what&apos;s waiting for you
          </p>
        </motion.div>

        {/* Main Envelope Body */}
        <div className="envelope-body relative z-20 overflow-visible rounded-2xl border border-[#D9AD61]/45">
          {/* Diagonal luxury pocket fold seams */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full rounded-2xl opacity-55"
          >
            <line
              x1="0"
              y1="100"
              x2="42"
              y2="46"
              stroke="#D9AD61"
              strokeOpacity="0.22"
              strokeWidth="0.35"
            />
            <line
              x1="100"
              y1="100"
              x2="58"
              y2="46"
              stroke="#D9AD61"
              strokeOpacity="0.22"
              strokeWidth="0.35"
            />
          </svg>

          {/* Inner golden envelope lining exposed behind the opening flap */}
          <div
            aria-hidden="true"
            className="envelope-flap-inner pointer-events-none absolute inset-x-0 top-0 h-20 sm:h-28 rounded-t-2xl opacity-90"
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          />

          {/* Top 3D Triangular Envelope Flap */}
          <motion.div
            aria-hidden="true"
            initial={{ rotateX: 0 }}
            animate={
              isOpening
                ? { rotateX: prefersReducedMotion ? 0 : -176 }
                : { rotateX: 0 }
            }
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-20 sm:h-28"
          >
            <div
              className="envelope-flap-front h-full w-full rounded-t-2xl"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
            />
            {/* Fine gold foil seam along the flap V-edge */}
            <svg
              viewBox="0 0 100 50"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <polyline
                points="0,0 50,49.5 100,0"
                fill="none"
                stroke="#F4C875"
                strokeOpacity="0.55"
                strokeWidth="0.65"
              />
            </svg>
          </motion.div>

          {/* Embossed Gold Wax Seal at Flap Tip (clickable trigger) */}
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            aria-label="Break wax seal and open secret invitation envelope"
            initial={{ scale: 1, opacity: 1 }}
            animate={
              isOpening
                ? { scale: 0.8, opacity: 0, y: -14 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="wax-seal-crest absolute left-1/2 top-[56px] sm:top-[84px] z-40 flex h-14 w-14 sm:h-16 sm:w-16 -translate-x-1/2 items-center justify-center rounded-full border border-[#FFF2DC]/55 text-[#1A0306] cursor-pointer disabled:pointer-events-none"
          >
            <span className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#310507]/30 text-[#310507]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
              </svg>
            </span>
          </motion.button>

          {/* Mystery Welcome Message Printed on the Envelope Cover */}
          <motion.div
            animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="relative z-20 flex flex-col items-center px-5 pt-32 pb-8 sm:px-10 sm:pt-40 sm:pb-12 text-center"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-[0.34em] uppercase text-[#F4C875]">
              A SECRET INVITATION
            </p>

            <h1 className="mt-3 text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#FFF2DC] text-balance leading-[1.08]">
              Hey Juniors,{' '}
              <span className="block text-[#F4C875]">
                Something Special Awaits You
              </span>
            </h1>

            <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#FFF2DC]/85 text-balance">
              An unforgettable surprise is waiting behind this seal — open your invitation to discover what lies ahead.
            </p>

            {/* Primary CTA on Envelope Cover */}
            <div className="mt-7 sm:mt-9 w-full sm:w-auto flex justify-center">
              <button
                type="button"
                onClick={handleOpen}
                disabled={isOpening}
                className="group relative inline-flex max-w-full min-h-[52px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D9AD61] via-[#F4C875] to-[#D9AD61] px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#1A0306] shadow-[0_14px_40px_rgba(217,173,97,0.32)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_18px_48px_rgba(244,200,117,0.45)] active:scale-[0.98] disabled:pointer-events-none whitespace-nowrap"
              >
                <span>TAKE ME TO THE REVEAL</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Envelope Sender Signature */}
            <div className="mt-7 sm:mt-8 flex items-center justify-center gap-3 text-xs sm:text-sm text-[#D9AD61]/90">
              <span className="h-px w-6 sm:w-10 bg-[#D9AD61]/45" aria-hidden="true" />
              <span className="font-serif-display italic tracking-wide">
                Organized by{' '}
                <span className="not-italic font-semibold tracking-wider text-[#FFF2DC]">
                  {EVENT_CONFIG.organizedBy}
                </span>
              </span>
              <span className="h-px w-6 sm:w-10 bg-[#D9AD61]/45" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
