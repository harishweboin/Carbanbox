import React, { useEffect, useRef, useState } from 'react';
import {
  Droplets,
  Layers,
  Leaf,
  Ruler,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BENEFITS } from '../data/siteData';
import { Reveal, SectionHeader, TiltCard } from './MotionPrimitives';

const ICON_MAP = {
  ShieldCheck,
  Leaf,
  Ruler,
  Layers,
  Droplets,
  Sparkles,
};

/**
 * Animated count-up display triggered once when scrolled into view.
 */
function AnimatedMetric({ value }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const match = value.match(/^([^0-9]*)([0-9.]+)(.*)$/);
    if (!match || !ref.current) return;
    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(`${prefix}${(target * eased).toFixed(decimals)}${suffix}`);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span
      ref={ref}
      className="font-mono"
      style={{
        fontSize: '1.12rem',
        fontWeight: 700,
        color: 'var(--kraft-deep)',
        letterSpacing: '-0.02em',
      }}
    >
      {display}
    </span>
  );
}

export default function BenefitsSection({ embedded = false }) {
  const Wrap = embedded ? 'div' : 'section';
  return (
    <Wrap id={embedded ? undefined : 'benefits'} className={embedded ? '' : 'section-pad bg-kraft-weave'}>
      <div className={embedded ? '' : 'container'}>
        {!embedded && (
          <SectionHeader
            index="06"
            eyebrow="Engineering Advantages"
            title="Performance built into every fiber."
            subtitle="From precision die-cut tabs to starch-bonded mono-material recyclability, every CarbanBox format solves demanding fulfillment and freight challenges."
          />
        )}

        <div className="benefits-grid" style={embedded ? { marginTop: '14px' } : undefined}>
          {BENEFITS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <TiltCard maxTilt={5} style={{ height: '100%', borderRadius: 'var(--radius-lg)' }}>
                  <div className="benefit-card corner-frame" style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                      <div className="benefit-icon">
                        <Icon size={22} />
                      </div>
                      <AnimatedMetric value={item.metric} />
                    </div>
                    <h3 className="font-display" style={{ fontSize: '1.22rem', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.91rem', color: 'var(--ink-muted)', lineHeight: 1.62 }}>
                      {item.desc}
                    </p>
                    <div className="card-accent-bar" aria-hidden="true" />
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Wrap>
  );
}
