import cbx03 from '../assets/images/cbx-03.jpg';
import cbx04 from '../assets/images/cbx-04.jpg';
import cbx05 from '../assets/images/cbx-05.jpg';
import cbx10 from '../assets/images/cbx-10.jpg';
import cbx14 from '../assets/images/cbx-14.jpg';
import cbx15 from '../assets/images/cbx-15.jpg';
import cbx16 from '../assets/images/cbx-16.jpg';
import cbx18 from '../assets/images/cbx-18.jpg';

const cbx11 = cbx14;
const cbx13 = cbx10;
const cbx19 = cbx05;

export const NAV_ITEMS = [
  { id: 'hero', code: '01', label: 'Home', topic: '3D Packaging Hero', color: '#C97B2A', tint: '#FFF4E4' },
  { id: 'catalogue', code: '02', label: 'Products', topic: '20 Boxes, Families & Gallery', color: '#A85525', tint: '#FBECE4' },
  { id: 'studio3d', code: '03', label: '3D & Video', topic: '3D Motion Reel, Lab & Print', color: '#E0922B', tint: '#14120F' },
  { id: 'about', code: '04', label: 'About & FAQ', topic: 'About CarbanBox & FAQ', color: '#D9A441', tint: '#111620' },
  { id: 'contact', code: '05', label: 'Contact', topic: 'Specification Inquiry', color: '#1F7A70', tint: '#E6F4F2' },
];

export const FLUTE_PROFILES = [
  {
    code: 'E-FLUTE',
    thickness: '1.5 mm',
    flutesPerFoot: '~90',
    ply: '3-Ply Single Wall',
    bestFor: 'Slim mailers, retail gift boxes, high-definition printing.',
    waveCount: 14,
    amplitude: 5,
  },
  {
    code: 'B-FLUTE',
    thickness: '3.0 mm',
    flutesPerFoot: '~47',
    ply: '3-Ply Single Wall',
    bestFor: 'Die-cut D2C cartons, flat mailers, puncture defense.',
    waveCount: 9,
    amplitude: 8,
  },
  {
    code: 'C-FLUTE',
    thickness: '4.0 mm',
    flutesPerFoot: '~39',
    ply: '3-Ply Single Wall',
    bestFor: 'Universal RSC shipping cartons with balanced cushioning.',
    waveCount: 7,
    amplitude: 11,
  },
  {
    code: 'BC-FLUTE',
    thickness: '6.8 mm',
    flutesPerFoot: 'Dual Layer',
    ply: '5-Ply Double Wall',
    bestFor: 'Heavy equipment, fragile electronics, ocean export freight.',
    waveCount: 8,
    amplitude: 6,
    doubleWall: true,
  },
];

