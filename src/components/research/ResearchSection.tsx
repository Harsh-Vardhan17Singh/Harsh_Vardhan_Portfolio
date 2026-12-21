import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Microscope } from 'lucide-react';
import { RESEARCH_PROJECTS, ResearchItem } from '../../data/portfolioData';
import { ResearchModal } from './ResearchModal';

export function ResearchSection() {
  const [selectedResearch, setSelectedResearch] = useState<ResearchItem | null>(null);

  return (
    <>
      <section
        id="research"
        className="max-w-7xl mx-auto px-page-margin py-16 lg:py-24 border-b border-light-outline-variant dark:border-dark-outline-variant scroll-mt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-gutter-xs mb-10"
        >
          <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
            ACADEMIC RESEARCH · 2026
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Security &amp; AI Research
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {RESEARCH_PROJECTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col justify-between gap-gutter-md hover:border-light-primary/60 dark:hover:border-dark-primary/60 transition-colors"
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <span
                    className={`font-mono text-mono-sm ${
                      item.accent === 'secondary'
                        ? 'text-light-secondary dark:text-dark-secondary'
                        : 'text-light-primary dark:text-dark-primary'
                    }`}
                  >
                    {item.category}
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {item.title}
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {item.summary}
                </p>
              </div>

              <div className="pt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <Microscope className="w-3.5 h-3.5" />
                  <span>Interactive Simulation Included</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedResearch(item)}
                  data-cursor="INSPECT"
                  className="inline-flex items-center gap-1 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
                >
                  <span>Inspect Brief</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <ResearchModal item={selectedResearch} onClose={() => setSelectedResearch(null)} />
    </>
  );
}
