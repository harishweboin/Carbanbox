import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  GitCompareArrows,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES, formatDimensions, PRODUCTS } from '../data/products';
import { TiltCard } from './MotionPrimitives';

// Distinct signature accent color per packaging family for instant visual recognition
const CAT_COLORS = {
  all: '#1A1713',
  mailers: '#A85525',
  universal: '#2D4E85',
  'heavy-duty': '#B87414',
  'die-cut': '#1E6B52',
  specialty: '#7D304E',
};

export default function CatalogueSection({
  selectedCategory,
  onCategoryChange,
  unit,
  onUnitChange,
  onSelectProduct,
  compareIds = [],
  onToggleCompare,
  onOpenFinder,
  embedded = false,
}) {
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'all' || p.category === selectedCategory;
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.ply.toLowerCase().includes(q) ||
        p.gsm.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [selectedCategory, query]);

  const resetFilters = () => {
    onCategoryChange('all');
    setQuery('');
  };

  const hasActiveFilter = selectedCategory !== 'all' || query.trim() !== '';

  const Wrap = embedded ? 'div' : 'section';
  return (
    <Wrap
      id={embedded ? undefined : 'catalogue'}
      className={embedded ? '' : 'section-pad bg-kraft-arch'}
      style={embedded ? { paddingTop: '14px' } : undefined}
    >
      <div className="container">
        {/* Elevated Glassmorphic Single-Row Toolbar */}
        <div className="lux-cat-toolbar">
          <div className="filter-pills" role="tablist" aria-label="Filter boxes by category">
            {CATEGORIES.map((cat) => {
              const count =
                cat.id === 'all'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat.id).length;
              const active = selectedCategory === cat.id;
              const color = CAT_COLORS[cat.id] || '#1A1713';
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-pill filter-pill-wrap lux-cat-pill ${active ? 'active' : ''}`}
                  onClick={() => onCategoryChange(cat.id)}
                  style={active ? { background: 'transparent', borderColor: color } : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="catalogue-active-pill"
                      className="filter-pill-bg"
                      animate={{ backgroundColor: color }}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="filter-pill-fg" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    {cat.id !== 'all' && (
                      <span
                        className="lux-cat-dot"
                        style={{ backgroundColor: active ? '#fff' : color }}
                        aria-hidden="true"
                      />
                    )}
                    {cat.shortLabel}
                    <span className="filter-count">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="simple-cat-right">
            <div className="search-box simple-search">
              <Search size={14} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search SKU or name..."
                aria-label="Search packaging catalogue"
              />
            </div>

            <div className="segmented-toggle" role="group" aria-label="Dimension unit toggle">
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

            <button
              type="button"
              className="btn btn-kraft"
              style={{ padding: '8px 14px', fontSize: '0.76rem' }}
              onClick={onOpenFinder}
            >
              <Sparkles size={13} /> Finder
            </button>

            {hasActiveFilter && (
              <button
                type="button"
                className="btn btn-outline"
                style={{ padding: '7px 11px', fontSize: '0.76rem' }}
                onClick={resetFilters}
                aria-label="Reset filters"
              >
                <RotateCcw size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Elevated Gallery-Style 20-Product Grid (Low Text, High Craft) */}
        {filteredProducts.length === 0 ? (
          <div className="simple-empty-state">
            <p className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
              No boxes found for &ldquo;{query}&rdquo;.
            </p>
            <button type="button" className="btn btn-primary" style={{ marginTop: '14px' }} onClick={resetFilters}>
              Show All 20 Boxes
            </button>
          </div>
        ) : (
          <motion.div layout className="lux-products-grid">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => {
                const isCompared = compareIds.includes(product.id);
                const gsmShort = product.gsm.split(' ').slice(0, 2).join(' ');
                const accent = CAT_COLORS[product.category] || '#A85525';
                return (
                  <motion.article
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.36,
                      delay: Math.min(idx * 0.02, 0.22),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <TiltCard maxTilt={5.5} style={{ height: '100%', borderRadius: '18px' }}>
                      <div
                        className="lux-product-card corner-frame"
                        style={{ '--card-accent': accent }}
                      >
                        {/* Top Hairline Family Color Strip */}
                        <span className="lux-card-topline" style={{ background: accent }} aria-hidden="true" />

                        {/* Studio Pedestal Image Frame */}
                        <div
                          className="lux-product-stage"
                          onClick={() => onSelectProduct(product)}
                        >
                          <div className="lux-stage-glow" aria-hidden="true" />
                          <img
                            src={product.image}
                            alt={product.name}
                            loading="lazy"
                            style={product.imageStyle}
                          />
                          <span className="lux-sku-chip" style={{ backgroundColor: accent }}>
                            {product.sku}
                          </span>
                          <span className="lux-ect-chip">
                            {product.ect}
                          </span>
                        </div>

                        {/* Minimal High-Craft Body */}
                        <div className="lux-product-body">
                          <div className="lux-title-row">
                            <span className="lux-family-dot" style={{ backgroundColor: accent }} aria-hidden="true" />
                            <h3 className="lux-product-title">{product.name}</h3>
                          </div>

                          <div className="lux-spec-strip">
                            <span>{formatDimensions(product.dimensionsIn, unit)}</span>
                            <span className="lux-spec-sep" aria-hidden="true">•</span>
                            <span>{product.ply}</span>
                            <span className="lux-spec-sep" aria-hidden="true">•</span>
                            <span>{gsmShort}</span>
                          </div>

                          <div className="simple-product-actions">
                            <button
                              type="button"
                              className="lux-details-btn"
                              onClick={() => onSelectProduct(product)}
                            >
                              <span>View 3D Details</span>
                              <ArrowUpRight size={14} />
                            </button>
                            <button
                              type="button"
                              className={`lux-compare-btn ${isCompared ? 'active' : ''}`}
                              style={isCompared ? { backgroundColor: accent, borderColor: accent } : undefined}
                              onClick={() => onToggleCompare(product)}
                              aria-label={isCompared ? `Remove ${product.sku} from compare` : `Pin ${product.sku} to compare`}
                              title={isCompared ? 'Pinned to compare' : 'Compare'}
                            >
                              {isCompared ? <Check size={14} /> : <GitCompareArrows size={14} />}
                            </button>
                          </div>
                        </div>

                        {/* Bottom Animated Hover Sweep Line */}
                        <span className="lux-card-bottomline" style={{ background: accent }} aria-hidden="true" />
                      </div>
                    </TiltCard>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </Wrap>
  );
}
