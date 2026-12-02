import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Mail, Sparkles, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

type FieldKey = 'name' | 'email' | 'message';

interface TypewriterDispatchProps {
  compact?: boolean;
}

/**
 * Mechanical Typewriter Strike Pin SVG + Ink Impact Spark
 * Physically swings down and strikes the paper surface on every keystroke!
 */
function TypewriterPin({
  strikeId,
  charProgress,
  active,
}: {
  strikeId: number;
  charProgress: number;
  active: boolean;
}) {
  const prefersReduced = useReducedMotion();
  // Calibrated monospace horizontal carriage travel aligned with the active text caret
  const leftPercent = Math.min(93, Math.max(3, 2 + charProgress * 1.85));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-14 overflow-visible"
    >
      <motion.div
        animate={{ left: `${leftPercent}%` }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        className="absolute bottom-0 -translate-x-1/2"
      >
        {/* Ink Impact Ripple Flash right where the pin hits the surface */}
        <AnimatePresence>
          {strikeId > 0 && !prefersReduced && (
            <motion.span
              key={`spark-${strikeId}`}
              initial={{ scale: 0.25, opacity: 0.95 }}
              animate={{ scale: 2.3, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.26, ease: 'easeOut' }}
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(251, 191, 36, 0.95) 0%, rgba(59, 130, 246, 0.45) 55%, transparent 100%)',
              }}
            />
          )}
        </AnimatePresence>

        {/* Mechanical Brass & Steel Typebar Hammer Pin */}
        <motion.svg
          key={`pin-${strikeId}`}
          width="34"
          height="42"
          viewBox="0 0 34 42"
          fill="none"
          initial={
            strikeId > 0 && !prefersReduced
              ? { rotate: -34, y: -14 }
              : { rotate: -18, y: -7 }
          }
          animate={
            strikeId > 0 && !prefersReduced
              ? { rotate: [0, -20], y: [2, -8] }
              : { rotate: active ? -18 : -26, y: active ? -7 : -11 }
          }
          transition={{
            duration: 0.16,
            times: [0.22, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ originX: '17px', originY: '4px' }}
          className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]"
        >
          {/* Pivot Hinge */}
          <circle
            cx="17"
            cy="5"
            r="3.2"
            fill="#d9a85c"
            stroke="#543825"
            strokeWidth="1.2"
          />
          {/* Steel Typebar Arm */}
          <path
            d="M17 8 L17 31"
            stroke="#cbd5e1"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Brass Collar */}
          <rect
            x="13.5"
            y="24"
            width="7"
            height="4"
            rx="1"
            fill="#e5b869"
            stroke="#714b1e"
            strokeWidth="0.9"
          />
          {/* Precision Striking Pin Head */}
          <path
            d="M14.5 31 L19.5 31 L17 39.5 Z"
            fill="#f59e0b"
            stroke="#78350f"
            strokeWidth="1"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
}

/**
 * Spotlight Typewriter Contact Form:
 * - Clean minimal paper lines at rest
 * - On click/focus of ANY input: dims the entire surrounding studio room,
 *   illuminates a warm golden/cobalt underglow beneath the active typing line,
 *   swings a mechanical typewriter strike pin down onto the surface per key,
 *   and triggers synthesized vintage typewriter audio + carriage bell!
 */
