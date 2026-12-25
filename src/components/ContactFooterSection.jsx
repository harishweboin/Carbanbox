import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Box,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { NAV_ITEMS } from '../data/siteData';
import { SectionHeader } from './MotionPrimitives';

export default function ContactFooterSection({
  inquiryProduct,
  onNavigate,
  onSelectCategory,
}) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    productSku: 'CBX-03',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (inquiryProduct) {
      setForm((prev) => ({
        ...prev,
        productSku: inquiryProduct.sku,
        message: prev.message || `I would like to request the technical specification sheet and sample details for ${inquiryProduct.sku} (${inquiryProduct.name}).`,
      }));
      setSubmitted(false);
    }
  }, [inquiryProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section id="contact" className="section-pad bg-flute-ribs">
        <div className="container">
          <div className="contact-grid">
            {/* About Brand Column */}
            <div>
              <SectionHeader
                index="05"
                eyebrow="Contact"
                title="Request specs or samples."
              />

              <div
                style={{
                  marginTop: '30px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  paddingTop: '24px',
                  borderTop: '1px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="benefit-icon" style={{ width: '40px', height: '40px', borderRadius: '11px' }}>
                    <MapPin size={17} />
                  </div>
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.66rem', color: 'var(--ink-subtle)' }}>
                      ENGINEERING STUDIO
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600 }}>
                      Industrial Design Park, Phase II · Bengaluru &amp; Pune
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="benefit-icon" style={{ width: '40px', height: '40px', borderRadius: '11px' }}>
                    <Mail size={17} />
                  </div>
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.66rem', color: 'var(--ink-subtle)' }}>
                      SPECIFICATIONS DESK
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600 }}>
                      specs@carbanbox.example
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="benefit-icon" style={{ width: '40px', height: '40px', borderRadius: '11px' }}>
                    <Phone size={17} />
                  </div>
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.66rem', color: 'var(--ink-subtle)' }}>
                      CONSULTATION LINE
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600 }}>
                      +91 80 4120 9800 · Mon–Sat
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Inquiry Form Card (Non-Commerce) */}
            <div className="contact-form-card">
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '38px 16px' }}>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      background: 'var(--kraft-tint)',
                      color: 'var(--kraft-deep)',
                      display: 'grid',
                      placeItems: 'center',
                      margin: '0 auto 18px',
                    }}
                  >
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="font-display" style={{ fontSize: '1.4rem', fontWeight: 700 }}>
                    Specification Inquiry Logged
                  </h3>
                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.94rem', marginTop: '10px', lineHeight: 1.6 }}>
                    Thank you, <strong>{form.name}</strong>. Your inquiry referencing{' '}
                    <span className="font-mono" style={{ fontWeight: 600 }}>{form.productSku}</span>{' '}
                    has been captured in this showcase demo.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ marginTop: '22px' }}
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', company: '', email: '', productSku: 'CBX-03', message: '' });
                    }}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <h3 className="font-display" style={{ fontSize: '1.3rem', fontWeight: 700 }}>
                      Request Spec Sheet or Physical Sample
                    </h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', marginTop: '4px' }}>
                      Reference any of our 20 corrugated boxes for dieline CAD files or prototyping info.
                    </p>
                  </div>

                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="inq-name">Full Name *</label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Aarav Mehta"
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="inq-company">Company / Brand</label>
                      <input
                        id="inq-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Northwind Goods"
                      />
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="inq-email">Work Email *</label>
                      <input
                        id="inq-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.com"
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="inq-product">Box Format of Interest</label>
                      <select
                        id="inq-product"
                        value={form.productSku}
                        onChange={(e) => setForm({ ...form, productSku: e.target.value })}
                      >
                        {PRODUCTS.map((p) => (
                          <option key={p.id} value={p.sku}>
                            {p.sku} — {p.name} ({p.ply})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="inq-msg">Project Details</label>
                    <textarea
                      id="inq-msg"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your product dimensions, preferred flute profile, or custom branding concept..."
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                    Send Specification Inquiry <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Professional Charcoal Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a
                href="#hero"
                className="brand-mark"
                style={{ color: 'var(--dark-text)' }}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('hero');
                }}
              >
                <span className="brand-cube-icon" style={{ background: 'var(--kraft)', color: '#fffdf9' }}>
                  <Box size={19} strokeWidth={2.2} />
                </span>
                <span>
                  Carban<span style={{ color: 'var(--kraft-light)' }}>Box</span>
                </span>
              </a>
              <p
                style={{
                  fontSize: '0.88rem',
                  color: 'var(--dark-muted)',
                  marginTop: '16px',
                  maxWidth: '34ch',
                  lineHeight: 1.65,
                }}
              >
                An interactive product presentation showcasing 20 engineered corrugated packaging
                formats crafted from sustainable virgin and recycled kraft fibers.
              </p>
            </div>

            <div>
              <div className="footer-heading">Main Hubs</div>
              <div className="footer-link-list">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="footer-link"
                    onClick={() => onNavigate(item.id)}
                  >
                    {item.code} · {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="footer-heading">Quick Studio Jumps</div>
              <div className="footer-link-list">
                <button type="button" className="footer-link" onClick={() => onNavigate('categories')}>Box Families</button>
                <button type="button" className="footer-link" onClick={() => onNavigate('gallery')}>Motion Gallery</button>
                <button type="button" className="footer-link" onClick={() => onNavigate('construction')}>3D Box Builder</button>
                <button type="button" className="footer-link" onClick={() => onNavigate('custom')}>3D Print Studio</button>
                <button type="button" className="footer-link" onClick={() => onNavigate('faq')}>FAQ</button>
              </div>
            </div>

            <div>
              <div className="footer-heading">Packaging Families</div>
              <div className="footer-link-list">
                {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className="footer-link"
                    onClick={() => onSelectCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              paddingTop: '24px',
            }}
          >
            <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--dark-muted)' }}>
              © {new Date().getFullYear()} CarbanBox Packaging Systems · Product Showcase Only (No Online Checkout)
            </div>
            <button
              type="button"
              onClick={scrollToTop}
              className="btn btn-outline-dark"
              style={{ padding: '8px 16px', fontSize: '0.78rem' }}
            >
              Back to Top <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
