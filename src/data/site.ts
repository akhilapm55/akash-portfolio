/* ============================================================================
   SITE CONTENT — single source of truth
   ----------------------------------------------------------------------------
   EVERY factual claim below comes from client-supplied content.
   Nothing here is invented. Items the client has not yet supplied are marked
   with the PENDING helper and render as a visible placeholder state, never as
   fabricated content.

   To replace a placeholder: fill in the real value and delete the PENDING wrapper.
   ========================================================================== */

/** Marks copy that is deliberately not yet written. Renders as a visible slot. */
export type Pending = { readonly __pending: string }
export const PENDING = (label: string): Pending => ({ __pending: label })
export const isPending = (v: unknown): v is Pending =>
  typeof v === 'object' && v !== null && '__pending' in v

/* -------------------------------------------------------------------------- */
/* IDENTITY                                                                    */
/* -------------------------------------------------------------------------- */

export const identity = {
  name: 'Akash A Ashok',
  monogram: 'AA',
  role: 'Founder & CEO',
  company: 'Parakku',
  companyLong: 'Parakku — Digital Marketing & Business Growth Agency',
  location: 'Kanhangad, Kasaragod, Kerala',
  locationShort: 'Kanhangad, Kerala',
  since: 2024,
  positioning:
    'Helping Kerala’s traditional businesses and local brands grow through digital-first strategy since 2024.',
  eyebrow: ['Entrepreneur', 'Founder', 'Business Builder'],
}

/* -------------------------------------------------------------------------- */
/* CONTACT                                                                     */
/* -------------------------------------------------------------------------- */

export const contact = {
  /** Sourced from Parakku's client-facing quotation documents. Confirm before launch. */
  email: 'akash@parakku.in',
  website: 'parakku.in',
  websiteUrl: 'https://parakku.in/',
  socials: [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/_parakku_/',
      handle: '@_parakku_',
    },
    // LinkedIn URL not supplied by the client yet.
    { label: 'LinkedIn', href: null, handle: PENDING('LinkedIn URL') },
  ],
  /** Phone number not supplied by the client. */
  phone: PENDING('Phone number'),
}

/* -------------------------------------------------------------------------- */
/* NAVIGATION                                                                  */
/* -------------------------------------------------------------------------- */

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Businesses', href: '#businesses' },
  { label: 'Journey', href: '#journey' },
  { label: 'Work', href: '#work' },
  // Restore alongside <Insights /> in App.tsx once articles are published.
  // { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
]

/* -------------------------------------------------------------------------- */
/* AGENCY                                                                      */
/* -------------------------------------------------------------------------- */

export const agency = {
  name: 'Parakku',
  descriptor: 'Digital Marketing & Business Growth Agency',
  intro:
    'Parakku is a digital marketing and business growth agency based in Kanhangad, Kasaragod. We work with traditional businesses, local brands, and early-stage founders across Kerala, providing branding, social media marketing, performance advertising, CRM automation, and WhatsApp-led sales systems.',
  methodology: ['Simplify', 'Systemise', 'Scale'],
  facts: [
    { label: 'Founded', value: '2024' },
    { label: 'Registered as', value: 'Sole Proprietorship' },
    { label: 'UDYAM Registration', value: 'UDYAM-KL-05-0031228' },
    { label: 'Team', value: '10 core members + 6 specialist freelancers' },
    { label: 'Active retainers', value: '17+ businesses across India and UAE' },
  ],
}

/**
 * The operating methodology, expanded. The three words are the client's own;
 * the supporting lines describe only services the client has confirmed.
 */
export const principles = [
  {
    n: '01',
    title: 'Simplify',
    body: 'Strip a business back to what actually drives revenue. Clear positioning, one brand voice, and marketing collateral a traditional business can genuinely use.',
  },
  {
    n: '02',
    title: 'Systemise',
    body: 'Turn scattered enquiries into a pipeline. CRM automation, WhatsApp-led sales systems and lead management that run whether or not the owner is watching.',
  },
  {
    n: '03',
    title: 'Scale',
    body: 'Push volume through the system that now holds it — performance advertising on Meta and Google, content production, and retainers built to compound month over month.',
  },
]

/* -------------------------------------------------------------------------- */
/* FOUNDER                                                                     */
/* -------------------------------------------------------------------------- */

