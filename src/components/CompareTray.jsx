import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, GitCompareArrows, X } from 'lucide-react';
import { formatDimensions } from '../data/products';

function parseNumeric(str) {
  const m = String(str).match(/[\d.]+/);
  return m ? parseFloat(m[0]) : 0;
}

export default function CompareTray({
  items,
  unit,
  isOpen,
  onOpen,
  onClose,
  onRemove,
  onClear,
  onInspect,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const maxLoad = Math.max(...items.map((p) => parseNumeric(p.maxLoadKg)), 50);
  const maxEct = Math.max(...items.map((p) => parseNumeric(p.ect)), 61);

  return (
    <>
      {/* Floating Bottom Compare Dock */}
      <AnimatePresence>
        {items.length > 0 && !isOpen && (
          <motion.div
            className="compare-dock"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 80 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            role="region"
            aria-label="Selected boxes for side-by-side comparison"
          >
            <div className="compare-dock-items">
              <span className="compare-dock-badge">
                <GitCompareArrows size={14} /> {items.length}/3
              </span>
              {items.map((p) => (
                <div key={p.id} className="compare-dock-chip">
                  <img src={p.image} alt={p.name} />
                  <span className="font-mono">{p.sku}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${p.sku} from comparison`}
                    onClick={() => onRemove(p.id)}
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>

            <div className="compare-dock-actions">
              <button
                type="button"
                className="compare-clear-btn"
                onClick={onClear}
              >
                Clear
              </button>
              <button
                type="button"
                className="btn btn-kraft"
                style={{ padding: '9px 18px', fontSize: '0.82rem' }}
                onClick={onOpen}
              >
                Compare Specs <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side-by-Side Comparison Modal */}
      <AnimatePresence>
        {isOpen && items.length > 0 && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Side-by-side corrugated box comparison"
          >
            <motion.div
              className="compare-modal"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="compare-modal-head">
                <div>
                  <span className="eyebrow">Side-by-Side Matrix</span>
                  <h2 className="font-display" style={{ fontSize: '1.6rem', fontWeight: 700, marginTop: '6px' }}>
                    Compare {items.length} Corrugated Formats
                  </h2>
                </div>
                <button
                  type="button"
                  className="modal-close"
                  style={{ position: 'static' }}
                  onClick={onClose}
                  aria-label="Close comparison modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="compare-grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(220px, 1fr))` }}>
                {items.map((p) => {
                  const loadPct = Math.round((parseNumeric(p.maxLoadKg) / maxLoad) * 100);
                  const ectPct = Math.round((parseNumeric(p.ect) / maxEct) * 100);
                  return (
                    <div key={p.id} className="compare-col-card">
                      <button
                        type="button"
                        className="compare-col-remove"
                        onClick={() => onRemove(p.id)}
                        aria-label={`Remove ${p.sku}`}
                      >
                        <X size={14} />
                      </button>

                      <div className="compare-col-img">
                        <img src={p.image} alt={p.name} style={p.imageStyle} />
                      </div>

                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        <span className="spec-pill" style={{ background: 'var(--ink)', color: '#faf7f2', borderColor: 'var(--ink)' }}>
                          {p.sku}
                        </span>
                        <span className="spec-pill spec-pill-kraft">{p.ply}</span>
                      </div>

                      <h3 className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700, lineHeight: 1.25 }}>
                        {p.name}
                      </h3>

                      {/* Animated Strength Meters */}
                      <div className="compare-meter">
                        <div className="compare-meter-label">
                          <span>Max Load</span>
                          <strong>{p.maxLoadKg}</strong>
                        </div>
                        <div className="compare-meter-track">
                          <motion.div
                            className="compare-meter-fill"
                            initial={{ width: 0 }}
                            animate={{ width: `${loadPct}%` }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                      </div>

                      <div className="compare-meter">
                        <div className="compare-meter-label">
                          <span>Crush Rating (ECT)</span>
                          <strong>{p.ect}</strong>
                        </div>
                        <div className="compare-meter-track">
                          <motion.div
                            className="compare-meter-fill"
                            style={{ background: 'var(--ink)' }}
                            initial={{ width: 0 }}
                            animate={{ width: `${ectPct}%` }}
                            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                      </div>

                      <div className="compare-kv-list">
                        <div><span>Dimensions ({unit})</span><strong>{formatDimensions(p.dimensionsIn, unit)}</strong></div>
                        <div><span>Flute Profile</span><strong>{p.flute}</strong></div>
                        <div><span>Material / GSM</span><strong>{p.gsm}</strong></div>
                        <div><span>Burst Factor</span><strong>{p.burstFactor}</strong></div>
                        <div><span>Closure Style</span><strong>{p.closureStyle}</strong></div>
                        <div><span>Finish</span><strong>{p.finish}</strong></div>
                        <div><span>Sustainability</span><strong>{p.sustainability}</strong></div>
                      </div>

                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ width: '100%', padding: '10px 14px', fontSize: '0.82rem', marginTop: 'auto' }}
                        onClick={() => {
                          onClose();
                          onInspect(p);
                        }}
                      >
                        Open Full 3D Details <ArrowRight size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