export const CONSTRUCTION_LAYERS = {
  '3-ply': [
    {
      id: 'outer-liner',
      title: 'Outer Kraft Liner',
      role: 'Printable Armor & Tear Defense',
      spec: '140 – 180 GSM Virgin Kraft',
      thickness: '0.22 mm',
      detail: 'Long-fiber virgin kraft top sheet delivers high tensile burst strength, abrasion resistance, and smooth ink laydown for flexographic or offset branding.',
    },
    {
      id: 'flute-medium',
      title: 'Corrugated Arch Medium',
      role: 'Vertical Compression Cushion',
      spec: '100 – 120 GSM Semi-Chemical',
      thickness: '1.5 – 4.0 mm',
      detail: 'Precision sinusoidal paper arches act like miniature architectural trusses — absorbing shock energy while dramatically resisting vertical box crushing.',
    },
    {
      id: 'inner-liner',
      title: 'Inner Kraft Liner',
      role: 'Interior Structural Tension',
      spec: '120 – 150 GSM Kraft',
      thickness: '0.20 mm',
      detail: 'Completes the I-beam structural sandwich bonded by plant-starch adhesive, stabilizing wall rigidity and protecting enclosed products from friction.',
    },
  ],
  '5-ply': [
    {
      id: 'outer-liner-5',
      title: 'Outer Export Liner',
      role: 'Abrasion & Climate Shield',
      spec: '180 – 200 GSM Virgin Kraft',
      thickness: '0.28 mm',
      detail: 'High-ring-crush outer kraft resists forklift scuffs, strapping bite, and humid freight container conditions during multi-hub transit.',
    },
    {
      id: 'b-flute-5',
      title: 'B-Flute Impact Layer',
      role: 'High-Density Puncture Barrier',
      spec: '120 – 140 GSM Medium',
      thickness: '3.0 mm',
      detail: 'Tighter outer wave pitch distributes concentrated sharp impacts across a dense arch lattice, shielding contents against conveyor corners.',
    },
    {
      id: 'center-liner-5',
      title: 'Center Structural Sheet',
      role: 'Load-Distributing Core Bridge',
      spec: '140 – 180 GSM Kraft Liner',
      thickness: '0.24 mm',
      detail: 'Separates and interlocks both flute layers, multiplying bending stiffness and elevating Edge Crush Test (ECT) values past 50+.',
    },
    {
      id: 'c-flute-5',
      title: 'C-Flute Cushion Core',
      role: 'Stacking & Shock Absorption',
      spec: '140 – 150 GSM Medium',
      thickness: '4.0 mm',
      detail: 'Deeper internal flute arches deliver superior vertical stacking performance and spring-like deceleration for fragile electronics or export payloads.',
    },
    {
      id: 'inner-liner-5',
      title: 'Inner Containment Liner',
      role: 'Clean Interior Closure Base',
      spec: '150 – 200 GSM Kraft',
      thickness: '0.26 mm',
      detail: 'Locks the complete 5-ply double-wall board into a cohesive rigid beam engineered to support payloads up to 50 kg per master carton.',
    },
  ],
};

export const BENEFITS = [
  {
    id: 'crush-strength',
    metric: '61 ECT',
    title: 'High Edge-Crush Engineering',
    desc: 'Calibrated arch geometry maximizes vertical stacking resistance per gram of fiber, protecting pallet loads up to 50 kg.',
    icon: 'ShieldCheck',
  },
  {
    id: 'recyclable',
    metric: '100%',
    title: 'Mono-Material Recyclability',
    desc: 'FSC-grade kraft liners bonded with corn-starch adhesive break down cleanly in standard curbside paper recycling streams.',
    icon: 'Leaf',
  },
  {
    id: 'precision-die',
    metric: '±0.5 mm',
    title: 'Precision Die-Cut Tolerances',
    desc: 'Rotary steel-rule tooling ensures crisp crease scores, fast fold-up times, and effortless self-locking closure fit.',
    icon: 'Ruler',
  },
  {
    id: 'flat-pack',
    metric: '80% Less',
    title: 'Flat-Pack Storage Efficiency',
    desc: 'Every format ships and stores completely flat, slashing warehouse footprint by up to 80% compared to rigid setup boxes.',
    icon: 'Layers',
  },
  {
    id: 'barrier',
    metric: 'PFAS-Free',
    title: 'Moisture & Transit Resilience',
    desc: 'Optional plant-derived barrier coatings maintain board stiffness across humid regional corridors and cold-chain hubs.',
    icon: 'Droplets',
  },
  {
    id: 'print-ready',
    metric: '4 Methods',
    title: 'Editorial Print Readiness',
    desc: 'Smooth virgin kraft and matte white-top surfaces accept soy flexo, offset litho, foil stamping, and dual-side inside reveals.',
    icon: 'Sparkles',
  },
];