export const founder = {
  heading: 'The person behind the businesses.',
  paragraphs: [
    'Akash founded Parakku in Kanhangad with a clear focus: bringing structured, digital-first growth to Kerala’s traditional businesses and local brands.',
    'Under his leadership, Parakku has grown into an agency managing 17+ active retainer clients across hospitality, healthcare, F&B, real estate, and retail — while also building owned ventures in D2C products, skill training, and farm-to-home delivery.',
    'He is an active member of BNI (Bekal Chapter) and the Kasaragod business community, where a significant share of Parakku’s client relationships have been built through referral-based trust.',
  ],
  credentials: [
    { label: 'Member', value: 'BNI Bekal Chapter' },
    { label: 'Based in', value: 'Kanhangad, Kasaragod, Kerala' },
  ],
}

/* -------------------------------------------------------------------------- */
/* SERVICES                                                                    */
/* -------------------------------------------------------------------------- */

export const services = [
  {
    id: 'smm',
    icon: 'Share2',
    title: 'Social Media Marketing',
    body: 'Instagram, Facebook, YouTube content & management',
  },
  {
    id: 'performance',
    icon: 'Target',
    title: 'Performance Marketing',
    body: 'Meta & Google ad campaigns with measurable ROI',
  },
  {
    id: 'branding',
    icon: 'PenTool',
    title: 'Branding & Design',
    body: 'Logos, brand identity, marketing collateral',
  },
  {
    id: 'web',
    icon: 'Globe',
    title: 'Web & E-commerce',
    body: 'Websites, Shopify stores, booking systems',
  },
  {
    id: 'crm',
    icon: 'Workflow',
    title: 'CRM & Automation',
    body: 'WhatsApp business automation, lead management systems',
  },
  {
    id: 'content',
    icon: 'Clapperboard',
    title: 'Content Production',
    body: 'Photography, videography, AI-assisted video production',
  },
]

/* -------------------------------------------------------------------------- */
/* BUSINESSES — the agency, then owned ventures (kept visually distinct)       */
/* -------------------------------------------------------------------------- */

export type Venture = {
  index: string
  slug: string
  name: string
  category: string
  kind: string
  body: string
  status: string | null
  cta: { label: string; href: string } | null
  /** Filename stem in src/assets/media/ */
  media: string
  /** Filename stem in src/assets/logos/ — the brand mark shown on the card */
  logo?: string
  tags?: string[]
}

export const flagship: Venture = {
  index: '01',
  slug: 'parakku',
  name: 'Parakku',
  category: 'Digital Marketing & Business Growth Agency',
  kind: 'Agency',
  body: 'Branding, social media, performance advertising, CRM automation and WhatsApp-led sales systems for traditional businesses and local brands across Kerala.',
  tags: [
    'Brand Strategy',
    'Social Media',
    'Performance Marketing',
    'Creative',
    'Web & E-commerce',
    'CRM Automation',
  ],
  status: 'Founded 2024',
  cta: { label: 'Visit Agency', href: 'https://parakku.in/' },
  media: 'parakku',
}

/** Ventures Akash owns — explicitly NOT client businesses managed by Parakku. */
export const ventures: Venture[] = [
  {
    index: '02',
    slug: 'pinackiyo',
    name: 'Pinackiyo',
    category: 'D2C · Custom Photo Products',
    kind: 'Owned Venture',
    body: 'Custom photo products sold direct to consumer. Shopify store launching Onam 2026.',
    status: 'Launching Onam 2026',
    cta: null,
    media: 'pinackiyo',
    logo: 'pinackiyo',
  },
  {
    index: '03',
    slug: 'sparrow-frames',
    name: 'Sparrow Frames',
    category: 'B2B · Wholesale Gifting & Photography',
    kind: 'Owned Venture',
    body: 'Wholesale gifting and photography, supplying businesses rather than end customers.',
    status: 'Trade only',
    cta: null,
    media: 'sparrow-frames',
    logo: 'sparrow-frames',
  },
  {
    index: '04',
    slug: 'freshly-drop',
    name: 'Freshly Drop',
    category: 'D2C · Farm-to-Home Delivery',
    kind: 'Owned Venture',
    body: 'Farm-to-home vegetable delivery serving Kanhangad.',
    status: 'Kanhangad',
    cta: null,
    media: 'freshly-drop',
    logo: 'freshly-drop',
  },
]

/* -------------------------------------------------------------------------- */
/* CLIENTS                                                                     */
/* -------------------------------------------------------------------------- */

export const clientOverview = {
  headline: '17+ active monthly retainer clients.',
  body: 'Parakku currently manages 17+ active monthly retainer clients across sectors including hospitality, healthcare, real estate, retail, food & beverage, education, and events.',
  sectors: [
    'Hospitality',
    'Healthcare',
    'Real Estate',
    'Retail',
    'Food & Beverage',
    'Education',
    'Events',
  ],
}

/**
 * Selected clients. `logo` is a filename stem looked up in src/assets/logos/.
 * Drop a real logo file in with that exact name (.svg/.png/.webp) and it renders
 * automatically; until then the real client name is set as a typographic
 * wordmark. No invented logos.
 */
