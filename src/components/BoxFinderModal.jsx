import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  GitCompareArrows,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { formatDimensions, PRODUCTS } from '../data/products';

const USE_OPTIONS = [
  { id: 'electronics', label: 'Electronics & Hardware', desc: 'Sensors, cables, modules, audio gear' },
  { id: 'fragile', label: 'Glass & Partitioned Items', desc: 'Bottles, lab vials, ceramic goods' },
  { id: 'flat', label: 'Flat Kits & Documents', desc: 'Panels, manuals, prints, flat packs' },
  { id: 'heavy', label: 'Heavy Bulk Freight', desc: 'Automotive spares, dense master loads' },
  { id: 'cold', label: 'Cold-Chain & Humid', desc: 'Chilled produce, damp transit routes' },
  { id: 'reveal', label: 'Executive Reveal Kit', desc: 'Dual-tone matte interior unboxing' },
];

const WEIGHT_OPTIONS = [
  { id: 'light', label: 'Under 4 kg', maxRange: 4 },
  { id: 'medium', label: '4 – 12 kg', maxRange: 12 },
  { id: 'heavy', label: '12 – 28 kg', maxRange: 28 },
  { id: 'industrial', label: '28 – 50 kg', maxRange: 50 },
];

const PRIORITY_OPTIONS = [
  { id: 'speed', label: 'Fast Tape-Free Assembly', desc: 'Self-lock tabs & tear-strips' },
  { id: 'crush', label: 'Maximum Crush Strength', desc: 'High ECT double-wall protection' },
  { id: 'print', label: 'Editorial Print Finish', desc: 'White-top & smooth kraft surfaces' },
  { id: 'eco', label: 'Zero-Plastic Safety', desc: 'Partitions & PFAS-free barrier kraft' },
];

function scoreProduct(product, answers) {
  let score = 50;
  const load = parseFloat(product.maxLoadKg);
  const ect = parseInt(product.ect, 10);

  if (answers.use === 'electronics' && ['cbx-02', 'cbx-11', 'cbx-20', 'cbx-18'].includes(product.id)) score += 32;
  if (answers.use === 'fragile' && ['cbx-16', 'cbx-15', 'cbx-11'].includes(product.id)) score += 36;
  if (answers.use === 'flat' && ['cbx-04', 'cbx-15', 'cbx-03', 'cbx-05'].includes(product.id)) score += 34;
  if (answers.use === 'heavy' && product.plyNum === 5) score += 34;
  if (answers.use === 'cold' && ['cbx-19', 'cbx-16', 'cbx-17'].includes(product.id)) score += 38;
  if (answers.use === 'reveal' && ['cbx-18', 'cbx-05', 'cbx-03'].includes(product.id)) score += 36;

  if (answers.weight === 'light' && load <= 6) score += 14;
  if (answers.weight === 'medium' && load >= 4 && load <= 15) score += 14;
  if (answers.weight === 'heavy' && load >= 12 && load <= 30) score += 16;
  if (answers.weight === 'industrial' && load >= 30) score += 20;

  if (answers.priority === 'speed' && product.closureStyle.toLowerCase().match(/lock|tuck|tear|wrap/)) score += 12;
  if (answers.priority === 'crush' && ect >= 45) score += 14;
  if (answers.priority === 'print' && product.finish.toLowerCase().match(/white|charcoal|print|smooth/)) score += 12;
  if (answers.priority === 'eco' && product.sustainability.toLowerCase().match(/plastic|pfas|fsc|bubble/)) score += 12;

  return Math.min(99, score);
}

