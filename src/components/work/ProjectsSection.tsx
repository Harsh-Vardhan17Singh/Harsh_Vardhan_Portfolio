import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink, Play } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/portfolioData';
import { EchoStreamSandbox } from './EchoStreamSandbox';
import { PanopticonDemoModal } from './PanopticonDemoModal';

function TiltMediaCard({ project }: { project: ProjectItem }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rx: -y * 8, ry: x * 8 });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg overflow-hidden shadow-sm hover:border-light-primary/60 dark:hover:border-dark-primary/60"
    >
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="w-full h-72 lg:h-80 object-cover object-top transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full glass-panel bg-light-surface/85 dark:bg-dark-surface/85 border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[11px] text-light-on-surface dark:text-dark-on-surface">
          {project.date}
        </div>
      </div>
      <div className="px-5 py-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between bg-light-surface-container-low dark:bg-dark-surface-container">
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {project.imageCaption}
        </span>
        <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums">
          PRODUCTION BUILD
        </span>
      </div>
    </div>
  );
}

function ArchitecturePipeline({
  nodes,
  accent,
}: {
  nodes: { label: string; sub: string }[];
  accent: 'primary' | 'secondary';
}) {
  return (
    <div className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container p-3">
      <span className="font-mono text-[10px] tracking-wider uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant block mb-2">
        SYSTEM DATA FLOW
      </span>
      <div className="flex flex-wrap items-center gap-1.5">
        {nodes.map((node, idx) => (
          <div key={node.label} className="flex items-center gap-1.5">
            <div className="px-2.5 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
              <span
                className={`block font-mono text-[11px] font-semibold ${
                  accent === 'primary'
                    ? 'text-light-primary dark:text-dark-primary'
                    : 'text-light-secondary dark:text-dark-secondary'
                }`}
              >
                {node.label}
              </span>
              <span className="block font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {node.sub}
              </span>
            </div>
            {idx < nodes.length - 1 && (
              <ArrowRight className="w-3.5 h-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [panopticonTab, setPanopticonTab] = useState<'arch' | 'cap' | 'highlights'>('arch');
  const [panopticonModalOpen, setPanopticonModalOpen] = useState(false);

  const panopticon = PROJECTS[0];
  const echostream = PROJECTS[1];

  return (
    <>
      <section
        id="work"
        className="max-w-7xl mx-auto px-page-margin py-16 lg:py-24 border-b border-light-outline-variant dark:border-dark-outline-variant scroll-mt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
              SELECTED SYSTEMS · 2026
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Flagship Engineering Work
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md text-pretty">
            Production-oriented AI platforms combining graph neural networks, high-speed APIs, and interactive investigation workflows.
          </p>
        </motion.div>

        <div className="flex flex-col gap-16">
          {/* Project 1: Panopticon */}
          <motion.article
            id="project-panopticon"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start scroll-mt-24"
          >
            <div className="lg:col-span-6">
              <TiltMediaCard project={panopticon} />
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  {panopticon.tag}
                </span>
                <span className="text-light-outline-variant dark:text-dark-outline-variant">/</span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {panopticon.stackLabel}
                </span>
              </div>

              <h3 className="font-title text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
                {panopticon.title}
              </h3>

              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {panopticon.summary}
              </p>

              {/* Interactive Tabs */}
              <div className="w-full pt-2">
                <div
                  role="tablist"
                  aria-label="Panopticon details"
                  className="flex items-center gap-gutter-lg border-b border-light-outline-variant dark:border-dark-outline-variant"
                >
                  {[
                    { id: 'arch', label: 'Architecture' },
                    { id: 'cap', label: 'Capabilities' },
                    { id: 'highlights', label: 'Key Deliverables' },
                  ].map((tab) => {
                    const active = panopticonTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => setPanopticonTab(tab.id as 'arch' | 'cap' | 'highlights')}
                        className={`relative pb-2.5 font-label text-label-lg transition-colors duration-state-change ${
                          active
                            ? 'text-light-on-surface dark:text-dark-on-surface'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                        }`}
                      >
                        {tab.label}
                        {active && (
                          <motion.span
                            layoutId="panopticon-tab-line"
                            className="absolute left-0 right-0 -bottom-[1px] h-0.5 bg-light-primary dark:bg-dark-primary"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 min-h-[84px]">
                  {panopticonTab === 'arch' && (
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {panopticon.architecture}
                    </p>
                  )}
                  {panopticonTab === 'cap' && (
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {panopticon.capabilities}
                    </p>
                  )}
                  {panopticonTab === 'highlights' && (
                    <ul className="flex flex-col gap-2">
                      {panopticon.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-light-primary dark:text-dark-primary mt-1 shrink-0" />
                          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Tech pills */}
              <div className="flex flex-wrap gap-2">
                {panopticon.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ArchitecturePipeline
                accent="primary"
                nodes={[
                  { label: 'Next.js UI', sub: 'Investigation' },
                  { label: 'FastAPI', sub: 'Risk API' },
                  { label: 'Neo4j', sub: '6 Entities' },
                  { label: 'GraphSAGE', sub: '+ Louvain' },
                ]}
              />

              {/* Working Action Buttons */}
              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <button
                  type="button"
                  onClick={() => setPanopticonModalOpen(true)}
                  data-cursor="DEMO"
                  className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container transition-all active:scale-95"
                >
                  <Play className="w-4 h-4" />
                  <span>Launch Interactive Graph</span>
                </button>
                {panopticon.liveUrl && (
                  <a
                    href={panopticon.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-label text-label-lg hover:opacity-90 transition-all"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={panopticon.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg hover:border-light-primary dark:hover:border-dark-primary transition-colors"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.article>

          {/* Project 2: EchoStream */}
          <motion.article
            id="project-echostream"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start pt-10 border-t border-light-outline-variant dark:border-dark-outline-variant scroll-mt-24"
          >
            <div className="lg:col-span-6 lg:order-2 flex flex-col gap-gutter-md">
              <TiltMediaCard project={echostream} />
              <ArchitecturePipeline
                accent="secondary"
                nodes={[
                  { label: '1 Source', sub: 'Input Text' },
                  { label: 'Flask API', sub: 'Orchestrator' },
                  { label: 'LLM Engine', sub: 'Parallel Gen' },
                  { label: '5 Channels', sub: '<10s Target' },
                ]}
              />
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap gap-2">
                  {echostream.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {echostream.liveUrl && (
                    <a
                      href={echostream.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="LIVE"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-label text-label-md hover:opacity-90 active:scale-95 transition-all"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={echostream.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:border-light-secondary dark:hover:border-dark-secondary transition-colors"
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
                  {echostream.tag}
                </span>
                <span className="text-light-outline-variant dark:text-dark-outline-variant">/</span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  5 OUTPUT FORMATS · 10S TURNAROUND
                </span>
              </div>

              <h3 className="font-title text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
                {echostream.title}
              </h3>

              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {echostream.summary}
              </p>

              <EchoStreamSandbox />
            </div>
          </motion.article>
        </div>
      </section>

      <PanopticonDemoModal
        open={panopticonModalOpen}
        onClose={() => setPanopticonModalOpen(false)}
      />
    </>
  );
}
