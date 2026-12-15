import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowRight } from 'lucide-react';
import StageShell from './StageShell';

interface NameEntryProps {
  studentName: string;
  onChangeName: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
  onErrorSound?: () => void;
}

export default function NameEntry({
  studentName,
  onChangeName,
  onNext,
  onBack,
  onErrorSound,
}: NameEntryProps) {
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = studentName.replace(/\s+/g, ' ').trim();
    if (!cleaned) {
      setError('Please enter your full name so we can personalize your invitation.');
      onErrorSound?.();
      return;
    }
    if (cleaned.length < 2) {
      setError('Please enter at least 2 characters for your full name.');
      onErrorSound?.();
      return;
    }
    onChangeName(cleaned);
    setError(null);
    onNext();
  };

  return (
    <StageShell stepNumber={1} stepLabel="Personal Introduction" onBack={onBack}>
      <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-xl text-center">
        <p className="text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-[#D9AD61]">
          FIRST THINGS FIRST...
        </p>

        <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-[#FFF2DC] text-balance leading-[1.12]">
          What should we call you, Junior?
        </h2>

        <p className="mt-3 text-sm sm:text-base text-[#FFF2DC]/70">
          Your name will appear on your official premiere pass and closing keepsake.
        </p>

        <div className="mt-8 sm:mt-10 text-left">
          <label
            htmlFor="student-name-input"
            className="block text-xs font-medium tracking-[0.18em] uppercase text-[#D9AD61]/90 mb-2.5"
          >
            Student Name
          </label>

          <input
            id="student-name-input"
            name="studentName"
            type="text"
            autoComplete="name"
            autoFocus
            maxLength={100}
            value={studentName}
            onChange={(e) => {
              onChangeName(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Enter your full name"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'name-error-msg' : undefined}
            className={`w-full min-h-[54px] rounded-2xl border bg-[#090606]/70 px-5 py-3.5 text-base sm:text-lg text-[#FFF2DC] placeholder:text-[#FFF2DC]/35 transition-colors duration-200 focus:outline-none ${
              error
                ? 'border-rose-400/80 focus:border-rose-300'
                : 'border-[#D9AD61]/30 focus:border-[#F4C875]'
            }`}
          />

          {error && (
            <motion.p
              id="name-error-msg"
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 flex items-center gap-2 text-sm text-rose-300"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </motion.p>
          )}
        </div>

        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            type="submit"
            className="inline-flex w-full sm:w-auto min-h-[52px] min-w-[210px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D9AD61] via-[#F4C875] to-[#D9AD61] px-8 py-3.5 text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#1A0306] shadow-[0_12px_34px_rgba(217,173,97,0.28)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
          >
            <span>CONTINUE</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </StageShell>
  );
}
