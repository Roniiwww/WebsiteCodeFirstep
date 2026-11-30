import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

/**
 * Authoritative Figma motion parameters extracted via `get_motion_context`
 * from Figma file `zouxcPPyPCUjaCBX6otOo0` ("GiveBack Hero Text Motion", node `2:164`).
 */
export const FIGMA_HERO_EASE = [0.22, 1, 0.36, 1] as const;

export const FIGMA_HEADING_STAGGER = {
  startDelaySec: 0.12,
  staggerStepSec: 0.103846,
  wordDurationSec: 0.230769,
  offsetY: 24,
  blurPx: 8,
} as const;

interface HeroRevealProps {
  children: React.ReactNode;
  delay: number;
  duration?: number;
  offsetY?: number;
  className?: string;
  as?: 'div' | 'p';
}

/**
 * DRY motion wrapper matching Figma's Hero Badge (2:166), Hero Paragraph (2:169),
 * and Hero CTA Row (2:170) entrance tracks.
 */
export const HeroReveal: React.FC<HeroRevealProps> = ({
  children,
  delay,
  duration = 0.55,
  offsetY = 18,
  className,
  as = 'div',
}) => {
  const Component = as === 'p' ? motion.p : motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: offsetY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay,
        duration,
        ease: FIGMA_HERO_EASE,
      }}
    >
      {children}
    </Component>
  );
};

interface AnimatedWordSegment {
  text: string;
  lightAccent?: string;
  darkAccent?: string;
}

const HERO_HEADING_WORDS: readonly AnimatedWordSegment[] = [
  { text: 'Connect' },
  { text: 'goodwill' },
  { text: 'with' },
  {
    text: 'urgent',
    lightAccent: 'from-blue-700 to-blue-600',
    darkAccent: 'from-sky-300 to-cyan-200',
  },
  {
    text: 'community',
    lightAccent: 'from-blue-600 via-teal-600 to-emerald-600',
    darkAccent: 'from-cyan-200 via-teal-300 to-emerald-300',
  },
  {
    text: 'need.',
    lightAccent: 'from-emerald-600 to-emerald-500',
    darkAccent: 'from-emerald-300 to-emerald-200',
  },
];

interface AnimatedHeroHeadingProps {
  className?: string;
  variant?: 'light' | 'dark';
}

/**
 * Word-by-word rise + opacity + blur-to-sharp entrance derived directly from
 * Figma's native `TextStagger` preset on `Hero Heading` (node `2:168`).
 */
export const AnimatedHeroHeading: React.FC<AnimatedHeroHeadingProps> = ({
  className,
  variant = 'dark',
}) => {
  return (
    <h1
      className={className}
      aria-label="Connect goodwill with urgent community need."
    >
      <span className="sr-only">Connect goodwill with urgent community need.</span>
      <span aria-hidden="true" className="inline">
        {HERO_HEADING_WORDS.map((word, index) => {
          const gradient = variant === 'dark' ? word.darkAccent : word.lightAccent;
          return (
            <React.Fragment key={`${word.text}-${index}`}>
              <motion.span
                className={
                  gradient
                    ? `inline-block bg-gradient-to-r ${gradient} bg-clip-text text-transparent will-change-transform`
                    : 'inline-block will-change-transform'
                }
                initial={{
                  opacity: 0,
                  y: FIGMA_HEADING_STAGGER.offsetY,
                  filter: `blur(${FIGMA_HEADING_STAGGER.blurPx}px)`,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                }}
                transition={{
                  delay:
                    FIGMA_HEADING_STAGGER.startDelaySec +
                    index * FIGMA_HEADING_STAGGER.staggerStepSec,
                  duration: FIGMA_HEADING_STAGGER.wordDurationSec,
                  ease: FIGMA_HERO_EASE,
                }}
              >
                {word.text}
              </motion.span>
              {index < HERO_HEADING_WORDS.length - 1 ? ' ' : null}
            </React.Fragment>
          );
        })}
      </span>
    </h1>
  );
};

/**
 * Full-bleed autoplaying 16-second voluntary work background video built on invideo
 * with a Figma transparent brand atmosphere overlay, layered seamlessly behind the
 * landing page hero with a directional readability scrim.
 */
export const HeroBackgroundVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const tryPlay = () => {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Retry silently on browser readiness
        });
      }
    };

    tryPlay();
    video.addEventListener('canplay', tryPlay);
    return () => {
      video.removeEventListener('canplay', tryPlay);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-slate-950"
    >
      <video
        ref={videoRef}
        src="/videos/giveback-voluntary-bg.mp4"
        poster="/videos/giveback-voluntary-bg-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-center scale-[1.01]"
      />
      {/* Directional readability scrim: crisp left text contrast while leaving the right side vivid and open */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/50 to-slate-950/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/25" />
    </div>
  );
};
