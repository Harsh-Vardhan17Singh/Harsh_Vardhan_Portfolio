import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  RESEARCH_PROJECTS,
  SKILL_CATEGORIES_FULL,
} from '../../data/portfolioData';
import { useEscapeClose } from '../../hooks/useEscapeClose';
import { useToast } from '../../hooks/useToast';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEscapeClose(open, onClose);
  const { pushToast } = useToast();

  const handlePrint = () => {
    window.print();
  };

  const handleCopyPlaintext = () => {
    const text = [
      `${PROFILE.name} — ${PROFILE.title}`,
      `${PROFILE.location} | ${PROFILE.phone} | ${PROFILE.email}`,
      `Portfolio: ${PROFILE.portfolioUrl} | GitHub: ${PROFILE.socials.github} | LinkedIn: ${PROFILE.socials.linkedin} | LeetCode: ${PROFILE.socials.leetcode}`,
      '',
      'PROFESSIONAL SUMMARY',
      `${PROFILE.summary} Passionate about solving real-world problems through software engineering and AI.`,
      '',
      'EDUCATION',
      `${PROFILE.university.name} (${PROFILE.university.period}) - ${PROFILE.university.degree} | CGPA: ${PROFILE.university.cgpa}`,
      `Academic focus: ${PROFILE.university.focus}`,
      '',
      'TECHNICAL SKILLS',
      ...SKILL_CATEGORIES_FULL.map((cat) => `${cat.group}: ${cat.items.join(', ')}`),
      '',
      'EXPERIENCE',
      ...EXPERIENCES.slice(0, 2).map(
        (e) => `${e.company} (${e.period}) - ${e.role}\n- ${e.bullets.join('\n- ')}`
      ),
      '',
      'PROJECTS',
      ...PROJECTS.map(
        (p) =>
          `${p.title} (${p.date})\nTech Stack: ${p.techStack.join(', ')}\nGitHub: ${p.githubUrl}${
            p.liveUrl ? ` | Live Demo: ${p.liveUrl}` : ''
          }\n- ${p.highlights.join('\n- ')}`
      ),
      '',
      'RESEARCH PROJECTS',
      ...RESEARCH_PROJECTS.map((r) => `${r.title} (${r.year})\n- ${r.summary}`),
      '',
      'ACHIEVEMENTS & COMPETITIVE PROGRAMMING',
      ...ACHIEVEMENTS.map((a) => `- ${a.detail}`),
      '',
      'CERTIFICATIONS',
      ...CERTIFICATIONS.map((c) => `- ${c.title} – ${c.issuer}`),
    ].join('\n');

    navigator.clipboard?.writeText(text).catch(() => {});
    pushToast({
      message: 'Complete resume copied to clipboard',
      tone: 'primary',
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Harsh Vardhan Singh Resume Dossier"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Top Bar */}
            <div className="px-5 py-3.5 border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-3 bg-light-surface-container-low dark:bg-dark-surface-container no-print">
              <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                RESUME DOSSIER // HARSH VARDHAN SINGH
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyPlaintext}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[12px] hover:border-light-primary dark:hover:border-dark-primary transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Text</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-mono text-[12px] hover:bg-light-primary-container transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="w-8 h-8 rounded flex items-center justify-center hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div
              id="printable-resume"
              className="p-6 sm:p-8 overflow-y-auto flex flex-col gap-6 text-light-on-surface dark:text-dark-on-surface"
            >
              {/* Header */}
              <div className="border-b border-light-outline-variant dark:border-dark-outline-variant pb-4 text-center">
                <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
                  {PROFILE.name}
                </h2>
                <p className="font-label text-label-lg text-light-primary dark:text-dark-primary mt-1">
                  {PROFILE.title}
                </p>
                <p className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                  {PROFILE.location} | {PROFILE.phone} | {PROFILE.email}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-[12px] text-light-secondary dark:text-dark-secondary mt-1.5">
                  <a
                    href={PROFILE.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Portfolio
                  </a>
                  <span className="text-light-outline-variant dark:text-dark-outline-variant">|</span>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    LinkedIn
                  </a>
                  <span className="text-light-outline-variant dark:text-dark-outline-variant">|</span>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    GitHub
                  </a>
                  <span className="text-light-outline-variant dark:text-dark-outline-variant">|</span>
                  <a
                    href={PROFILE.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    LeetCode
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="font-mono text-[12px] tracking-wider uppercase text-light-primary dark:text-dark-primary border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-1 mb-2">
                  Professional Summary
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {PROFILE.summary} Passionate about solving real-world problems through software engineering and AI.
                </p>
              </div>

              {/* Education */}
              <div>
                <h3 className="font-mono text-[12px] tracking-wider uppercase text-light-primary dark:text-dark-primary border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-1 mb-2">
                  Education
                </h3>
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <p className="font-title text-title-md">{PROFILE.university.name}</p>
                    <p className="font-body text-body-md italic text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {PROFILE.university.degree} · CGPA: {PROFILE.university.cgpa}
                    </p>
                  </div>
                  <div className="text-right font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <p>{PROFILE.university.period}</p>
                    <p>{PROFILE.university.location}</p>
                  </div>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                  Academic focus: {PROFILE.university.focus}
                </p>
              </div>

              {/* Technical Skills */}
              <div>
                <h3 className="font-mono text-[12px] tracking-wider uppercase text-light-primary dark:text-dark-primary border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-1 mb-2">
                  Technical Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-body text-body-md">
                  {SKILL_CATEGORIES_FULL.map((cat) => (
                    <p key={cat.group}>
                      <strong className="text-light-on-surface dark:text-dark-on-surface">
                        {cat.group}:
                      </strong>{' '}
                      <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {cat.items.join(', ')}
                      </span>
                    </p>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <h3 className="font-mono text-[12px] tracking-wider uppercase text-light-primary dark:text-dark-primary border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-1 mb-2">
                  Experience
                </h3>
                <div className="flex flex-col gap-4">
                  {EXPERIENCES.slice(0, 2).map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-wrap justify-between gap-2">
                        <p className="font-title text-title-md">
                          {exp.company} —{' '}
                          <span className="font-normal italic text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {exp.role}
                          </span>
                        </p>
                        <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="list-disc pl-5 mt-1 flex flex-col gap-0.5 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {exp.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="font-mono text-[12px] tracking-wider uppercase text-light-primary dark:text-dark-primary border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-1 mb-2">
                  Projects
                </h3>
                <div className="flex flex-col gap-4">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap justify-between gap-2">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <p className="font-title text-title-md">{proj.title}</p>
                          <span className="font-mono text-[11px] text-light-secondary dark:text-dark-secondary">
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              GitHub
                            </a>
                            {proj.liveUrl && (
                              <>
                                {' | '}
                                <a
                                  href={proj.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="hover:underline"
                                >
                                  Live Demo
                                </a>
                              </>
                            )}
                          </span>
                        </div>
                        <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {proj.date}
                        </span>
                      </div>
                      <p className="font-mono text-[12px] text-light-secondary dark:text-dark-secondary">
                        Tech Stack: {proj.techStack.join(', ')}
                      </p>
                      <ul className="list-disc pl-5 mt-1 flex flex-col gap-0.5 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {proj.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Research */}
              <div>
                <h3 className="font-mono text-[12px] tracking-wider uppercase text-light-primary dark:text-dark-primary border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-1 mb-2">
                  Research Projects
                </h3>
                <div className="flex flex-col gap-3">
                  {RESEARCH_PROJECTS.map((res) => (
                    <div key={res.id}>
                      <div className="flex justify-between gap-2">
                        <p className="font-title text-title-md">{res.title}</p>
                        <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {res.year}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {res.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements & Certifications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-mono text-[12px] tracking-wider uppercase text-light-primary dark:text-dark-primary border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-1 mb-2">
                    Achievements
                  </h3>
                  <ul className="list-disc pl-5 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant flex flex-col gap-1">
                    {ACHIEVEMENTS.map((a) => (
                      <li key={a.id}>{a.detail}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-[12px] tracking-wider uppercase text-light-primary dark:text-dark-primary border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-1 mb-2">
                    Certifications
                  </h3>
                  <ul className="list-disc pl-5 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant flex flex-col gap-1">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.id}>
                        {c.title} – {c.issuer}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
