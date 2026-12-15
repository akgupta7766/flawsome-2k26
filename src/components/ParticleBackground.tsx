import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  alpha: number;
  color: string;
}

interface ParticleBackgroundProps {
  intensity?: 'subtle' | 'normal' | 'celebration';
}

const GOLD_PALETTE = ['#F4C875', '#D9AD61', '#FFF2DC'];

export default function ParticleBackground({
  intensity = 'normal',
}: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];

    const getParticleCount = () => {
      const isMobile = width < 768;
      if (intensity === 'subtle') return isMobile ? 16 : 32;
      if (intensity === 'celebration') return isMobile ? 34 : 68;
      return isMobile ? 24 : 48;
    };

    const createParticles = () => {
      const count = getParticleCount();
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.9 + Math.random() * 1.9,
        speedY: 0.14 + Math.random() * (intensity === 'celebration' ? 0.55 : 0.32),
        swayAmp: 0.18 + Math.random() * 0.45,
        swaySpeed: 0.008 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.18 + Math.random() * 0.55,
        color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const drawFrame = (step: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (step) {
          p.y -= p.speedY;
          p.phase += p.swaySpeed;
          p.x += Math.sin(p.phase) * p.swayAmp;

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = '#F4C875';
        ctx.shadowBlur = p.radius * 4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const renderLoop = () => {
      drawFrame(true);
      animationFrameId = window.requestAnimationFrame(renderLoop);
    };

    resize();
    if (prefersReduced) {
      drawFrame(false);
    } else {
      renderLoop();
    }

    const handleResize = () => {
      resize();
      if (prefersReduced) drawFrame(false);
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      window.cancelAnimationFrame(animationFrameId);
      if (prefersReduced) {
        drawFrame(false);
      } else {
        renderLoop();
      }
    };

    window.addEventListener('resize', handleResize);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
}
