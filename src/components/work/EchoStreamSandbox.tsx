import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Play, RotateCcw } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

const FORMATS = [
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'thread', label: 'Thread' },
  { id: 'blog', label: 'Blog' },
  { id: 'digest', label: 'Digest' },
  { id: 'script', label: 'Script' },
] as const;

type FormatId = (typeof FORMATS)[number]['id'];

const SAMPLE_SOURCES = [
  {
    id: 'panopticon',
    label: 'Graph AI Launch',
    sourceText:
      'Panopticon combines Neo4j relationship modeling with GraphSAGE embeddings and Louvain community detection to uncover coordinated payment fraud rings.',
  },
  {
    id: 'cyber',
    label: 'LLM Security Eval',
    sourceText:
      'Automated prompt regression harnesses and structured API testing boosted LLM response quality by 20% across production cybersecurity workflows.',
  },
];

function buildFormatOutput(source: string, format: FormatId): string {
  const short = source.trim();
  switch (format) {
    case 'linkedin':
      return `Shipping smarter AI systems requires structure, not guesswork.\n\n${short}\n\nKey takeaway: pair deterministic data models with measurable eval loops. #AIEngineering #FullStack`;
    case 'thread':
      return `1/3 How we engineered faster intelligence:\n${short}\n\n2/3 Architecture: FastAPI / Flask + structured pipelines.\n3/3 Result: Reliable production outputs in <10s.`;
    case 'blog':
      return `## Architectural Deep Dive\n\n${short}\n\n### Why It Matters\nBy isolating orchestration from storage, teams ship multi-channel workflows with predictable latency.`;
    case 'digest':
      return `• Headline: Production AI Pipeline Update\n• Summary: ${short}\n• Turnaround: 8.4s across 5 formats`;
    case 'script':
      return `[00:00 - HOOK] "Most AI tools stop at a single prompt."\n[00:04 - CORE] "${short}"\n[00:12 - CTA] "Try the live workflow now."`;
  }
}

export function EchoStreamSandbox() {
  const [sourceIdx, setSourceIdx] = useState(0);
  const [customText, setCustomText] = useState(SAMPLE_SOURCES[0].sourceText);
  const [isRunning, setIsRunning] = useState(false);
  const [completed, setCompleted] = useState<FormatId[]>([]);
  const [activeFormat, setActiveFormat] = useState<FormatId>('linkedin');
  const [elapsed, setElapsed] = useState<string>('Ready');
  const [copied, setCopied] = useState(false);
  const { pushToast } = useToast();

  const runSplit = () => {
    if (isRunning) return;
    setIsRunning(true);
    setCompleted([]);
    setElapsed('Streaming 5 formats...');

    FORMATS.forEach((fmt, idx) => {
      setTimeout(() => {
        setCompleted((prev) => [...prev, fmt.id]);
        if (idx === 0) setActiveFormat(fmt.id);
        if (idx === FORMATS.length - 1) {
          setIsRunning(false);
          setElapsed('Completed 5 formats in 8.4s · Ready to publish');
          pushToast({
            message: 'EchoStream generated 5 formats',
            detail: '8.4s turnaround · Click any pill to inspect',
            tone: 'secondary',
          });
        }
      }, (idx + 1) * 190);
    });
  };

  const handleSelectSample = (idx: number) => {
    setSourceIdx(idx);
    setCustomText(SAMPLE_SOURCES[idx].sourceText);
    setCompleted([]);
    setElapsed('Ready — click "Run Split"');
  };

  const currentOutput = buildFormatOutput(customText || SAMPLE_SOURCES[0].sourceText, activeFormat);

  const handleCopy = () => {
    navigator.clipboard?.writeText(currentOutput).catch(() => {});
    setCopied(true);
    pushToast({
      message: `Copied ${activeFormat.toUpperCase()} output`,
      tone: 'secondary',
    });
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-4 flex flex-col gap-gutter-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
          INTERACTIVE PIPELINE SANDBOX
        </span>
        <div className="flex items-center gap-1.5">
          {SAMPLE_SOURCES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectSample(idx)}
              className={`px-2 py-1 rounded font-mono text-[11px] border transition-colors ${
                sourceIdx === idx
                  ? 'border-light-secondary dark:border-dark-secondary text-light-secondary dark:text-dark-secondary bg-light-surface-container-lowest dark:bg-dark-surface-container-low'
                  : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              {s.label}
            </button>
          ))}
          <button
            type="button"
            onClick={runSplit}
            disabled={isRunning}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-mono text-label-sm hover:opacity-90 disabled:opacity-60 active:scale-95 transition-all"
          >
            {isRunning ? (
              <RotateCcw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            <span>{isRunning ? 'Running...' : 'Run Split'}</span>
          </button>
        </div>
      </div>

      {/* Editable Source Prompt */}
      <textarea
        value={customText}
        onChange={(e) => setCustomText(e.target.value)}
        rows={2}
        aria-label="Source content for EchoStream"
        className="w-full rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-secondary dark:focus:border-dark-secondary resize-none"
      />

      {/* 5 Format Pills */}
      <div className="grid grid-cols-5 gap-gutter-xs pt-1">
        {FORMATS.map((fmt) => {
          const isDone = completed.includes(fmt.id);
          const isActive = activeFormat === fmt.id;
          return (
            <motion.button
              key={fmt.id}
              type="button"
              onClick={() => setActiveFormat(fmt.id)}
              animate={isDone ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 0.25 }}
              className={`px-2 py-1.5 rounded-sm border text-center font-mono text-mono-sm transition-all ${
                isActive
                  ? 'border-light-secondary dark:border-dark-secondary bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-semibold'
                  : isDone
                  ? 'border-light-secondary/50 dark:border-dark-secondary/50 bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface'
                  : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              {fmt.label}
            </motion.button>
          );
        })}
      </div>

      {/* Live Preview Output */}
      <div className="rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase text-light-secondary dark:text-dark-secondary">
            Output Preview · {activeFormat}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <pre className="whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {currentOutput}
        </pre>
      </div>

      <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {elapsed}
      </p>
    </div>
  );
}
