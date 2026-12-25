import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Box, Menu, Sparkles, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';

export default function Navbar({ activeSection, onNavigate, onOpenFinder }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeItem = NAV_ITEMS.find((i) => i.id === activeSection) || NAV_ITEMS[0];
  const accent = activeItem.color || '#C97B2A';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1180) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`site-nav ${scrolled || mobileOpen ? 'scrolled' : ''}`}
        style={{
          '--nav-accent': accent,
          borderBottomColor: scrolled ? `${accent}44` : 'transparent',
        }}
      >
        {/* Animated top color accent strip morphing with scrolling section */}
        <motion.div
          className="nav-accent-topline"
          animate={{ backgroundColor: accent }}
          transition={{ duration: 0.45 }}
          aria-hidden="true"
        />

        <div className="container site-nav-inner">
          {/* Brand Logo with animated rotating cube */}
          <a
            href="#hero"
            className="brand-mark"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('hero');
            }}
            aria-label="CarbanBox Home"
          >
            <motion.span
              className="brand-cube-icon"
              animate={{ backgroundColor: accent }}
              whileHover={{ rotate: 90, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              style={{ color: '#fffdf9' }}
              aria-hidden="true"
            >
              <Box size={19} strokeWidth={2.2} />
            </motion.span>
            <span>
              Carban
              <motion.span
                animate={{ color: accent }}
                transition={{ duration: 0.4 }}
              >
                Box
              </motion.span>
            </span>
          </a>

          {/* Desktop Animated Color-Shifting Navigation with sliding layoutId pill */}
          <nav className="nav-links" aria-label="Primary section navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link nav-link-animated ${isActive ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-capsule"
                      className="nav-active-capsule"
                      animate={{ backgroundColor: item.color }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="nav-link-text">{item.label}</span>
                  <span
                    className="nav-hover-dot"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="nav-actions">
            <motion.button
              type="button"
              className="btn btn-outline nav-finder-btn"
              whileHover={{ y: -2, borderColor: accent }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenFinder}
            >
              <Sparkles size={13} color={accent} /> Box Finder
            </motion.button>
            <motion.button
              type="button"
              className="btn nav-cta-dynamic"
              animate={{ backgroundColor: accent }}
              whileHover={{ y: -2, filter: 'brightness(1.08)' }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.35 }}
              onClick={() => handleLinkClick('catalogue')}
            >
              20 Boxes <ArrowRight size={14} />
            </motion.button>
            <button
              type="button"
              className="nav-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer with Color-Coded Chapter Badges */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile section navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                  style={{
                    borderColor: isActive ? item.color : undefined,
                  }}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.028 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      className="mobile-nav-code"
                      style={{ backgroundColor: item.color }}
                    >
                      {item.code || String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item.topic || item.label}</span>
                  </span>
                  <ArrowRight size={16} color={item.color} />
                </motion.a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
