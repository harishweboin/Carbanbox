import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { INDUSTRIES } from '../data/siteData';
import { SectionHeader } from './MotionPrimitives';

export default function IndustriesSection({ onSelectProduct, onFilterCategory, embedded = false }) {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const current = INDUSTRIES.find((i) => i.id === activeId) || INDUSTRIES[0];
  const recommended = current.recommendedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const Wrap = embedded ? 'div' : 'section';
  return (
    <Wrap id={embedded ? undefined : 'industries'} className={embedded ? '' : 'section-pad bg-kraft-arch'}>
      <div className={embedded ? '' : 'container'}>
        {!embedded && (
          <SectionHeader
            index="09"
            eyebrow="Industry Applications"
            title="Purpose-fit across six sectors."
            subtitle="Select an industry below to explore recommended corrugated silhouettes, protective engineering highlights, and direct links into the product detail view."
          />
        )}

        {/* Industry Tab Switcher */}
        <div className="industry-tabs" role="tablist" aria-label="Packaging industries" style={embedded ? { marginTop: '12px' } : undefined}>
          {INDUSTRIES.map((ind) => (
            <button
              key={ind.id}
              type="button"
              role="tab"
              aria-selected={activeId === ind.id}
              className={`filter-pill ${activeId === ind.id ? 'active' : ''}`}
              onClick={() => setActiveId(ind.id)}
            >
              {ind.label}
            </button>
          ))}
        </div>

        {/* Active Industry Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="industry-showcase"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="industry-media">
              <img
                src={current.image}
                alt={`${current.label} corrugated packaging`}
                className="parallax-img"
              />
              <span
                className="product-sku-badge"
                style={{ top: '18px', left: '18px' }}
              >
                {current.label.toUpperCase()}
              </span>
            </div>

            <div className="industry-content">
              <h3
                className="font-display"
                style={{
                  fontSize: 'clamp(1.45rem, 2.5vw, 2.1rem)',
                  fontWeight: 700,
                  lineHeight: 1.14,
                  letterSpacing: '-0.03em',
                }}
              >
                {current.headline}
              </h3>

              <p style={{ fontSize: '0.96rem', color: 'var(--ink-muted)', lineHeight: 1.65 }}>
                {current.description}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                {current.highlights.map((hl) => (
                  <div
                    key={hl}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: '0.9rem',
                      color: 'var(--ink-soft)',
                      fontWeight: 500,
                    }}
                  >
                    <CheckCircle2 size={16} color="var(--kraft-deep)" style={{ flexShrink: 0 }} />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <div style={{ paddingTop: '10px', borderTop: '1px solid var(--border)' }}>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.67rem',
                    letterSpacing: '0.1em',
                    color: 'var(--ink-subtle)',
                    textTransform: 'uppercase',
                    marginBottom: '10px',
                  }}
                >
                  Recommended Showcase Formats
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {recommended.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="spec-pill spec-pill-kraft"
                      style={{
                        padding: '7px 12px',
                        cursor: 'pointer',
                        fontSize: '0.73rem',
                      }}
                      onClick={() => onSelectProduct(p)}
                    >
                      {p.sku} · {p.name} <ArrowUpRight size={13} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => onFilterCategory('all')}
                >
                  Browse Full 20-Product Catalogue <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Wrap>
  );
}
