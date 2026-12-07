import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, Sparkles, X } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[95] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0 no-print"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto glass-panel bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-high/95 border border-light-outline-variant dark:border-dark-outline-variant rounded-lg px-4 py-3 shadow-xl flex items-start gap-3"
          >
            <div className="mt-0.5 shrink-0">
              {toast.tone === 'secondary' ? (
                <Sparkles className="w-4 h-4 text-light-secondary dark:text-dark-secondary" />
              ) : toast.tone === 'neutral' ? (
                <Info className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-light-primary dark:text-dark-primary" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                {toast.message}
              </p>
              {toast.detail && (
                <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate mt-0.5">
                  {toast.detail}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
