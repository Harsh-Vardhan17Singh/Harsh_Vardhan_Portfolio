import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Code2, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, CertificationItem } from '../../data/portfolioData';

export function AchievementsGrid() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  return (
    <section className="max-w-7xl mx-auto px-page-margin py-16 lg:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant">
      <div className="flex flex-col gap-12">
        {/* Achievements */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Trophy className="w-4 h-4 text-light-primary dark:text-dark-primary" />
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
              ACHIEVEMENTS &amp; COMPETITIVE PROGRAMMING
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {ACHIEVEMENTS.map((ach, idx) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-title text-headline-md tabular-nums ${
                        ach.accent === 'primary'
                          ? 'text-light-primary dark:text-dark-primary'
                          : 'text-light-secondary dark:text-dark-secondary'
                      }`}
                    >
                      {ach.metric}
                    </span>
                    <Code2 className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mb-1">
                    {ach.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {ach.detail}
                  </p>
                </div>

                <div className="w-full h-1.5 bg-light-surface-container-high dark:bg-dark-surface-container-high rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${ach.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                    className={`h-full rounded-full ${
                      ach.accent === 'primary'
                        ? 'bg-light-primary dark:bg-dark-primary'
                        : 'bg-light-secondary dark:bg-dark-secondary'
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-light-secondary dark:text-dark-secondary" />
              <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
                CERTIFICATIONS · CLICK TO INSPECT
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {CERTIFICATIONS.map((cert) => {
              const selected = activeCert?.id === cert.id;
              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setActiveCert(selected ? null : cert)}
                  className={`text-left rounded-lg p-4 border transition-all ${
                    selected
                      ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-light-secondary dark:border-dark-secondary shadow-sm'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant hover:border-light-outline dark:hover:border-dark-outline'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      {cert.title}
                    </p>
                    <CheckCircle2 className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0 mt-0.5" />
                  </div>
                  <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                    {cert.issuer}
                  </p>
                </button>
              );
            })}
          </div>

          {activeCert && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-lg border border-light-secondary/50 dark:border-dark-secondary/50 bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <span className="font-mono text-[11px] text-light-secondary dark:text-dark-secondary">
                  {activeCert.domain.toUpperCase()} · {activeCert.issuer.toUpperCase()}
                </span>
                <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface mt-0.5">
                  {activeCert.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                className="self-start sm:self-auto font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary"
              >
                Close
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
