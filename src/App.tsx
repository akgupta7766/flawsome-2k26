import { AnimatePresence } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import CodeVerification from './components/CodeVerification';
import CourseSelection from './components/CourseSelection';
import CurtainIntro from './components/CurtainIntro';
import FinalCelebration from './components/FinalCelebration';
import LoadingScreen from './components/LoadingScreen';
import NameEntry from './components/NameEntry';
import ParticleBackground from './components/ParticleBackground';
import PosterReveal from './components/PosterReveal';
import RSVPSelection from './components/RSVPSelection';
import { InvitationStage, useInvitationFlow } from './hooks/useInvitationFlow';
import { useSoundEffects } from './hooks/useSoundEffects';

export default function App() {
  const {
    stage,
    studentName,
    setStudentName,
    course,
    setCourse,
    invitationCode,
    setInvitationCode,
    attendanceStatus,
    setAttendanceStatus,
    confirmation,
    submitError,
    isSubmitting,
    goToStage,
    confirmRsvp,
    replayExperience,
  } = useInvitationFlow();

  const {
    isMuted,
    toggleMute,
    playClick,
    playEnvelopeOpen,
    playCurtainOpen,
    playPageTurn,
    playUnlock,
    playError,
    playPosterReveal,
    playCelebration,
  } = useSoundEffects();

  const particleIntensity =
    stage === 'celebration'
      ? 'celebration'
      : stage === 'welcome' || stage === 'poster'
      ? 'normal'
      : 'subtle';

  const navigateNext = (nextStage: InvitationStage) => {
    playPageTurn().catch(() => {});
    goToStage(nextStage);
  };

  const navigateBack = (prevStage: InvitationStage) => {
    playClick().catch(() => {});
    goToStage(prevStage);
  };

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#090606] text-[#FFF2DC]">
      {/* Deep burgundy ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-[#1A0306] via-[#0F0305] to-[#090606]"
      />

      {/* Adaptive golden dust particles */}
      <ParticleBackground intensity={particleIntensity} />

      {/* Accessible global sound effects mute / unmute control */}
      <div className="fixed top-4 right-4 z-50">
        <button
          type="button"
          onClick={() => {
            toggleMute().catch(() => {});
          }}
          aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
          aria-pressed={!isMuted}
          title={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9AD61]/35 bg-[#1A0306]/85 text-[#F4C875] backdrop-blur-md transition-colors hover:border-[#F4C875] hover:bg-[#310507]"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Multi-step cinematic journey */}
      <main className="relative z-10 min-h-dvh w-full">
        <AnimatePresence mode="wait">
          {stage === 'welcome' && (
            <CurtainIntro
              key="welcome"
              onStartCurtain={() => {
                playEnvelopeOpen().catch(() => {});
              }}
              onReveal={() => goToStage('name')}
            />
          )}

          {stage === 'name' && (
            <NameEntry
              key="name"
              studentName={studentName}
              onChangeName={setStudentName}
              onNext={() => navigateNext('course')}
              onBack={() => navigateBack('welcome')}
              onErrorSound={() => {
                playError().catch(() => {});
              }}
            />
          )}

          {stage === 'course' && (
            <CourseSelection
              key="course"
              selectedCourse={course}
              onSelectCourse={setCourse}
              onNext={() => navigateNext('code')}
              onBack={() => navigateBack('name')}
              onClickSound={() => {
                playClick().catch(() => {});
              }}
              onErrorSound={() => {
                playError().catch(() => {});
              }}
            />
          )}

          {stage === 'code' && (
            <CodeVerification
              key="code"
              invitationCode={invitationCode}
              onChangeCode={setInvitationCode}
              onNext={() => goToStage('rsvp')}
              onBack={() => navigateBack('course')}
              onUnlockSound={() => {
                playUnlock().catch(() => {});
              }}
              onErrorSound={() => {
                playError().catch(() => {});
              }}
            />
          )}

          {stage === 'rsvp' && (
            <RSVPSelection
              key="rsvp"
              studentName={studentName}
              course={course}
              attendanceStatus={attendanceStatus}
              onSelectAttendance={setAttendanceStatus}
              onConfirm={() => {
                playClick().catch(() => {});
                confirmRsvp().catch(() => {});
              }}
              onBack={() => navigateBack('code')}
              isSubmitting={isSubmitting}
              submitError={submitError}
              onClickSound={() => {
                playClick().catch(() => {});
              }}
            />
          )}

          {stage === 'submitting' && (
            <LoadingScreen key="submitting" studentName={studentName} />
          )}

          {stage === 'poster' && (
            <PosterReveal
              key="poster"
              confirmation={confirmation}
              onRevealSound={() => {
                playPosterReveal().catch(() => {});
              }}
              onClickSound={() => {
                playClick().catch(() => {});
              }}
              onContinue={() => {
                playCelebration().catch(() => {});
                goToStage('celebration');
              }}
            />
          )}

          {stage === 'celebration' && (
            <FinalCelebration
              key="celebration"
              studentName={studentName}
              confirmation={confirmation}
              onReplay={() => {
                playCurtainOpen().catch(() => {});
                replayExperience();
              }}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
