import { type FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Layers,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

interface ContactProps {
  onNavigate?: (sectionId: string) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact({ onNavigate }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter at least 2 characters for your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please write at least 10 characters in your message.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 350);
  };

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.githubUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored safely
    }
  };

  const handleCopyFormattedNote = async () => {
    const formatted = `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedNote(true);
      window.setTimeout(() => setCopiedNote(false), 2200);
    } catch {
      // Clipboard API fallback ignored safely
    }
  };

  const mailtoSubject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || 'Visitor'}`);
  const mailtoBody = encodeURIComponent(
    `Hi Shaik Sameer,\n\n${message.trim()}\n\nReply to: ${name.trim()} (${email.trim()})`
  );
  const mailtoHref = `mailto:?subject=${mailtoSubject}&body=${mailtoBody}`;

  const scrollToSection = (sectionId: string) => {
    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-24"
    >
      {/* Subtle bottom gradient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-96 bg-gradient-to-t from-[#F2B705]/[0.06] via-transparent to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Connect Copy & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium tracking-wide text-[#F2B705]">
                05. Let&apos;s Connect
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
                Open to collaborating on projects and software engineering roles.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-200">
                I&apos;m always interested in learning, collaborating on practical
                projects, and connecting with fellow developers. Feel free to explore my
                repositories or draft a quick message.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#F2B705] px-5 py-3 text-sm font-semibold text-[#050505] hover:bg-[#fbbf24]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub {PROFILE.handle}
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollToSection('projects')}
                  className="rounded-lg border border-white/25 bg-black/25 px-5 py-3 text-sm font-medium text-zinc-100 backdrop-blur-md hover:border-white/45 hover:bg-black/40"
                >
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  Browse Projects
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>

            <div className="mt-10 border-t border-white/15 pt-6">
              <p className="text-xs font-medium text-zinc-300">Quick Share</p>
              <div className="mt-2.5 flex items-center justify-between gap-4 rounded-xl border border-white/20 bg-black/25 px-4 py-3 backdrop-blur-md">
                <span className="truncate font-mono text-xs text-zinc-200">
                  {PROFILE.githubUrl}
                </span>
                <button
                  type="button"
                  onClick={handleCopyHandle}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-transparent px-3 py-1.5 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-[#F2B705]/60 hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F2B705]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Link
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Message Composer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/20 bg-black/30 p-6 backdrop-blur-md sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[320px] flex-col items-start justify-center gap-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F2B705]/40 bg-[#F2B705]/15 text-[#F2B705]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-zinc-50">
                    Your note is prepared, {name.trim()}.
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-zinc-200">
                    Copy your formatted message or open your email app to send it, or
                    reach out directly on GitHub at{' '}
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#F2B705] hover:underline"
                    >
                      {PROFILE.handle}
                    </a>
                    .
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#F2B705] px-4 py-2.5 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#fbbf24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Email App
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyFormattedNote}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-black/30 px-4 py-2.5 text-xs font-medium text-zinc-100 transition-colors hover:border-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                    >
                      {copiedNote ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#F2B705]" aria-hidden="true" />
                          Note Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Message
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                        setErrors({});
                      }}
                      className="rounded-lg border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                    >
                      Write Another Note
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-zinc-50">
                      Send a Message
                    </h3>
                    <p className="mt-1 text-sm text-zinc-200">
                      Have a project idea or want to connect? Compose a note below.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <div className="relative">
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-zinc-200"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Alex Rivera"
                          className={`mt-2 w-full rounded-lg border bg-black/25 px-4 py-3 text-sm text-zinc-50 placeholder:text-zinc-400 focus:outline-none ${
                            errors.name
                              ? 'border-red-400/80 focus:border-red-400'
                              : 'border-white/20 focus:border-[#F2B705]/70'
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left rounded-b-lg bg-[#F2B705] transition-transform duration-200 ${
                            focusedField === 'name' ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </div>
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-red-300"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="relative">
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-zinc-200"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="you@example.com"
                          className={`mt-2 w-full rounded-lg border bg-black/25 px-4 py-3 text-sm text-zinc-50 placeholder:text-zinc-400 focus:outline-none ${
                            errors.email
                              ? 'border-red-400/80 focus:border-red-400'
                              : 'border-white/20 focus:border-[#F2B705]/70'
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left rounded-b-lg bg-[#F2B705] transition-transform duration-200 ${
                            focusedField === 'email' ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-red-300"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="relative">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-zinc-200"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder="Tell me about your project or opportunity..."
                        className={`mt-2 w-full resize-none rounded-lg border bg-black/25 px-4 py-3 text-sm text-zinc-50 placeholder:text-zinc-400 focus:outline-none ${
                          errors.message
                            ? 'border-red-400/80 focus:border-red-400'
                            : 'border-white/20 focus:border-[#F2B705]/70'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute right-0 bottom-1.5 left-0 h-[2px] origin-left rounded-b-lg bg-[#F2B705] transition-transform duration-200 ${
                          focusedField === 'message' ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </div>
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-300"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-zinc-300">
                      Thanks for visiting my portfolio.
                    </span>
                    <MagneticButton
                      type="submit"
                      className="rounded-lg bg-[#F2B705] px-6 py-3 text-sm font-semibold text-[#050505] hover:bg-[#fbbf24]"
                    >
                      {sending ? (
                        <>
                          Preparing
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Prepare Message
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Clean Footer with safe clearance above floating media controls */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-zinc-300 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. {PROFILE.closingMotto}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
            >
              GitHub ({PROFILE.handle})
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
            >
              Back to Top
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
