import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Box,
  Film,
  Grid,
  HelpCircle,
  Info,
  Layers,
  Palette,
  Rotate3d,
  Sparkles,
} from 'lucide-react';
import Navbar from './components/Navbar';
import TopicScrollBanner from './components/TopicScrollBanner';
import HeroSection from './components/HeroSection';
import CategoriesSection from './components/CategoriesSection';
import CatalogueSection from './components/CatalogueSection';
import DesignGallerySection from './components/DesignGallerySection';
import VideoShowcasePlayer from './components/VideoShowcasePlayer';
import ConstructionSection from './components/ConstructionSection';
import CustomBrandingSection from './components/CustomBrandingSection';
import AboutSection from './components/AboutSection';
import FaqSection from './components/FaqSection';
import ContactFooterSection from './components/ContactFooterSection';
import ProductModal from './components/ProductModal';
import CompareTray from './components/CompareTray';
import BoxFinderModal from './components/BoxFinderModal';
import InteractiveChrome from './components/InteractiveChrome';
import { HubTabBar } from './components/CompactHubs';
import { SectionHeader } from './components/MotionPrimitives';
import { PRODUCTS } from './data/products';
import { NAV_ITEMS } from './data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [unit, setUnit] = useState('in');
  const [activeProduct, setActiveProduct] = useState(null);
  const [inquiryProduct, setInquiryProduct] = useState(null);
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [finderOpen, setFinderOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [showIntro, setShowIntro] = useState(true);

  // Compact Hub Tabs — crisp 5-screen flow
  const [productsTab, setProductsTab] = useState('all20'); // 'all20' | 'categories' | 'gallery'
  const [studioTab, setStudioTab] = useState('video'); // 'video' | 'builder' | 'custom'
  const [aboutTab, setAboutTab] = useState('about'); // 'about' | 'faq'

  const progressRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setShowIntro(false), 680);
    return () => clearTimeout(t);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const handleToggleCompare = useCallback(
    (product) => {
      setCompareIds((prev) => {
        if (prev.includes(product.id)) {
          showToast(`Removed ${product.sku} from compare`);
          return prev.filter((id) => id !== product.id);
        }
        if (prev.length >= 3) {
          showToast('Compare limit reached (max 3 boxes)');
          return prev;
        }
        showToast(`Pinned ${product.sku} for comparison (${prev.length + 1}/3)`);
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const compareItems = compareIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  // Smart section + tab routing so every CTA & button jumps directly to the right view
  const scrollToSection = useCallback((id) => {
    const tabRoutes = {
      categories: { target: 'catalogue', fn: () => setProductsTab('categories') },
      catalogue: { target: 'catalogue', fn: () => setProductsTab('all20') },
      gallery: { target: 'catalogue', fn: () => setProductsTab('gallery') },
      studio3d: { target: 'studio3d', fn: () => setStudioTab('video') },
      construction: { target: 'studio3d', fn: () => setStudioTab('builder') },
      custom: { target: 'studio3d', fn: () => setStudioTab('custom') },
      about: { target: 'about', fn: () => setAboutTab('about') },
      faq: { target: 'about', fn: () => setAboutTab('faq') },
    };

    const route = tabRoutes[id];
    const targetId = route ? route.target : id;
    if (route) route.fn();

    requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const handleSelectCategory = useCallback(
    (categoryId) => {
      setSelectedCategory(categoryId);
      setProductsTab('all20');
      requestAnimationFrame(() => {
        document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    },
    []
  );

  const handlePrevProduct = useCallback(() => {
    setActiveProduct((curr) => {
      if (!curr) return null;
      const idx = PRODUCTS.findIndex((p) => p.id === curr.id);
      return PRODUCTS[(idx - 1 + PRODUCTS.length) % PRODUCTS.length];
    });
  }, []);

  const handleNextProduct = useCallback(() => {
    setActiveProduct((curr) => {
      if (!curr) return null;
      const idx = PRODUCTS.findIndex((p) => p.id === curr.id);
      return PRODUCTS[(idx + 1) % PRODUCTS.length];
    });
  }, []);

  const handleInquire = useCallback(
    (product) => {
      setInquiryProduct(product);
      setActiveProduct(null);
      setTimeout(() => scrollToSection('contact'), 100);
    },
    [scrollToSection]
  );

  const handleOpenSpecs = useCallback(() => {
    setActiveProduct(null);
    setTimeout(() => scrollToSection('specs'), 100);
  }, [scrollToSection]);

  const handleUnitChange = useCallback(
    (nextUnit) => {
      setUnit(nextUnit);
      showToast(`Units switched to ${nextUnit === 'in' ? 'Inches (in)' : 'Centimeters (cm)'}`);
    },
    [showToast]
  );

  // Pointer spotlight tracking inside dark engineering hubs
  useEffect(() => {
    const onMove = (e) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // GSAP ScrollTrigger across the 6 sleek screens
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        });
      }

      NAV_ITEMS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="app-shell">
      {/* Crisp Architectural Preloader Wipe */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="intro-curtain"
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            aria-hidden="true"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <span className="brand-cube-icon" style={{ width: '46px', height: '46px', background: 'var(--kraft)', color: '#fffdf9' }}>
                <Box size={24} strokeWidth={2.2} />
              </span>
              <span className="font-display" style={{ fontSize: '1.9rem', fontWeight: 700, letterSpacing: '-0.03em' }}>
                Carban<span style={{ color: 'var(--kraft-light)' }}>Box</span>
              </span>
            </div>
            <div className="intro-bar">
              <motion.div
                className="intro-bar-fill"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Line */}
      <div ref={progressRef} className="scroll-progress-bar" aria-hidden="true" />

      {/* Color-Coded Right-Edge Quick Rail */}
      <aside className="section-rail" aria-label="Quick section jump rail">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`rail-dot-btn ${isActive ? 'active' : ''}`}
              style={{
                backgroundColor: isActive ? item.color : undefined,
                boxShadow: isActive ? `0 0 12px ${item.color}` : undefined,
              }}
              onClick={() => scrollToSection(item.id)}
              aria-label={`Jump to ${item.topic}`}
            >
              <span className="rail-tooltip" style={{ backgroundColor: item.color }}>
                {item.code} · {item.label}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Persistent Animated Color-Shifting Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenFinder={() => setFinderOpen(true)}
      />

      {/* Sticky Scroll-Linked Topic Heading Highlighter */}
      <TopicScrollBanner
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      <main>
        {/* ═══ SCREEN 01: COMPACT 3D HERO ═══ */}
        <HeroSection
          onNavigate={scrollToSection}
          onOpenFinder={() => setFinderOpen(true)}
        />

        {/* ═══ SCREEN 02: PRODUCTS HUB (20 Boxes · Categories · Motion Gallery) ═══ */}
        <section id="catalogue" className="compact-hub hub-products">
          <div className="container">
            <div className="hub-head-row">
              <SectionHeader
                index="02"
                eyebrow="Products"
                title="20 Corrugated Boxes."
              />
              <HubTabBar
                layoutId="products-hub-tab"
                activeTab={productsTab}
                onChange={setProductsTab}
                tabs={[
                  { id: 'all20', label: 'All 20 Boxes', count: 20, icon: Grid },
                  { id: 'categories', label: 'Categories', count: 5, icon: Layers },
                  { id: 'gallery', label: 'Motion Gallery', icon: Sparkles },
                ]}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={productsTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="hub-embedded-view"
            >
              {productsTab === 'all20' && (
                <CatalogueSection
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  unit={unit}
                  onUnitChange={handleUnitChange}
                  onSelectProduct={setActiveProduct}
                  compareIds={compareIds}
                  onToggleCompare={handleToggleCompare}
                  onOpenFinder={() => setFinderOpen(true)}
                  embedded
                />
              )}
              {productsTab === 'categories' && (
                <CategoriesSection onSelectCategory={handleSelectCategory} embedded />
              )}
              {productsTab === 'gallery' && (
                <DesignGallerySection onSelectProduct={setActiveProduct} embedded />
              )}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* ═══ SCREEN 03: 3D & VIDEO MOTION HUB (Launch Reel · 3D Lab · Custom Print) ═══ */}
        <section id="studio3d" className="compact-hub hub-studio3d">
          <div className="container">
            <div className="hub-head-row">
              <SectionHeader
                index="03"
                eyebrow="3D & Video"
                title="Interactive 3D Studio."
                dark
              />
              <HubTabBar
                layoutId="studio-hub-tab"
                activeTab={studioTab}
                onChange={setStudioTab}
                dark
                tabs={[
                  { id: 'video', label: '3D Motion Reel', icon: Film },
                  { id: 'builder', label: '3D Construction Lab', icon: Rotate3d },
                  { id: 'custom', label: '3D Print Studio', icon: Palette },
                ]}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={studioTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                style={{ marginTop: '24px' }}
              >
                {studioTab === 'video' && (
                  <VideoShowcasePlayer
                    onOpenBuilder={() => setStudioTab('builder')}
                    onOpenCustom={() => setStudioTab('custom')}
                  />
                )}
                {studioTab === 'builder' && (
                  <ConstructionSection onNavigate={scrollToSection} embedded />
                )}
                {studioTab === 'custom' && (
                  <CustomBrandingSection onNavigate={scrollToSection} embedded />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ═══ SCREEN 04: ABOUT & FAQ HUB ═══ */}
        <section id="about" className="compact-hub hub-about">
          <div className="container">
            <div className="hub-head-row">
              <SectionHeader
                index="04"
                eyebrow="Brand"
                title="About & FAQ."
                dark
              />
              <HubTabBar
                layoutId="about-hub-tab"
                activeTab={aboutTab}
                onChange={setAboutTab}
                dark
                tabs={[
                  { id: 'about', label: 'About & Uses', icon: Info },
                  { id: 'faq', label: 'FAQ', count: 10, icon: HelpCircle },
                ]}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={aboutTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                style={{ marginTop: '20px' }}
              >
                {aboutTab === 'about' && (
                  <AboutSection
                    onNavigate={scrollToSection}
                    onSelectProduct={setActiveProduct}
                    embedded
                  />
                )}
                {aboutTab === 'faq' && (
                  <FaqSection onNavigate={scrollToSection} embedded />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ═══ SCREEN 06: CONTACT & FOOTER ═══ */}
        <ContactFooterSection
          inquiryProduct={inquiryProduct}
          onNavigate={scrollToSection}
          onSelectCategory={handleSelectCategory}
        />
      </main>

      {/* Modals & Interactive Chrome */}
      <ProductModal
        product={activeProduct}
        unit={unit}
        onUnitChange={handleUnitChange}
        onClose={() => setActiveProduct(null)}
        onPrev={handlePrevProduct}
        onNext={handleNextProduct}
        onInquire={handleInquire}
        onOpenSpecs={handleOpenSpecs}
      />

      <CompareTray
        items={compareItems}
        unit={unit}
        isOpen={compareOpen}
        onOpen={() => setCompareOpen(true)}
        onClose={() => setCompareOpen(false)}
        onRemove={(id) => setCompareIds((prev) => prev.filter((itemId) => itemId !== id))}
        onClear={() => {
          setCompareIds([]);
          showToast('Comparison tray cleared');
        }}
        onInspect={setActiveProduct}
      />

      <BoxFinderModal
        isOpen={finderOpen}
        unit={unit}
        compareIds={compareIds}
        onClose={() => setFinderOpen(false)}
        onSelectProduct={setActiveProduct}
        onToggleCompare={handleToggleCompare}
      />

      <InteractiveChrome toast={toast} />
    </div>
  );
}
