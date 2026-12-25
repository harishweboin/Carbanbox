import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Maximize2, Palette, Printer, Rotate3d, Sparkles } from 'lucide-react';
import { CUSTOM_FINISHES, CUSTOM_INKS, CUSTOM_METHODS } from '../data/siteData';
import { SectionHeader } from './MotionPrimitives';

const BOX_SHAPES = [
  { id: 'mailer', label: 'Mailer Box', w: 266, h: 102, d: 196 },
  { id: 'cube', label: 'Cube RSC', w: 186, h: 162, d: 186 },
  { id: 'master', label: 'Master Carton', w: 274, h: 148, d: 158 },
];

export default function CustomBrandingSection({ onNavigate, embedded = false }) {
  const [finishId, setFinishId] = useState('raw-kraft');
  const [inkId, setInkId] = useState('charcoal');
  const [methodId, setMethodId] = useState('flexo');
  const [shapeId, setShapeId] = useState('mailer');
  const [lidOpen, setLidOpen] = useState(false);
  const [brandText, setBrandText] = useState('CARBANBOX PRO');
  const [tagline, setTagline] = useState('ENGINEERED EDITION');
  const [rot, setRot] = useState({ x: -24, y: -26 });
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef({ x: 0, y: 0, rx: -24, ry: -26 });

  const finish = CUSTOM_FINISHES.find((f) => f.id === finishId) || CUSTOM_FINISHES[0];
  const ink = CUSTOM_INKS.find((i) => i.id === inkId) || CUSTOM_INKS[0];
  const method = CUSTOM_METHODS.find((m) => m.id === methodId) || CUSTOM_METHODS[0];
  const shape = BOX_SHAPES.find((s) => s.id === shapeId) || BOX_SHAPES[0];

  const isDarkSurface = finishId === 'charcoal';

  const onPointerDown = (e) => {
    setDragging(true);
    dragRef.current = { x: e.clientX, y: e.clientY, rx: rot.x, ry: rot.y };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setRot({
      x: Math.max(-68, Math.min(20, dragRef.current.rx - dy * 0.45)),
      y: dragRef.current.ry + dx * 0.55,
    });
  };

  const onPointerUp = () => setDragging(false);

  const Wrap = embedded ? 'div' : 'section';
  return (
    <Wrap id={embedded ? undefined : 'custom'} className={embedded ? '' : 'section-pad bg-espresso-kraft'}>
      <div className={embedded ? '' : 'container'}>
        {!embedded && (
          <SectionHeader
            index="08"
            eyebrow="Custom Packaging Studio"
            dark
            title="Design every surface in real-time 3D."
            subtitle="Drag to rotate, switch box silhouettes, open the top lid, and preview kraft finishes, soy ink colors, and print methods live."
          />
        )}

        <div className="custom-grid" style={embedded ? { marginTop: '8px' } : undefined}>
          {/* Interactive Draggable Live 3D Mockup */}
          <div className="custom-stage blueprint-grid-light" style={{ minHeight: '500px' }}>
            <div
              style={{
                position: 'absolute',
                top: '18px',
                left: '18px',
                right: '18px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                zIndex: 6,
              }}
            >
              <span className="spec-pill" style={{ background: 'rgba(255, 253, 249, 0.92)' }}>
                <Sparkles size={12} color="var(--kraft-deep)" /> Interactive 3D Studio
              </span>

              <div style={{ display: 'inline-flex', gap: '6px' }}>
                <button
                  type="button"
                  className={`hero-ctrl-btn ${lidOpen ? 'active' : ''}`}
                  style={{ background: lidOpen ? 'var(--ink)' : 'rgba(255,253,249,0.9)', border: '1px solid var(--border)' }}
                  onClick={() => setLidOpen((prev) => !prev)}
                >
                  <Maximize2 size={12} /> {lidOpen ? 'Close Lid' : 'Open Lid'}
                </button>
              </div>
            </div>

            {/* Draggable 3D Scene */}
            <div
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onPointerLeave={onPointerUp}
              style={{
                width: '100%',
                height: '320px',
                display: 'grid',
                placeItems: 'center',
                cursor: dragging ? 'grabbing' : 'grab',
                touchAction: 'none',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: `${shape.w}px`,
                  height: `${shape.h}px`,
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
                  transition: dragging ? 'none' : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {/* Front */}
                <div
                  style={{
                    position: 'absolute',
                    width: shape.w,
                    height: shape.h,
                    transform: `translateZ(${shape.d / 2}px)`,
                    background: finish.bg,
                    border: '1px solid rgba(28, 26, 23, 0.2)',
                    boxShadow: 'inset 0 0 28px rgba(0,0,0,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '12px',
                    textAlign: 'center',
                    transition: 'all 0.4s ease',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.2em', color: ink.color, opacity: 0.78, textTransform: 'uppercase' }}>
                    {tagline || 'ENGINEERED'}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.12rem', fontWeight: 700, letterSpacing: '0.1em', color: ink.color, textTransform: 'uppercase', marginTop: '3px' }}>
                    {brandText || 'CARBANBOX'}
                  </div>
                </div>

                {/* Back */}
                <div
                  style={{
                    position: 'absolute',
                    width: shape.w,
                    height: shape.h,
                    transform: `rotateY(180deg) translateZ(${shape.d / 2}px)`,
                    background: finish.bg,
                    border: '1px solid rgba(28, 26, 23, 0.2)',
                  }}
                />

                {/* Right */}
                <div
                  style={{
                    position: 'absolute',
                    width: shape.d,
                    height: shape.h,
                    left: (shape.w - shape.d) / 2,
                    transform: `rotateY(90deg) translateZ(${shape.w / 2}px)`,
                    background: finish.side,
                    border: '1px solid rgba(28, 26, 23, 0.22)',
                    display: 'grid',
                    placeItems: 'center',
                    transition: 'all 0.4s ease',
                  }}
                >
                  <span className="font-mono" style={{ fontSize: '0.58rem', letterSpacing: '0.16em', color: isDarkSurface ? 'rgba(245,239,230,0.6)' : 'rgba(28,26,23,0.48)', textTransform: 'uppercase' }}>
                    100% RECYCLABLE
                  </span>
                </div>

                {/* Left */}
                <div
                  style={{
                    position: 'absolute',
                    width: shape.d,
                    height: shape.h,
                    left: (shape.w - shape.d) / 2,
                    transform: `rotateY(-90deg) translateZ(${shape.w / 2}px)`,
                    background: finish.side,
                    border: '1px solid rgba(28, 26, 23, 0.22)',
                  }}
                />

                {/* Bottom Interior */}
                <div
                  style={{
                    position: 'absolute',
                    width: shape.w,
                    height: shape.d,
                    top: (shape.h - shape.d) / 2,
                    transform: `rotateX(-90deg) translateZ(${shape.h / 2}px)`,
                    background: '#6e4b2a',
                    border: '1px solid rgba(28, 26, 23, 0.3)',
                  }}
                />

                {/* Hinged Animated Top Lid */}
                <div
                  style={{
                    position: 'absolute',
                    width: shape.w,
                    height: shape.d,
                    top: (shape.h - shape.d) / 2,
                    transformOrigin: 'center top',
                    transform: `translateY(${-shape.h / 2 + shape.d / 2}px) rotateX(${lidOpen ? 168 : 90}deg) translateZ(${shape.d / 2}px)`,
                    background: finish.bg,
                    border: '1px solid rgba(28, 26, 23, 0.2)',
                    boxShadow: 'inset 0 0 36px rgba(255,255,255,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '18px',
                    textAlign: 'center',
                    transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), background 0.35s ease',
                  }}
                >
                  <div
                    style={{
                      border: `1.5px ${methodId === 'foil' ? 'double' : 'solid'} ${ink.color}`,
                      padding: '16px 22px',
                      width: '86%',
                      height: '76%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                    }}
                  >
                    <motion.div
                      key={brandText + inkId}
                      initial={{ scale: 0.94, opacity: 0.7 }}
                      animate={{ scale: 1, opacity: 1 }}
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.22rem',
                        fontWeight: 700,
                        letterSpacing: '0.11em',
                        color: ink.color,
                        lineHeight: 1.15,
                        textTransform: 'uppercase',
                      }}
                    >
                      {brandText || 'CARBANBOX'}
                    </motion.div>
                    <div style={{ width: '32px', height: '1.5px', background: ink.color, opacity: 0.65 }} />
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.56rem', letterSpacing: '0.2em', color: ink.color, opacity: 0.85, textTransform: 'uppercase' }}>
                      {tagline || 'ENGINEERED EDITION'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="font-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.68rem', color: 'var(--ink-subtle)', marginTop: '8px' }}>
              <Rotate3d size={13} /> Drag 360° · {method.note}
            </div>
          </div>

          {/* Right Configuration Panel */}
          <div className="custom-panel">
            <div>
              <div className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--ink-subtle)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '8px' }}>
                Box Silhouette
              </div>
              <div className="swatch-row">
                {BOX_SHAPES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`swatch-btn ${shapeId === s.id ? 'active' : ''}`}
                    onClick={() => setShapeId(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="custom-brand-input" className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--ink-subtle)', textTransform: 'uppercase', fontWeight: 600 }}>
                Live Box Print Text
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '10px', marginTop: '8px' }}>
                <input
                  id="custom-brand-input"
                  type="text"
                  maxLength={20}
                  value={brandText}
                  onChange={(e) => setBrandText(e.target.value)}
                  placeholder="Brand name"
                  style={{ padding: '11px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--bg-canvas)', fontSize: '0.9rem', fontWeight: 600 }}
                />
                <input
                  type="text"
                  maxLength={22}
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="Tagline"
                  aria-label="Custom box tagline"
                  style={{ padding: '11px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--bg-canvas)', fontSize: '0.86rem' }}
                />
              </div>
            </div>

            <div>
              <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--ink-subtle)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '10px' }}>
                <Palette size={13} /> Board Surface Finish
              </div>
              <div className="swatch-row">
                {CUSTOM_FINISHES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`swatch-btn ${finishId === f.id ? 'active' : ''}`}
                    onClick={() => {
                      setFinishId(f.id);
                      if (f.id === 'charcoal' && inkId === 'charcoal') setInkId('cream');
                      if (f.id !== 'charcoal' && inkId === 'cream') setInkId('charcoal');
                    }}
                  >
                    <span className="swatch-dot" style={{ background: f.bg }} />
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--ink-subtle)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '10px' }}>
                Soy / Mineral Ink Tone
              </div>
              <div className="swatch-row">
                {CUSTOM_INKS.map((i) => (
                  <button
                    key={i.id}
                    type="button"
                    className={`swatch-btn ${inkId === i.id ? 'active' : ''}`}
                    onClick={() => setInkId(i.id)}
                  >
                    <span className="swatch-dot" style={{ background: i.color }} />
                    {i.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--ink-subtle)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '10px' }}>
                <Printer size={13} /> Print Application Method
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
                {CUSTOM_METHODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`filter-pill ${methodId === m.id ? 'active' : ''}`}
                    style={{ borderRadius: 'var(--radius-md)', padding: '10px 12px', textAlign: 'left', fontSize: '0.82rem' }}
                    onClick={() => setMethodId(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ paddingTop: '14px', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
              <div>
                <div className="font-mono" style={{ fontSize: '0.66rem', color: 'var(--ink-subtle)' }}>
                  TYPICAL DIELINE LEAD TIME
                </div>
                <div className="font-display" style={{ fontSize: '1.02rem', fontWeight: 700, color: 'var(--ink)' }}>
                  48h Digital Proof · 10–14 Days Run
                </div>
              </div>
              <button type="button" className="btn btn-primary" onClick={() => onNavigate('contact')}>
                Discuss Custom Specs <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Wrap>
  );
}
