import { useEffect, useRef, useState } from 'react';
import { Globe, Network, Sparkles, Zap } from 'lucide-react';

type VisualMode = 'sphere' | 'graph' | 'stream';

interface NeuralSphereCanvasProps {
  isDark: boolean;
  externalBoostTrigger?: number;
}

export function NeuralSphereCanvas({ isDark, externalBoostTrigger = 0 }: NeuralSphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boostRef = useRef(0);
  const modeRef = useRef<VisualMode>('sphere');
  const [mode, setMode] = useState<VisualMode>('sphere');
  const [nodeCountLabel, setNodeCountLabel] = useState('72 Fibonacci Nodes');

  useEffect(() => {
    modeRef.current = mode;
    if (mode === 'sphere') setNodeCountLabel('72 Fibonacci Nodes · Synaptic');
    if (mode === 'graph') setNodeCountLabel('6 Entity Types · GraphSAGE');
    if (mode === 'stream') setNodeCountLabel('1 → 5 Parallel LLM Streams');
  }, [mode]);

  useEffect(() => {
    if (externalBoostTrigger > 0) {
      boostRef.current = 0.095;
    }
  }, [externalBoostTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 480;
    let height = 360;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let rotY = 0;
    let rotX = 0.25;
    let velY = 0.006;
    let velX = 0.002;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let time = 0;

    // 72 Fibonacci sphere points
    const sphereCount = 72;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const spherePts = Array.from({ length: sphereCount }, (_, i) => {
      const y = 1 - (i / (sphereCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        tone: i % 3,
      };
    });

    // 6-entity payment graph clusters
    const entityLabels = ['ACCT', 'MRCH', 'DEV', 'IP', 'CARD', 'CLST'];
    const graphNodes = Array.from({ length: 18 }, (_, i) => {
      const ring = i < 6 ? 0.42 : 0.88;
      const angle = (i / (i < 6 ? 6 : 12)) * Math.PI * 2;
      const yOff = ((i % 5) - 2) * 0.26;
      return {
        x: Math.cos(angle) * ring,
        y: yOff,
        z: Math.sin(angle) * ring,
        isCore: i < 6,
        label: i < 6 ? entityLabels[i] : '',
        tone: i % 3,
      };
    });

    function resize() {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width || 480;
      height = rect.height || 360;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        velY = dx * 0.004;
        velX = dy * 0.004;
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        velY += (((e.clientX - rect.left) / width - 0.5) * 0.025 - velY) * 0.08;
        velX += (((e.clientY - rect.top) / height - 0.5) * 0.018 - velX) * 0.08;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    function render() {
      if (!ctx) return;
      time += 0.018;
      ctx.clearRect(0, 0, width, height);

      if (boostRef.current > 0) {
        velY += boostRef.current;
        boostRef.current *= 0.85;
        if (boostRef.current < 0.001) boostRef.current = 0;
      }

      rotY += velY;
      rotX += velX;
      velY = velY * 0.96 + 0.005 * 0.04;
      velX = velX * 0.96 + 0.0018 * 0.04;

      const primary = isDark ? '#FFB4A6' : '#B51D04';
      const secondary = isDark ? '#80D5CB' : '#006A63';
      const neutral = isDark ? '#C7C2B8' : '#1A1917';
      const edgeLine = isDark ? 'rgba(199, 194, 184, 0.14)' : 'rgba(87, 83, 78, 0.14)';

      const cy = Math.cos(rotY);
      const sy = Math.sin(rotY);
      const cx = Math.cos(rotX);
      const sx = Math.sin(rotX);
      const rad = Math.min(width, height) * 0.34;

      const project = (x: number, y: number, z: number) => {
        const x1 = x * cy - z * sy;
        const z1 = z * cy + x * sy;
        const y2 = y * cx - z1 * sx;
        const z2 = z1 * cx + y * sx;
        const scale = 2.4 / (2.4 - z2 * 0.65);
        return {
          sx: width / 2 + x1 * rad * scale,
          sy: height / 2 + y2 * rad * scale,
          z: z2,
          scale,
        };
      };

      // Ambient orbital ring
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(128, 213, 203, 0.12)' : 'rgba(0, 106, 99, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(width / 2, height / 2, rad * 1.18, rad * 0.42, rotX * 0.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      if (modeRef.current === 'sphere') {
        const projected = spherePts
          .map((p, idx) => ({ ...project(p.x, p.y, p.z), tone: p.tone, idx }))
          .sort((a, b) => a.z - b.z);

        // Nearest synaptic connections
        for (let i = 0; i < projected.length; i++) {
          for (let j = i + 1; j < projected.length; j++) {
            const a = projected[i];
            const b = projected[j];
            const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (dist < rad * 0.48) {
              const pulse = 0.5 + 0.5 * Math.sin(time * 2 + (a.idx + b.idx) * 0.25);
              ctx.strokeStyle =
                a.tone === 0
                  ? isDark
                    ? `rgba(255, 180, 166, ${0.08 + pulse * 0.12})`
                    : `rgba(181, 29, 4, ${0.07 + pulse * 0.1})`
                  : edgeLine;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
            }
          }
        }

        projected.forEach((pt) => {
          const pulseScale = 1 + 0.15 * Math.sin(time * 2.5 + pt.idx);
          const r = Math.max(2, pt.scale * 3.8 * pulseScale);
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
          ctx.fillStyle = pt.tone === 0 ? primary : pt.tone === 1 ? secondary : neutral;
          ctx.fill();
        });
      } else if (modeRef.current === 'graph') {
        const projected = graphNodes
          .map((n, i) => ({ ...project(n.x, n.y, n.z), ...n, i }))
          .sort((a, b) => a.z - b.z);

        // Edges connecting core and satellite entities
        for (let i = 0; i < projected.length; i++) {
          for (let j = i + 1; j < projected.length; j++) {
            const a = projected[i];
            const b = projected[j];
            if (a.isCore || b.isCore) {
              const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
              if (d < rad * 0.95) {
                ctx.strokeStyle =
                  a.isCore && b.isCore
                    ? isDark
                      ? 'rgba(255, 180, 166, 0.35)'
                      : 'rgba(181, 29, 4, 0.3)'
                    : isDark
                    ? 'rgba(128, 213, 203, 0.18)'
                    : 'rgba(0, 106, 99, 0.18)';
                ctx.lineWidth = a.isCore && b.isCore ? 1.4 : 1;
                ctx.beginPath();
                ctx.moveTo(a.sx, a.sy);
                ctx.lineTo(b.sx, b.sy);
                ctx.stroke();
              }
            }
          }
        }

        projected.forEach((pt) => {
          const r = pt.isCore ? Math.max(5, pt.scale * 7.5) : Math.max(2.5, pt.scale * 3.8);
          if (pt.isCore) {
            ctx.beginPath();
            ctx.arc(pt.sx, pt.sy, r + 4 + Math.sin(time * 3 + pt.i) * 2, 0, Math.PI * 2);
            ctx.strokeStyle = isDark ? 'rgba(255, 180, 166, 0.3)' : 'rgba(181, 29, 4, 0.25)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
          ctx.fillStyle = pt.isCore ? primary : secondary;
          ctx.fill();

          if (pt.label) {
            ctx.font = '600 9px "Spline Sans Mono", monospace';
            ctx.fillStyle = neutral;
            ctx.fillText(pt.label, pt.sx + r + 4, pt.sy + 3);
          }
        });
      } else {
        // LLM 1 -> 5 Stream Prism Mode
        const sourceX = width * 0.18;
        const sourceY = height * 0.5;
        const prismX = width * 0.44;
        const prismY = height * 0.5;

        // Input beam
        ctx.strokeStyle = primary;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(sourceX, sourceY);
        ctx.lineTo(prismX, prismY);
        ctx.stroke();

        // Animated input photon
        const pT = (time * 0.9) % 1;
        ctx.beginPath();
        ctx.arc(sourceX + (prismX - sourceX) * pT, sourceY, 4, 0, Math.PI * 2);
        ctx.fillStyle = primary;
        ctx.fill();

        // Central rotating prism triangle
        const pSize = 30;
        const angle = rotY * 0.8;
        ctx.save();
        ctx.translate(prismX, prismY);
        ctx.rotate(Math.sin(angle) * 0.25);
        ctx.strokeStyle = secondary;
        ctx.lineWidth = 2;
        ctx.fillStyle = isDark ? 'rgba(128, 213, 203, 0.12)' : 'rgba(0, 106, 99, 0.1)';
        ctx.beginPath();
        ctx.moveTo(0, -pSize);
        ctx.lineTo(pSize * 0.9, pSize * 0.75);
        ctx.lineTo(-pSize * 0.9, pSize * 0.75);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 5 output format streams
        const outputs = ['LinkedIn', 'X Thread', 'Blog Post', 'Digest', 'Script'];
        outputs.forEach((label, idx) => {
          const targetX = width * 0.82;
          const targetY = height * (0.2 + idx * 0.15);

          ctx.strokeStyle = idx % 2 === 0 ? secondary : primary;
          ctx.globalAlpha = 0.45;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(prismX + 16, prismY);
          ctx.bezierCurveTo(
            prismX + 60,
            prismY,
            targetX - 60,
            targetY,
            targetX,
            targetY
          );
          ctx.stroke();
          ctx.globalAlpha = 1;

          // Stream packet
          const t = (time * 0.7 + idx * 0.17) % 1;
          const omt = 1 - t;
          const x =
            omt * omt * omt * (prismX + 16) +
            3 * omt * omt * t * (prismX + 60) +
            3 * omt * t * t * (targetX - 60) +
            t * t * t * targetX;
          const y =
            omt * omt * omt * prismY +
            3 * omt * omt * t * prismY +
            3 * omt * t * t * targetY +
            t * t * t * targetY;

          ctx.beginPath();
          ctx.arc(x, y, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = idx % 2 === 0 ? secondary : primary;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(targetX, targetY, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = neutral;
          ctx.fill();

          ctx.font = '500 10px "Spline Sans Mono", monospace';
          ctx.fillStyle = neutral;
          ctx.fillText(label, targetX + 10, targetY + 3.5);
        });
      }

      animId = requestAnimationFrame(render);
    }

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [isDark]);

  return (
    <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg overflow-hidden shadow-sm">
      {/* Header Bar */}
      <div className="px-4 py-3 border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-2 bg-light-surface-container-low dark:bg-dark-surface-container">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-light-primary dark:text-dark-primary" />
          <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
            3D ENGINE // {mode.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('sphere')}
            className={`px-2 py-1 rounded font-mono text-[11px] transition-colors ${
              mode === 'sphere'
                ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            Sphere
          </button>
          <button
            type="button"
            onClick={() => setMode('graph')}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded font-mono text-[11px] transition-colors ${
              mode === 'graph'
                ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            <Network className="w-3 h-3" />
            <span>Graph</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('stream')}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded font-mono text-[11px] transition-colors ${
              mode === 'stream'
                ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>LLM</span>
          </button>
          <button
            type="button"
            onClick={() => {
              boostRef.current = 0.095;
            }}
            className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-mono text-[11px] font-medium hover:opacity-90 active:scale-95 transition-all"
          >
            <Zap className="w-3 h-3" />
            <span>Boost</span>
          </button>
        </div>
      </div>

      {/* Canvas Stage */}
      <div
        data-cursor="ORBIT"
        className="relative h-80 lg:h-[380px] bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest scan-overlay overflow-hidden"
      >
        <canvas ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface/90 dark:bg-dark-surface/90 px-2.5 py-1 rounded border border-light-outline-variant dark:border-dark-outline-variant">
            Drag or hover to steer 3D core
          </span>
          <span className="font-mono text-[11px] text-light-secondary dark:text-dark-secondary bg-light-surface/90 dark:bg-dark-surface/90 px-2.5 py-1 rounded border border-light-outline-variant dark:border-dark-outline-variant">
            {nodeCountLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