export const INDUSTRIES = [
  {
    id: 'logistics',
    label: 'E-Commerce Logistics',
    headline: 'High-velocity self-lock & RSC formats built for courier sorting.',
    description:
      'Engineered to reduce volumetric weight penalties and pop square in seconds on automated packing lines — eliminating excess void fill across multi-hub fulfillment networks.',
    image: cbx03,
    highlights: ['Tape-free tear-strip dispatch & returns', 'Calibrated courier dimensional footprints', 'Rapid pop-up scored glue joints'],
    recommendedIds: ['cbx-03', 'cbx-09', 'cbx-20'],
  },
  {
    id: 'electronics',
    label: 'Electronics & Hardware',
    headline: 'Shock-absorbing double-wall protection with tamper integrity.',
    description:
      'From handheld circuit modules to precision audio gear, our 3-ply and 5-ply BC-flute silhouettes pair high puncture strength with perforated tamper-evident tear strips.',
    image: cbx11,
    highlights: ['Up to 48 ECT double-wall protection', 'Tamper-evident perforated zipper seals', 'Clean static-safe kraft interiors'],
    recommendedIds: ['cbx-02', 'cbx-11', 'cbx-20'],
  },
  {
    id: 'automotive',
    label: 'Automotive & Spares',
    headline: 'High-tensile corrugated cartons for dense machined parts.',
    description:
      'Built to hold heavy steel brackets, filters, lighting assemblies, and mechanical kits with reinforced die-cut side hand-holds that prevent tearing during manual lifts.',
    image: cbx13,
    highlights: ['Reinforced ergonomic side hand-holds', 'High burst-factor virgin kraft liners', '35–50 kg rated load integrity'],
    recommendedIds: ['cbx-10', 'cbx-12', 'cbx-14'],
  },
  {
    id: 'food',
    label: 'Food & Cold-Chain',
    headline: 'Partitioned glass safety and moisture-barrier freshness.',
    description:
      'Interlocking 6-cell bottle dividers eliminate bubble wrap while PFAS-free barrier kraft keeps cold-chain produce and bulk food shipments rigid inside humid hubs.',
    image: cbx16,
    highlights: ['6-cell die-cut glass bottle dividers', 'Shelf-ready countertop display trays', 'PFAS-free moisture barrier coating'],
    recommendedIds: ['cbx-16', 'cbx-17', 'cbx-19'],
  },
  {
    id: 'pharma',
    label: 'Pharma & Medical',
    headline: 'Ultra-clean white-top & barrier cartons for diagnostic shipments.',
    description:
      'Precision E-flute matte white-top reveal boxes and sealed cold-chain corrugated outers protect lab vials, diagnostic kits, and temperature-sensitive medical supplies.',
    image: cbx05,
    highlights: ['Clean matte white-top exterior grading', 'Moisture-resistant repulpable barriers', 'Compact zero-void sizing from 4×4×2 in'],
    recommendedIds: ['cbx-01', 'cbx-05', 'cbx-19'],
  },
  {
    id: 'industrial',
    label: 'Heavy Export Freight',
    headline: 'Heavy-gauge 5-ply masters engineered for global container stacks.',
    description:
      'Built with 200 GSM virgin kraft liners and BC double-wall arches, our export masters carry up to 50 kg across multi-tier pallet stacks and ocean freight lanes.',
    image: cbx18,
    highlights: ['Rated up to 50 kg load capacity', 'Up to 61 ECT compression rating', 'ISPM-15 exempt export alternative'],
    recommendedIds: ['cbx-12', 'cbx-13', 'cbx-14'],
  },
];

export const CUSTOM_FINISHES = [
  { id: 'raw-kraft', label: 'Raw Kraft', bg: 'linear-gradient(155deg, #c69c6d 0%, #a57747 100%)', side: '#8d6136', textDefault: '#1c1a17' },
  { id: 'matte-white', label: 'Matte White', bg: 'linear-gradient(155deg, #faf7f2 0%, #e8e1d5 100%)', side: '#d2c9ba', textDefault: '#1c1a17' },
  { id: 'charcoal', label: 'Obsidian Kraft', bg: 'linear-gradient(155deg, #322f2a 0%, #1d1b17 100%)', side: '#151310', textDefault: '#efe4d3' },
];

