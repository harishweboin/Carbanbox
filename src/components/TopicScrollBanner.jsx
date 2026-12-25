import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';

/**
 * Sticky Traditional Scroll-Linked Topic Heading Ribbon.
 * Morphs its accent color dynamically to match each scrolling section's
 * unique signature color, with animated chapter badge flip & progress bar.
 */
export default function TopicScrollBanner({ activeSection, onNavigate }) {
  const [scrollPct, setScrollPct] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((y / max) * 100))) : 0;
      setScrollPct(pct);
      setVisible(y > 90);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentIdx = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeSection)
  );
  const current = NAV_ITEMS[currentIdx] || NAV_ITEMS[0];
  const accent = current.color || '#C97B2A';

  return (
    <motion.div
      className={`topic-ribbon ${visible ? 'visible' : ''}`}
      animate={{
        borderBottomColor: `${accent}88`,
        boxShadow: `0 10px 30px ${accent}26`,
      }}
      transition={{ duration: 0.4 }}
      role="region"
      aria-label="Current scrolling topic heading"
    >
      <div className="container topic-ribbon-inner">
        {/* Highlighted Active Topic Heading with Flip Motion */}
        <div className="topic-active-badge">
          <motion.span
            key={`num-${current.id}`}
            className="topic-active-num"
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1, backgroundColor: accent }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 400 }}
          >
            {current.code || String(currentIdx + 1).padStart(2, '0')}
          </motion.span>

          <span
            className="topic-live-dot"
            style={{ backgroundColor: accent, boxShadow: `0 0 10px ${accent}` }}
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            <motion.span
              key={current.id}
              className="topic-active-title"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{ color: '#fffaf2' }}
            >
              {current.topic || current.label}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Multi-Color Interactive Chapter Step Bar */}
        <div className="topic-steps-bar" aria-label="Jump between website chapters">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = item.id === activeSection;
            const isPassed = idx < currentIdx;
            return (
              <button
                key={item.id}
                type="button"
                className={`topic-step-btn ${isActive ? 'active' : ''} ${isPassed ? 'passed' : ''}`}
                onClick={() => onNavigate(item.id)}
                title={item.topic || item.label}
                aria-label={`Jump to ${item.topic || item.label}`}
              >
                <span
                  className="topic-step-bar"
                  style={{
                    backgroundColor: isActive || isPassed ? item.color : undefined,
                    boxShadow: isActive ? `0 0 12px ${item.color}` : undefined,
                  }}
                />
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    className="topic-step-label"
                    style={{ color: item.color }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </button>
            );
          })}
        </div>

        {/* Live Scroll Percentage Readout */}
        <div className="topic-scroll-meta" style={{ color: accent }}>
          <Compass size={13} color={accent} />
          <span>{scrollPct}%</span>
        </div>
      </div>

      {/* Live Multi-Hue Rainbow/Section Progress Beam */}
      <motion.div
        className="topic-ribbon-progress"
        animate={{ backgroundColor: accent }}
        style={{
          transform: `scaleX(${scrollPct / 100})`,
          backgroundImage: `linear-gradient(90deg, #1E6B52, #2D4E85, ${accent}, #E0A955)`,
        }}
        aria-hidden="true"
      />
    </motion.div>
  );
}
