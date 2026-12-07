import { useEffect, useState } from 'react';
import { MARQUEE_ITEMS, PROFILE } from '../../data/portfolioData';

function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 950;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <span className="tabular-nums">
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

export function TelemetryBar() {
  return (
    <div className="grid grid-cols-3 gap-gutter-md pt-6 border-t border-light-outline-variant dark:border-dark-outline-variant">
      {PROFILE.metrics.map((metric) => {
        const colorClass =
          metric.accent === 'primary'
            ? 'text-light-primary dark:text-dark-primary'
            : metric.accent === 'secondary'
            ? 'text-light-secondary dark:text-dark-secondary'
            : 'text-light-on-surface dark:text-dark-on-surface';

        return (
          <div key={metric.label} className="flex flex-col gap-gutter-xs">
            <span className={`font-title text-headline-md ${colorClass}`}>
              <AnimatedCounter
                target={metric.numericTarget}
                prefix={metric.prefix}
                suffix={metric.suffix}
              />
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {metric.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function KineticMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="w-full overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-lowest py-3 select-none">
      <div className="marquee-track items-center gap-8">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="inline-flex items-center gap-8 shrink-0">
            <span className="font-mono text-mono-sm tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-light-primary dark:bg-dark-primary" />
          </div>
        ))}
      </div>
    </div>
  );
}
