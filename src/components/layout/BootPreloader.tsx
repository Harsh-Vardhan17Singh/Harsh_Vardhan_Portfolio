import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface BootPreloaderProps {
  onComplete?: () => void;
}

const BOOT_SESSION_KEY = 'hvs-booted-v1';

export function BootPreloader({ onComplete }: BootPreloaderProps) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem(BOOT_SESSION_KEY) !== '1';
  });
  const [progress, setProgress] = useState(0);

  const finishBoot = useCallback(() => {
    try {
      sessionStorage.setItem(BOOT_SESSION_KEY, '1');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (!visible) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      finishBoot();
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishBoot();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    let frame = 0;
    const start = performance.now();
    const duration = 850;

    const step = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frame = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          finishBoot();
        }, 160);
      }
    };

    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, finishBoot]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[100] bg-light-surface dark:bg-dark-surface flex flex-col justify-between p-6 md:p-12 border-b border-light-outline-variant dark:border-dark-outline-variant select-none"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-light-primary dark:bg-dark-primary animate-pulse" />
              <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tracking-wider">
                HVS // CORE_BOOT
              </span>
            </div>
            <button
              type="button"
              onClick={finishBoot}
              className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
            >
              SKIP [ESC]
            </button>
          </div>

          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary mb-3"
            >
              INITIALIZING GRAPH INTELLIGENCE &amp; LLM SYSTEMS...
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="font-display text-4xl md:text-6xl text-light-on-surface dark:text-dark-on-surface"
            >
              Harsh Vardhan <em className="italic text-light-primary dark:text-dark-primary">Singh</em>
            </motion.h2>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span>LOADING 3D NEURAL MATRIX</span>
              <span className="tabular-nums text-light-on-surface dark:text-dark-on-surface font-semibold">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
            <div className="w-full h-0.5 bg-light-outline-variant dark:bg-dark-outline-variant overflow-hidden rounded-full">
              <div
                className="h-full bg-light-primary dark:bg-dark-primary transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
