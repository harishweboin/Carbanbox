import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Box,
  Check,
  CheckCircle2,
  Compass,
  Minus,
  ShieldCheck,
} from 'lucide-react';
import cbx03 from '../assets/images/cbx-03.jpg';
import cbx10 from '../assets/images/cbx-10.jpg';
import mfgCorrugator from '../assets/images/mfg-corrugator.jpg';
import mfgConveyor from '../assets/images/mfg-conveyor.jpg';
import mfgFlutes from '../assets/images/mfg-flutes.jpg';
import mfgFlatpack from '../assets/images/mfg-flatpack.jpg';
import { PRODUCTS } from '../data/products';
import {
  ABOUT_HIGHLIGHTS,
  ABOUT_PRODUCT_USES,
  BOARD_COMPARISON,
  CERTIFICATIONS,
  PROCESS_STEPS,
} from '../data/siteData';
import { Reveal, SectionHeader, TiltCard } from './MotionPrimitives';

export default function AboutSection({ onNavigate, onSelectProduct, embedded = false }) {
  const getProductById = (id) => PRODUCTS.find((p) => p.id === id);

  const Wrap = embedded ? 'div' : 'section';
  return (
    <Wrap id={embedded ? undefined : 'about'} className={embedded ? '' : 'section-pad about-section blueprint-grid'}>
      <div className={embedded ? '' : 'container'}>
        {/* Top Editorial Hero + Layered Studio Photos */}
        {!embedded && (
          <div className="about-hero-grid">
            <div>
              <SectionHeader
                index="10"
                eyebrow="About CarbanBox"
                title="Industrial rigor meets refined kraft craft."
                subtitle="CarbanBox transforms corrugated cardboard into a precision-engineered structural system."
                dark
              />
            </div>
          </div>
        )}
        <div className="about-stats-grid" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', marginTop: '0', marginBottom: '26px' }}>
          {ABOUT_HIGHLIGHTS.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.05}>
              <div className="about-stat-tile">
                <div className="about-stat-val">{stat.value}</div>
                <div className="about-stat-label">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Hide giant duplicate editorial grid when embedded in compact hub */}
        {false && (
        <div className="about-hero-grid">
          <div>
            <SectionHeader
              index="10"
              eyebrow="About CarbanBox"
              title="Industrial rigor meets refined kraft craft."
              subtitle="CarbanBox transforms corrugated cardboard into a precision-engineered structural system — designed around real shipping hazards, automated fulfillment lines, sustainable mono-material recovery, and unmistakable visual discipline."
              dark
            />

            <Reveal delay={0.1}>
              <p
                style={{
                  color: 'var(--dark-muted)',
                  fontSize: '0.96rem',
                  lineHeight: 1.72,
                  marginTop: '18px',
                  maxWidth: '60ch',
                }}
              >
                Every SKU across our 20-box lineup begins with exact internal product geometry,
                paired with calibrated virgin and high-PCR kraft liners (140–200 GSM) and
                starch-bonded fluted arch cores. Whether you are shipping delicate sensors across
                town or 50 kg industrial kits across oceans, there is an exact CarbanBox format
                engineered for the job.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="about-manifesto-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <Compass size={18} color="var(--kraft-light)" />
                  <span className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.14em', color: 'var(--kraft-light)', textTransform: 'uppercase' }}>
                    Engineering Manifesto
                  </span>
                </div>
                <p style={{ color: 'var(--dark-text)', fontSize: '1.04rem', lineHeight: 1.68, fontWeight: 500 }}>
                  &ldquo;Great corrugated packaging solves three problems silently: zero transit damage,
                  minimal material waste, and unmistakable structural clarity the moment it arrives.&rdquo;
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '20px' }}>
                  <button type="button" className="btn btn-kraft" onClick={() => onNavigate('catalogue')}>
                    Explore 20 Boxes <ArrowRight size={15} />
                  </button>
                  <button type="button" className="btn btn-outline-dark" onClick={() => onNavigate('faq')}>
                    Read FAQs
                  </button>
                </div>
              </div>
            </Reveal>

            <div className="about-stats-grid">
              {ABOUT_HIGHLIGHTS.map((stat, idx) => (
                <Reveal key={stat.label} delay={idx * 0.06}>
                  <div className="about-stat-tile">
                    <div className="about-stat-val">{stat.value}</div>
                    <div className="about-stat-label">{stat.label}</div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--dark-muted)', marginTop: '6px', lineHeight: 1.48 }}>
                      {stat.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.14} className="about-visual-col">
            <TiltCard maxTilt={4} style={{ borderRadius: 'var(--radius-xl)' }}>
              <div className="about-photo-frame corner-frame">
                <img src={cbx10} alt="Stacked CarbanBox corrugated kraft shipping boxes" loading="lazy" />
                <div className="about-photo-overlay">
                  <span className="spec-pill spec-pill-dark">
                    <Box size={12} /> Precision Corrugated Lab
                  </span>
                  <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--dark-text)', letterSpacing: '0.1em' }}>
                    ENGINEERED STANDARDS · CBX-01 TO CBX-20
                  </span>
                </div>
              </div>
            </TiltCard>

            <motion.div
              className="about-inset-card"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img src={cbx03} alt="Open corrugated D2C mailer interior view" loading="lazy" />
              <div style={{ padding: '12px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--kraft-light)', fontFamily: 'var(--font-mono)', fontSize: '0.64rem', fontWeight: 700 }}>
                  <ShieldCheck size={13} /> MONO-MATERIAL BOARD
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--dark-text)', fontWeight: 600, marginTop: '3px' }}>
                  Zero plastic cushioning required.
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
        )}

        {/* Compact 4-Column Product-In-Use Cards */}
        <div style={{ marginTop: '12px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '12px', marginBottom: '20px' }}>
            <span className="eyebrow eyebrow-dark">Products In Real-World Use</span>
          </div>

          <div className="about-uses-grid">
            {ABOUT_PRODUCT_USES.map((useCase, idx) => (
              <Reveal key={useCase.id} delay={idx * 0.06}>
                <TiltCard maxTilt={3.5} style={{ height: '100%', borderRadius: 'var(--radius-lg)' }}>
                  <article className="about-use-card corner-frame">
                    <div className="about-use-media">
                      <img src={useCase.image} alt={useCase.title} loading="lazy" />
                      <span className="product-sku-badge" style={{ top: '8px', left: '8px', padding: '3px 8px', fontSize: '0.6rem' }}>
                        {useCase.tag}
                      </span>
                    </div>

                    <div className="about-use-body">
                      <h4 className="font-display" style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--dark-text)', lineHeight: 1.24 }}>
                        {useCase.title}
                      </h4>

                      <div className="about-use-skus">
                        {useCase.skus.map((skuId) => {
                          const prod = getProductById(skuId);
                          if (!prod) return null;
                          return (
                            <button
                              key={prod.id}
                              type="button"
                              className="about-sku-chip"
                              onClick={() => onSelectProduct(prod)}
                            >
                              {prod.sku} · {prod.ply} <ArrowUpRight size={12} />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* NEW: CarbanBox vs Conventional Corrugated Comparison */}
        <div className="process-section">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '24px' }}>
            <span className="eyebrow eyebrow-dark">Performance Benchmark</span>
            <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--dark-muted)', letterSpacing: '0.12em' }}>
              CARBANBOX VS. CONVENTIONAL CARTONS
            </span>
          </div>

          <Reveal>
            <div className="about-compare-wrap">
              <div className="about-compare-head">
                <span>Engineering Parameter</span>
                <span style={{ color: 'var(--kraft-light)' }}>CarbanBox Engineered</span>
                <span>Conventional Box</span>
              </div>
              {BOARD_COMPARISON.map((row) => (
                <div key={row.metric} className="about-compare-row">
                  <span style={{ fontWeight: 600, color: 'var(--dark-text)' }}>{row.metric}</span>
                  <span className="about-compare-good">
                    <Check size={15} /> {row.carban}
                  </span>
                  <span className="about-compare-std">
                    <Minus size={14} /> {row.standard}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* 4-Step Engineering Process Timeline */}
        <div className="process-section">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '26px' }}>
            <span className="eyebrow eyebrow-dark">How Every Box Is Engineered</span>
            <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--dark-muted)', letterSpacing: '0.12em' }}>
              FROM CAD DIELINE → CRUSH-TESTED CARTON
            </span>
          </div>

          <div className="process-grid">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08}>
                <div className="process-card">
                  <div className="process-card-head">
                    <span className="process-step-num">{item.step}</span>
                    {idx < PROCESS_STEPS.length - 1 && (
                      <motion.span
                        className="process-connector"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.7, delay: idx * 0.12 }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="font-display" style={{ fontSize: '1.14rem', fontWeight: 700, color: 'var(--dark-text)', marginTop: '14px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--dark-muted)', marginTop: '8px', lineHeight: 1.58 }}>
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Original Box Manufacturing Photos Strip */}
        <div className="mfg-strip-section">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '16px' }}>
            <span className="eyebrow eyebrow-dark">Original Manufacturing Floor</span>
          </div>
          <div className="mfg-photos-grid">
            {[
              { img: mfgCorrugator, title: 'Kraft Roll Corrugator', tag: '01 · PRODUCTION' },
              { img: mfgConveyor, title: 'Sheet Conveyor Line', tag: '02 · AUTOMATION' },
              { img: mfgFlutes, title: 'Real Flute Profile Stack', tag: '03 · BOARD LAB' },
              { img: mfgFlatpack, title: 'Flat-Pack Die-Cut Stacks', tag: '04 · WAREHOUSE' },
            ].map((item) => (
              <figure key={item.tag} className="mfg-photo-card corner-frame">
                <div className="mfg-photo-frame">
                  <img src={item.img} alt={item.title} loading="lazy" />
                  <span className="mfg-photo-tag">{item.tag}</span>
                </div>
                <figcaption className="mfg-photo-cap">{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Material Standards & Certifications Strip */}
        <div className="cert-strip">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--kraft-light)', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em' }}>
            <Award size={16} /> QUALITY &amp; MATERIAL STANDARDS
          </div>
          <div className="cert-pills">
            {CERTIFICATIONS.map((cert) => (
              <span key={cert} className="spec-pill spec-pill-dark">
                <CheckCircle2 size={12} color="var(--kraft-raw)" /> {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Wrap>
  );
}
