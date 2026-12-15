import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, Check, GraduationCap, HeartPulse } from 'lucide-react';
import { CourseOption, EVENT_CONFIG } from '../config/appConfig';
import StageShell from './StageShell';

interface CourseSelectionProps {
  selectedCourse: CourseOption | null;
  onSelectCourse: (course: CourseOption) => void;
  onNext: () => void;
  onBack: () => void;
  onClickSound?: () => void;
  onErrorSound?: () => void;
}

export default function CourseSelection({
  selectedCourse,
  onSelectCourse,
  onNext,
  onBack,
  onClickSound,
  onErrorSound,
}: CourseSelectionProps) {
  const [error, setError] = useState<string | null>(null);

  const handleContinue = () => {
    if (!selectedCourse) {
      setError('Please select either B.Sc Nursing or GNM to continue.');
      onErrorSound?.();
      return;
    }
    setError(null);
    onNext();
  };

  return (
    <StageShell stepNumber={2} stepLabel="Course Selection" onBack={onBack}>
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-[#D9AD61]">
          CHOOSE YOUR JOURNEY
        </p>

        <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-[#FFF2DC] text-balance leading-[1.12]">
          Which course are you representing?
        </h2>

        <p className="mt-3 text-sm sm:text-base text-[#FFF2DC]/70">
          Select the academic program you are representing.
        </p>

        <div
          role="radiogroup"
          aria-label="Eligible courses"
          className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-left"
        >
          {EVENT_CONFIG.courses.map((item, idx) => {
            const isSelected = selectedCourse === item.id;
            const Icon = idx === 0 ? GraduationCap : HeartPulse;

            return (
              <motion.button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  onSelectCourse(item.id);
                  onClickSound?.();
                  if (error) setError(null);
                }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.18 }}
                className={`group relative flex min-h-[156px] w-full flex-col justify-between rounded-2xl border p-6 transition-all duration-200 focus-visible:outline-none ${
                  isSelected
                    ? 'border-[#F4C875] bg-gradient-to-br from-[#310507]/95 via-[#240407] to-[#1A0306] shadow-[0_0_36px_rgba(244,200,117,0.22)]'
                    : 'border-[#D9AD61]/22 bg-[#090606]/55 hover:border-[#D9AD61]/55 hover:bg-[#310507]/45'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                      isSelected
                        ? 'border-[#F4C875]/70 bg-[#F4C875]/15 text-[#F4C875]'
                        : 'border-[#D9AD61]/25 bg-[#1A0306]/70 text-[#D9AD61]/85'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all ${
                      isSelected
                        ? 'border-[#F4C875] bg-[#F4C875] text-[#1A0306]'
                        : 'border-[#D9AD61]/30 bg-transparent text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                </div>

                <div className="mt-5">
                  <h3
                    className={`text-2xl sm:text-3xl font-semibold tracking-tight transition-colors ${
                      isSelected ? 'text-[#F4C875]' : 'text-[#FFF2DC]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-wider uppercase text-[#D9AD61]/80">
                    {item.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#FFF2DC]/70">
                    {item.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {error && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 inline-flex items-center gap-2 text-sm text-rose-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </motion.p>
        )}

        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex w-full sm:w-auto min-h-[52px] min-w-[210px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D9AD61] via-[#F4C875] to-[#D9AD61] px-8 py-3.5 text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#1A0306] shadow-[0_12px_34px_rgba(217,173,97,0.28)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
          >
            <span>CONTINUE</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </StageShell>
  );
}