export const clients = [
  {
    name: 'JVS Delight',
    sector: 'Food & Beverage',
    note: 'Kasaragod · SMM + performance marketing + e-commerce',
    logo: 'jvs-delight',
  },
  {
    name: 'Hotel Bekal Palace & Raj Residency',
    sector: 'Hospitality',
    note: 'Hospitality campaigns',
    logo: 'bekal-palace',
  },
  {
    name: 'ABCD Builders',
    sector: 'Real Estate',
    note: 'Real estate',
    logo: 'abcd-builders',
  },
  {
    name: 'Mykeel Charakan Vaidya Madam & Charakan Naturals',
    sector: 'Ayurveda & Wellness',
    note: 'Ayurveda / wellness',
    logo: 'charakan',
  },
  {
    name: 'Vouge Spacio & Opulance Beauty Lounge',
    sector: 'Retail & Lifestyle',
    note: 'Retail & lifestyle',
    logo: 'vouge-opulance',
  },
  {
    name: 'Wonderspace Therapy',
    sector: 'Healthcare & Wellness',
    note: 'Therapy & child development centre · education-first content',
    logo: 'wonderspace',
  },
  {
    name: 'Thakshasila',
    sector: 'Education',
    note: 'Education',
    logo: 'thakshasila',
  },
  {
    name: 'CG Investment Holding',
    sector: 'Corporate',
    note: 'Chairman’s personal brand + corporate presence · India, UAE, Kuwait, Hong Kong',
    logo: 'cg-investment',
  },
  {
    name: 'Er. Suhas Krishnan',
    sector: 'Personal Branding',
    note: 'Chartered Electrical Engineer · personal brand',
    logo: 'suhas-krishna',
  },
  {
    name: 'Peoples Planning',
    sector: 'Media & Culture',
    note: 'Podcast on Kasaragod’s society & culture · full production + distribution',
    logo: 'peoples-planning',
  },
]

/* -------------------------------------------------------------------------- */
/* CASE STUDIES                                                                */
/* -------------------------------------------------------------------------- */

export type CaseStudy = {
  id: string
  client: string
  industry: string | null
  title: string
  /** null when the client has not supplied the write-up yet */
  summary: string | null
  scope: string[]
  /** Verified outcome metrics. Empty until the client supplies them. */
  results: { value: string; label: string }[]
  detail: { label: string; value: string }[]
  /** Filename stem in src/assets/media/ — a portrait shown when the file exists */
  media: string
  /** Filename stem in src/assets/logos/ — shown instead of a portrait */
  logo?: string
  incomplete?: boolean
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'shanavas-padhoor',
    client: 'Shanavas Padhoor',
    industry: 'Electoral Campaign',
    title: 'Election Campaign',
    summary:
      'End-to-end digital campaign management for an electoral campaign: social media strategy, creative production, and rapid-response content under compressed timelines.',
    scope: ['Social Media Strategy', 'Creative Production', 'Rapid-Response Content'],
    results: [], // No metrics supplied by the client. Do not invent.
    detail: [
      {
        label: 'The demand',
        value:
          'Election work demands daily output, zero-error delivery, and coordination across ground teams.',
      },
      { label: 'Delivery', value: 'Executed fully in-house.' },
    ],
    media: 'case-election',
  },
  {
    id: 'cg-investment',
    client: 'M.C. Saleem & CG Investment Holding',
    industry: 'Investment · Multi-Geography',
    title: 'Personal Brand + Corporate Presence',
    summary:
      'Complete digital presence for Mr. M.C. Saleem, Chairman of CG Investment Holding, alongside the group’s corporate communications.',
    scope: ['Content Production', 'Personal Brand', 'Corporate Comms', 'Creator Collaborations'],
    results: [],
    detail: [
      {
        label: 'Production',
        value:
          'Professional content production across India, with international shoots planned across UAE, Kuwait, and Hong Kong.',
      },
      { label: 'Partnerships', value: 'Creator and influencer collaborations.' },
    ],
    media: 'case-cg',
  },
  {
    id: 'suhas-krishna',
    client: 'Er. Suhas Krishnan',
    industry: 'Engineering · Personal Brand',
    title: 'Chartered Electrical Engineer, Personal Brand',
    summary:
      'Personal branding and digital presence for a practising Chartered Electrical Engineer — positioning professional expertise for a local and industry audience.',
    scope: ['Personal Branding', 'Structured Content', 'Social Media Management'],
    results: [],
    detail: [
      {
        label: 'The approach',
        value:
          'Structured content and social media management built around professional expertise rather than volume.',
      },
    ],
    media: 'case-suhas',
  },
  {
    id: 'deshabhimani',
    client: 'Deshabhimani',
    industry: null, // Not supplied.
    title: 'Election Coverage Support',
    summary: null, // Client content incomplete — intentionally left unwritten.
    scope: [],
    results: [],
    detail: [],
    media: 'case-deshabhimani',
    logo: 'deshabhimani',
    incomplete: true,
  },
  {
    id: 'peoples-planning',
    client: 'Peoples Planning',
    industry: 'Media · Podcast',
    title: 'Podcast on Kasaragod’s Society & Culture',
    summary:
      'Full production and digital management of a podcast exploring the social and cultural landscape of Kasaragod.',
    scope: ['Podcast Production', 'Distribution', 'Audience Growth'],
    results: [],
    detail: [
      {
        label: 'Scope',
        value: 'Episode content, distribution, and audience growth across platforms.',
      },
    ],
    media: 'case-peoples-planning',
  },
  {
    id: 'wonderspace',
    client: 'Wonderspace Therapy',
    industry: 'Healthcare & Wellness',
    title: 'Healthcare & Wellness Branding',
    summary:
      'Digital presence and social media management for a therapy and child development centre — building parent trust through sensitive, education-first content.',
    scope: ['Digital Presence', 'Social Media Management', 'Education-First Content'],
    results: [],
    detail: [
      {
        label: 'The category',
        value: 'A space where credibility matters more than reach.',
      },
    ],
    media: 'case-wonderspace',
  },
]

