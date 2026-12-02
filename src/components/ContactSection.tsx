import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { StickyNote } from './StickyNote';
import { ParallaxLayer } from './ParallaxLayer';

interface ContactSectionProps {
  deskTidy: boolean;
  resetKey: number;
}

export function ContactSection({ deskTidy, resetKey }: ContactSectionProps) {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'info' | 'error';
    text: string;
  }>({ type: 'idle', text: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const validate = () => {
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) nextErrors.message = 'Please enter a short message.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'idle', text: '' });
    if (botcheck) return;
    if (!validate()) return;

    if (PROFILE.web3formsAccessKey) {
      setSubmitting(true);
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: PROFILE.web3formsAccessKey,
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
          }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setStatus({
            type: 'success',
            text: 'Message sent. Thank you for reaching out.',
          });
          setName('');
          setEmail('');
          setMessage('');
          setErrors({});
        } else {
          setStatus({
            type: 'error',
            text: `Could not deliver automatically. Email ${PROFILE.email} directly.`,
          });
        }
      } catch {
        setStatus({
          type: 'error',
          text: `Network issue while sending. Please email ${PROFILE.email} directly.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Hi Emmanuel,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'info',
      text: `Opened your email draft to ${PROFILE.email}.`,
    });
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

        {/* Perforated Tear-Off Divider + Coral Sticky Note + Lined Paper Form */}
        <div
          className="mt-14 pt-12 border-t border-dashed grid grid-cols-12 gap-y-10 md:gap-x-10"
          style={{ borderColor: 'var(--color-rule-strong)' }}
        >
          <div className="col-span-12 md:col-span-4 space-y-6">
            <ParallaxLayer yRange={[38, -30]} rotateRange={[2.2, -1.2]}>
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
                  Open to Data, BI &amp; Full-Stack roles—or boutique product
                  builds through <strong>Sudd Studio</strong>.
                </p>
                <p
                  className="mt-2 font-mono text-[0.68rem]"
                  style={{ color: 'var(--sticky-muted)' }}
                >
                  Typical reply: within 24h
                </p>
              </StickyNote>
            </ParallaxLayer>
          </div>

          <div className="col-span-12 md:col-span-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="max-w-[58ch] space-y-7"
            >
              <input
                type="checkbox"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                aria-hidden="true"
                className="hidden"
              />

              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono-label uppercase block mb-2"
                  style={{ color: 'var(--color-muted)' }}
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name)
                      setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full bg-transparent border-0 border-b py-3 text-[1rem] focus:outline-none transition-colors"
                  style={{
                    borderColor: errors.name
                      ? 'var(--color-text)'
                      : 'var(--color-rule-strong)',
                    color: 'var(--color-text)',
                  }}
                />
                {errors.name && (
                  <p
                    className="mt-1.5 font-mono-label text-[0.72rem]"
                    style={{ color: 'var(--color-blue)' }}
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono-label uppercase block mb-2"
                  style={{ color: 'var(--color-muted)' }}
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full bg-transparent border-0 border-b py-3 text-[1rem] focus:outline-none transition-colors"
                  style={{
                    borderColor: errors.email
                      ? 'var(--color-text)'
                      : 'var(--color-rule-strong)',
                    color: 'var(--color-text)',
                  }}
                />
                {errors.email && (
                  <p
                    className="mt-1.5 font-mono-label text-[0.72rem]"
                    style={{ color: 'var(--color-blue)' }}
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono-label uppercase block mb-2"
                  style={{ color: 'var(--color-muted)' }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message)
                      setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about the team, role, or project..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full bg-transparent border-0 border-b py-3 text-[1rem] resize-y focus:outline-none transition-colors"
                  style={{
                    borderColor: errors.message
                      ? 'var(--color-text)'
                      : 'var(--color-rule-strong)',
                    color: 'var(--color-text)',
                  }}
                />
                {errors.message && (
                  <p
                    className="mt-1.5 font-mono-label text-[0.72rem]"
                    style={{ color: 'var(--color-blue)' }}
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] font-medium text-[0.94rem] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60 shadow-sm"
                  style={{
                    backgroundColor: 'var(--color-text)',
                    color: 'var(--color-bg)',
                  }}
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send message'}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                {status.text && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="font-mono-label"
                    style={{
                      color:
                        status.type === 'success'
                          ? 'var(--color-green)'
                          : status.type === 'info'
                          ? 'var(--color-blue)'
                          : 'var(--color-muted)',
                    }}
                  >
                    {status.text}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
