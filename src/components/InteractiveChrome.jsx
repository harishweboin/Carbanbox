import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, CheckCircle2 } from 'lucide-react';

/**
 * Floating circular scroll-progress back-to-top button + animated feedback toast.
 */
export default function InteractiveChrome({ toast }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
      setVisible(scrollTop > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const r = 21;
  const circ = 2 * Math.PI * r;

  return (
    <>
      {/* Animated Floating Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="app-toast"
            initial={{ opacity: 0, y: -24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 size={15} color="var(--kraft-light)" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circular Scroll Progress Back-to-Top Button */}
      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            className="scroll-ring-btn"
            aria-label="Scroll back to top"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.24 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <svg width="50" height="50" viewBox="0 0 50 50" aria-hidden="true">
              <circle cx="25" cy="25" r={r} fill="none" stroke="rgba(28, 26, 23, 0.12)" strokeWidth="2.5" />
              <circle
                cx="25"
                cy="25"
                r={r}
                fill="none"
                stroke="#9a6b3e"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - progress)}
                transform="rotate(-90 25 25)"
              />
            </svg>
            <span className="scroll-ring-icon">
              <ArrowUp size={16} />
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
