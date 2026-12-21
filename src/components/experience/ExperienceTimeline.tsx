import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolioData';

export function ExperienceTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = EXPERIENCES[activeIndex];

  const handlePrev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const handleNext = () => setActiveIndex((i) => Math.min(EXPERIENCES.length - 1, i + 1));

  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-page-margin py-16 lg:py-24 border-b border-light-outline-variant dark:border-dark-outline-variant scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl"
      >
        <div className="lg:col-span-4 flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
            CAREER TIMELINE · 2024 – 2028
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Interactive Experience Timeline
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Step through each milestone to trace deliverables, system architecture, and measurable engineering impact.
          </p>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label="Previous milestone"
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface disabled:opacity-35 hover:border-light-primary dark:hover:border-dark-primary transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={activeIndex === EXPERIENCES.length - 1}
              aria-label="Next milestone"
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface disabled:opacity-35 hover:border-light-primary dark:hover:border-dark-primary transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <span className="ml-2 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              0{activeIndex + 1} / 0{EXPERIENCES.length}
            </span>
          </div>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
          {/* Vertical Timeline Rail */}
          <div className="md:col-span-5 relative pl-6 flex flex-col gap-gutter-md">
            <div className="absolute left-2 top-3 bottom-3 w-0.5 bg-light-outline-variant dark:bg-dark-outline-variant" />
            <motion.div
              animate={{ height: current.stepPct }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-2 top-3 w-0.5 bg-light-primary dark:bg-dark-primary"
            />

            {EXPERIENCES.map((exp, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`relative text-left rounded-lg p-4 flex flex-col gap-gutter-xs transition-all duration-card-hover ${
                    isActive
                      ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-light-primary dark:border-dark-primary shadow-sm'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-outline dark:hover:border-dark-outline'
                  }`}
                >
                  <span
                    className={`absolute -left-5 top-5 w-3 h-3 rounded-full ring-4 ring-light-surface dark:ring-dark-surface transition-transform duration-state-change ${
                      isActive
                        ? 'bg-light-primary dark:bg-dark-primary scale-125'
                        : 'bg-light-outline-variant dark:bg-dark-outline-variant'
                    }`}
                  />
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${
                      isActive
                        ? 'text-light-primary dark:text-dark-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {exp.period}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {exp.company}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {exp.role}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated Milestone Detail Panel */}
          <div className="md:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-gutter-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant pb-4">
                  <div>
                    <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {current.company}
                    </h3>
                    <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {current.location}
                    </p>
                  </div>
                  <span className="shrink-0 self-start sm:self-auto px-3 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-label-sm tabular-nums">
                    {current.badge}
                  </span>
                </div>

                <ul className="flex flex-col gap-gutter-sm">
                  {current.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-gutter-sm">
                      {current.id === 'iilm' ? (
                        <GraduationCap className="w-5 h-5 text-light-primary dark:text-dark-primary mt-0.5 shrink-0" />
                      ) : (
                        <CheckCircle2
                          className={`w-5 h-5 mt-0.5 shrink-0 ${
                            current.accent === 'primary'
                              ? 'text-light-primary dark:text-dark-primary'
                              : 'text-light-secondary dark:text-dark-secondary'
                          }`}
                        />
                      )}
                      <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
                  {current.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-light-surface-container-low dark:bg-dark-surface-container font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
