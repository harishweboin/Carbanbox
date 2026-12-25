import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Leaf,
  Maximize2,
  MessageSquare,
  X,
} from 'lucide-react';
import { formatDimensions } from '../data/products';

/**
 * Miniature proportional 3D wireframe box preview rendered in exact L:W:H ratio
 * so engineers and buyers can visually grasp box silhouette inside the details modal.
 */
function ProportionalWireframe({ dims }) {
  const maxDim = Math.max(dims.l, dims.w, dims.h);
  const scale = 92 / maxDim;
  const W = Math.max(28, dims.l * scale);
  const H = Math.max(18, dims.h * scale);
  const D = Math.max(24, dims.w * scale);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        padding: '14px 18px',
        borderRadius: 'var(--radius-md)',
        background: 'rgba(255, 253, 249, 0.8)',
        border: '1px solid var(--border)',
      }}
    >
      <div>
        <div
          className="font-mono"
          style={{
            fontSize: '0.64rem',
            letterSpacing: '0.1em',
            color: 'var(--ink-subtle)',
            textTransform: 'uppercase',
          }}
        >
          Proportional Silhouette
        </div>
        <div
          className="font-mono"
          style={{
            fontSize: '0.82rem',
            fontWeight: 600,
            color: 'var(--ink)',
            marginTop: '3px',
          }}
        >
          L {dims.l}&quot; × W {dims.w}&quot; × H {dims.h}&quot;
        </div>
      </div>

      <div
        style={{
          width: '126px',
          height: '86px',
          display: 'grid',
          placeItems: 'center',
          perspective: '420px',
        }}
      >
        <motion.div
          animate={{ rotateY: [ -28, 332 ] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'relative',
            width: `${W}px`,
            height: `${H}px`,
            transformStyle: 'preserve-3d',
            transform: 'rotateX(-22deg)',
          }}
        >
          {[
            { w: W, h: H, t: `translateZ(${D / 2}px)`, bg: 'rgba(154,107,62,0.22)' },
            { w: W, h: H, t: `rotateY(180deg) translateZ(${D / 2}px)`, bg: 'rgba(154,107,62,0.16)' },
            { w: D, h: H, t: `rotateY(90deg) translateZ(${W / 2}px)`, left: (W - D) / 2, bg: 'rgba(115,76,39,0.26)' },
            { w: D, h: H, t: `rotateY(-90deg) translateZ(${W / 2}px)`, left: (W - D) / 2, bg: 'rgba(115,76,39,0.26)' },
            { w: W, h: D, t: `rotateX(90deg) translateZ(${H / 2}px)`, top: (H - D) / 2, bg: 'rgba(214,184,146,0.34)' },
            { w: W, h: D, t: `rotateX(-90deg) translateZ(${H / 2}px)`, top: (H - D) / 2, bg: 'rgba(115,76,39,0.22)' },
          ].map((face, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: `${face.w}px`,
                height: `${face.h}px`,
                left: face.left ?? 0,
                top: face.top ?? 0,
                transform: face.t,
                background: face.bg,
                border: '1px solid rgba(115, 76, 39, 0.72)',
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default function ProductModal({
  product,
  unit,
  onUnitChange,
  onClose,
  onPrev,
  onNext,
  onInquire,
  onOpenSpecs,
}) {
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close product details"
            >
              <X size={18} />
            </button>

            {/* Left Visual Column */}
            <div className="modal-media-col">
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '14px',
                  }}
                >
                  <span className="spec-pill" style={{ background: 'var(--ink)', color: '#faf7f2', borderColor: 'var(--ink)' }}>
                    {product.sku}
                  </span>
                  <span className="spec-pill spec-pill-kraft">{product.ply}</span>
                  <span className="spec-pill">{product.flute.split(' ')[0]}</span>
                </div>

                <div className="modal-main-img">
                  <img src={product.image} alt={product.name} style={product.imageStyle} />
                </div>
              </div>

              <ProportionalWireframe dims={product.dimensionsIn} />

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ padding: '9px 14px', fontSize: '0.8rem', flex: 1 }}
                  onClick={onPrev}
                >
                  <ArrowLeft size={14} /> Previous
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ padding: '9px 14px', fontSize: '0.8rem', flex: 1 }}
                  onClick={onNext}
                >
                  Next <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Right Specification Column */}
            <div className="modal-info-col">
              <div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.12em',
                    color: 'var(--kraft-deep)',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                  }}
                >
                  {product.categoryLabel}
                </div>
                <h2
                  id="modal-product-title"
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.5rem, 2.6vw, 2.05rem)',
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.12,
                    marginTop: '6px',
                    paddingRight: '32px',
                  }}
                >
                  {product.name}
                </h2>
                <p
                  style={{
                    fontSize: '0.94rem',
                    color: 'var(--ink-muted)',
                    marginTop: '12px',
                    lineHeight: 1.62,
                  }}
                >
                  {product.description}
                </p>
              </div>

              {/* Unit Toggle inside Modal */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-sand)',
                  border: '1px solid var(--border)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.84rem', fontWeight: 600 }}>
                  <Maximize2 size={15} color="var(--kraft-deep)" />
                  Interior: {formatDimensions(product.dimensionsIn, unit)}
                </span>
                <div className="segmented-toggle" role="group" aria-label="Dimension unit">
                  <button
                    type="button"
                    className={`segmented-btn ${unit === 'in' ? 'active' : ''}`}
                    onClick={() => onUnitChange('in')}
                  >
                    IN
                  </button>
                  <button
                    type="button"
                    className={`segmented-btn ${unit === 'cm' ? 'active' : ''}`}
                    onClick={() => onUnitChange('cm')}
                  >
                    CM
                  </button>
                </div>
              </div>

              {/* Technical Spec Grid */}
              <div className="modal-spec-grid">
                <div className="modal-spec-tile">
                  <span>Material &amp; GSM</span>
                  <strong>{product.gsm}</strong>
                </div>
                <div className="modal-spec-tile">
                  <span>Flute Profile</span>
                  <strong>{product.flute}</strong>
                </div>
                <div className="modal-spec-tile">
                  <span>Liner Composition</span>
                  <strong className="font-mono" style={{ fontSize: '0.82rem' }}>{product.linerSpec}</strong>
                </div>
                <div className="modal-spec-tile">
                  <span>Strength Rating</span>
                  <strong>{product.ect} · {product.burstFactor}</strong>
                </div>
                <div className="modal-spec-tile">
                  <span>Max Load Capacity</span>
                  <strong>{product.maxLoadKg}</strong>
                </div>
                <div className="modal-spec-tile">
                  <span>Closure Style</span>
                  <strong>{product.closureStyle}</strong>
                </div>
                <div className="modal-spec-tile">
                  <span>Surface Finish</span>
                  <strong>{product.finish}</strong>
                </div>
                <div className="modal-spec-tile">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Leaf size={11} /> Sustainability
                  </span>
                  <strong style={{ fontSize: '0.86rem' }}>{product.sustainability}</strong>
                </div>
              </div>

              {/* Ideal Applications */}
              <div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.68rem',
                    letterSpacing: '0.1em',
                    color: 'var(--ink-subtle)',
                    textTransform: 'uppercase',
                    marginBottom: '8px',
                  }}
                >
                  Ideal Industry Applications
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {product.applications.map((app) => (
                    <span key={app} className="spec-pill">
                      <CheckCircle2 size={12} color="var(--kraft-deep)" /> {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Connected Non-Commerce Actions */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px',
                  paddingTop: '8px',
                  marginTop: 'auto',
                }}
              >
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  onClick={() => onInquire(product)}
                >
                  <MessageSquare size={15} /> Request Sample / Spec Sheet
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
