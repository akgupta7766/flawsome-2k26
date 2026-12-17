import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Maximize2, Minimize2, X, ZoomIn } from 'lucide-react';
import { EVENT_CONFIG } from '../config/appConfig';
import { RsvpConfirmation } from '../services/rsvpService';

interface PosterRevealProps {
  confirmation: RsvpConfirmation | null;
  onContinue: () => void;
  onRevealSound?: () => void;
  onClickSound?: () => void;
}

const posterModules = import.meta.glob(
  '../assets/event-poster.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}',
  {
    eager: true,
    import: 'default',
  }
) as Record<string, string>;

const ORIGINAL_POSTER_URL =
  Object.values(posterModules)[0] || '/assets/aistudio/poster_8313b52e.PNG';

export default function PosterReveal({
  confirmation,
  onContinue,
  onRevealSound,
  onClickSound,
}: PosterRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const [curtainsOpened, setCurtainsOpened] = useState(Boolean(prefersReducedMotion));
  const [posterLoadFailed, setPosterLoadFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenNotice, setFullscreenNotice] = useState<string | null>(null);
  const posterStageRef = useRef<HTMLDivElement | null>(null);
  const onRevealSoundRef = useRef(onRevealSound);
  onRevealSoundRef.current = onRevealSound;

  const hasPoster = Boolean(ORIGINAL_POSTER_URL) && !posterLoadFailed;

  useEffect(() => {
    if (prefersReducedMotion) {
      setCurtainsOpened(true);
      onRevealSoundRef.current?.();
      return;
    }
    const timer = window.setTimeout(() => {
      setCurtainsOpened(true);
      onRevealSoundRef.current?.();
    }, 550);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleToggleFullscreen = async () => {
    onClickSound?.();
    setFullscreenNotice(null);
    const target = posterStageRef.current;
    if (!target) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }

      const requestFs =
        target.requestFullscreen ||
        (target as unknown as { webkitRequestFullscreen?: () => Promise<void> })
          .webkitRequestFullscreen;

      if (typeof requestFs === 'function') {
        await requestFs.call(target);
      } else {
        setLightboxOpen(true);
      }
    } catch {
      // Gracefully fall back to full-viewport lightbox if Fullscreen API is blocked or unsupported
      setLightboxOpen(true);
      setFullscreenNotice('Opened full-viewport theatre view.');
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65 }}
      className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-between overflow-hidden bg-[#090606] px-4 pt-16 pb-8 sm:px-8 sm:pt-20 sm:pb-12"
    >
      {/* Emergent warm golden spotlight */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="stage-spotlight pointer-events-none absolute inset-0 z-0"
      />

      {/* Theatrical Curtains that part to reveal the poster */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={{ x: curtainsOpened ? '-106%' : '0%' }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="velvet-curtain-left will-change-transform pointer-events-none fixed inset-y-0 left-0 z-30 w-[52%]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={{ x: curtainsOpened ? '106%' : '0%' }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="velvet-curtain-right will-change-transform pointer-events-none fixed inset-y-0 right-0 z-30 w-[52%]"
      />

      {/* Header Announcement */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: prefersReducedMotion ? 0 : 0.9, duration: 0.7 }}
        className="relative z-20 mx-auto max-w-3xl text-center"
      >
        <p className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] sm:tracking-[0.3em] uppercase text-[#F4C875]">
          RSVP CONFIRMED · OFFICIAL PREMIERE REVEAL
        </p>
        {/* <h2 className="mt-2 text-2xl sm:text-5xl font-semibold tracking-tight text-[#FFF2DC] text-balance">
          {EVENT_CONFIG.eventName} Official Poster
        </h2> */}
        {confirmation && (
          <p className="mt-1.5 text-xs sm:text-sm text-[#FFF2DC]/70 tabular-nums">
            Pass {confirmation.registrationId} · {confirmation.studentName} ·{' '}
            {confirmation.attendanceStatus}
          </p>
        )}
      </motion.div>

      {/* Center Poster Stage */}
      <motion.div
        ref={posterStageRef}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: prefersReducedMotion ? 0 : 1.05,
          duration: 0.95,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`relative z-20 my-4 sm:my-6 flex w-full max-w-4xl flex-col items-center justify-center ${
          isFullscreen ? 'h-dvh max-w-none bg-[#090606] p-4 sm:p-8' : ''
        }`}
      >
        {hasPoster ? (
          <div className="relative flex flex-col items-center">
            <button
              type="button"
              onClick={() => {
                onClickSound?.();
                if (isFullscreen) {
                  handleToggleFullscreen();
                } else {
                  setLightboxOpen(true);
                }
              }}
              aria-label="Enlarge official Aaghaz E Safar 2K26 event poster"
              className="group relative overflow-hidden rounded-2xl border border-[#D9AD61]/45 bg-[#090606] p-1.5 sm:p-2 poster-aura transition-transform duration-300 hover:scale-[1.01] focus-visible:outline-none"
            >
              <img
                src={ORIGINAL_POSTER_URL}
                alt={`${EVENT_CONFIG.eventName} Official Freshers Party Poster`}
                referrerPolicy="no-referrer"
                onError={() => setPosterLoadFailed(true)}
                className={`block w-auto h-auto max-w-full object-contain rounded-xl ${
                  isFullscreen ? 'max-h-[82dvh]' : 'max-h-[50dvh] sm:max-h-[62dvh]'
                }`}
              />
              <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#090606]/80 px-3 py-1.5 text-[11px] font-medium text-[#F4C875] border border-[#D9AD61]/35 backdrop-blur-sm opacity-90 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tap to enlarge</span>
              </span>
            </button>
          </div>
        ) : (
          <div className="w-full max-w-md rounded-2xl border border-[#D9AD61]/40 bg-gradient-to-b from-[#310507]/90 via-[#1A0306] to-[#090606] p-8 sm:p-10 text-center poster-aura">
            <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D9AD61]">
              {EVENT_CONFIG.organizedBy}
            </p>
            <h3 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight text-[#F4C875]">
              {EVENT_CONFIG.eventName}
            </h3>
            <p className="mt-2 font-serif-display italic text-lg text-[#FFF2DC]/90">
              “{EVENT_CONFIG.theme}”
            </p>
            <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-[#D9AD61]/50 to-transparent" />
            <p className="text-sm text-[#FFF2DC]/85">
              {EVENT_CONFIG.date} · {EVENT_CONFIG.time}
            </p>
            <p className="mt-1 text-sm text-[#FFF2DC]/75">{EVENT_CONFIG.venue}</p>
            <p className="mt-6 text-xs leading-relaxed text-[#D9AD61]/80">
              Original poster slot ready. Place your official poster file at{' '}
              <code className="text-[#F4C875]">src/assets/event-poster.png</code> to
              display it here without cropping or distortion.
            </p>
          </div>
        )}

        {/* Explicit Fullscreen + Action Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {hasPoster && (
            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#D9AD61]/45 bg-[#1A0306]/85 px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F4C875] transition-colors hover:border-[#F4C875] hover:bg-[#310507] whitespace-nowrap"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-4 w-4" aria-hidden="true" />
                  <span>Exit Fullscreen</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  <span>View Fullscreen</span>
                </>
              )}
            </button>
          )}

          {!isFullscreen && (
            <button
              type="button"
              onClick={onContinue}
              className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D9AD61] via-[#F4C875] to-[#D9AD61] px-7 py-3 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#1A0306] shadow-[0_12px_34px_rgba(217,173,97,0.3)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
            >
              <span>CONTINUE TO FINALE</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {fullscreenNotice && (
          <p className="mt-2 text-xs text-[#D9AD61]/80">{fullscreenNotice}</p>
        )}
      </motion.div>

      <footer className="relative z-20 text-center text-xs text-[#FFF2DC]/55">
        {EVENT_CONFIG.date} · {EVENT_CONFIG.time} · {EVENT_CONFIG.venue}
      </footer>

      {/* Large Mobile & Desktop Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && hasPoster && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Full-size event poster view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090606]/95 p-4 sm:p-8 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close enlarged poster"
              className="fixed top-4 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#D9AD61]/45 bg-[#1A0306] text-[#FFF2DC] transition-colors hover:border-[#F4C875] hover:text-[#F4C875]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              src={ORIGINAL_POSTER_URL}
              alt={`${EVENT_CONFIG.eventName} Official Freshers Party Poster`}
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90dvh] max-w-full w-auto h-auto object-contain rounded-xl shadow-[0_0_80px_rgba(217,173,97,0.25)]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
