import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { Language } from '../../i18n/translations';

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

const HERO_HEADING_COPY: Record<
  Language,
  { fullText: string; words: readonly AnimatedWordSegment[] }
> = {
  en: {
    fullText: 'Connect goodwill with urgent community need.',
    words: [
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
    ],
  },
  sq: {
    fullText: 'Lidhni vullnetin e mirë me nevojat urgjente të komunitetit.',
    words: [
      { text: 'Lidhni' },
      { text: 'vullnetin' },
      { text: 'e mirë' },
      { text: 'me' },
      {
        text: 'nevojat',
        lightAccent: 'from-blue-700 to-blue-600',
        darkAccent: 'from-sky-300 to-cyan-200',
      },
      {
        text: 'urgjente',
        lightAccent: 'from-blue-600 via-teal-600 to-emerald-600',
        darkAccent: 'from-cyan-200 via-teal-300 to-emerald-300',
      },
      {
        text: 'të komunitetit.',
        lightAccent: 'from-emerald-600 to-emerald-500',
        darkAccent: 'from-emerald-300 to-emerald-200',
      },
    ],
  },
  mk: {
    fullText: 'Поврзете ја добрата волја со итните потреби на заедницата.',
    words: [
      { text: 'Поврзете' },
      { text: 'ја' },
      { text: 'добрата' },
      { text: 'волја' },
      { text: 'со' },
      {
        text: 'итните',
        lightAccent: 'from-blue-700 to-blue-600',
        darkAccent: 'from-sky-300 to-cyan-200',
      },
      {
        text: 'потреби',
        lightAccent: 'from-blue-600 via-teal-600 to-emerald-600',
        darkAccent: 'from-cyan-200 via-teal-300 to-emerald-300',
      },
      {
        text: 'на заедницата.',
        lightAccent: 'from-emerald-600 to-emerald-500',
        darkAccent: 'from-emerald-300 to-emerald-200',
      },
    ],
  },
};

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
  const { lang } = useLanguage();
  const copy = HERO_HEADING_COPY[lang] || HERO_HEADING_COPY.en;

  return (
    <h1
      className={className}
      aria-label={copy.fullText}
      data-no-translate="true"
    >
      <span className="sr-only">{copy.fullText}</span>
      <span aria-hidden="true" className="inline">
        {copy.words.map((word, index) => {
          const gradient = variant === 'dark' ? word.darkAccent : word.lightAccent;
          return (
            <React.Fragment key={`${lang}-${word.text}-${index}`}>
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
              {index < copy.words.length - 1 ? ' ' : null}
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