export const CUSTOM_INKS = [
  { id: 'charcoal', label: 'Charcoal', color: '#1C1A17' },
  { id: 'kraft', label: 'Espresso', color: '#59371A' },
  { id: 'forest', label: 'Forest', color: '#274435' },
  { id: 'terracotta', label: 'Terracotta', color: '#9E4831' },
  { id: 'cream', label: 'Warm White', color: '#F5EFE6' },
];

export const CUSTOM_METHODS = [
  { id: 'flexo', label: 'Flexographic Print', note: 'Water-based soy inks · 1–2 colors · Ideal for high-volume shippers' },
  { id: 'offset', label: 'Offset Litho Laminate', note: 'Photo-realistic CMYK · High-res retail & subscription editions' },
  { id: 'foil', label: 'Foil & Blind Deboss', note: 'Tactile luxury finishes · Minimalist metallic crests & emblems' },
  { id: 'dual', label: 'Inside-Lid Reveal', note: 'Stealth outer shipper · Full brand story printed inside the flap' },
];

export const MARQUEE_ITEMS = [
  '20 Engineered Corrugated Formats',
  '3-Ply & 5-Ply Board Grades',
  '140 – 200 GSM Virgin Kraft',
  'E, B, C & BC Double-Wall Flutes',
  'Up to 61 ECT Compression Rating',
  '100% Recyclable Mono-Material',
  'PFAS-Free Barrier Options',
  'Precision ±0.5 mm Die-Cut Fit',
];

export const ABOUT_HIGHLIGHTS = [
  { value: '20', label: 'Standardized Box Formats', desc: 'Calibrated interior dimensions across 5 structural classes.' },
  { value: '±0.5mm', label: 'Die-Cut Precision', desc: 'Rotary steel-rule tooling for crisp crease lines and zero wobble.' },
  { value: '100%', label: 'Recyclable Kraft Fiber', desc: 'FSC-grade virgin & recycled liners with starch bonding.' },
  { value: '61 ECT', label: 'Peak Compression Rating', desc: 'Tested double-wall BC-flute strength for pallet stacking.' },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'CAD Blueprint & Sizing',
    desc: 'Interior L × W × H tolerances are engineered around product footprints to eliminate void fill and courier dimensional penalties.',
  },
  {
    step: '02',
    title: 'Kraft & Flute Pairing',
    desc: '140–200 GSM virgin kraft liners are matched to E, B, C, or double-wall BC flute mediums for exact shock and load demands.',
  },
  {
    step: '03',
    title: 'Precision Die-Cutting',
    desc: 'Clean crease scoring, self-locking ear tabs, reinforced side hand-holds, and perforated tear-strips ensure tape-free assembly.',
  },
  {
    step: '04',
    title: 'Crush & Drop Validation',
    desc: 'Every format is mapped against Burst Factor (BF), Edge Crush Test (ECT), and real-world multi-hub freight stacking targets.',
  },
];

export const CERTIFICATIONS = [
  'FSC-Grade Kraft',
  'ISPM-15 Exempt',
  'PFAS-Free Barrier',
  'Soy & Water Inks',
  'Corn-Starch Bonded',
  'Curbside Recyclable',
];

