import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FileText,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useToast } from '../../hooks/useToast';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onBoostSphere: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  badge: string;
  keywords: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  isDark,
  onToggleTheme,
  onOpenResume,
  onBoostSphere,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { pushToast } = useToast();

  const actions = useMemo<CommandAction[]>(
    () => [
      {
        id: 'panopticon',
        label: 'Jump to Panopticon (Payment Graph AI)',
        badge: 'WORK 01',
        keywords: 'panopticon graph neo4j graphsage projects',
        run: () => {
          document.getElementById('project-panopticon')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'echostream',
        label: 'Jump to EchoStream (AI SaaS Pipeline)',
        badge: 'WORK 02',
        keywords: 'echostream flask llm saas repurposing projects',
        run: () => {
          document.getElementById('project-echostream')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'experience',
        label: 'Jump to Experience Timeline (Abreonix & RajSoftTravel)',
        badge: 'CAREER',
        keywords: 'experience timeline abreonix rajsofttravel iilm',
        run: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'research',
        label: 'Jump to Security & AI Research Lab',
        badge: 'RESEARCH',
        keywords: 'research nids signature cybersecurity',
        run: () => {
          document.getElementById('research')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'stack',
        label: 'Jump to 3D Skills Matrix & Particle Field',
        badge: 'STACK',
        keywords: 'skills stack python c++ nextjs typescript',
        run: () => {
          document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'achievements',
        label: 'Jump to Achievements & Lenovo LEAP Hackathon',
        badge: 'AWARDS',
        keywords: 'achievements hackathon lenovo leap awards leetcode certifications',
        run: () => {
          document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'resume',
        label: 'Open Printable Resume Dossier',
        badge: 'RESUME',
        keywords: 'resume cv pdf download print',
        run: () => {
          onOpenResume();
        },
      },
      {
        id: 'copy-portfolio-url',
        label: 'Copy Live Portfolio URL (Vercel)',
        badge: 'COPY',
        keywords: 'portfolio live url link share copy vercel',
        run: () => {
          navigator.clipboard?.writeText(PROFILE.portfolioUrl).catch(() => {});
          pushToast({
            message: 'Portfolio URL copied to clipboard',
            detail: PROFILE.portfolioUrl,
            tone: 'primary',
          });
        },
      },
      {
        id: 'copy-email',
        label: `Copy Email (${PROFILE.email})`,
        badge: 'COPY',
        keywords: 'email contact mail copy',
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          pushToast({
            message: 'Email copied to clipboard',
            detail: PROFILE.email,
            tone: 'primary',
          });
        },
      },
      {
        id: 'copy-phone',
        label: `Copy Phone (${PROFILE.phone})`,
        badge: 'COPY',
        keywords: 'phone call number copy',
        run: () => {
          navigator.clipboard?.writeText(PROFILE.phone).catch(() => {});
          pushToast({
            message: 'Phone number copied',
            detail: PROFILE.phone,
            tone: 'primary',
          });
        },
      },
      {
        id: 'open-panopticon-live',
        label: 'Open Panopticon Live Demo (Vercel)',
        badge: 'LIVE DEMO',
        keywords: 'panopticon live demo vercel graph ai',
        run: () => {
          window.open('https://panopticongraphai.vercel.app/', '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'open-echostream-live',
        label: 'Open EchoStream Live Demo (Vercel)',
        badge: 'LIVE DEMO',
        keywords: 'echostream live demo vercel app saas',
        run: () => {
          window.open('https://micro-saas-repurposing.vercel.app/', '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'open-github',
        label: 'Open GitHub Profile (Harsh-Vardhan17Singh)',
        badge: 'GITHUB',
        keywords: 'github profile repos code open',
        run: () => {
          window.open(PROFILE.socials.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'open-leetcode',
        label: 'Open LeetCode Profile (150+ Solved)',
        badge: 'LEETCODE',
        keywords: 'leetcode dsa competitive programming c++ sql',
        run: () => {
          window.open(PROFILE.socials.leetcode, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'boost-sphere',
        label: 'Trigger 3D Neural Sphere Spin Boost',
        badge: '3D FX',
        keywords: 'sphere 3d spin boost animation',
        run: () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          onBoostSphere();
          pushToast({
            message: '3D Neural Core boosted',
            tone: 'secondary',
          });
        },
      },
      {
        id: 'theme',
        label: `Switch to ${isDark ? 'Warm Ivory Light' : 'Obsidian Dark'} Theme`,
        badge: 'THEME',
        keywords: 'theme light dark mode toggle',
        run: () => {
          onToggleTheme();
        },
      },
    ],
    [isDark, onBoostSphere, onOpenResume, onToggleTheme, pushToast]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].run();
      onClose();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-black/55 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-light-primary dark:text-dark-primary" />
                <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                  HARSH_OS // COMMAND PALETTE
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="w-8 h-8 rounded flex items-center justify-center hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search Box */}
            <div className="px-4 py-2.5 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-2.5 bg-light-surface-container-low dark:bg-dark-surface-container">
              <Search className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or action..."
                className="w-full bg-transparent font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none"
              />
            </div>

            {/* Results */}
            <div className="p-2 max-h-80 overflow-y-auto flex flex-col gap-1">
              {filtered.length === 0 ? (
                <p className="py-6 text-center font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  No matching command found.
                </p>
              ) : (
                filtered.map((action, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => {
                        action.run();
                        onClose();
                      }}
                      className={`w-full text-left flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                        active
                          ? 'bg-light-surface-container dark:bg-dark-surface-container-high'
                          : 'hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                        {action.id === 'theme' ? (
                          isDark ? (
                            <Sun className="w-4 h-4 text-light-secondary dark:text-dark-secondary" />
                          ) : (
                            <Moon className="w-4 h-4 text-light-secondary dark:text-dark-secondary" />
                          )
                        ) : action.id.startsWith('copy') ? (
                          <Copy className="w-4 h-4 text-light-primary dark:text-dark-primary" />
                        ) : action.id === 'resume' ? (
                          <FileText className="w-4 h-4 text-light-secondary dark:text-dark-secondary" />
                        ) : action.id === 'boost-sphere' ? (
                          <Sparkles className="w-4 h-4 text-light-primary dark:text-dark-primary" />
                        ) : action.id.startsWith('open-') ? (
                          <ExternalLink className="w-4 h-4 text-light-secondary dark:text-dark-secondary" />
                        ) : (
                          <ArrowRight className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                        )}
                        <span>{action.label}</span>
                      </span>

                      <span className="font-mono text-[11px] text-light-primary dark:text-dark-primary shrink-0 ml-2">
                        {action.badge}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2 border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-between font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span>↑↓ Navigate · Enter Execute</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
