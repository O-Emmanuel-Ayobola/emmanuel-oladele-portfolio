import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';
import { StickyNote } from './StickyNote';

interface HeroProps {
  theme: Theme;
  deskTidy: boolean;
  resetKey: number;
}

const WORD_OFFSETS = [-10, 8, -6, 12, -8, 6, -11, 9, -5, 8];

export function Hero({ theme: _theme, deskTidy, resetKey }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const words = PROFILE.headlinePrefix.split(' ');

  // 3-Plane Hero Spatial Parallax (Background Canvas / Midground Ink / Foreground Sticky Notes)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.001,
  });

  const canvasY = useTransform(smooth, [0, 1], [0, 115]);
  const canvasScale = useTransform(smooth, [0, 1], [1, 1.07]);
  const textY = useTransform(smooth, [0, 1], [0, 38]);
  const textOpacity = useTransform(smooth, [0, 0.85, 1], [1, 1, 0.55]);
  const noteTopY = useTransform(smooth, [0, 1], [0, -68]);
  const noteBottomY = useTransform(smooth, [0, 1], [0, -118]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      ref={heroRef}
      id="top"
      aria-labelledby="hero-title"
      className="relative border-b overflow-visible"
      style={{ borderColor: 'var(--color-rule)' }}
    >
      {/* Plane 1 (Background): Slow-Drifting Noise-to-Signal Blueprint Ink Sketch */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[3px]">
        <motion.div
          style={{
            y: prefersReduced ? 0 : canvasY,
            scale: prefersReduced ? 1 : canvasScale,
            willChange: 'transform',
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0.95) 75%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0.95) 75%)',
          }}
          className="absolute inset-y-0 right-0 w-full lg:w-[58%] opacity-40 lg:opacity-65"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 640 420"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
          >
            <defs>
              <pattern id="hero-blueprint" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M 28 0 L 0 0 0 28" fill="none" stroke="var(--color-rule-strong)" strokeWidth="0.7" opacity="0.45" />
              </pattern>
            </defs>
            <rect width="640" height="420" fill="url(#hero-blueprint)" />
            <g stroke="var(--color-green)" fill="none" strokeWidth="1.6" opacity="0.55">
              <path d="M 60 320 C 160 280, 220 290, 310 215 S 470 155, 590 95" strokeDasharray="5 5" />
              <path d="M 60 345 C 180 315, 250 245, 360 190 S 510 130, 590 75" strokeWidth="2.1" opacity="0.75" />
            </g>
            <g fill="var(--color-green)" opacity="0.75">
              <circle cx="170" cy="285" r="3.5" />
              <circle cx="310" cy="215" r="4" />
              <circle cx="465" cy="145" r="4.5" />
              <circle cx="590" cy="75" r="5" />
            </g>
          </svg>
        </motion.div>
      </div>

      <div className="paper-inner relative z-10 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-16">
        {/* Letterhead Stamp Row */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b font-mono-label"
          style={{
            borderColor: 'var(--color-rule)',
            color: 'var(--color-muted)',
          }}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span style={{ color: 'var(--color-text)' }}>
              FOLIO / NO. 2026
            </span>
            <span style={{ color: 'var(--color-subtle)' }}>·</span>
            <span>{PROFILE.title.toUpperCase()}</span>
          </div>
          <span style={{ color: 'var(--color-subtle)' }}>
            {PROFILE.location.toUpperCase()}
          </span>
        </div>

        {/* Main Asymmetric Desk Spread */}
        <div className="mt-10 lg:mt-12 grid grid-cols-12 gap-y-10 lg:gap-x-8 items-start">
          {/* Plane 2 (Midground): Core Headline, Narrative & Actions */}
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { y: textY, opacity: textOpacity, willChange: 'transform' }
            }
            className="col-span-12 lg:col-span-8"
          >
            <h1 id="hero-title" className="hero-display">
              {words.map((word, idx) => (
                <motion.span
                  key={`${word}-${idx}`}
                  initial={
                    prefersReduced
                      ? false
                      : {
                          opacity: 0.25,
                          y: WORD_OFFSETS[idx % WORD_OFFSETS.length],
                        }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.62,
                    delay: idx * 0.038,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-[0.25em]"
                >
                  {word}
                </motion.span>
              ))}

              <motion.span
                initial={prefersReduced ? false : { opacity: 0.2, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.68,
                  delay: words.length * 0.038 + 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative inline-block italic marker-highlight marker-highlight-green"
                style={{ color: 'var(--color-green)' }}
              >
                {PROFILE.headlineSignalWord}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 12"
                  fill="none"
                  className="absolute -bottom-1 left-0 w-full h-[0.14em] overflow-visible"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M2 8.5 C 55 2.5, 125 10.5, 178 4.5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={
                      prefersReduced ? false : { pathLength: 0, opacity: 0 }
                    }
                    animate={{ pathLength: 1, opacity: 0.85 }}
                    transition={{
                      duration: 0.72,
                      delay: words.length * 0.038 + 0.32,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </svg>
              </motion.span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.58,
                delay: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 max-w-[56ch] text-[1.03rem] md:text-[1.125rem] leading-relaxed"
              style={{ color: 'var(--color-muted)' }}
            >
              {PROFILE.summary}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.58,
                delay: 0.44,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-[2px] font-medium text-[0.94rem] transition-transform duration-200 hover:-translate-y-0.5 shadow-sm"
                style={{
                  backgroundColor: 'var(--color-text)',
                  color: 'var(--color-bg)',
                }}
              >
                <span>See selected work</span>
                <ArrowDown
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="editorial-link text-[0.94rem] font-medium cursor-pointer bg-transparent border-0"
              >
                {copied ? (
                  <>
                    <Check
                      className="w-4 h-4"
                      style={{ color: 'var(--color-green)' }}
                      aria-hidden="true"
                    />
                    <span style={{ color: 'var(--color-green)' }}>
                      Email copied
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-[0.94rem] font-medium group"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </motion.div>

          {/* Plane 3 (Foreground): Faster-Gliding Draggable Sticky Notes */}
          <div className="col-span-12 lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-5 lg:pl-2 lg:pt-1">
            <motion.div
              style={prefersReduced ? undefined : { y: noteTopY }}
              className="flex-1 lg:w-full flex flex-col gap-2"
            >
              {/* Handwritten Desk Hint (Desktop) */}
              <div
                className="hidden lg:flex items-center justify-end gap-1.5 font-hand text-[1.15rem] pr-2"
                style={{ color: 'var(--color-muted)' }}
              >
                <span>psst — drag these notes around!</span>
                <svg
                  aria-hidden="true"
                  width="26"
                  height="20"
                  viewBox="0 0 26 20"
                  fill="none"
                  className="translate-y-1"
                >
                  <path
                    d="M2 3 C 12 2, 18 7, 19 16 M 14 12 L 19 17 L 23 11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <StickyNote
                tone="yellow"
                rotation={2.4}
                fastener="tape"
                tag="Status · 2026"
                title="Open to new roles!"
                deskTidy={deskTidy}
                resetKey={resetKey}
                className="w-full"
              >
                <p className="m-0">
                  Looking for <strong>{PROFILE.roleAvailability}</strong> teams
                  where data &amp; engineering meet.
                </p>
                <p
                  className="mt-2 font-mono text-[0.68rem]"
                  style={{ color: 'var(--sticky-muted)' }}
                >
                  ● Oakland, CA · Remote / Hybrid
                </p>
              </StickyNote>
            </motion.div>

            <motion.div
              style={prefersReduced ? undefined : { y: noteBottomY }}
              className="flex-1 lg:w-[94%] lg:self-end"
            >
              <StickyNote
                tone="sage"
                rotation={-2.2}
                fastener="pin"
                tag="Verified Impact"
                title="Real numbers, not fluff"
                deskTidy={deskTidy}
                resetKey={resetKey}
                className="w-full"
              >
                <ul className="m-0 pl-4 space-y-1 text-[0.84rem]">
                  <li>
                    <strong>MBA (MIS)</strong> · Lincoln University (Aug 2027)
                  </li>
                  <li>
                    <strong>1st Class BSc</strong> · Middlesex University
                  </li>
                  <li>
                    <strong>AWS Certified</strong> · 25+ WASM Utilities
                  </li>
                </ul>
              </StickyNote>
            </motion.div>
          </div>
        </div>

        {/* Bottom Credentials & Canvas Legend */}
        <div
          className="mt-12 pt-5 border-t flex flex-wrap items-center justify-between gap-4 font-mono-label"
          style={{
            borderColor: 'var(--color-rule)',
            color: 'var(--color-muted)',
          }}
        >
          <span>{PROFILE.credentialsLine}</span>
          <span
            className="hidden md:inline-flex items-center gap-2"
            style={{ color: 'var(--color-subtle)' }}
          >
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: 'var(--color-green)' }}
            />
            <span>NOISE → SIGNAL · SCROLL FOR DEPTH · DRAG NOTES</span>
          </span>
        </div>
      </div>
    </section>
  );
}
