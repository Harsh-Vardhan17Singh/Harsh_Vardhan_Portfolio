import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, CheckCircle2, KeyRound, ShieldCheck, X } from 'lucide-react';
import { ResearchItem } from '../../data/portfolioData';
import { useEscapeClose } from '../../hooks/useEscapeClose';

interface ResearchModalProps {
  item: ResearchItem | null;
  onClose: () => void;
}

const PACKET_PRESETS = [
  { label: 'SYN Flood Burst', rate: '4,820 pkt/s', entropy: '0.94', verdict: 'MALICIOUS · DoS (98.4%)' },
  { label: 'HTTPS TLS Handshake', rate: '34 pkt/s', entropy: '0.31', verdict: 'BENIGN · Normal (99.1%)' },
  { label: 'Port Scan Sweep', rate: '910 pkt/s', entropy: '0.78', verdict: 'ANOMALOUS · Probe (94.7%)' },
];

export function ResearchModal({ item, onClose }: ResearchModalProps) {
  useEscapeClose(Boolean(item), onClose);
  const [packetIdx, setPacketIdx] = useState(0);
  const [sigInput, setSigInput] = useState('HVS-RSA-2026-AUTH-TOKEN');
  const [sigTampered, setSigTampered] = useState(false);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between bg-light-surface-container-low dark:bg-dark-surface-container">
              <div>
                <span className="font-mono text-[11px] text-light-secondary dark:text-dark-secondary">
                  {item.category}
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {item.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close research brief"
                className="w-9 h-9 rounded flex items-center justify-center hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex flex-col gap-5">
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {item.summary}
              </p>

              <div>
                <h4 className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface mb-2">
                  RESEARCH METHODOLOGY
                </h4>
                <ul className="flex flex-col gap-2">
                  {item.methodology.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-light-secondary dark:text-dark-secondary mt-1 shrink-0" />
                      <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface mb-2">
                  KEY FINDINGS
                </h4>
                <ul className="flex flex-col gap-2">
                  {item.keyFindings.map((finding) => (
                    <li
                      key={finding}
                      className="rounded bg-light-surface-container-low dark:bg-dark-surface-container p-3 border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                    >
                      {finding}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Simulation Widget */}
              <div className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container p-4">
                {item.simulationType === 'nids' ? (
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-light-secondary dark:text-dark-secondary" />
                      <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                        INTERACTIVE TRAFFIC CLASSIFIER PREVIEW
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {PACKET_PRESETS.map((p, idx) => (
                        <button
                          key={p.label}
                          type="button"
                          onClick={() => setPacketIdx(idx)}
                          className={`px-3 py-1.5 rounded font-mono text-[12px] border transition-colors ${
                            packetIdx === idx
                              ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface border-transparent'
                              : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[12px]">
                      <div className="p-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant">
                        <span className="block text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          FLOW RATE
                        </span>
                        <span>{PACKET_PRESETS[packetIdx].rate}</span>
                      </div>
                      <div className="p-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant">
                        <span className="block text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          ENTROPY
                        </span>
                        <span>{PACKET_PRESETS[packetIdx].entropy}</span>
                      </div>
                      <div className="p-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant">
                        <span className="block text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          VERDICT
                        </span>
                        <span className="text-light-primary dark:text-dark-primary font-semibold">
                          {PACKET_PRESETS[packetIdx].verdict}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <KeyRound className="w-4 h-4 text-light-primary dark:text-dark-primary" />
                        <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                          HYBRID SIGNATURE VERIFIER PREVIEW
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSigTampered((v) => !v)}
                        className="px-2.5 py-1 rounded font-mono text-[11px] border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary"
                      >
                        {sigTampered ? 'Restore Authentic Key' : 'Simulate Tamper'}
                      </button>
                    </div>
                    <input
                      type="text"
                      value={sigInput}
                      onChange={(e) => setSigInput(e.target.value)}
                      className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[12px]"
                    />
                    <div className="flex items-center justify-between font-mono text-[12px] p-2.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck
                          className={`w-4 h-4 ${
                            sigTampered
                              ? 'text-light-primary dark:text-dark-primary'
                              : 'text-light-secondary dark:text-dark-secondary'
                          }`}
                        />
                        {sigTampered
                          ? 'TAMPER DETECTED · Cryptographic Digest Mismatch'
                          : 'VERIFIED · Authentic Signature + 99.2% AI Confidence'}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
