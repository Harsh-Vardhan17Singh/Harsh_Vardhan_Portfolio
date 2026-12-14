import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, AlertTriangle, CheckCircle2, Network, ShieldAlert, X } from 'lucide-react';
import { useEscapeClose } from '../../hooks/useEscapeClose';

interface GraphEntity {
  id: string;
  label: string;
  type: 'Account' | 'Merchant' | 'Device' | 'IP Address' | 'Card' | 'Cluster';
  cluster: 'A' | 'B';
  riskScore: number;
  x: number;
  y: number;
  evidence: string;
  embeddingNorm: string;
}

const GRAPH_ENTITIES: GraphEntity[] = [
  {
    id: 'clst-a',
    label: 'Louvain #04',
    type: 'Cluster',
    cluster: 'A',
    riskScore: 0.91,
    x: 220,
    y: 145,
    evidence: '4 entities share 2 device fingerprints across 19 high-velocity transfers.',
    embeddingNorm: '[0.84, -0.41, 0.92]',
  },
  {
    id: 'acct-1',
    label: 'ACCT_8821',
    type: 'Account',
    cluster: 'A',
    riskScore: 0.88,
    x: 110,
    y: 80,
    evidence: 'Outbound burst to 3 unverified merchants within 42 seconds.',
    embeddingNorm: '[0.79, -0.33, 0.87]',
  },
  {
    id: 'dev-1',
    label: 'DEV_9F3C',
    type: 'Device',
    cluster: 'A',
    riskScore: 0.93,
    x: 215,
    y: 55,
    evidence: 'Single emulator fingerprint linked to 3 distinct card BINs.',
    embeddingNorm: '[0.91, -0.52, 0.89]',
  },
  {
    id: 'card-1',
    label: 'CARD_4410',
    type: 'Card',
    cluster: 'A',
    riskScore: 0.85,
    x: 335,
    y: 90,
    evidence: 'Cross-border velocity anomaly flagged by GraphSAGE 2-hop neighborhood.',
    embeddingNorm: '[0.76, -0.29, 0.81]',
  },
  {
    id: 'ip-1',
    label: 'IP_185.44',
    type: 'IP Address',
    cluster: 'A',
    riskScore: 0.78,
    x: 120,
    y: 225,
    evidence: 'ASN mismatch against billing geo-coordinates.',
    embeddingNorm: '[0.69, -0.21, 0.74]',
  },
  {
    id: 'mrch-1',
    label: 'MRCH_VORTEX',
    type: 'Merchant',
    cluster: 'B',
    riskScore: 0.24,
    x: 360,
    y: 225,
    evidence: 'Verified settlement history; isolated 1-hop overlap with Cluster A.',
    embeddingNorm: '[0.18, 0.64, -0.12]',
  },
  {
    id: 'acct-2',
    label: 'ACCT_1049',
    type: 'Account',
    cluster: 'B',
    riskScore: 0.16,
    x: 470,
    y: 145,
    evidence: 'Normal recurring consumer pattern; low cosine similarity to flagged ring.',
    embeddingNorm: '[0.11, 0.72, -0.19]',
  },
];

const EDGES: [string, string][] = [
  ['clst-a', 'acct-1'],
  ['clst-a', 'dev-1'],
  ['clst-a', 'card-1'],
  ['clst-a', 'ip-1'],
  ['acct-1', 'dev-1'],
  ['dev-1', 'card-1'],
  ['acct-1', 'ip-1'],
  ['card-1', 'mrch-1'],
  ['mrch-1', 'acct-2'],
];

interface PanopticonDemoModalProps {
  open: boolean;
  onClose: () => void;
}

