import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Check, Copy, ExternalLink, FileText } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useGitHubStats } from '../../hooks/useGitHubStats';
import { useMagnetic } from '../../hooks/useMagnetic';
import { useToast } from '../../hooks/useToast';
import { NeuralSphereCanvas } from './NeuralSphereCanvas';
import { KineticMarquee, TelemetryBar } from './TelemetryBar';

interface HeroSectionProps {
  isDark: boolean;
  sphereBoostTrigger: number;
  onOpenResume: () => void;
}

export function HeroSection({ isDark, sphereBoostTrigger, onOpenResume }: HeroSectionProps) {
  const [copied, setCopied] = useState(false);
  const { pushToast } = useToast();
  const githubStats = useGitHubStats();
  const magPrimary = useMagnetic(0.22);
  const magSecondary = useMagnetic(0.22);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    pushToast({
      message: 'Email copied to clipboard',
      detail: PROFILE.email,
      tone: 'primary',
    });
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <section className="max-w-7xl mx-auto px-page-margin pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Hero Left */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-gutter-sm"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono">
                <span className="relative w-2 h-2 rounded-full bg-light-secondary dark:bg-dark-secondary pulse-dot" />
                <span className="text-label-sm">AI/ML ENGINEER &amp; FULL STACK DEVELOPER</span>
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {PROFILE.university.name.toUpperCase()} · CGPA {PROFILE.university.cgpa}
              </span>
            </motion.div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block"
              >
                {PROFILE.name} —
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block"
              >
                building <em className="italic text-light-primary dark:text-dark-primary">intelligent</em> systems
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.23, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block"
              >
                that scale in production.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Interactive CTA Group */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="flex flex-wrap items-center gap-gutter-md pt-1"
            >
              <div
                ref={magPrimary.ref}
                onMouseMove={magPrimary.onMouseMove}
                onMouseLeave={magPrimary.onMouseLeave}
                style={{
                  transform: `translate3d(${magPrimary.offset.x}px, ${magPrimary.offset.y}px, 0)`,
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <a
                  href="#work"
                  data-cursor="EXPLORE"
                  className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-all duration-state-change hover:bg-light-primary-container hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span>Explore Flagship Work</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>

              <div
                ref={magSecondary.ref}
                onMouseMove={magSecondary.onMouseMove}
                onMouseLeave={magSecondary.onMouseLeave}
                style={{
                  transform: `translate3d(${magSecondary.offset.x}px, ${magSecondary.offset.y}px, 0)`,
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="COPY"
                  className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-primary"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-light-secondary dark:text-dark-secondary" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenResume}
                data-cursor="RESUME"
                className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:border-light-secondary dark:hover:border-dark-secondary"
              >
                <FileText className="w-4 h-4 text-light-secondary dark:text-dark-secondary" />
                <span>Resume Dossier</span>
              </button>
            </motion.div>

            {/* Quick Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.44 }}
              className="flex flex-wrap items-center gap-4 text-mono-sm font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                <span>GitHub{githubStats ? ` (${githubStats.publicRepos} repos)` : ''}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span>/</span>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span>/</span>
              <a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                <span>LeetCode (150+)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </motion.div>

            <TelemetryBar />
          </div>

          {/* Hero Right: 3D Engine */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <NeuralSphereCanvas isDark={isDark} externalBoostTrigger={sphereBoostTrigger} />
          </motion.div>
        </div>
      </section>

      <KineticMarquee />
    </>
  );
}
