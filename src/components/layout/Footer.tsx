import { ArrowUp, Copy, ExternalLink, FileText } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useToast } from '../../hooks/useToast';

interface FooterProps {
  onOpenResume: () => void;
}

export function Footer({ onOpenResume }: FooterProps) {
  const { pushToast } = useToast();

  const copyValue = (value: string, label: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    pushToast({
      message: `${label} copied to clipboard`,
      detail: value,
      tone: 'primary',
    });
  };

  return (
    <footer className="max-w-7xl w-full mx-auto px-page-margin py-12 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg no-print">
      <div className="flex flex-col gap-gutter-xs">
        <div className="flex items-center gap-2.5">
          <span className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            {PROFILE.name}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-[11px]">
            OPEN TO ROLES
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <span>{PROFILE.location}</span>
          <span>·</span>
          <button
            type="button"
            onClick={() => copyValue(PROFILE.phone, 'Phone number')}
            className="inline-flex items-center gap-1 hover:text-light-primary dark:hover:text-dark-primary transition-colors"
          >
            <span>{PROFILE.phone}</span>
            <Copy className="w-3 h-3 opacity-70" />
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => copyValue(PROFILE.email, 'Email address')}
            className="inline-flex items-center gap-1 hover:text-light-primary dark:hover:text-dark-primary transition-colors"
          >
            <span>{PROFILE.email}</span>
            <Copy className="w-3 h-3 opacity-70" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-gutter-md">
        <a
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors"
        >
          <span>LinkedIn</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-60" />
        </a>
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors"
        >
          <span>GitHub</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-60" />
        </a>
        <a
          href={PROFILE.socials.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors"
        >
          <span>LeetCode</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-60" />
        </a>
        <button
          type="button"
          onClick={onOpenResume}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Resume</span>
        </button>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Scroll back to top"
          className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </a>
      </div>
    </footer>
  );
}
