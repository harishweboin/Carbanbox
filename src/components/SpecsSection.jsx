import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown, ArrowUpRight, Search } from 'lucide-react';
import { formatDimensions, PRODUCTS } from '../data/products';
import { FLUTE_PROFILES } from '../data/siteData';
import mfgFlutes from '../assets/images/mfg-flutes.jpg';
import { SectionHeader } from './MotionPrimitives';

const FLUTE_ACCENTS = ['#38BDF8', '#F59E0B', '#34D399', '#F97316'];

/**
 * High-contrast illuminated SVG corrugated cross-section wave renderer.
 */
function FluteWaveSvg({ waveCount = 8, amplitude = 8, doubleWall = false, accent = '#F59E0B' }) {
  const width = 200;
  const height = doubleWall ? 54 : 42;

  const buildWave = (cy, amp, count) => {
    const step = width / (count * 2);
    let d = `M 0 ${cy}`;
    for (let i = 0; i < count * 2; i++) {
      const x1 = i * step + step * 0.5;
      const y1 = i % 2 === 0 ? cy - amp : cy + amp;
      const x2 = (i + 1) * step;
      d += ` Q ${x1} ${y1}, ${x2} ${cy}`;
    }
    return d;
  };

  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className="flute-wave-canvas"
    >
      {doubleWall ? (
        <>
          <line x1="0" y1="7" x2={width} y2="7" stroke="#E2E8F0" strokeWidth="3" />
          <motion.path
            d={buildWave(16, 6, 11)}
            fill="none"
            stroke={accent}
            strokeWidth="2.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
          <line x1="0" y1="24" x2={width} y2="24" stroke="#E2E8F0" strokeWidth="2.5" />
          <motion.path
            d={buildWave(36, 9, 7)}
            fill="none"
            stroke={accent}
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <line x1="0" y1="47" x2={width} y2="47" stroke="#E2E8F0" strokeWidth="3" />
        </>
      ) : (
        <>
          <line x1="0" y1={height / 2 - amplitude - 4} x2={width} y2={height / 2 - amplitude - 4} stroke="#E2E8F0" strokeWidth="3" />
          <motion.path
            d={buildWave(height / 2, amplitude, waveCount)}
            fill="none"
            stroke={accent}
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          />
          <line x1="0" y1={height / 2 + amplitude + 4} x2={width} y2={height / 2 + amplitude + 4} stroke="#E2E8F0" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}

export default function SpecsSection({ unit, onUnitChange, onSelectProduct, embedded = false }) {
  const [sortKey, setSortKey] = useState('sku');
  const [sortDir, setSortDir] = useState('asc');
  const [plyFilter, setPlyFilter] = useState('all');
  const [search, setSearch] = useState('');

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const plyOk = plyFilter === 'all' || String(p.plyNum) === plyFilter;
      const qOk =
        !q ||
        p.sku.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.flute.toLowerCase().includes(q) ||
        p.gsm.toLowerCase().includes(q);
      return plyOk && qOk;
    });

    const getVal = (p, key) => {
      switch (key) {
        case 'sku': return p.sku;
        case 'name': return p.name;
        case 'volume': return p.dimensionsIn.l * p.dimensionsIn.w * p.dimensionsIn.h;
        case 'ply': return p.plyNum;
        case 'ect': return parseInt(p.ect, 10);
        case 'load': return parseFloat(p.maxLoadKg);
        default: return p.sku;
      }
    };

    return [...filtered].sort((a, b) => {
      const av = getVal(a, sortKey);
      const bv = getVal(b, sortKey);
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [sortKey, sortDir, plyFilter, search]);

  const Wrap = embedded ? 'div' : 'section';
  return (
    <Wrap id={embedded ? undefined : 'specs'} className={embedded ? '' : 'section-pad bg-flute-ribs'}>
      <div className={embedded ? '' : 'container'}>
        {!embedded && (
          <SectionHeader
            index="04"
            eyebrow="Technical Specifications"
            title="Dimensions, flute geometry & load matrix."
            subtitle="Compare all 20 corrugated boxes side by side."
          />
        )}

        {/* Real Photographed Corrugated Flute Profile Banner */}
        <div className="real-flutes-banner">
          <div className="real-flutes-img">
            <img src={mfgFlutes} alt="Real corrugated board flute profile sample stack" loading="lazy" />
          </div>
          <div className="real-flutes-info">
            <span className="spec-pill" style={{ background: '#1d3359', color: '#fff', borderColor: '#1d3359' }}>
              ORIGINAL BOARD SAMPLE
            </span>
            <h3 className="font-display" style={{ fontSize: '1.22rem', fontWeight: 700, color: '#0f172a', marginTop: '8px' }}>
              Single, Double &amp; Heavy-Wall Flutes
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#334155', marginTop: '4px', lineHeight: 1.5 }}>
              Real cross-section samples spanning E, B, C, and BC double-wall kraft board.
            </p>
          </div>
        </div>

        {/* High-Contrast Dark-Navy Flute Profile Cards (Always Immediately Visible!) */}
        <div className="flute-cards-bold-grid">
          {FLUTE_PROFILES.map((flute, idx) => {
            const accent = FLUTE_ACCENTS[idx % FLUTE_ACCENTS.length];
            return (
              <motion.div
                key={flute.code}
                className="flute-card-bold"
                style={{ '--flute-accent': accent }}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
              >
                <div className="flute-card-bold-head">
                  <span className="flute-code-label">{flute.code}</span>
                  <span className="flute-thick-pill" style={{ backgroundColor: accent }}>
                    {flute.thickness}
                  </span>
                </div>
                <FluteWaveSvg
                  waveCount={flute.waveCount}
                  amplitude={flute.amplitude}
                  doubleWall={flute.doubleWall}
                  accent={accent}
                />
                <div className="flute-meta-line">
                  {flute.ply} · {flute.flutesPerFoot} flutes/ft
                </div>
                <p className="flute-desc-line">{flute.bestFor}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Crisp High-Contrast Toolbar above Matrix */}
        <div className="specs-toolbar-bold">
          <div className="search-box specs-search-bold">
            <Search size={15} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter SKU, name, flute, or GSM..."
              aria-label="Filter specification matrix"
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <div className="specs-toggle-group">
              {[
                { id: 'all', label: 'All 20' },
                { id: '3', label: '3-Ply (14)' },
                { id: '5', label: '5-Ply (6)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`specs-toggle-btn ${plyFilter === opt.id ? 'active' : ''}`}
                  onClick={() => setPlyFilter(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="specs-toggle-group" role="group" aria-label="Specs unit toggle">
              <button
                type="button"
                className={`specs-toggle-btn ${unit === 'in' ? 'active' : ''}`}
                onClick={() => onUnitChange('in')}
              >
                IN
              </button>
              <button
                type="button"
                className={`specs-toggle-btn ${unit === 'cm' ? 'active' : ''}`}
                onClick={() => onUnitChange('cm')}
              >
                CM
              </button>
            </div>
          </div>
        </div>

        {/* Bold High-Contrast 20-Row Engineering Table */}
        <div className="spec-table-bold-wrap">
          <table className="spec-table-bold">
            <thead>
              <tr>
                <th>
                  <button type="button" onClick={() => handleSort('sku')}>
                    Box &amp; SKU <ArrowUpDown size={12} />
                  </button>
                </th>
                <th>
                  <button type="button" onClick={() => handleSort('name')}>
                    Product Name <ArrowUpDown size={12} />
                  </button>
                </th>
                <th>
                  <button type="button" onClick={() => handleSort('volume')}>
                    Size ({unit}) <ArrowUpDown size={12} />
                  </button>
                </th>
                <th>
                  <button type="button" onClick={() => handleSort('ply')}>
                    Ply <ArrowUpDown size={12} />
                  </button>
                </th>
                <th>Flute &amp; GSM</th>
                <th>
                  <button type="button" onClick={() => handleSort('ect')}>
                    ECT <ArrowUpDown size={12} />
                  </button>
                </th>
                <th>
                  <button type="button" onClick={() => handleSort('load')}>
                    Max Load <ArrowUpDown size={12} />
                  </button>
                </th>
                <th aria-label="View details" />
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => {
                const loadNum = parseFloat(p.maxLoadKg);
                const loadPct = Math.min(100, Math.round((loadNum / 50) * 100));
                const is5Ply = p.plyNum === 5;
                return (
                  <tr key={p.id} onClick={() => onSelectProduct(p)}>
                    <td>
                      <div className="spec-row-thumb-cell">
                        <img src={p.image} alt={p.name} style={p.imageStyle} />
                        <span className="spec-sku-pill">{p.sku}</span>
                      </div>
                    </td>
                    <td>
                      <div className="spec-prod-name">{p.name}</div>
                      <div className="spec-prod-cat">{p.categoryLabel}</div>
                    </td>
                    <td>
                      <span className="spec-dim-pill">
                        {formatDimensions(p.dimensionsIn, unit)}
                      </span>
                    </td>
                    <td>
                      <span className={`spec-ply-pill ${is5Ply ? 'ply5' : 'ply3'}`}>
                        {p.ply}
                      </span>
                    </td>
                    <td>
                      <div className="spec-flute-text">{p.flute}</div>
                      <div className="spec-gsm-text">{p.gsm}</div>
                    </td>
                    <td>
                      <span className="spec-ect-val">{p.ect}</span>
                    </td>
                    <td>
                      <div className="spec-load-cell">
                        <span className="spec-load-val">{p.maxLoadKg}</span>
                        <div className="spec-load-bar">
                          <span
                            className={is5Ply ? 'bar5' : 'bar3'}
                            style={{ width: `${loadPct}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <span className="spec-row-arrow">
                        <ArrowUpRight size={15} />
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </Wrap>
  );
}