/* -------------------------------------------------------------------------- */
/* JOURNEY                                                                     */
/* -------------------------------------------------------------------------- */
/* Only milestones the client has confirmed. Undated milestones carry a phase
   marker rather than an invented year.                                        */

export const journey = [
  {
    marker: '2024',
    title: 'Parakku founded',
    body: 'Registered as a sole proprietorship in Kanhangad, Kasaragod. UDYAM-KL-05-0031228.',
  },
  {
    marker: 'First six months',
    title: 'Team built from 2 to 10',
    body: 'Headcount grew from 2 members to 10 within six months of founding.',
  },
  {
    marker: 'Today',
    title: '17+ active retainers',
    body: 'Monthly retainer clients across India and the UAE, supported by 10 core members and 6 specialist freelancers. Member, BNI Bekal Chapter.',
  },
  {
    marker: 'Onam 2026',
    title: 'Pinackiyo store launch',
    body: 'D2C custom photo products going live on Shopify.',
  },
  {
    marker: 'Next',
    title: 'International production',
    body: 'Content production planned across the UAE, Kuwait, and Hong Kong for CG Investment Holding.',
  },
]

/* -------------------------------------------------------------------------- */
/* STATS — client-supplied figures only                                        */
/* -------------------------------------------------------------------------- */

export const stats = [
  { value: 17, suffix: '+', label: 'Active retainer clients', note: 'Across India and UAE' },
  { value: 68, suffix: '%', label: 'Clients on 6+ month retainers', note: null },
  { value: 10, suffix: '', label: 'Core team members', note: 'Plus 6 specialist freelancers' },
  { value: 7, suffix: '', label: 'Sectors served', note: 'Hospitality through to events' },
]

/** Presented separately so the 2 → 10 figure always carries its context. */
export const growthStat = {
  from: 2,
  to: 10,
  window: 'in six months',
  label: 'Team growth',
}

/* -------------------------------------------------------------------------- */
/* TESTIMONIALS — none supplied. Placeholders render as explicit slots.        */
/* -------------------------------------------------------------------------- */

export type Testimonial = {
  quote: string | Pending
  name: string | Pending
  role: string | Pending
  company: string | Pending
}

export const testimonials: Testimonial[] = [
  {
    quote: PENDING('Client testimonial'),
    name: PENDING('Name'),
    role: PENDING('Role'),
    company: PENDING('Company'),
  },
  {
    quote: PENDING('Client testimonial'),
    name: PENDING('Name'),
    role: PENDING('Role'),
    company: PENDING('Company'),
  },
]

/* -------------------------------------------------------------------------- */
/* INSIGHTS — no articles supplied. Structure only.                            */
/* -------------------------------------------------------------------------- */

export type Insight = {
  category: string
  title: string | Pending
  date: string | Pending
  href: string | null
}

export const insights: Insight[] = [
  { category: 'Business', title: PENDING('Article title'), date: PENDING('Date'), href: null },
  { category: 'Marketing', title: PENDING('Article title'), date: PENDING('Date'), href: null },
  {
    category: 'Entrepreneurship',
    title: PENDING('Article title'),
    date: PENDING('Date'),
    href: null,
  },
]
