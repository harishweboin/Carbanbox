import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable 3D scroll reveal wrapper powered by Framer Motion.
 * Combines subtle perspective rotateX tilt with GPU-composited transform + opacity.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
  style = {},
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      style={{
        ...style,
        transformPerspective: 1000,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Hardware-accelerated 3D hover tilt card with dynamic light sheen.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 6.5,
  style = {},
}) {
  const ref = useRef(null);
  const [transform, setTransform] = useState('perspective(950px) rotateX(0deg) rotateY(0deg)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e) => {
    if (!ref.current || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    setTransform(
      `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(8px) scale3d(1.015, 1.015, 1.015)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 0.22 });
  };

  const handleLeave = () => {
    setTransform('perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{
        ...style,
        transform,
        transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        transformStyle: 'preserve-3d',
        position: 'relative',
      }}
    >
      {children}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          pointerEvents: 'none',
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 248, 232, 0.72), transparent 58%)`,
          opacity: glare.opacity,
          transition: 'opacity 0.3s ease',
          zIndex: 6,
        }}
      />
    </div>
  );
}

/**
 * Architectural Section Header featuring:
 * - Oversized scroll-parallax background chapter watermark numeral
 * - Traditional gold/kraft highlighted marker sweep under the topic heading
 * - Crisp 3D entrance animation
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = 'left',
  rightSlot = null,
}) {
  return (
    <div
      className="topic-header-shell"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: align === 'center' ? 'center' : 'flex-end',
        justifyContent: align === 'center' ? 'center' : 'space-between',
        textAlign: align,
        gap: '24px',
        position: 'relative',
      }}
    >
      {/* Oversized Architectural Watermark Numeral */}
      {index && (
        <span
          className={`section-watermark ${dark ? 'section-watermark-dark' : ''}`}
          aria-hidden="true"
        >
          {index}
        </span>
      )}

      <motion.div
        initial={{ opacity: 0, y: 24, rotateX: 8 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ maxWidth: align === 'center' ? '740px' : '700px', transformPerspective: 900, position: 'relative', zIndex: 1 }}
      >
        <span className={`eyebrow ${dark ? 'eyebrow-dark' : ''}`}>
          {index ? (
            <span className={`eyebrow-num-chip ${dark ? 'eyebrow-num-chip-dark' : ''}`}>
              {index}
            </span>
          ) : null}
          <span>{eyebrow}</span>
        </span>

        <h2 className={`section-title topic-heading-highlight ${dark ? 'section-title-dark topic-heading-highlight-dark' : ''}`}>
          <span className="topic-heading-inner">
            {title}
            <motion.span
              className={`topic-underline-sweep ${dark ? 'topic-underline-sweep-dark' : ''}`}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            />
          </span>
        </h2>

        {subtitle && (
          <p
            className={`section-subtitle ${dark ? 'section-subtitle-dark' : ''}`}
            style={{ marginInline: align === 'center' ? 'auto' : 0 }}
          >
            {subtitle}
          </p>
        )}
      </motion.div>

      {rightSlot && (
        <div style={{ position: 'relative', zIndex: 1 }}>{rightSlot}</div>
      )}
    </div>
  );
}
