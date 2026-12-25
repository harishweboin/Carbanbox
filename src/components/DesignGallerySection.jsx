import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MoveHorizontal, Pause, Play, Sparkles } from 'lucide-react';
import cbx01 from '../assets/images/cbx-01.jpg';
import cbx02 from '../assets/images/cbx-02.jpg';
import cbx03 from '../assets/images/cbx-03.jpg';
import cbx04 from '../assets/images/cbx-04.jpg';
import cbx05 from '../assets/images/cbx-05.jpg';
import cbx10 from '../assets/images/cbx-10.jpg';
import cbx14 from '../assets/images/cbx-14.jpg';
import cbx15 from '../assets/images/cbx-15.jpg';
import cbx16 from '../assets/images/cbx-16.jpg';
import cbx18 from '../assets/images/cbx-18.jpg';
import mfgConveyor from '../assets/images/mfg-conveyor.jpg';
import mfgFlutes from '../assets/images/mfg-flutes.jpg';
import mfgBoard from '../assets/images/mfg-board.jpg';
import { PRODUCTS } from '../data/products';
import { Reveal, SectionHeader } from './MotionPrimitives';

const TOP_REEL = [
  { id: 'cbx-03', img: cbx03, tag: 'CBX-03 · D2C MAILER', caption: 'Hinged Roll-End Tray' },
  { id: 'cbx-10', img: mfgConveyor, tag: 'FACTORY · CONVEYOR', caption: 'Automated Sheet Line' },
  { id: 'cbx-18', img: cbx18, tag: 'CBX-18 · DUAL-TONE', caption: 'Kraft + Matte Charcoal' },
  { id: 'cbx-16', img: cbx16, tag: 'CBX-16 · 6-CELL GRID', caption: 'Interlocking Bottle Safety' },
  { id: 'cbx-05', img: cbx05, tag: 'CBX-05 · WHITE-TOP', caption: 'High-Contrast Reveal' },
];

const BOTTOM_REEL = [
  { id: 'cbx-15', img: mfgFlutes, tag: 'REAL FLUTES · LAB', caption: 'Corrugated Wall Profiles' },
  { id: 'cbx-14', img: cbx14, tag: 'CBX-14 · 5-PLY MASTER', caption: 'Heavy Export Outer' },
  { id: 'cbx-01', img: mfgBoard, tag: 'KRAFT MACRO · CORE', caption: 'Fluted Arch Structure' },
  { id: 'cbx-04', img: cbx04, tag: 'CBX-04 · FLAT TUCK', caption: 'Wide B-Flute Silhouette' },
  { id: 'cbx-02', img: cbx02, tag: 'CBX-02 · ACCESSORY', caption: 'Slim Die-Cut Profile' },
];

/**
 * Interactive draggable before/after visual comparison slider
 * comparing 3-Ply Single-Wall Mailer vs 5-Ply Heavy Export / Partitioned Protection.
 */
function VisualCompareSlider() {
  const [pos, setPos] = useState(50);
  const wrapRef = useRef(null);
  const dragging = useRef(false);

  const updatePos = (clientX) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(8, Math.min(92, pct)));
  };

  return (
    <div
      ref={wrapRef}
      className="visual-slider-stage"
      onPointerDown={(e) => {
        dragging.current = true;
        updatePos(e.clientX);
        e.currentTarget.setPointerCapture?.(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragging.current) return;
        updatePos(e.clientX);
      }}
      onPointerUp={() => { dragging.current = false; }}
      onPointerCancel={() => { dragging.current = false; }}
      role="slider"
      aria-label="Compare 3-Ply light mailer vs 5-Ply heavy kraft architecture"
      aria-valuemin={8}
      aria-valuemax={92}
      aria-valuenow={Math.round(pos)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPos((p) => Math.max(8, p - 4));
        if (e.key === 'ArrowRight') setPos((p) => Math.min(92, p + 4));
      }}
    >
      {/* Right Base Layer: Matte Charcoal Dual-Tone */}
      <img
        src={cbx18}
        alt="CarbanBox Dual-Tone Matte Charcoal Interior"
        className="visual-slider-img"
        draggable={false}
      />
      <span className="slider-badge slider-badge-right">
        CBX-18 · DUAL-TONE CHARCOAL
      </span>

      {/* Left Clipped Layer: Crisp White-Top Reveal */}
      <div
        className="visual-slider-clip"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={cbx05}
          alt="CarbanBox Matte White-Top Kraft Reveal"
          className="visual-slider-img"
          draggable={false}
        />
        <span className="slider-badge slider-badge-left">
          CBX-05 · MATTE WHITE-TOP
        </span>
      </div>

      {/* Draggable Handle */}
      <div className="visual-slider-divider" style={{ left: `${pos}%` }}>
        <div className="visual-slider-knob">
          <MoveHorizontal size={16} />
        </div>
      </div>
    </div>
  );
}

/**
 * Self-drawing architectural blueprint SVG poster cards.
 */
function BlueprintPoster({ index, title, spec, children }) {
  return (
    <div className="blueprint-poster-card corner-frame">
      <div className="blueprint-poster-head">
        <span className="font-mono" style={{ fontSize: '0.66rem', color: 'var(--kraft-light)', letterSpacing: '0.12em' }}>
          FIG. {index}
        </span>
        <span className="spec-pill spec-pill-dark">{spec}</span>
      </div>
      <div className="blueprint-poster-svg">
        {children}
      </div>
      <div className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--dark-text)' }}>
        {title}
      </div>
    </div>
  );
}

