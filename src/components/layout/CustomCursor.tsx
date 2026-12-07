import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [role="tab"]');

      if (cursorTarget) {
        setCursorText(cursorTarget.getAttribute('data-cursor'));
        setIsHovering(true);
      } else if (interactive) {
        setCursorText(null);
        setIsHovering(true);
      } else {
        setCursorText(null);
        setIsHovering(false);
      }
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      {/* Outer spring ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isPressed ? 0.8 : cursorText ? 1.8 : isHovering ? 1.35 : 1,
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
      >
        <div
          className={`rounded-full border transition-colors duration-150 flex items-center justify-center ${
            cursorText
              ? 'w-14 h-14 bg-light-primary/90 dark:bg-dark-primary/90 border-transparent text-light-on-primary dark:text-dark-on-primary shadow-lg'
              : isHovering
              ? 'w-9 h-9 border-light-primary dark:border-dark-primary bg-light-primary/10 dark:bg-dark-primary/10'
              : 'w-7 h-7 border-light-outline/60 dark:border-dark-outline/60'
          }`}
        >
          {cursorText && (
            <span className="font-mono text-[9px] font-semibold tracking-wider uppercase">
              {cursorText}
            </span>
          )}
        </div>
      </motion.div>

      {/* Center precision dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{ scale: cursorText ? 0 : isPressed ? 1.6 : 1 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-light-primary dark:bg-dark-primary"
      />
    </div>
  );
}
