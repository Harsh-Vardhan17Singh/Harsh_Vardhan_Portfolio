import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useToast } from '../../hooks/useToast';

const TOPICS = ['AI/ML Role', 'Full Stack Project', 'Graph AI / LLM', 'Research Collaboration'];

export function ContactSection() {
  const { pushToast } = useToast();
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);

  const handleCopy = (value: string, field: 'email' | 'phone' | 'draft', label: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(field);
    pushToast({
      message: `${label} copied`,
      detail: field === 'draft' ? 'Paste into any email client' : value,
      tone: 'primary',
    });
    setTimeout(() => setCopiedField(null), 1600);
  };

  const buildSubject = () => `[Portfolio · ${topic}] Query from ${name.trim() || 'Visitor'}`;
  const buildBody = () =>
    `From: ${name.trim() || 'Visitor'} (${email.trim() || 'no-email-provided'})\nTopic: ${topic}\n\n${message.trim()}`;

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    buildSubject()
  )}&body=${encodeURIComponent(buildBody())}`;

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}&su=${encodeURIComponent(buildSubject())}&body=${encodeURIComponent(buildBody())}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      pushToast({
        message: 'Please fill in your name, email, and message',
        tone: 'neutral',
      });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      pushToast({
        message: 'Please enter a valid email address',
        tone: 'neutral',
      });
      return;
    }

    setSending(true);
    setSubmitted(false);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
          _subject: buildSubject(),
          _template: 'table',
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
      pushToast({
        message: 'Query sent directly to Harsh!',
        detail: `Delivered to ${PROFILE.email}`,
        tone: 'secondary',
      });
    } catch {
      pushToast({
        message: 'Direct send blocked — opening Gmail / Mail fallback',
        detail: 'You can also use Open in Gmail or Copy Draft below',
        tone: 'neutral',
      });
      window.open(gmailHref, '_blank', 'noopener,noreferrer');
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-page-margin py-16 lg:py-24 no-print scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
      >
        {/* Left Info */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
            DIRECT CHANNEL · 2026
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Let&apos;s Build Intelligent Systems Together
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Available for AI/ML engineering roles, full-stack product builds, and applied research collaborations.
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, 'email', 'Email address')}
              className="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" />
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    EMAIL
                  </span>
                  <span className="block font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface truncate">
                    {PROFILE.email}
                  </span>
                </div>
              </div>
              {copiedField === 'email' ? (
                <Check className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0" />
              ) : (
                <Copy className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy(PROFILE.phone, 'phone', 'Phone number')}
              className="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-secondary dark:hover:border-dark-secondary transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0" />
                <div>
                  <span className="block font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    PHONE
                  </span>
                  <span className="block font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                    {PROFILE.phone}
                  </span>
                </div>
              </div>
              {copiedField === 'phone' ? (
                <Check className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0" />
              ) : (
                <Copy className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
              )}
            </button>

            <div className="flex items-center gap-3 p-3.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
              <MapPin className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
              <div>
                <span className="block font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  LOCATION
                </span>
                <span className="block font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                  {PROFILE.location} · Open to Remote &amp; Relocation
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Form */}
        <div className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-6 lg:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <span className="block font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2">
                SELECT INQUIRY FOCUS
              </span>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`px-3 py-1.5 rounded-full font-mono text-[12px] border transition-colors ${
                      topic === t
                        ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface border-transparent'
                        : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-outline'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  YOUR NAME
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="px-3.5 py-2.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  YOUR EMAIL
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="px-3.5 py-2.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                PROJECT OR ROLE BRIEF
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the system, role, or timeline..."
                className="px-3.5 py-2.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary resize-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {submitted
                  ? 'Query delivered! Harsh will reply shortly.'
                  : 'Sends directly to Harsh’s inbox · Gmail & Mail App options below'}
              </span>

              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container disabled:opacity-60 active:scale-95 transition-all"
              >
                {sending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                <span>{sending ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>

            {/* Direct Fallbacks */}
            <div className="pt-3 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-wrap items-center gap-3 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span>Or compose via:</span>
              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary text-light-on-surface dark:text-dark-on-surface transition-colors"
              >
                <span>Gmail Web</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-secondary dark:hover:border-dark-secondary text-light-on-surface dark:text-dark-on-surface transition-colors"
              >
                <Mail className="w-3 h-3" />
                <span>Mail App</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  handleCopy(`${buildSubject()}\n\n${buildBody()}`, 'draft', 'Query draft')
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary text-light-on-surface dark:text-dark-on-surface transition-colors"
              >
                {copiedField === 'draft' ? (
                  <Check className="w-3 h-3 text-light-secondary dark:text-dark-secondary" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
                <span>Copy Draft</span>
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