export const FAQ_CATEGORIES = [
  { id: 'all', label: 'All Questions' },
  { id: 'specs', label: 'Specs & Ply' },
  { id: 'dimensions', label: 'Dimensions & Load' },
  { id: 'custom', label: 'Custom Branding' },
  { id: 'sustainability', label: 'Sustainability' },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    category: 'specs',
    question: 'What is the practical difference between 3-Ply and 5-Ply corrugated boxes?',
    answer:
      'A 3-Ply single-wall box uses two outer kraft liners bonded around one fluted arch layer — ideal for lightweight to medium parcels up to ~15 kg. A 5-Ply double-wall box adds a second fluted core and center sheet (BC-flute), dramatically increasing puncture resistance and vertical compression for fragile electronics, bulk freight, and export loads up to 50 kg.',
  },
  {
    id: 'faq-2',
    category: 'dimensions',
    question: 'Are the listed box measurements interior or exterior dimensions?',
    answer:
      'Every dimension shown in the CarbanBox catalogue and specification matrix (L × W × H) represents the usable interior space. This lets packaging engineers accurately match product footprints without losing clearance to board wall thickness. Use the IN / CM toggle anywhere in Sections 3, 6, or the product modal to switch units instantly.',
  },
  {
    id: 'faq-3',
    category: 'specs',
    question: 'How do GSM, Burst Factor (BF), and ECT ratings affect performance?',
    answer:
      'GSM (grams per square meter) measures kraft paper liner density — higher GSM resists tearing and scuffing. Burst Factor (BF) quantifies puncture resistance under internal or corner pressure. Edge Crush Test (ECT) indicates vertical stacking strength in a warehouse or pallet stack. Together they define real-world transit durability.',
  },
  {
    id: 'faq-4',
    category: 'specs',
    question: 'Which flute profile should I select: E-Flute, B-Flute, C-Flute, or BC Double-Wall?',
    answer:
      'Choose E-Flute (1.5 mm) for crisp slim mailers and sharp print detail. B-Flute (3.0 mm) adds stronger puncture resistance for flat D2C cartons. C-Flute (4.0 mm) is the versatile standard for universal RSC shipping boxes with balanced cushioning. BC Double-Wall (6.8 mm) delivers maximum shock absorption for heavy industrial and export loads.',
  },
  {
    id: 'faq-5',
    category: 'custom',
    question: 'Can CarbanBox formats be customized with brand printing and inside-lid designs?',
    answer:
      'Yes. All smooth kraft and matte white-top silhouettes support four print methods: water-based flexographic printing, photo-grade offset litho lamination, foil stamping with blind deboss, and dual-side inside-lid reveals. Preview finishes, soy ink hues, and silhouettes interactively in Section 07 (Custom Packaging Studio).',
  },
  {
    id: 'faq-6',
    category: 'dimensions',
    question: 'Is this website an online store for direct box purchasing?',
    answer:
      'No. CarbanBox is strictly an interactive product presentation and technical specification showcase displaying 20 standardized corrugated box formats. There is no shopping cart, checkout, payment gateway, or pricing engine. To discuss CAD dielines or physical samples for a specific SKU, use the specification inquiry form in Section 11.',
  },
  {
    id: 'faq-7',
    category: 'dimensions',
    question: 'How do I choose a box rated for heavy or fragile equipment?',
    answer:
      'Filter Section 03 to "Heavy-Duty 5-Ply" or sort Section 06 (Technical Specs Table) by "Max Load" descending. Cartons like CBX-11 (28 kg), CBX-12 (35 kg), CBX-13 (42 kg), and CBX-14 (50 kg) combine 180–200 GSM virgin kraft liners with BC double-wall arches. For glass containers or bottles, CBX-16 adds a 6-cell interlocking corrugated divider grid.',
  },
  {
    id: 'faq-8',
    category: 'sustainability',
    question: 'Are the cold-chain moisture-barrier boxes still recyclable?',
    answer:
      'Yes. Unlike traditional paraffin wax coatings that contaminate recycling streams, CBX-19 uses a PFAS-free, repulpable plant-derived barrier finish. It maintains structural stiffness in humid regional corridors and chilled transit hubs while remaining compatible with standard paper recycling.',
  },
  {
    id: 'faq-9',
    category: 'sustainability',
    question: 'What adhesives and inks are used in sustainable corrugated manufacturing?',
    answer:
      'CarbanBox board laminations rely on natural corn-starch adhesives instead of synthetic resin glues, paired with water-based soy and mineral pigment inks. This keeps every unlaminated carton mono-material, biodegradable, and curbside recyclable.',
  },
  {
    id: 'faq-10',
    category: 'custom',
    question: 'How much warehouse space does flat-pack shipping save?',
    answer:
      'All 20 corrugated box designs ship and stack completely flat prior to fold-up, reducing storage volume by up to 80% compared to rigid setup boxes. Self-locking mailers and scored RSC joints assemble cleanly in seconds without specialized machinery.',
  },
];

