import { FiDownload, FiArrowUp } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { type FormEvent, useState } from 'react';
import { SITE } from '../data/portfolio';

type FormState = 'idle' | 'submitting' | 'sent' | 'error';

/**
 * Rich crimson finale contact section with clipboard copy, form, and minimal colophon footer.
 */
export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormState>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SITE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setStatus('error');
      setStatusMessage('Please enter your name (at least 2 characters).');
      return;
    }
    if (!email.includes('@')) {
      setStatus('error');
      setStatusMessage('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setStatus('error');
      setStatusMessage('Please enter a message of at least 10 characters.');
      return;
    }

    setStatus('submitting');
    setStatusMessage('Sending message...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website: '',
        }),
      });

      if (!response.ok) {
        throw new Error('Backend unavailable');
      }

      setStatus('sent');
      setStatusMessage('Message received. Thank you for reaching out.');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setStatusMessage(
        `Could not reach the message endpoint right now. Please email ${SITE.email} directly.`
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="portfolio-section"
    >
      <div className="section-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16 border-b border-white/15">
          {/* Left: Direct links */}
          <div className="lg:col-span-6 space-y-6">

            <h2
              id="contact-heading"
              className="font-heading text-4xl sm:text-5xl font-medium tracking-[-0.025em] leading-[1.06] text-white"
            >
              Let&apos;s work together.
            </h2>

            <p className="text-sm sm:text-base text-secondary leading-relaxed max-w-md">
              Open to internships and full-time software engineering roles starting 2027. Reach out directly by email or leave a message with project details.
            </p>

            <div className="border-t border-white/15 pt-2">
              <div className="flex items-center justify-between gap-4 py-4 border-b border-white/15">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-muted">
                  Email
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-sm sm:text-base font-medium text-white underline underline-offset-2 hover:opacity-70 transition-opacity"
                  >
                    {SITE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="glass-pill-secondary"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <span className="sr-only" role="status" aria-live="polite">{copied ? `Copied ${SITE.email}` : ''}</span>
              </div>

              <div className="flex flex-wrap gap-3 py-5">
                <a className="glass-pill-secondary gap-2" href={SITE.githubUrl} target="_blank" rel="noopener noreferrer">
                  <FaGithub aria-hidden="true" /> GitHub ↗
                </a>
                <a className="glass-pill-secondary gap-2" href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  <FaLinkedin aria-hidden="true" /> LinkedIn ↗
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 py-4 border-b border-white/15">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-muted">
                  Resume
                </span>
                <a
                  href={SITE.resumeUrl}
                  download="Kundan-Singh-Shekhawat-Resume.pdf"
                  className="text-sm sm:text-base font-medium text-white hover:opacity-70 transition-opacity"
                >
                  Download PDF ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <form onSubmit={handleSubmit} noValidate className="glass-card p-5 sm:p-8 lg:col-span-6 space-y-5">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-muted"
              >
                Name *
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your full name"
                className="w-full bg-black/30 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-muted"
              >
                Email *
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com"
                className="w-full bg-black/30 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-muted"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tell me about the role, team, or project."
                className="w-full bg-black/30 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-white transition-colors resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="glass-pill-primary submit-message"
              >
                {status === 'submitting' ? 'Sending...' : 'Send message'}
              </button>

              {status !== 'idle' && (
                <p
                  role="status"
                  aria-live="polite"
                  className="font-mono-tech text-[11px] text-muted"
                >
                  {statusMessage}
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Footer Colophon */}
        <footer className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-muted">
          <span>{`© 2026 ${SITE.name}`}</span>
          <div className="flex items-center gap-6 text-xl">
            <a href={SITE.resumeUrl} download aria-label="Download resume"><FiDownload /></a>
            <a href={SITE.githubUrl} aria-label="GitHub"><FaGithub /></a>
            <a href={SITE.linkedinUrl} aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="#top" aria-label="Back to top" className="glass-pill-secondary size-11 !p-0"><FiArrowUp /></a>
          </div>
        </footer>
      </div>
    </section>
  );
}
