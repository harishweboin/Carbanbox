import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Film,
  Pause,
  Play,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import cbx03 from '../assets/images/cbx-03.jpg';
import cbx05 from '../assets/images/cbx-05.jpg';
import cbx10 from '../assets/images/cbx-10.jpg';
import cbx16 from '../assets/images/cbx-16.jpg';
import cbx18 from '../assets/images/cbx-18.jpg';

const SCENES = [
  {
    id: 'turntable',
    code: '01',
    title: '360° Studio Turntable',
    caption: 'Precision-scored kraft architecture rotating in real-time 3D light.',
    type: '3d-spin',
    duration: 4500,
    badge: '3D RENDER · 60 FPS',
  },
  {
    id: 'flaps',
    code: '02',
    title: 'Self-Locking Flap Mechanics',
    caption: 'Engineered top flaps fold smoothly to zero-gap courier alignment.',
    type: '3d-flaps',
    duration: 4500,
    badge: 'FOLD SEQUENCE',
  },
  {
    id: 'cutaway',
    code: '03',
    title: '5-Ply BC-Flute Wall Cutaway',
    caption: 'Twin fluted arch cores sandwiched between 180–200 GSM virgin kraft.',
    type: '3d-wall',
    duration: 4500,
    badge: 'STRUCTURAL ANATOMY',
  },
  {
    id: 'gallery-reel',
    code: '04',
    title: 'Studio Product Showcase Reel',
    caption: 'Full-frame uncropped photography across flagship CarbanBox silhouettes.',
    type: 'photo-reel',
    duration: 5000,
    badge: 'HD STUDIO REEL',
  },
];

const REEL_PHOTOS = [
  { src: cbx03, sku: 'CBX-03 · D2C Mailer' },
  { src: cbx18, sku: 'CBX-18 · Dual-Tone Charcoal' },
  { src: cbx16, sku: 'CBX-16 · 6-Cell Partition' },
  { src: cbx05, sku: 'CBX-05 · Matte White-Top' },
  { src: cbx10, sku: 'CBX-10 · Warehouse RSC' },
];