export const ABOUT_PRODUCT_USES = [
  {
    id: 'use-fulfillment',
    tag: 'USE CASE 01',
    title: 'High-Speed Courier & Warehouse Fulfillment',
    summary:
      'Self-locking mailers and scored RSC cartons assemble in under 10 seconds with zero plastic tape guns — cutting packing station cycle time and shipping completely flat beforehand.',
    howToUse: [
      'Store flat pallets to save up to 80% shelf space',
      'Pop manufacturer glue joints square in a single motion',
      'Seal cleanly with kraft water-activated tape or built-in ear tabs',
    ],
    image: cbx03,
    skus: ['cbx-03', 'cbx-09', 'cbx-20'],
  },
  {
    id: 'use-fragile',
    tag: 'USE CASE 02',
    title: 'Fragile Glass, Hardware & Corner Defense',
    summary:
      'Interlocking 6-cell corrugated dividers and accordion-scored side bumpers isolate impact shock structurally using kraft paper alone — replacing foam peanuts and bubble wrap.',
    howToUse: [
      'Slot cross-partition sheets directly inside CBX-16 outer shell',
      'Fold extended accordion walls around flat items in CBX-15',
      'Drop-test aligned interior clearances without loose void fill',
    ],
    image: cbx16,
    skus: ['cbx-16', 'cbx-15', 'cbx-02'],
  },
  {
    id: 'use-heavy',
    tag: 'USE CASE 03',
    title: 'Heavy Machinery, Automotive & Export Stacking',
    summary:
      'Double-wall 5-ply BC-flute masters rated 35–50 kg safeguard dense parts across multi-tier warehouse racking, pallet strapping, and cross-border ocean containers.',
    howToUse: [
      'Distribute dense loads across twin B+C corrugated arches',
      'Use reinforced side hand-holds (CBX-12) for safe team lifts',
      'Stack up to 6 pallet tiers high with up to 61 ECT rating',
    ],
    image: cbx10,
    skus: ['cbx-11', 'cbx-13', 'cbx-14'],
  },
  {
    id: 'use-brand-cold',
    tag: 'USE CASE 04',
    title: 'Dual-Tone Unboxings & Cold-Chain Transit',
    summary:
      'Pair stealth brown kraft exteriors with velvety matte charcoal or clean white-top interiors for premium presentations — or deploy PFAS-free barrier kraft inside humid hubs.',
    howToUse: [
      'Specify matte white-top (CBX-05) for crisp diagnostic contrast',
      'Use charcoal interior lining (CBX-18) for hardware launch kits',
      'Deploy barrier-coated kraft (CBX-19) in chilled & monsoon routes',
    ],
    image: cbx18,
    skus: ['cbx-05', 'cbx-18', 'cbx-19'],
  },
];

export const BOARD_COMPARISON = [
  { metric: 'Stacking & Crush Strength', carban: 'Up to 61 ECT (BC Double-Wall)', standard: '20–26 ECT basic single-wall' },
  { metric: 'Plastic Void-Fill Needed', carban: 'Minimal / Zero with dividers', standard: 'Heavy bubble wrap & foam reliance' },
  { metric: 'Die-Cut Fold Tolerance', carban: '±0.5 mm rotary steel-rule', standard: '±2.0 mm loose slotting' },
  { metric: 'Moisture Hub Resistance', carban: 'Optional PFAS-free barrier coat', standard: 'Softens quickly in humidity' },
  { metric: 'End-of-Life Disposal', carban: '100% curbside recyclable kraft', standard: 'Mixed wax/plastic lamination waste' },
];
