import React, { useEffect, useRef } from 'react';

interface HeroSequenceCanvasProps {
  frameCount?: number;
  fps?: number;
  basePath?: string;
  className?: string;
}

export const HeroSequenceCanvas: React.FC<HeroSequenceCanvasProps> = ({
  frameCount = 100,
  fps = 20,
  basePath = '/images/hero-seq/frame-',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const pad = (n: number) => String(n).padStart(3, '0');
    const images: HTMLImageElement[] = new Array(frameCount);
    const loaded: boolean[] = new Array(frameCount).fill(false);

    let isVisible = true;
    let rafId = 0;
    let lastTime = 0;
    let currentFrame = 0;
    const frameInterval = 1000 / fps;
    const crossfadeFrames = 12;

    const drawFrame = (idx: number) => {
      if (!loaded[idx]) return;
      const img = images[idx];

      ctx.globalAlpha = 1;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Seamless crossfade at the end of the loop back into the start frames
      const remaining = frameCount - 1 - idx;
      if (remaining < crossfadeFrames) {
        const blendIdx = crossfadeFrames - 1 - remaining;
        if (loaded[blendIdx]) {
          const alpha = (crossfadeFrames - remaining) / crossfadeFrames;
          ctx.globalAlpha = alpha;
          ctx.drawImage(images[blendIdx], 0, 0, canvas.width, canvas.height);
          ctx.globalAlpha = 1;
        }
      }
    };

    // Load frame 1 immediately, then progressively load the rest
    const loadFrame = (index: number) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = `${basePath}${pad(index + 1)}.webp`;
      img.onload = () => {
        loaded[index] = true;
        if (index === 0) {
          drawFrame(0);
        }
      };
      images[index] = img;
    };

    loadFrame(0);

    if (!prefersReduced) {
      for (let i = 1; i < frameCount; i++) {
        loadFrame(i);
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (prefersReduced || !isVisible || document.hidden) return;

      if (!lastTime) lastTime = now;
      const delta = now - lastTime;

      if (delta >= frameInterval) {
        lastTime = now - (delta % frameInterval);
        const nextFrame = (currentFrame + 1) % frameCount;
        if (loaded[nextFrame]) {
          currentFrame = nextFrame;
          drawFrame(currentFrame);
        }
      }
    };

    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [frameCount, fps, basePath]);

  return (
    <div className={`relative h-full w-full ${className}`}>
      {/* Instant LCP fallback poster before canvas frames decode */}
      <img
        src={`${basePath}001.webp`}
        alt="Chantier FAB CONSTRUCTION en vue aérienne"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <canvas
        ref={canvasRef}
        width={1280}
        height={720}
        aria-hidden="true"
        className="relative h-full w-full object-cover object-center"
      />
    </div>
  );
};
