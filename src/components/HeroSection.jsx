import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Maximize2,
  Pause,
  Play,
  Rotate3d,
  Sparkles,
} from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/siteData';

/**
 * Dual-Orbit Blueprint SVG Rings rotating around the 3D Corrugated Box.
 */
function BlueprintRings() {
  return (
    <>
      <div className="hero-aura" aria-hidden="true" />
      <svg
        className="blueprint-orbit"
        width="440"
        height="440"
        viewBox="0 0 440 440"
        aria-hidden="true"
      >
        <circle
          cx="220"
          cy="220"
          r="204"
          fill="none"
          stroke="rgba(115, 76, 39, 0.24)"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <circle
          cx="220"
          cy="220"
          r="184"
          fill="none"
          stroke="rgba(154, 107, 62, 0.14)"
          strokeWidth="1"
        />
        {[0, 90, 180, 270].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 220 220)`}>
            <line
              x1="220"
              y1="6"
              x2="220"
              y2="24"
              stroke="#734c27"
              strokeWidth="2"
            />
            <circle cx="220" cy="16" r="3" fill="#9a6b3e" />
          </g>
        ))}
      </svg>

      <svg
        className="blueprint-orbit blueprint-orbit-reverse"
        width="320"
        height="320"
        viewBox="0 0 320 320"
        aria-hidden="true"
      >
        <circle
          cx="160"
          cy="160"
          r="148"
          fill="none"
          stroke="rgba(28, 26, 23, 0.12)"
          strokeWidth="1"
          strokeDasharray="2 10"
        />
        <path
          d="M 160 12 A 148 148 0 0 1 268 58"
          fill="none"
          stroke="rgba(154, 107, 62, 0.6)"
          strokeWidth="2"
        />
        <path
          d="M 160 308 A 148 148 0 0 1 52 262"
          fill="none"
          stroke="rgba(115, 76, 39, 0.45)"
          strokeWidth="2"
        />
      </svg>
    </>
  );
}

/**
 * Interactive 3D Rotating Corrugated Kraft Box with animated hinged top flaps.
 */
function InteractiveHeroBox({
  rotation,
  flapsOpen,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  isDragging,
}) {
  const W = 216;
  const H = 136;
  const D = 170;
  const flapAngle = flapsOpen ? 122 : 0;

  return (
    <div
      className="box-3d-scene"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerUp}
      role="img"
      aria-label="Interactive 3D corrugated kraft box — drag to rotate 360 degrees"
      style={{
        width: `${W}px`,
        height: `${H}px`,
        transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        transition: isDragging ? 'none' : 'transform 0.12s ease-out',
      }}
    >
      {/* Front Face */}
      <div
        className="box-3d-face kraft-surface-front"
        style={{
          width: `${W}px`,
          height: `${H}px`,
          transform: `translateZ(${D / 2}px)`,
        }}
      >
        <div
          style={{
            border: '1.5px solid rgba(46, 30, 14, 0.4)',
            padding: '11px 20px',
            borderRadius: '4px',
            textAlign: 'center',
            background: 'rgba(255, 248, 236, 0.08)',
            boxShadow: 'inset 0 0 12px rgba(46, 29, 13, 0.08)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.16rem',
              letterSpacing: '0.1em',
              color: '#251709',
            }}
          >
            CARBANBOX
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.55rem',
              letterSpacing: '0.2em',
              color: '#462d14',
              marginTop: '3px',
            }}
          >
            CORRUGATED · SYSTEMS
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '14px',
            right: '14px',
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.52rem',
            color: 'rgba(46, 29, 13, 0.72)',
            letterSpacing: '0.09em',
            fontWeight: 600,
          }}
        >
          <span>FSC 100%</span>
          <span>CBX-01..20</span>
        </div>
      </div>

      {/* Back Face */}
      <div
        className="box-3d-face kraft-surface-front"
        style={{
          width: `${W}px`,
          height: `${H}px`,
          transform: `rotateY(180deg) translateZ(${D / 2}px)`,
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.62rem',
            fontWeight: 600,
            letterSpacing: '0.18em',
            color: 'rgba(46, 29, 13, 0.65)',
            textTransform: 'uppercase',
          }}
        >
          3-Ply &amp; 5-Ply · Heavy Grade
        </div>
      </div>

      {/* Right Face */}
      <div
        className="box-3d-face kraft-surface-side"
        style={{
          width: `${D}px`,
          height: `${H}px`,
          left: `${(W - D) / 2}px`,
          transform: `rotateY(90deg) translateZ(${W / 2}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            color: 'rgba(38, 22, 9, 0.78)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              border: '1px solid rgba(38, 22, 9, 0.4)',
              padding: '3px 9px',
              borderRadius: '3px',
            }}
          >
            BC · 61 ECT
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.52rem', letterSpacing: '0.1em' }}>
            140–200 GSM
          </span>
        </div>
      </div>

      {/* Left Face */}
      <div
        className="box-3d-face kraft-surface-side"
        style={{
          width: `${D}px`,
          height: `${H}px`,
          left: `${(W - D) / 2}px`,
          transform: `rotateY(-90deg) translateZ(${W / 2}px)`,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.58rem',
            fontWeight: 600,
            letterSpacing: '0.14em',
            color: 'rgba(38, 22, 9, 0.7)',
          }}
        >
          ↑ THIS SIDE UP
        </span>
      </div>

      {/* Bottom Face */}
      <div
        className="box-3d-face kraft-surface-inside"
        style={{
          width: `${W}px`,
          height: `${D}px`,
          top: `${(H - D) / 2}px`,
          transform: `rotateX(-90deg) translateZ(${H / 2}px)`,
        }}
      />

      {/* Animated Hinged Top Flaps */}
      <div
        className="box-3d-face kraft-surface-top"
        style={{
          width: `${W}px`,
          height: `${D / 2}px`,
          top: `${-D / 2}px`,
          transformOrigin: 'bottom center',
          transform: `translateZ(${D / 2}px) rotateX(${-90 - flapAngle}deg)`,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '2px',
            background: 'rgba(72, 44, 18, 0.25)',
            position: 'absolute',
            top: 0,
          }}
        />
      </div>
      <div
        className="box-3d-face kraft-surface-top"
        style={{
          width: `${W}px`,
          height: `${D / 2}px`,
          top: `${-D / 2}px`,
          transformOrigin: 'bottom center',
          transform: `translateZ(${-D / 2}px) rotateY(180deg) rotateX(${-90 - flapAngle}deg)`,
        }}
      />
      <div
        className="box-3d-face kraft-surface-side"
        style={{
          width: `${D}px`,
          height: `${W / 2 - 6}px`,
          left: `${(W - D) / 2}px`,
          top: `${-(W / 2 - 6)}px`,
          transformOrigin: 'bottom center',
          transform: `rotateY(-90deg) translateZ(${W / 2}px) rotateX(${-90 - flapAngle * 0.85}deg)`,
        }}
      />
      <div
        className="box-3d-face kraft-surface-side"
        style={{
          width: `${D}px`,
          height: `${W / 2 - 6}px`,
          left: `${(W - D) / 2}px`,
          top: `${-(W / 2 - 6)}px`,
          transformOrigin: 'bottom center',
          transform: `rotateY(90deg) translateZ(${W / 2}px) rotateX(${-90 - flapAngle * 0.85}deg)`,
        }}
      />
    </div>
  );
}