export default function BoxFinderModal({
  isOpen,
  unit,
  compareIds,
  onClose,
  onSelectProduct,
  onToggleCompare,
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    use: 'electronics',
    weight: 'medium',
    priority: 'crush',
  });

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

  const matches = useMemo(() => {
    return PRODUCTS.map((p) => ({ product: p, match: scoreProduct(p, answers) }))
      .sort((a, b) => b.match - a.match)
      .slice(0, 3);
  }, [answers]);

  const reset = () => {
    setStep(0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Box Finder Quiz"
        >
          <motion.div
            className="finder-modal"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="compare-modal-head">
              <div>
                <span className="eyebrow">
                  <Sparkles size={12} /> Interactive Selector · Step {Math.min(step + 1, 3)} of 3
                </span>
                <h2 className="font-display" style={{ fontSize: '1.55rem', fontWeight: 700, marginTop: '6px' }}>
                  {step === 0 && 'What are you packaging?'}
                  {step === 1 && 'Estimate total packed weight'}
                  {step === 2 && 'Select your top priority'}
                  {step === 3 && 'Top 3 Matched CarbanBox Formats'}
                </h2>
              </div>
              <button
                type="button"
                className="modal-close"
                style={{ position: 'static' }}
                onClick={onClose}
                aria-label="Close Box Finder"
              >
                <X size={18} />
              </button>
            </div>

            {/* Step Progress Track */}
            <div className="finder-progress-track">
              <motion.div
                className="finder-progress-fill"
                animate={{ width: `${((step + 1) / 4) * 100}%` }}
                transition={{ duration: 0.35 }}
              />
            </div>

            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="step-0"
                  className="finder-options-grid"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.25 }}
                >
                  {USE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`finder-option-card ${answers.use === opt.id ? 'active' : ''}`}
                      onClick={() => {
                        setAnswers((a) => ({ ...a, use: opt.id }));
                        setStep(1);
                      }}
                    >
                      <strong>{opt.label}</strong>
                      <span>{opt.desc}</span>
                    </button>
                  ))}
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="step-1"
                  className="finder-options-grid"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.25 }}
                >
                  {WEIGHT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`finder-option-card ${answers.weight === opt.id ? 'active' : ''}`}
                      onClick={() => {
                        setAnswers((a) => ({ ...a, weight: opt.id }));
                        setStep(2);
                      }}
                    >
                      <strong>{opt.label}</strong>
                      <span>Recommended payload band</span>
                    </button>
                  ))}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  className="finder-options-grid"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.25 }}
                >
                  {PRIORITY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`finder-option-card ${answers.priority === opt.id ? 'active' : ''}`}
                      onClick={() => {
                        setAnswers((a) => ({ ...a, priority: opt.id }));
                        setStep(3);
                      }}
                    >
                      <strong>{opt.label}</strong>
                      <span>{opt.desc}</span>
                    </button>
                  ))}
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  className="finder-results-grid"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {matches.map(({ product, match }) => {
                    const isCompared = compareIds.includes(product.id);
                    return (
                      <div key={product.id} className="finder-result-card">
                        <div className="finder-result-img">
                          <img src={product.image} alt={product.name} style={product.imageStyle} />
                          <span className="finder-match-pill">{match}% Match</span>
                        </div>
                        <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--kraft-deep)', fontWeight: 700 }}>
                          {product.sku} · {product.ply} · {product.ect}
                        </div>
                        <h3 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700, lineHeight: 1.25 }}>
                          {product.name}
                        </h3>
                        <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                          {formatDimensions(product.dimensionsIn, unit)} · {product.maxLoadKg}
                        </div>
                        <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                          <button
                            type="button"
                            className="btn btn-primary"
                            style={{ flex: 1, padding: '9px 12px', fontSize: '0.78rem' }}
                            onClick={() => {
                              onClose();
                              onSelectProduct(product);
                            }}
                          >
                            Details <ArrowRight size={13} />
                          </button>
                          <button
                            type="button"
                            className={`btn ${isCompared ? 'btn-kraft' : 'btn-outline'}`}
                            style={{ padding: '9px 11px', fontSize: '0.78rem' }}
                            aria-label={isCompared ? `Remove ${product.sku} from compare` : `Add ${product.sku} to compare`}
                            onClick={() => onToggleCompare(product)}
                          >
                            <GitCompareArrows size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="finder-footer">
              {step > 0 ? (
                <button type="button" className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.82rem' }} onClick={() => setStep((s) => Math.max(0, s - 1))}>
                  <ArrowLeft size={14} /> Back
                </button>
              ) : (
                <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--ink-subtle)' }}>
                  Click any card to advance
                </span>
              )}

              {step === 3 && (
                <button type="button" className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.82rem' }} onClick={reset}>
                  <RotateCcw size={14} /> Retake Quiz
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
