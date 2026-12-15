import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, KeyRound } from 'lucide-react';
import { isValidInvitationCode, normalizeInvitationCode } from '../config/appConfig';
import StageShell from './StageShell';

interface CodeVerificationProps {
  invitationCode: string;
  onChangeCode: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
  onUnlockSound?: () => void;
  onErrorSound?: () => void;
}

export default function CodeVerification({
  invitationCode,
  onChangeCode,
  onNext,
  onBack,
  onUnlockSound,
  onErrorSound,
}: CodeVerificationProps) {
  const [error, setError] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = normalizeInvitationCode(invitationCode);
    if (!cleaned) {
      setError('Please enter your invitation code to unlock the RSVP.');
      setShakeKey((k) => k + 1);
      onErrorSound?.();
      return;
    }

    if (!isValidInvitationCode(cleaned)) {
      setError('That invitation key does not match our guest list. Please check your invite and try again.');
      setShakeKey((k) => k + 1);
      onErrorSound?.();
      return;
    }

    onChangeCode(cleaned);
    setError(null);
    onUnlockSound?.();
    onNext();
  };

  return (
    <StageShell stepNumber={3} stepLabel="Invitation Key" onBack={onBack}>
      <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-xl text-center">
        <div
          className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#D9AD61]/35 bg-[#310507]/60 text-[#F4C875]"
          aria-hidden="true"
        >
          <KeyRound className="h-5 w-5" />
        </div>

        <p className="text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-[#D9AD61]">
          A LITTLE SECRET AWAITS...
        </p>

        <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-[#FFF2DC] text-balance leading-[1.12]">
          Every special invitation has a key.
        </h2>

        <p className="mt-3 text-sm sm:text-base text-[#FFF2DC]/70">
          Enter your private invitation key to unlock your RSVP.
        </p>

        <motion.div
          key={shakeKey}
          animate={error ? { x: [0, -7, 7, -5, 5, 0] } : { x: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-8 sm:mt-10 text-left"
        >
          <label
            htmlFor="invitation-code-input"
            className="block text-xs font-medium tracking-[0.18em] uppercase text-[#D9AD61]/90 mb-2.5"
          >
            Invitation Code
          </label>

          <input
            id="invitation-code-input"
            name="invitationCode"
            type="text"
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            autoFocus
            maxLength={24}
            value={invitationCode}
            onChange={(e) => {
              onChangeCode(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Enter your invitation code"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'code-error-msg' : undefined}
            className={`w-full min-h-[54px] rounded-2xl border bg-[#090606]/70 px-5 py-3.5 text-center text-lg sm:text-xl font-semibold tracking-[0.22em] uppercase text-[#F4C875] placeholder:font-normal placeholder:tracking-normal placeholder:normal-case placeholder:text-[#FFF2DC]/35 transition-colors duration-200 focus:outline-none ${
              error
                ? 'border-rose-400/80 focus:border-rose-300'
                : 'border-[#D9AD61]/30 focus:border-[#F4C875]'
            }`}
          />

          {error && (
            <motion.p
              id="code-error-msg"
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 flex items-center justify-center gap-2 text-sm text-rose-300 text-center"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </motion.p>
          )}
        </motion.div>

        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            type="submit"
            className="inline-flex w-full sm:w-auto min-h-[52px] min-w-[210px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D9AD61] via-[#F4C875] to-[#D9AD61] px-8 py-3.5 text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#1A0306] shadow-[0_12px_34px_rgba(217,173,97,0.28)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
          >
            <span>UNLOCK INVITATION</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </StageShell>
  );
}