const HEADLINE_WORDS = ['Carban', 'boxes', 'engineered', 'like'];

export default function HeroSection({ onNavigate, onOpenFinder }) {
  const [rotation, setRotation] = useState({ x: -21, y: -32 });
  const [isDragging, setIsDragging] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);
  const [flapsOpen, setFlapsOpen] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0, rotX: -21, rotY: -32 });

  // Gentle auto-orbit loop when enabled & not dragging
  React.useEffect(() => {
    if (isDragging || !autoSpin) return;
    let rafId;
    let last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      setRotation((prev) => ({ x: prev.x, y: prev.y + dt * 18 }));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isDragging, autoSpin]);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      rotX: rotation.x,
      rotY: rotation.y,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setRotation({
      x: Math.max(-55, Math.min(25, dragRef.current.rotX - dy * 0.45)),
      y: dragRef.current.rotY + dx * 0.55,
    });
  };

  const handlePointerUp = () => setIsDragging(false);

  return (
    <>
      <section id="hero" className="hero-section blueprint-grid-light">
        <div className="container">
          <div className="hero-grid">
            {/* Left Kinetic Typography Column */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="spec-pill spec-pill-kraft" style={{ gap: '8px', padding: '6px 14px' }}>
                  <span className="live-pulse-dot" aria-hidden="true" />
                  <Box size={13} /> Industrial Packaging Showcase · 20 Formats
                </span>
              </motion.div>

              <h1 className="hero-title">
                {HEADLINE_WORDS.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 34 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 + idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ display: 'inline-block', marginRight: '0.26em' }}
                  >
                    {word}
                  </motion.span>
                ))}
                <motion.span
                  className="accent"
                  initial={{ opacity: 0, y: 34, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.72, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  architecture.
                </motion.span>
              </h1>

              <motion.p
                className="hero-copy"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              >
                20 engineered corrugated boxes — 3-ply, 5-ply &amp; custom 3D systems.
              </motion.p>

              <motion.div
                className="hero-cta-row"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onNavigate('catalogue')}
                >
                  Explore 20 Boxes <ArrowRight size={17} />
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => onNavigate('construction')}
                >
                  3D Box Lab <Rotate3d size={17} />
                </button>
                <button
                  type="button"
                  className="btn btn-kraft"
                  onClick={onOpenFinder}
                >
                  <Sparkles size={16} /> Find My Box
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => onNavigate('custom')}
                >
                  Custom Print Studio <ArrowUpRight size={16} />
                </button>
              </motion.div>

              <motion.div
                className="hero-metrics"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div>
                  <div className="hero-metric-val">20</div>
                  <div className="hero-metric-label">Box Formats</div>
                </div>
                <div>
                  <div className="hero-metric-val">3 &amp; 5</div>
                  <div className="hero-metric-label">Ply Grades</div>
                </div>
                <div>
                  <div className="hero-metric-val">140–200</div>
                  <div className="hero-metric-label">Kraft GSM</div>
                </div>
                <div>
                  <div className="hero-metric-val">61 ECT</div>
                  <div className="hero-metric-label">Peak Crush</div>
                </div>
              </motion.div>
            </div>

            {/* Right Interactive 3D Stage */}
            <motion.div
              className="hero-stage"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <BlueprintRings />

              {/* Floating Animated Spec Chips */}
              <motion.div
                className="hero-floating-card hero-card-tl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="font-mono" style={{ fontSize: '0.6rem', color: 'var(--ink-subtle)' }}>
                  EDGE CRUSH TEST
                </div>
                <div className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--ink)' }}>
                  Up to 61 ECT
                </div>
              </motion.div>

              <motion.div
                className="hero-floating-card hero-card-br"
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <div className="font-mono" style={{ fontSize: '0.6rem', color: 'var(--ink-subtle)' }}>
                  WALL ARCHITECTURE
                </div>
                <div className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--kraft-deep)' }}>
                  E · B · C · BC Wall
                </div>
              </motion.div>

              <motion.div
                className="hero-floating-card hero-card-tr"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
              >
                <div className="font-mono" style={{ fontSize: '0.6rem', color: 'var(--ink-subtle)' }}>
                  TOLERANCE
                </div>
                <div className="font-display" style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--ink)' }}>
                  ±0.5 mm Die-Cut
                </div>
              </motion.div>

              <InteractiveHeroBox
                rotation={rotation}
                flapsOpen={flapsOpen}
                isDragging={isDragging}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
              />

              <div className="hero-box-shadow" aria-hidden="true" />

              {/* Interactive Controls Pill directly below 3D Box */}
              <div className="hero-box-controls" role="group" aria-label="3D box animation controls">
                <button
                  type="button"
                  className={`hero-ctrl-btn ${flapsOpen ? 'active' : ''}`}
                  onClick={() => setFlapsOpen((prev) => !prev)}
                >
                  <Maximize2 size={12} /> {flapsOpen ? 'Close Flaps' : 'Open Flaps'}
                </button>
                <button
                  type="button"
                  className={`hero-ctrl-btn ${autoSpin ? 'active' : ''}`}
                  onClick={() => setAutoSpin((prev) => !prev)}
                >
                  {autoSpin ? <Pause size={12} /> : <Play size={12} />}
                  {autoSpin ? 'Pause Spin' : 'Auto Spin'}
                </button>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.62rem',
                    color: 'var(--ink-subtle)',
                    padding: '0 8px 0 4px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Rotate3d size={11} style={{ verticalAlign: '-1px', marginRight: '3px' }} />
                  Drag 360°
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Running Technical Specification Ticker */}
      <div className="spec-marquee" aria-label="Technical packaging specifications marquee">
        <div className="spec-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span className="spec-marquee-item" key={`${item}-${idx}`}>
              <span className="spec-marquee-dot" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
