import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Pause, Play, Rotate3d } from 'lucide-react';
import { CONSTRUCTION_LAYERS } from '../data/siteData';
import { SectionHeader } from './MotionPrimitives';

const VIEW_MODES = [
  { id: 'assembled', label: 'Assembled' },
  { id: 'open', label: 'Open Flaps' },
  { id: 'exploded', label: 'Exploded Wall' },
  { id: 'flat', label: 'Flat Die-Cut' },
];

/**
 * Supercharged Interactive 3D Box Construction Lab.
 * Includes Auto-Cycle Tour demo, live axis readouts, drag-to-orbit, and 3-Ply/5-Ply toggle.
 */
export default function ConstructionSection({ onNavigate, embedded = false }) {
  const [viewMode, setViewMode] = useState('exploded');
  const [plyMode, setPlyMode] = useState('5-ply');
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [autoTour, setAutoTour] = useState(false);
  const [rot, setRot] = useState({ x: -24, y: -32 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, rx: -24, ry: -32 });

  const layers = CONSTRUCTION_LAYERS[plyMode];

  useEffect(() => {
    setActiveLayerIdx(0);
  }, [plyMode]);

  // Preset camera tilts when switching view modes
  useEffect(() => {
    if (viewMode === 'flat') setRot({ x: -58, y: 0 });
    else if (viewMode === 'exploded') setRot({ x: -26, y: -30 });
    else if (viewMode === 'open') setRot({ x: -28, y: -34 });
    else setRot({ x: -20, y: -32 });
  }, [viewMode]);

  // Auto-cycle animation tour through all 4 structural modes
  useEffect(() => {
    if (!autoTour) return;
    const timer = setInterval(() => {
      setViewMode((curr) => {
        const idx = VIEW_MODES.findIndex((m) => m.id === curr);
        return VIEW_MODES[(idx + 1) % VIEW_MODES.length].id;
      });
    }, 2800);
    return () => clearInterval(timer);
  }, [autoTour]);

  const onPointerDown = (e) => {
    setAutoTour(false);
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, rx: rot.x, ry: rot.y };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setRot({
      x: Math.max(-78, Math.min(18, dragStart.current.rx - dy * 0.45)),
      y: dragStart.current.ry + dx * 0.55,
    });
  };

  const onPointerUp = () => setDragging(false);

  const W = 194;
  const H = 126;
  const D = 152;
  const flapAngle = viewMode === 'open' ? 128 : 0;

  const Wrap = embedded ? 'div' : 'section';
  return (
    <Wrap id={embedded ? undefined : 'construction'} className={embedded ? '' : 'section-pad construction-section blueprint-grid'}>
      <div className={embedded ? '' : 'container'}>
        {!embedded && (
          <SectionHeader
            index="05"
            eyebrow="Structural Anatomy Lab"
            title="Inside every corrugated wall."
            subtitle="Toggle between assembled, open-flap, exploded layer stack, and flat die-cut blueprints — or launch the auto-cycle animation tour."
            dark
          />
        )}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'flex-end', marginBottom: embedded ? '16px' : '0' }}>
          <button
            type="button"
            className={`mode-btn ${autoTour ? 'active' : ''}`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '9px 15px' }}
            onClick={() => setAutoTour((prev) => !prev)}
          >
            {autoTour ? <Pause size={13} /> : <Play size={13} />}
            {autoTour ? 'Stop Tour' : 'Auto-Cycle Tour'}
          </button>

          <div className="segmented-toggle" style={{ background: 'var(--dark-surface)', borderColor: 'var(--dark-border)' }}>
            <button
              type="button"
              className={`segmented-btn ${plyMode === '3-ply' ? 'active' : ''}`}
              style={plyMode === '3-ply' ? { background: 'var(--kraft)', color: '#fffdf9' } : { color: 'var(--dark-muted)' }}
              onClick={() => setPlyMode('3-ply')}
            >
              3-Ply
            </button>
            <button
              type="button"
              className={`segmented-btn ${plyMode === '5-ply' ? 'active' : ''}`}
              style={plyMode === '5-ply' ? { background: 'var(--kraft)', color: '#fffdf9' } : { color: 'var(--dark-muted)' }}
              onClick={() => setPlyMode('5-ply')}
            >
              5-Ply
            </button>
          </div>
        </div>

        <div className="construction-grid">
          {/* Interactive 3D Stage */}
          <div className="construction-stage">
            <div
              className="construction-toolbar"
              style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                right: '20px',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {VIEW_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`mode-btn ${viewMode === m.id ? 'active' : ''}`}
                    onClick={() => {
                      setAutoTour(false);
                      setViewMode(m.id);
                    }}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <span
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.66rem',
                  color: 'var(--dark-muted)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                <Rotate3d size={13} /> X:{Math.round(rot.x)}° · Y:{Math.round(rot.y)}°
              </span>
            </div>

            {/* 3D Viewport */}
            <div
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onPointerLeave={onPointerUp}
              style={{
                width: '100%',
                height: '360px',
                display: 'grid',
                placeItems: 'center',
                perspective: '1100px',
                cursor: dragging ? 'grabbing' : 'grab',
                touchAction: 'none',
                marginTop: '32px',
              }}
            >
              {viewMode === 'exploded' ? (
                <div
                  style={{
                    position: 'relative',
                    width: '256px',
                    height: '164px',
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
                    transition: dragging ? 'none' : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {layers.map((layer, idx) => {
                    const isFlute = layer.title.toLowerCase().includes('flute') || layer.title.toLowerCase().includes('arch');
                    const gap = plyMode === '5-ply' ? 46 : 62;
                    const offset = (idx - (layers.length - 1) / 2) * gap;
                    const isSelected = activeLayerIdx === idx;
                    return (
                      <div
                        key={layer.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveLayerIdx(idx);
                        }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '8px',
                          transform: `translateZ(${-offset}px)`,
                          transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                          background: isFlute
                            ? 'repeating-linear-gradient(90deg, #b88a55 0px, #b88a55 8px, #704922 8px, #704922 16px, #cfa572 16px, #cfa572 24px)'
                            : idx === 0
                              ? 'linear-gradient(135deg, #d3ac7e 0%, #aa7d4c 100%)'
                              : 'linear-gradient(135deg, #a87b4a 0%, #7f572f 100%)',
                          border: isSelected
                            ? '2px solid #f5efe6'
                            : '1px solid rgba(40, 24, 10, 0.5)',
                          boxShadow: isSelected
                            ? '0 0 36px rgba(214, 184, 146, 0.52)'
                            : '0 10px 24px rgba(0, 0, 0, 0.38)',
                          display: 'flex',
                          alignItems: 'flex-end',
                          justifyContent: 'space-between',
                          padding: '12px 14px',
                          cursor: 'pointer',
                        }}
                      >
                        <span
                          className="font-mono"
                          style={{
                            fontSize: '0.62rem',
                            fontWeight: 700,
                            padding: '3px 7px',
                            borderRadius: '4px',
                            background: 'rgba(23, 21, 18, 0.85)',
                            color: '#f5efe6',
                            letterSpacing: '0.06em',
                          }}
                        >
                          0{idx + 1} · {layer.title.toUpperCase()}
                        </span>
                        <span
                          className="font-mono"
                          style={{
                            fontSize: '0.58rem',
                            color: '#1c1a17',
                            background: 'rgba(250, 247, 242, 0.88)',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            fontWeight: 600,
                          }}
                        >
                          {layer.thickness}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : viewMode === 'flat' ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0.6 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.45 }}
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
                    transition: dragging ? 'none' : 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <svg
                    width="340"
                    height="240"
                    viewBox="0 0 340 240"
                    style={{ filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.48))' }}
                  >
                    {[20, 100, 180, 260].map((x, i) => (
                      <rect key={`t-${i}`} x={x} y="18" width="74" height="48" rx="2" fill="#b88d5c" stroke="#4e3015" strokeWidth="1.5" />
                    ))}
                    {[20, 100, 180, 260].map((x, i) => (
                      <rect key={`m-${i}`} x={x} y="66" width="74" height="108" rx="1" fill={i % 2 === 0 ? '#c99f70' : '#b28552'} stroke="#4e3015" strokeWidth="1.5" />
                    ))}
                    {[20, 100, 180, 260].map((x, i) => (
                      <rect key={`b-${i}`} x={x} y="174" width="74" height="48" rx="2" fill="#a47849" stroke="#4e3015" strokeWidth="1.5" />
                    ))}
                    <polygon points="4,74 20,66 20,174 4,166" fill="#90653a" stroke="#4e3015" strokeWidth="1.5" />
                    <line x1="20" y1="66" x2="334" y2="66" stroke="#2f1c0b" strokeWidth="1.5" strokeDasharray="5 4" />
                    <line x1="20" y1="174" x2="334" y2="174" stroke="#2f1c0b" strokeWidth="1.5" strokeDasharray="5 4" />
                    {['L PANEL', 'W PANEL', 'L PANEL', 'W PANEL'].map((lbl, i) => (
                      <text key={lbl + i} x={57 + i * 80} y="124" textAnchor="middle" fill="#2a1a0b" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                        {lbl}
                      </text>
                    ))}
                  </svg>
                </motion.div>
              ) : (
                <div
                  style={{
                    position: 'relative',
                    width: `${W}px`,
                    height: `${H}px`,
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
                    transition: dragging ? 'none' : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <div className="box-3d-face kraft-surface-front" style={{ width: W, height: H, transform: `translateZ(${D / 2}px)` }}>
                    <span className="font-mono" style={{ fontSize: '0.7rem', color: '#2b1a0a', fontWeight: 700, letterSpacing: '0.16em' }}>
                      {plyMode.toUpperCase()} · RSC
                    </span>
                  </div>
                  <div className="box-3d-face kraft-surface-front" style={{ width: W, height: H, transform: `rotateY(180deg) translateZ(${D / 2}px)` }} />
                  <div className="box-3d-face kraft-surface-side" style={{ width: D, height: H, left: (W - D) / 2, transform: `rotateY(90deg) translateZ(${W / 2}px)` }} />
                  <div className="box-3d-face kraft-surface-side" style={{ width: D, height: H, left: (W - D) / 2, transform: `rotateY(-90deg) translateZ(${W / 2}px)` }} />
                  <div className="box-3d-face kraft-surface-inside" style={{ width: W, height: D, top: (H - D) / 2, transform: `rotateX(-90deg) translateZ(${H / 2}px)` }} />
                  <div className="box-3d-face kraft-surface-top" style={{ width: W, height: D / 2, top: -D / 2, transformOrigin: 'bottom center', transform: `translateZ(${D / 2}px) rotateX(${-90 - flapAngle}deg)` }} />
                  <div className="box-3d-face kraft-surface-top" style={{ width: W, height: D / 2, top: -D / 2, transformOrigin: 'bottom center', transform: `translateZ(${-D / 2}px) rotateY(180deg) rotateX(${-90 - flapAngle}deg)` }} />
                  <div className="box-3d-face kraft-surface-side" style={{ width: D, height: W / 2 - 4, left: (W - D) / 2, top: -(W / 2 - 4), transformOrigin: 'bottom center', transform: `rotateY(-90deg) translateZ(${W / 2}px) rotateX(${-90 - flapAngle * 0.85}deg)` }} />
                  <div className="box-3d-face kraft-surface-side" style={{ width: D, height: W / 2 - 4, left: (W - D) / 2, top: -(W / 2 - 4), transformOrigin: 'bottom center', transform: `rotateY(90deg) translateZ(${W / 2}px) rotateX(${-90 - flapAngle * 0.85}deg)` }} />
                </div>
              )}
            </div>

            <div
              className="font-mono"
              style={{
                position: 'absolute',
                bottom: '16px',
                fontSize: '0.68rem',
                color: 'var(--kraft-light)',
                letterSpacing: '0.1em',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              {autoTour && <span className="live-pulse-dot" aria-hidden="true" />}
              ACTIVE: {plyMode.toUpperCase()} · {viewMode.toUpperCase()} VIEW
            </div>

            {autoTour && (
              <motion.div
                key={viewMode}
                className="tour-progress"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.8, ease: 'linear' }}
              />
            )}
          </div>

          {/* Right Structural Layer Breakdown Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--kraft-light)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: '4px',
                }}
              >
                <Layers size={15} /> {plyMode === '5-ply' ? '5 Structural Plies' : '3 Structural Plies'} — Click to inspect
              </div>

              {layers.map((layer, idx) => {
                const isActive = activeLayerIdx === idx;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    className={`layer-card ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      setAutoTour(false);
                      setActiveLayerIdx(idx);
                      setViewMode('exploded');
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span className="font-mono" style={{ fontSize: '0.7rem', color: isActive ? 'var(--kraft-light)' : 'var(--dark-muted)', fontWeight: 700 }}>
                          0{idx + 1}
                        </span>
                        <span className="font-display" style={{ fontSize: '1.02rem', fontWeight: 700, color: 'var(--dark-text)' }}>
                          {layer.title}
                        </span>
                      </div>
                      <span className="spec-pill spec-pill-dark">{layer.thickness}</span>
                    </div>
                    <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--kraft-raw)', marginTop: '5px' }}>
                      {layer.spec} · {layer.role}
                    </div>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        style={{ fontSize: '0.84rem', color: 'var(--dark-muted)', marginTop: '10px', lineHeight: 1.55 }}
                      >
                        {layer.detail}
                      </motion.p>
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="btn btn-kraft"
              style={{ marginTop: '8px', alignSelf: 'flex-start' }}
              onClick={() => onNavigate('catalogue')}
            >
              Browse All 20 Boxes <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </Wrap>
  );
}
