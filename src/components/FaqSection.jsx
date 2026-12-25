import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, HelpCircle, MessageSquare, Plus, Search } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/siteData';
import { Reveal, SectionHeader } from './MotionPrimitives';

export default function FaqSection({ onNavigate, embedded = false }) {
  const [activeCat, setActiveCat] = useState('all');
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);
  const [query, setQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catOk = activeCat === 'all' || item.category === activeCat;
      const qOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [activeCat, query]);

  const toggleItem = (id) => {
    setOpenId((curr) => (curr === id ? null : id));
  };

  const Wrap = embedded ? 'div' : 'section';
  return (
    <Wrap id={embedded ? undefined : 'faq'} className={embedded ? '' : 'section-pad bg-kraft-weave'}>
      <div className={embedded ? '' : 'container'}>
        <div className="faq-layout">
          {/* Left Sticky Header + Quick Help Card */}
          <div className="faq-sidebar">
            {!embedded && (
              <SectionHeader
                index="11"
                eyebrow="Frequently Asked Questions"
                title="Clear answers before you spec."
                subtitle="Everything engineering teams and packaging managers ask about ply strength, interior sizing, flute profiles, custom printing, and recyclability."
              />
            )}

            <Reveal delay={0.1}>
              <div className="faq-help-card corner-frame">
                <div className="benefit-icon">
                  <HelpCircle size={22} />
                </div>
                <h3 className="font-display" style={{ fontSize: '1.16rem', fontWeight: 700 }}>
                  Need a custom dieline answer?
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', lineHeight: 1.6 }}>
                  Reference any of the 20 box formats (`CBX-01`–`CBX-20`) to ask about structural
                  modifications, crush targets, or print-ready CAD proofs.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '4px' }}>
                  <button type="button" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '0.84rem' }} onClick={() => onNavigate('contact')}>
                    <MessageSquare size={14} /> Send Spec Inquiry
                  </button>
                  <button type="button" className="btn btn-outline" style={{ padding: '10px 16px', fontSize: '0.82rem' }} onClick={() => onNavigate('catalogue')}>
                    All 20 Boxes <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Filterable Animated Accordion Column */}
          <div>
            {/* Search & Sliding Category Pills */}
            <div className="faq-controls">
              <div className="search-box" style={{ maxWidth: '100%' }}>
                <Search size={16} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search FAQs (e.g. 5-ply, GSM, interior size, recyclable)..."
                  aria-label="Search frequently asked questions"
                />
              </div>

              <div className="filter-pills" role="tablist" aria-label="Filter FAQs by topic">
                {FAQ_CATEGORIES.map((cat) => {
                  const active = activeCat === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`filter-pill filter-pill-wrap ${active ? 'active' : ''}`}
                      onClick={() => setActiveCat(cat.id)}
                      style={active ? { background: 'transparent', borderColor: 'var(--ink)' } : undefined}
                    >
                      {active && (
                        <motion.span
                          layoutId="faq-active-pill"
                          className="filter-pill-bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="filter-pill-fg">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accordion List */}
            <div className="faq-list">
              {filteredFaqs.length === 0 ? (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '48px 24px',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px dashed var(--border-strong)',
                    background: 'var(--bg-paper)',
                  }}
                >
                  <p className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700 }}>
                    No questions match &ldquo;{query}&rdquo;.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ marginTop: '14px', padding: '8px 16px', fontSize: '0.82rem' }}
                    onClick={() => {
                      setQuery('');
                      setActiveCat('all');
                    }}
                  >
                    Reset FAQ Filters
                  </button>
                </div>
              ) : (
                filteredFaqs.map((item, idx) => {
                  const isOpen = openId === item.id;
                  const num = String(idx + 1).padStart(2, '0');
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      className={`faq-item ${isOpen ? 'open' : ''}`}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.18) }}
                    >
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => toggleItem(item.id)}
                      >
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', textAlign: 'left' }}>
                          <span className="faq-num">{num}</span>
                          <div>
                            <span className="faq-q-text">{item.question}</span>
                            <span className="faq-cat-tag">{item.category}</span>
                          </div>
                        </div>
                        <motion.span
                          className="faq-icon-badge"
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          aria-hidden="true"
                        >
                          <Plus size={16} />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div className="faq-answer">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </Wrap>
  );
}
