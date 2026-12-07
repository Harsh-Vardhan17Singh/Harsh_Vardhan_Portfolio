import { useEffect, useRef } from 'react';

interface ParticleFieldCanvasProps {
  isDark: boolean;
  pulseTrigger: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function ParticleFieldCanvas({
  isDark,
  pulseTrigger,
  containerRef,
}: ParticleFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<
    { x: number; y: number; z: number; vx: number; vy: number; vz: number; tone: 'primary' | 'secondary' }[]
  >([]);
  const burstRef = useRef(0);

  useEffect(() => {
    if (pulseTrigger > 0) {
      burstRef.current = 1;
      particlesRef.current.forEach((p) => {
        p.vx += (Math.random() - 0.5) * 3.2;
        p.vy += (Math.random() - 0.5) * 3.2;
      });
    }
  }, [pulseTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let pw = 900;
    let ph = 380;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pointerX = 0;
    let pointerY = 0;

    particlesRef.current = Array.from({ length: 54 }, (_, i) => ({
      x: (Math.random() - 0.5) * 900,
      y: (Math.random() - 0.5) * 420,
      z: Math.random() * 400 + 80,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      vz: (Math.random() - 0.5) * 0.6,
      tone: i % 2 === 0 ? 'primary' : 'secondary',
    }));

    const resize = () => {
      const rect = container.getBoundingClientRect();
      pw = rect.width || 900;
      ph = rect.height || 380;
      canvas.width = pw * dpr;
      canvas.height = ph * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / pw - 0.5) * 48;
      pointerY = ((e.clientY - rect.top) / ph - 0.5) * 34;
    };

    container.addEventListener('pointermove', onMove);

    const tick = () => {
      ctx.clearRect(0, 0, pw, ph);
      if (burstRef.current > 0) {
        burstRef.current = Math.max(0, burstRef.current - 0.02);
      }

      const focal = 360;
      const projected: { sx: number; sy: number; scale: number; tone: 'primary' | 'secondary' }[] = [];

      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;
        p.vx *= 0.992;
        p.vy *= 0.992;
        if (Math.abs(p.vx) < 0.15) p.vx += (Math.random() - 0.5) * 0.05;
        if (Math.abs(p.vy) < 0.15) p.vy += (Math.random() - 0.5) * 0.05;

        if (p.x < -520 || p.x > 520) p.vx *= -1;
        if (p.y < -260 || p.y > 260) p.vy *= -1;
        if (p.z < 60 || p.z > 480) p.vz *= -1;

        const scale = focal / (focal + p.z);
        projected.push({
          sx: pw / 2 + (p.x - pointerX) * scale,
          sy: ph / 2 + (p.y - pointerY) * scale,
          scale,
          tone: p.tone,
        });
      });

      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (dist < 115) {
            const alpha = (1 - dist / 115) * (isDark ? 0.24 : 0.15);
            ctx.strokeStyle =
              a.tone === 'primary'
                ? `rgba(255,180,166,${alpha})`
                : `rgba(128,213,203,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      projected.forEach((pt) => {
        const r = Math.max(1.2, pt.scale * (3.2 + burstRef.current * 2.4));
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fillStyle =
          pt.tone === 'primary'
            ? isDark
              ? 'rgba(255,180,166,0.75)'
              : 'rgba(181,29,4,0.55)'
            : isDark
            ? 'rgba(128,213,203,0.75)'
            : 'rgba(0,106,99,0.55)';
        ctx.fill();
      });

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      container.removeEventListener('pointermove', onMove);
    };
  }, [isDark, containerRef]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
