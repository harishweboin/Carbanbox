import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { Reveal, SectionHeader, TiltCard } from './MotionPrimitives';

export default function CategoriesSection({ onSelectCategory, embedded = false }) {
  const categoryCards = CATEGORIES.filter((c) => c.id !== 'all');

  if (embedded) {
    return (
      <div className="container">
        <div className="categories-grid" style={{ marginTop: '20px' }}>
          {categoryCards.map((cat, idx) => {
            const count = PRODUCTS.filter((p) => p.category === cat.id).length;
            return (
              <Reveal
                key={cat.id}
                delay={idx * 0.06}
                className={cat.spanClass}
              >
                <TiltCard maxTilt={4.5} style={{ height: '100%', borderRadius: 'var(--radius-lg)' }}>
                  <button
                    type="button"
                    className="category-card corner-frame"
                    style={{ width: '100%', height: '100%' }}
                    onClick={() => onSelectCategory(cat.id)}
                  >
                    <div className="category-card-media">
                      <img src={cat.coverImage} alt={cat.label} loading="lazy" />
                      <span
                        className="product-ply-badge"
                        style={{ top: '14px', right: '14px' }}
                      >
                        {cat.plyRange}
                      </span>
                    </div>

                    <div className="category-card-body">
                      <div className="category-card-top">
                        <h3 className="category-card-title">{cat.label}</h3>
                        <span className="spec-pill spec-pill-kraft">{count} SKUs</span>
                      </div>
                      <div className="category-card-footer">
                        <span>Explore Family</span>
                        <ArrowUpRight size={15} />
                      </div>
                    </div>
                    <div className="card-accent-bar" aria-hidden="true" />
                  </button>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <section id="categories" className="section-pad bg-kraft-weave">
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow="Packaging Taxonomy"
          title="Five engineered corrugated families."
          subtitle="Select any packaging family below to jump straight into the 20-product showcase filtered to that structural class."
        />
        <div className="categories-grid">
          {categoryCards.map((cat, idx) => {
            const count = PRODUCTS.filter((p) => p.category === cat.id).length;
            return (
              <Reveal key={cat.id} delay={idx * 0.06} className={cat.spanClass}>
                <button type="button" className="category-card corner-frame" style={{ width: '100%' }} onClick={() => onSelectCategory(cat.id)}>
                  <div className="category-card-media"><img src={cat.coverImage} alt={cat.label} loading="lazy" /></div>
                  <div className="category-card-body"><h3 className="category-card-title">{cat.label} ({count})</h3></div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
