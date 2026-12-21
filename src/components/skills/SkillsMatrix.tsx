import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { SKILLS, SKILL_CATEGORIES_FULL, SkillCardItem } from '../../data/portfolioData';
import { ParticleFieldCanvas } from './ParticleFieldCanvas';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI / ML' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'security', label: 'Security & DBs' },
] as const;

type FilterId = (typeof FILTERS)[number]['id'];

function Skill3DCard({
  skill,
  dimmed,
  selected,
  onSelect,
}: {
  skill: SkillCardItem;
  dimmed: boolean;
  selected: boolean;
  onSelect: () => void;
}) {
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) translateZ(0px)');

  return (
    <button
      type="button"
      onClick={onSelect}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setTransform(
          `rotateX(${(-y * 14).toFixed(2)}deg) rotateY(${(x * 14).toFixed(2)}deg) translateZ(8px)`
        );
      }}
      onPointerLeave={() => {
        setTransform('rotateX(0deg) rotateY(0deg) translateZ(0px)');
      }}
      style={{ transform }}
      className={`text-left skill-3d-card glass-panel bg-light-surface-container-lowest/90 dark:bg-dark-surface-container/90 border rounded-lg p-4 transition-all ${
        selected
          ? 'border-light-primary dark:border-dark-primary ring-1 ring-light-primary/40 dark:ring-dark-primary/40'
          : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
      } ${dimmed ? 'opacity-25 scale-[0.98]' : 'opacity-100'}`}
    >
      <div className="skill-3d-inner flex flex-col gap-gutter-xs">
        <span
          className={`font-mono text-mono-sm ${
            skill.accent === 'primary'
              ? 'text-light-primary dark:text-dark-primary'
              : 'text-light-secondary dark:text-dark-secondary'
          }`}
        >
          {skill.eyebrow}
        </span>
        <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
          {skill.title}
        </span>
        <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {skill.subtitle}
        </span>
        <div className="mt-2 w-full h-1 bg-light-outline-variant/50 dark:bg-dark-outline-variant/50 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${
              skill.accent === 'primary'
                ? 'bg-light-primary dark:bg-dark-primary'
                : 'bg-light-secondary dark:bg-dark-secondary'
            }`}
            style={{ width: `${skill.proficiency}%` }}
          />
        </div>
      </div>
    </button>
  );
}

export function SkillsMatrix({ isDark }: { isDark: boolean }) {
  const [filter, setFilter] = useState<FilterId>('all');
  const [pulseTrigger, setPulseTrigger] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<SkillCardItem>(SKILLS[0]);
  const [showFullTaxonomy, setShowFullTaxonomy] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  return (
    <section
      id="stack"
      className="max-w-7xl mx-auto px-page-margin py-16 lg:py-24 border-b border-light-outline-variant dark:border-dark-outline-variant scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div>
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
              INTERACTIVE 3D MATRIX · PARTICLE FIELD
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Technical Stack &amp; Credentials
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter technical skills">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={active}
                  className={`px-4 py-1.5 rounded-full border font-mono text-label-sm transition-colors duration-state-change ${
                    active
                      ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface border-transparent'
                      : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline-variant dark:border-dark-outline-variant hover:border-light-outline'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Particle Stage + Interactive 3D Cards */}
        <div
          ref={containerRef}
          className="relative rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-lowest overflow-hidden p-5 lg:p-6"
        >
          <ParticleFieldCanvas
            isDark={isDark}
            pulseTrigger={pulseTrigger}
            containerRef={containerRef}
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-gutter-sm mb-5 pb-3 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Hover cards for 3D tilt · Click any card to inspect applied projects
            </span>
            <button
              type="button"
              onClick={() => setPulseTrigger((c) => c + 1)}
              className="shrink-0 inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-mono text-label-sm hover:bg-light-primary-container active:scale-95 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Pulse Field</span>
            </button>
          </div>

          <div className="skills-3d-stage relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {SKILLS.map((skill) => {
              const matches = filter === 'all' || skill.category.includes(filter);
              return (
                <Skill3DCard
                  key={skill.id}
                  skill={skill}
                  dimmed={!matches}
                  selected={selectedSkill.id === skill.id}
                  onSelect={() => setSelectedSkill(skill)}
                />
              );
            })}
          </div>

          {/* Selected Skill Context Strip */}
          <div className="relative z-10 mt-5 pt-4 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[12px]">
              <span className="text-light-primary dark:text-dark-primary font-semibold">
                SELECTED: {selectedSkill.title}
              </span>
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                · Applied in: {selectedSkill.usedIn.join(', ')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowFullTaxonomy((v) => !v)}
              className="self-start sm:self-auto font-mono text-[12px] text-light-secondary dark:text-dark-secondary hover:underline"
            >
              {showFullTaxonomy ? 'Hide Full Resume Skill List ↑' : 'View Full Resume Skill List ↓'}
            </button>
          </div>

          {showFullTaxonomy && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10 mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-4 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50"
            >
              {SKILL_CATEGORIES_FULL.map((cat) => (
                <div
                  key={cat.group}
                  className="p-3 rounded bg-light-surface-container-lowest/90 dark:bg-dark-surface-container/90 border border-light-outline-variant dark:border-dark-outline-variant"
                >
                  <span className="font-mono text-[11px] text-light-primary dark:text-dark-primary block mb-1.5">
                    {cat.group.toUpperCase()}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high font-mono text-[11px] text-light-on-surface dark:text-dark-on-surface"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