export default function VideoShowcasePlayer({ onOpenBuilder, onOpenCustom }) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [photoIdx, setPhotoIdx] = useState(0);

  const scene = SCENES[sceneIdx];

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      setSceneIdx((prev) => (prev + 1) % SCENES.length);
    }, scene.duration);
    return () => clearTimeout(t);
  }, [sceneIdx, playing, scene.duration]);

  useEffect(() => {
    if (scene.type !== 'photo-reel' || !playing) return;
    const t = setInterval(() => {
      setPhotoIdx((p) => (p + 1) % REEL_PHOTOS.length);
    }, 1050);
    return () => clearInterval(t);
  }, [scene.type, playing]);

  const prevScene = () => setSceneIdx((i) => (i - 1 + SCENES.length) % SCENES.length);
  const nextScene = () => setSceneIdx((i) => (i + 1) % SCENES.length);

  return (
    <div className="cinema-shell">
      {/* Main 16:9 Compact Cinema Screen */}
      <div className="cinema-viewport blueprint-grid">
        <div className="cinema-hud-top">
          <span className="spec-pill spec-pill-dark">
            <Film size={12} /> {scene.badge}
          </span>
          <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--dark-muted)', letterSpacing: '0.1em' }}>
            SCENE {scene.code} / 0{SCENES.length}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            className="cinema-stage"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {scene.type === '3d-spin' && (
              <motion.div
                animate={{ rotateY: playing ? [0, 360] : -32 }}
                transition={{ duration: 8, repeat: playing ? Infinity : 0, ease: 'linear' }}
                style={{
                  position: 'relative',
                  width: 196,
                  height: 124,
                  transformStyle: 'preserve-3d',
                  transform: 'rotateX(-22deg)',
                }}
              >
                <div className="box-3d-face kraft-surface-front" style={{ width: 196, height: 124, transform: 'translateZ(76px)' }}>
                  <span className="font-display" style={{ fontWeight: 700, fontSize: '1.08rem', letterSpacing: '0.1em', color: '#241508' }}>
                    CARBANBOX
                  </span>
                  <span className="font-mono" style={{ fontSize: '0.52rem', color: '#452b13', marginTop: 4 }}>
                    3D TURNTABLE
                  </span>
                </div>
                <div className="box-3d-face kraft-surface-front" style={{ width: 196, height: 124, transform: 'rotateY(180deg) translateZ(76px)' }} />
                <div className="box-3d-face kraft-surface-side" style={{ width: 152, height: 124, left: 22, transform: 'rotateY(90deg) translateZ(98px)' }} />
                <div className="box-3d-face kraft-surface-side" style={{ width: 152, height: 124, left: 22, transform: 'rotateY(-90deg) translateZ(98px)' }} />
                <div className="box-3d-face kraft-surface-top" style={{ width: 196, height: 152, top: -14, transform: 'rotateX(90deg) translateZ(62px)' }}>
                  <div className="kraft-tape-seam" />
                </div>
                <div className="box-3d-face kraft-surface-inside" style={{ width: 196, height: 152, top: -14, transform: 'rotateX(-90deg) translateZ(62px)' }} />
              </motion.div>
            )}

            {scene.type === '3d-flaps' && (
              <div
                style={{
                  position: 'relative',
                  width: 196,
                  height: 122,
                  transformStyle: 'preserve-3d',
                  transform: 'rotateX(-26deg) rotateY(-30deg)',
                }}
              >
                <div className="box-3d-face kraft-surface-front" style={{ width: 196, height: 122, transform: 'translateZ(72px)' }}>
                  <span className="font-mono" style={{ fontSize: '0.66rem', fontWeight: 700, color: '#2b1a0a' }}>
                    RSC AUTO-FOLD
                  </span>
                </div>
                <div className="box-3d-face kraft-surface-front" style={{ width: 196, height: 122, transform: 'rotateY(180deg) translateZ(72px)' }} />
                <div className="box-3d-face kraft-surface-side" style={{ width: 144, height: 122, left: 26, transform: 'rotateY(90deg) translateZ(98px)' }} />
                <div className="box-3d-face kraft-surface-side" style={{ width: 144, height: 122, left: 26, transform: 'rotateY(-90deg) translateZ(98px)' }} />
                <div className="box-3d-face kraft-surface-inside" style={{ width: 196, height: 144, top: -11, transform: 'rotateX(-90deg) translateZ(61px)' }} />
                <motion.div
                  className="box-3d-face kraft-surface-top"
                  animate={{ rotateX: playing ? [-90, -215, -90] : -190 }}
                  transition={{ duration: 3.4, repeat: playing ? Infinity : 0, ease: 'easeInOut' }}
                  style={{ width: 196, height: 72, top: -72, transformOrigin: 'bottom center', transform: 'translateZ(72px)' }}
                />
                <motion.div
                  className="box-3d-face kraft-surface-top"
                  animate={{ rotateX: playing ? [-90, -215, -90] : -190 }}
                  transition={{ duration: 3.4, repeat: playing ? Infinity : 0, ease: 'easeInOut', delay: 0.12 }}
                  style={{ width: 196, height: 72, top: -72, transformOrigin: 'bottom center', transform: 'translateZ(-72px) rotateY(180deg)' }}
                />
              </div>
            )}

            {scene.type === '3d-wall' && (
              <motion.div
                animate={{ rotateY: playing ? [-26, -40, -18, -26] : -28 }}
                transition={{ duration: 4.5, repeat: playing ? Infinity : 0, ease: 'easeInOut' }}
                style={{
                  position: 'relative',
                  width: 240,
                  height: 150,
                  transformStyle: 'preserve-3d',
                  transform: 'rotateX(-24deg)',
                }}
              >
                {['OUTER LINER', 'B-FLUTE ARCH', 'CENTER SHEET', 'C-FLUTE ARCH', 'INNER LINER'].map((lbl, idx) => (
                  <motion.div
                    key={lbl}
                    animate={{ z: playing ? [(idx - 2) * -10, (idx - 2) * -42, (idx - 2) * -10] : (idx - 2) * -38 }}
                    transition={{ duration: 3.8, repeat: playing ? Infinity : 0, ease: 'easeInOut' }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 8,
                      background: idx % 2 === 1
                        ? 'repeating-linear-gradient(90deg, #c99a62 0px, #c99a62 8px, #6e451d 8px, #6e451d 16px)'
                        : 'linear-gradient(135deg, #d6b286, #9d6f3d)',
                      border: '1px solid rgba(36, 22, 9, 0.55)',
                      display: 'flex',
                      alignItems: 'flex-end',
                      padding: 10,
                      boxShadow: '0 10px 24px rgba(0,0,0,0.35)',
                    }}
                  >
                    <span className="font-mono" style={{ fontSize: '0.58rem', background: 'rgba(18,16,13,0.84)', color: '#f8f2e8', padding: '2px 6px', borderRadius: 4 }}>
                      0{idx + 1} · {lbl}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {scene.type === 'photo-reel' && (
              <div className="cinema-photo-frame">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={REEL_PHOTOS[photoIdx].sku}
                    src={REEL_PHOTOS[photoIdx].src}
                    alt={REEL_PHOTOS[photoIdx].sku}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35 }}
                  />
                </AnimatePresence>
                <span className="cinema-photo-tag">{REEL_PHOTOS[photoIdx].sku}</span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Caption Overlay */}
        <div className="cinema-caption-bar">
          <div>
            <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fffaf2' }}>
              {scene.title}
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--dark-muted)', marginTop: 2 }}>
              {scene.caption}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button type="button" className="btn btn-outline-dark" style={{ padding: '7px 12px', fontSize: '0.76rem' }} onClick={onOpenBuilder}>
              Open 3D Lab <ArrowRight size={13} />
            </button>
            <button type="button" className="btn btn-kraft" style={{ padding: '7px 12px', fontSize: '0.76rem' }} onClick={onOpenCustom}>
              Customize
            </button>
          </div>
        </div>

        {/* Live Timeline Progress Bar */}
        <div className="cinema-timeline">
          <motion.div
            key={`${scene.id}-${playing}`}
            className="cinema-timeline-fill"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: playing ? 1 : 0.45 }}
            transition={{ duration: playing ? scene.duration / 1000 : 0.2, ease: 'linear' }}
          />
        </div>
      </div>

      {/* Compact Control Strip */}
      <div className="cinema-controls">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button type="button" className="cinema-ctrl-icon" onClick={prevScene} aria-label="Previous scene">
            <SkipBack size={15} />
          </button>
          <button
            type="button"
            className="cinema-ctrl-icon active"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause 3D motion reel' : 'Play 3D motion reel'}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <button type="button" className="cinema-ctrl-icon" onClick={nextScene} aria-label="Next scene">
            <SkipForward size={15} />
          </button>
        </div>

        <div className="cinema-scene-pills">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={`mode-btn ${i === sceneIdx ? 'active' : ''}`}
              onClick={() => setSceneIdx(i)}
            >
              {s.code} · {s.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