export function PanopticonDemoModal({ open, onClose }: PanopticonDemoModalProps) {
  useEscapeClose(open, onClose);
  const [selectedId, setSelectedId] = useState<string>('clst-a');
  const [clusterFilter, setClusterFilter] = useState<'ALL' | 'A' | 'B'>('ALL');
  const [traceActive, setTraceActive] = useState(false);

  const selectedNode =
    GRAPH_ENTITIES.find((n) => n.id === selectedId) || GRAPH_ENTITIES[0];

  const visibleNodes = GRAPH_ENTITIES.filter(
    (n) => clusterFilter === 'ALL' || n.cluster === clusterFilter
  );
  const visibleIds = new Set(visibleNodes.map((n) => n.id));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Panopticon Interactive Graph Demo"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden shadow-2xl"
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-4 bg-light-surface-container-low dark:bg-dark-surface-container">
              <div className="flex items-center gap-2.5">
                <Network className="w-5 h-5 text-light-primary dark:text-dark-primary" />
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    Panopticon — Interactive Payment Graph Explorer
                  </h3>
                  <p className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    6 ENTITY TYPES · GRAPHSAGE EMBEDDINGS · LOUVAIN CLUSTERING
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Panopticon demo"
                className="w-9 h-9 rounded flex items-center justify-center hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Toolbar */}
            <div className="px-5 py-3 border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Louvain Filter:
                </span>
                {(['ALL', 'A', 'B'] as const).map((flt) => (
                  <button
                    key={flt}
                    type="button"
                    onClick={() => setClusterFilter(flt)}
                    className={`px-3 py-1 rounded-full font-mono text-[12px] border transition-colors ${
                      clusterFilter === flt
                        ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface border-transparent'
                        : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {flt === 'ALL'
                      ? 'All Entities (7)'
                      : flt === 'A'
                      ? 'Cluster A · Risk 0.91'
                      : 'Cluster B · Risk 0.24'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setTraceActive((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded font-mono text-[12px] transition-colors ${
                  traceActive
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>{traceActive ? '2-Hop Trace Active' : 'Run 2-Hop Anomaly Trace'}</span>
              </button>
            </div>

            {/* Graph Canvas + Evidence Drawer */}
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 p-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-b md:border-b-0 md:border-r border-light-outline-variant dark:border-dark-outline-variant">
                <svg viewBox="0 0 540 290" className="w-full h-64 md:h-72 select-none">
                  {/* Edges */}
                  {EDGES.map(([fromId, toId]) => {
                    if (!visibleIds.has(fromId) || !visibleIds.has(toId)) return null;
                    const a = GRAPH_ENTITIES.find((n) => n.id === fromId)!;
                    const b = GRAPH_ENTITIES.find((n) => n.id === toId)!;
                    const highlighted =
                      traceActive && (a.riskScore > 0.7 || b.riskScore > 0.7);
                    return (
                      <line
                        key={`${fromId}-${toId}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={highlighted ? '#D9381E' : 'currentColor'}
                        strokeOpacity={highlighted ? 0.85 : 0.22}
                        strokeWidth={highlighted ? 2.2 : 1.2}
                        strokeDasharray={highlighted ? '5 3' : undefined}
                      />
                    );
                  })}

                  {/* Nodes */}
                  {visibleNodes.map((node) => {
                    const isSelected = node.id === selectedNode.id;
                    const isHighRisk = node.riskScore >= 0.7;
                    return (
                      <g
                        key={node.id}
                        onClick={() => setSelectedId(node.id)}
                        className="cursor-pointer"
                      >
                        {isSelected && (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={24}
                            fill="none"
                            stroke={isHighRisk ? '#D9381E' : '#006A63'}
                            strokeWidth="1.5"
                            strokeDasharray="4 3"
                          />
                        )}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={node.type === 'Cluster' ? 18 : 14}
                          fill={isHighRisk ? '#D9381E' : '#006A63'}
                          fillOpacity={isSelected ? 1 : 0.85}
                        />
                        <text
                          x={node.x}
                          y={node.y + 30}
                          textAnchor="middle"
                          className="fill-current text-[10px] font-mono"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <p className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-center mt-1">
                  Click any node to inspect GraphSAGE embedding &amp; investigation evidence
                </p>
              </div>

              {/* Inspector Panel */}
              <div className="md:col-span-5 p-5 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container font-mono text-[11px] text-light-on-surface dark:text-dark-on-surface">
                      ENTITY: {selectedNode.type.toUpperCase()}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[12px] font-semibold ${
                        selectedNode.riskScore >= 0.7
                          ? 'text-light-primary dark:text-dark-primary'
                          : 'text-light-secondary dark:text-dark-secondary'
                      }`}
                    >
                      {selectedNode.riskScore >= 0.7 ? (
                        <ShieldAlert className="w-4 h-4" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4" />
                      )}
                      Risk {selectedNode.riskScore.toFixed(2)}
                    </span>
                  </div>

                  <h4 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {selectedNode.label}
                  </h4>

                  <div className="rounded bg-light-surface-container-low dark:bg-dark-surface-container p-3 border border-light-outline-variant dark:border-dark-outline-variant">
                    <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant block mb-1">
                      INVESTIGATION EVIDENCE
                    </span>
                    <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      {selectedNode.evidence}
                    </p>
                  </div>

                  <div className="rounded bg-light-surface-container-low dark:bg-dark-surface-container p-3 border border-light-outline-variant dark:border-dark-outline-variant">
                    <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant block mb-1">
                      GRAPHSAGE EMBEDDING VECTOR (SLICE)
                    </span>
                    <code className="font-mono text-[12px] text-light-secondary dark:text-dark-secondary">
                      {selectedNode.embeddingNorm}
                    </code>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[12px] font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <AlertTriangle className="w-3.5 h-3.5 text-light-primary dark:text-dark-primary shrink-0" />
                  <span>Simulated interactive graph mirroring Panopticon Neo4j workflow</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