export default function DesignGallerySection({ onSelectProduct, embedded = false }) {
  const [paused, setPaused] = useState(false);

  const openById = (id) => {
    const found = PRODUCTS.find((p) => p.id === id);
    if (found) onSelectProduct(found);
  };

  const Wrap = embedded ? 'div' : 'section';
  return (
    <Wrap id={embedded ? undefined : 'gallery'} className={embedded ? '' : 'section-pad gallery-section'} style={embedded ? { paddingTop: '14px' } : undefined}>
      {!embedded && (
        <div className="container">
          <SectionHeader
            index="04"
            eyebrow="Visual Design Showcase"
            title="Motion gallery & surface finishes."
            subtitle="Explore our studio photography reels in opposing motion, drag the live surface comparison slider, and watch self-drawing CAD engineering posters come alive."
            rightSlot={
              <button
                type="button"
                className="btn btn-outline"
                style={{ padding: '9px 16px', fontSize: '0.82rem' }}
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? <Play size={14} /> : <Pause size={14} />}
                {paused ? 'Resume Reel' : 'Pause Reel'}
              </button>
            }
          />
        </div>
      )}

      {/* Dual-Row Infinite Opposite-Direction Photo Reels */}
      <div className="gallery-reels-wrap">
        <div className={`gallery-reel-track ${paused ? 'paused' : ''}`}>
          {[...TOP_REEL, ...TOP_REEL].map((item, idx) => (
            <button
              key={`top-${item.id}-${idx}`}
              type="button"
              className="gallery-frame-card"
              onClick={() => openById(item.id)}
            >
              <img src={item.img} alt={item.caption} loading="lazy" />
              <div className="gallery-frame-meta">
                <div>
                  <span className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--kraft-light)', letterSpacing: '0.1em' }}>
                    {item.tag}
                  </span>
                  <div className="font-display" style={{ fontSize: '0.96rem', fontWeight: 700, color: '#fffdf9' }}>
                    {item.caption}
                  </div>
                </div>
                <ArrowUpRight size={16} color="#fffdf9" />
              </div>
            </button>
          ))}
        </div>

        <div className={`gallery-reel-track gallery-reel-reverse ${paused ? 'paused' : ''}`}>
          {[...BOTTOM_REEL, ...BOTTOM_REEL].map((item, idx) => (
            <button
              key={`bot-${item.id}-${idx}`}
              type="button"
              className="gallery-frame-card"
              onClick={() => openById(item.id)}
            >
              <img src={item.img} alt={item.caption} loading="lazy" />
              <div className="gallery-frame-meta">
                <div>
                  <span className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--kraft-light)', letterSpacing: '0.1em' }}>
                    {item.tag}
                  </span>
                  <div className="font-display" style={{ fontSize: '0.96rem', fontWeight: 700, color: '#fffdf9' }}>
                    {item.caption}
                  </div>
                </div>
                <ArrowUpRight size={16} color="#fffdf9" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Surface Comparison Slider + Self-Drawing Blueprint Posters */}
      <div className="container" style={{ marginTop: '56px' }}>
        <div className="gallery-feature-grid">
          <Reveal>
            <div style={{ marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <span className="eyebrow" style={{ marginBottom: 0 }}>
                <Sparkles size={12} /> Drag To Compare Surface Finishes
              </span>
              <span className="font-mono" style={{ fontSize: '0.66rem', color: 'var(--ink-subtle)' }}>
                WHITE-TOP ↔ CHARCOAL
              </span>
            </div>
            <VisualCompareSlider />
          </Reveal>

          {/* Animated Self-Drawing Architectural Poster Trio */}
          <div className="blueprint-poster-stack">
            <Reveal delay={0.06}>
              <BlueprintPoster index="01" title="Isometric RSC Lock Geometry" spec="±0.5 MM">
                <svg viewBox="0 0 220 110" width="100%" height="96" fill="none">
                  <motion.polygon
                    points="110,12 182,46 110,80 38,46"
                    stroke="#d6b892"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.path
                    d="M38,46 L38,84 L110,104 L182,84 L182,46 M110,80 L110,104"
                    stroke="#9a6b3e"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.line
                    x1="74" y1="29" x2="146" y2="63"
                    stroke="#f5efe6" strokeWidth="1.2" strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.5 }}
                  />
                </svg>
              </BlueprintPoster>
            </Reveal>

            <Reveal delay={0.14}>
              <BlueprintPoster index="02" title="Double-Wall Truss Arch Core" spec="6.8 MM BC">
                <svg viewBox="0 0 220 90" width="100%" height="84" fill="none">
                  <motion.line x1="12" y1="16" x2="208" y2="16" stroke="#d6b892" strokeWidth="2.5"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
                  <motion.path
                    d="M12,32 Q24,18 36,32 T60,32 T84,32 T108,32 T132,32 T156,32 T180,32 T204,32"
                    stroke="#b98b5a" strokeWidth="2"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.15 }} />
                  <motion.line x1="12" y1="42" x2="208" y2="42" stroke="#d6b892" strokeWidth="2"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.25 }} />
                  <motion.path
                    d="M12,68 Q28,44 44,68 T76,68 T108,68 T140,68 T172,68 T204,68"
                    stroke="#9a6b3e" strokeWidth="2.2"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.3, delay: 0.35 }} />
                  <motion.line x1="12" y1="76" x2="208" y2="76" stroke="#d6b892" strokeWidth="2.5"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.45 }} />
                </svg>
              </BlueprintPoster>
            </Reveal>
          </div>
        </div>
      </div>
    </Wrap>
  );
}