export function TypewriterDispatch({ compact = false }: TypewriterDispatchProps) {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [activeField, setActiveField] = useState<FieldKey | null>(null);
  const [strikeId, setStrikeId] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const msgRef = useRef<HTMLTextAreaElement | null>(null);

  const openSpotlight = (field: FieldKey) => {
    if (!activeField) {
      soundEngine.playLampFocus(true);
    } else {
      soundEngine.playClick();
    }
    setActiveField(field);
  };

  const closeSpotlight = () => {
    if (activeField) {
      soundEngine.playLampFocus(false);
      setActiveField(null);
    }
  };

  // Focus the right input inside the dimmed spotlight stage when activated
  useEffect(() => {
    if (!activeField) return;
    const timer = window.setTimeout(() => {
      if (activeField === 'name') nameRef.current?.focus();
      if (activeField === 'email') emailRef.current?.focus();
      if (activeField === 'message') msgRef.current?.focus();
    }, 30);

    const onEsc = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeSpotlight();
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onEsc);
    };
  }, [activeField]);

  const handleKeyStrike = (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'Escape' || e.key === 'Tab' || e.key === 'Shift' || e.key === 'Meta' || e.key === 'Control' || e.key === 'Alt') {
      return;
    }
    if (e.key === 'Enter') {
      soundEngine.playCarriageBell();
    } else {
      soundEngine.playTypewriterStrike(e.key === ' ');
    }
    setStrikeId((s) => s + 1);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('Please complete Name, Email, and Message.');
      soundEngine.playClick();
      return;
    }

    soundEngine.playCarriageBell();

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
          setStatus('Dispatch delivered. Thank you for reaching out!');
          setName('');
          setEmail('');
          setMessage('');
          setActiveField(null);
        } else {
          setStatus(`Could not send automatically—email ${PROFILE.email} directly.`);
        }
      } catch {
        setStatus(`Network issue—email ${PROFILE.email} directly.`);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Emmanuel,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus(`Opened your email draft to ${PROFILE.email}.`);
    setActiveField(null);
  };

  const renderFieldLine = (
    field: FieldKey,
    label: string,
    value: string,
    placeholder: string
  ) => (
    <button
      type="button"
      onClick={() => openSpotlight(field)}
      className="group w-full text-left py-2.5 border-b border-stone-300 hover:border-amber-600 transition-colors cursor-text bg-transparent border-x-0 border-t-0"
    >
      <span className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-stone-500">
        <span>{label}</span>
        <span className="opacity-0 group-hover:opacity-100 text-amber-700 transition-opacity">
          click to type ↵
        </span>
      </span>
      <span
        className={`block mt-1 font-mono text-xs truncate ${
          value ? 'text-stone-900 font-medium' : 'text-stone-400'
        }`}
      >
        {value || placeholder}
      </span>
    </button>
  );

  return (
    <>
      {/* Clean Minimal Resting Paper Form Trigger */}
      <div
        className={`${
          compact ? 'p-5' : 'p-6'
        } rounded-[2px] border border-stone-200 bg-white space-y-3`}
      >
        <div className="flex items-center justify-between pb-2 border-b border-stone-200 font-mono text-[10px]">
          <span className="font-bold text-stone-800 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-amber-600" />
            <span>TYPEWRITER DISPATCH</span>
          </span>
          <span className="text-stone-400">CLICK ANY LINE TO FOCUS</span>
        </div>

        <div className="space-y-2">
          {renderFieldLine('name', '01 / Name', name, 'Your name or team...')}
          {renderFieldLine('email', '02 / Email', email, 'you@company.com')}
          {renderFieldLine(
            'message',
            '03 / Message',
            message,
            'Tell me about the role or project...'
          )}
        </div>

        <button
          type="button"
          onClick={() =>
            name && email && message
              ? handleSubmit({ preventDefault: () => {} } as FormEvent)
              : openSpotlight(!name ? 'name' : !email ? 'email' : 'message')
          }
          className="mt-2 w-full py-2.5 rounded-[2px] bg-[#1a110b] hover:bg-[#2c1c12] text-amber-50 font-mono text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer transition-colors"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>{name && email && message ? 'DISPATCH NOTE' : 'START TYPING'}</span>
        </button>

        {status && (
          <p className="font-mono text-[10.5px] text-emerald-700 m-0">{status}</p>
        )}
      </div>

      {/* ===================================================================
          DIMMED ROOM SPOTLIGHT + UNDERGLOW + MECHANICAL TYPEWRITER PIN STAGE
         =================================================================== */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeField && (
              <motion.div
                key="typewriter-dimmer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
                onClick={closeSpotlight}
                className="fixed inset-0 z-[108] flex items-center justify-center p-4 sm:p-6"
                style={{
                  background:
                    'radial-gradient(circle 680px at 50% 48%, rgba(28, 17, 10, 0.72) 0%, rgba(5, 3, 2, 0.9) 100%)',
                  backdropFilter: 'blur(7px)',
                }}
              >
                <motion.form
                  onSubmit={handleSubmit}
                  onClick={(e) => e.stopPropagation()}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: 24, scale: 0.96 }
                  }
                  animate={
                    prefersReduced
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          y: strikeId > 0 ? [1.5, 0] : 0,
                          scale: 1,
                        }
                  }
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: 14, scale: 0.97 }
                  }
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full max-w-xl rounded-[4px] border border-amber-300/35 bg-[#faf7f0] text-stone-900 p-6 sm:p-9 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
                >
                  {/* Warm Ambient Halo Glow Behind the Illuminated Platen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-6 -z-10 rounded-2xl opacity-75 blur-2xl"
                    style={{
                      background:
                        'radial-gradient(ellipse at 50% 60%, rgba(251, 191, 36, 0.28) 0%, rgba(59, 130, 246, 0.14) 55%, transparent 80%)',
                    }}
                  />

                  <div className="flex items-center justify-between pb-4 border-b border-stone-200">
                    <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-stone-800">
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                      <span>STUDIO TYPEWRITER · DIRECT TO EMMANUEL</span>
                    </div>
                    <button
                      type="button"
                      onClick={closeSpotlight}
                      aria-label="Exit focus mode"
                      className="inline-flex items-center gap-1 px-2 py-1 rounded bg-stone-200/70 hover:bg-stone-200 font-mono text-[10px] text-stone-700 cursor-pointer border-0"
                    >
                      <span>ESC</span>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="mt-6 space-y-6">
                    {/* FIELD 1: NAME */}
                    <div className="relative pb-1">
                      <label
                        htmlFor="tw-name"
                        className="block font-mono text-[10px] uppercase tracking-widest mb-1.5"
                        style={{
                          color:
                            activeField === 'name' ? '#b45309' : '#78716c',
                        }}
                      >
                        01 / Your Name
                      </label>
                      <div className="relative">
                        {activeField === 'name' && (
                          <TypewriterPin
                            strikeId={strikeId}
                            charProgress={name.length}
                            active
                          />
                        )}
                        <input
                          ref={nameRef}
                          id="tw-name"
                          type="text"
                          value={name}
                          onFocus={() => setActiveField('name')}
                          onKeyDown={handleKeyStrike}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Type your name or company..."
                          className="relative z-10 w-full bg-transparent border-0 border-b-2 py-2.5 font-mono text-[0.98rem] text-stone-950 focus:outline-none focus-visible:outline-none! transition-colors"
                          style={{
                            borderColor:
                              activeField === 'name' ? '#f59e0b' : '#d6d3d1',
                          }}
                        />
                        {/* Breathing Warm Underglow Beneath Active Text Line */}
                        {activeField === 'name' && (
                          <motion.div
                            layoutId="typewriter-underglow"
                            aria-hidden="true"
                            className="pointer-events-none absolute left-0 right-0 -bottom-2.5 h-5 rounded-full blur-md"
                            style={{
                              background:
                                'linear-gradient(90deg, rgba(245,158,11,0.55) 0%, rgba(251,191,36,0.75) 50%, rgba(59,130,246,0.45) 100%)',
                            }}
                            transition={{
                              type: 'spring',
                              stiffness: 320,
                              damping: 30,
                            }}
                          />
                        )}
                      </div>
                    </div>

                    {/* FIELD 2: EMAIL */}
                    <div className="relative pb-1">
                      <label
                        htmlFor="tw-email"
                        className="block font-mono text-[10px] uppercase tracking-widest mb-1.5"
                        style={{
                          color:
                            activeField === 'email' ? '#b45309' : '#78716c',
                        }}
                      >
                        02 / Email Address
                      </label>
                      <div className="relative">
                        {activeField === 'email' && (
                          <TypewriterPin
                            strikeId={strikeId}
                            charProgress={email.length}
                            active
                          />
                        )}
                        <input
                          ref={emailRef}
                          id="tw-email"
                          type="email"
                          value={email}
                          onFocus={() => setActiveField('email')}
                          onKeyDown={handleKeyStrike}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="relative z-10 w-full bg-transparent border-0 border-b-2 py-2.5 font-mono text-[0.98rem] text-stone-950 focus:outline-none focus-visible:outline-none! transition-colors"
                          style={{
                            borderColor:
                              activeField === 'email' ? '#f59e0b' : '#d6d3d1',
                          }}
                        />
                        {activeField === 'email' && (
                          <motion.div
                            layoutId="typewriter-underglow"
                            aria-hidden="true"
                            className="pointer-events-none absolute left-0 right-0 -bottom-2.5 h-5 rounded-full blur-md"
                            style={{
                              background:
                                'linear-gradient(90deg, rgba(245,158,11,0.55) 0%, rgba(251,191,36,0.75) 50%, rgba(59,130,246,0.45) 100%)',
                            }}
                            transition={{
                              type: 'spring',
                              stiffness: 320,
                              damping: 30,
                            }}
                          />
                        )}
                      </div>
                    </div>

                    {/* FIELD 3: MESSAGE */}
                    <div className="relative pb-1">
                      <label
                        htmlFor="tw-message"
                        className="block font-mono text-[10px] uppercase tracking-widest mb-1.5"
                        style={{
                          color:
                            activeField === 'message' ? '#b45309' : '#78716c',
                        }}
                      >
                        03 / Message
                      </label>
                      <div className="relative">
                        {activeField === 'message' && (
                          <TypewriterPin
                            strikeId={strikeId}
                            charProgress={
                              (message.split('\n').pop() || '').length
                            }
                            active
                          />
                        )}
                        <textarea
                          ref={msgRef}
                          id="tw-message"
                          rows={3}
                          value={message}
                          onFocus={() => setActiveField('message')}
                          onKeyDown={handleKeyStrike}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share a role, data challenge, or build idea..."
                          className="relative z-10 w-full bg-transparent border-0 border-b-2 py-2.5 font-mono text-[0.95rem] text-stone-950 resize-none focus:outline-none focus-visible:outline-none! transition-colors"
                          style={{
                            borderColor:
                              activeField === 'message' ? '#f59e0b' : '#d6d3d1',
                          }}
                        />
                        {activeField === 'message' && (
                          <motion.div
                            layoutId="typewriter-underglow"
                            aria-hidden="true"
                            className="pointer-events-none absolute left-0 right-0 -bottom-2.5 h-5 rounded-full blur-md"
                            style={{
                              background:
                                'linear-gradient(90deg, rgba(245,158,11,0.55) 0%, rgba(251,191,36,0.75) 50%, rgba(59,130,246,0.45) 100%)',
                            }}
                            transition={{
                              type: 'spring',
                              stiffness: 320,
                              damping: 30,
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                    <span className="font-mono text-[10px] text-stone-500">
                      TAB NEXT LINE · ENTER FOR BELL
                    </span>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-6 py-2.5 rounded-[2px] bg-[#1a110b] hover:bg-[#2c1c12] text-amber-50 font-mono text-xs font-semibold tracking-wider uppercase flex items-center gap-2 cursor-pointer shadow-lg transition-colors disabled:opacity-60"
                    >
                      <Mail className="w-3.5 h-3.5 text-amber-300" />
                      <span>
                        {submitting ? 'DISPATCHING...' : 'DISPATCH TRANSMISSION'}
                      </span>
                    </button>
                  </div>

                  {status && (
                    <p className="mt-3 font-mono text-[11px] text-emerald-700 m-0">
                      {status}
                    </p>
                  )}
                </motion.form>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
