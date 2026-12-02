import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { StickyNote } from './StickyNote';
import { ParallaxLayer } from './ParallaxLayer';
import { TypewriterDispatch } from './TypewriterDispatch';
import { soundEngine } from '../utils/soundEngine';

interface ContactSectionProps {
  deskTidy: boolean;
  resetKey: number;
}

export function ContactSection({ deskTidy, resetKey }: ContactSectionProps) {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 md:py-24 border-b"
      style={{ borderColor: 'var(--color-rule)' }}
    >
      <div className="paper-inner">
        <SectionHeader index="03" label="Contact" />

        <ParallaxLayer yRange={[24, -14]}>
          <motion.h2
            id="contact-heading"
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="hero-display max-w-4xl"
          >
            Let&rsquo;s work together.
          </motion.h2>
        </ParallaxLayer>

        <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6">
          <a
            href={`mailto:${PROFILE.email}`}
            className="editorial-link font-display text-[clamp(1.3rem,3vw,2.65rem)] leading-tight tracking-[-0.025em] break-all"
          >
            {PROFILE.email}
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[2px] border font-mono-label transition-colors cursor-pointer"
            style={{
              borderColor: copied
                ? 'var(--color-green)'
                : 'var(--color-paper-border)',
              backgroundColor: copied
                ? 'var(--color-green-soft)'
                : 'var(--color-bg-soft)',
              color: copied ? 'var(--color-green)' : 'var(--color-text)',
            }}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy email</span>
              </>
            )}
          </button>
        </div>

        <div
          className="mt-14 pt-12 border-t border-dashed grid grid-cols-12 gap-y-10 md:gap-x-10 items-start"
          style={{ borderColor: 'var(--color-rule-strong)' }}
        >
          <div className="col-span-12 md:col-span-4 space-y-6">
            <ParallaxLayer yRange={[34, -26]} rotateRange={[2.2, -1.2]}>
              <StickyNote
                tone="coral"
                rotation={1.9}
                fastener="tape"
                tag="Leave a Note"
                title="Hiring or building?"
                deskTidy={deskTidy}
                resetKey={resetKey}
                className="max-w-[290px]"
              >
                <p className="m-0">
                  Click any line on the right to dim the studio lights and type
                  on the mechanical typewriter.
                </p>
              </StickyNote>
            </ParallaxLayer>
          </div>

          <div className="col-span-12 md:col-span-8">
            <TypewriterDispatch />
          </div>
        </div>
      </div>
    </section>
  );
}
