export type ProjectStage = 'All' | 'Live' | 'Complete' | 'In progress' | 'Preview';

export interface ProjectCaseStudy {
  documented: boolean;
  publicEvidenceLabel: string;
  roleSummary: string;
  statusNote: string;
  problem: string;
  contribution: string;
  outcome: string;
  technicalChallenge?: string;
  decisions: string[];
  systemSummary: string;
  systemPoints: string[];
  truthAndBoundaries: string;
  nextIteration: string;
  stack: string[];
  demoRoute?: string;
  liveUrl?: string;
}

export interface ProjectEntry {
  id: string;
  slug: string;
  index: string;
  monogram: string;
  title: string;
  domain: string;
  stage: Exclude<ProjectStage, 'All'>;
  year: string;
  tagline: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  caseStudy: ProjectCaseStudy;
}

export interface CapabilityPillar {
  index: string;
  kicker: string;
  title: string;
  summary: string;
  bullets: string[];
  ctaLabel: string;
  ctaRoute: string;
}

export interface TechItem {
  name: string;
  icon: string;
}

export interface ToolkitGroup {
  index: string;
  title: string;
  principle: string;
  tools: TechItem[];
}

export interface ExperienceRole {
  index: string;
  period: string;
  stage: string;
  role: string;
  organization: string;
  locationOrScope: string;
  headline: string;
  summary: string;
  highlights: string[];
}

export interface EngineeringLayer {
  index: string;
  tier: string;
  component: string;
  detail: string;
  rule: string;
}

export interface FieldNote {
  id: string;
  index: string;
  category: string;
  year: string;
  readTime: string;
  title: string;
  summary: string;
  actionLabel: string;
  actionRoute: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const PROFILE = {
  monogram: 'BC.',
  name: 'Bright Cheteni',
  shortRole: 'Full-Stack Software Engineer',
  fullTitle: 'Full-Stack Software Engineer (AI & Automation)',
  availability: 'Open to Software Engineering roles',
  location: 'Zimbabwe · Available for remote opportunities',
  heroHeadline: 'Full-stack software & AI systems',
  heroHeadlineAccent: 'that solve real problems.',
  heroLead:
    'Lead Software Engineer building production TypeScript/React applications, relational backends, and bounded AI workflows—with 10 live systems shipped across SaaS, marketplaces, and client portals.',
  email: 'bright@webspectit.com',
  hiringMailto:
    'mailto:bright@webspectit.com?subject=Software%20Engineering%20role%20for%20Bright',
  founderWhatsappUrl:
    'https://wa.me/263787679376?text=Hi%20Bright%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20product.',
  whatsappNumber: '+263 78 767 9376',
  whatsappUrl:
    'https://wa.me/263787679376?text=Hi%20Bright%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20talk.',
  linkedinUrl: 'https://www.linkedin.com/in/bright-cheteni-6a2597177/',
  cvPdfUrl: '/Bright_Cheteni_Public_CV.pdf',
  heroPortraitImage:
    '/assets/aistudio/file_00000000813482118435f0e94e4c6f80_53556ef4.png',
  heroPortraitAlt:
    'Bright Cheteni holding an open MacBook and custom monogram coffee mug',
  portraitImage: '/bright-cheteni-portrait.webp',
  portraitAlt: 'Bright Cheteni at a desk with a Zimbabwe flag',
  mistPosterImage: '/mist-scroll-poster.jpg',
  mistPosterAlt: 'Mist Corporate Services website displayed in a Mac mockup',
  education: {
    degree: 'BSc in Computer Science',
    institution: 'National University of Science and Technology (NUST)',
    location: 'Zimbabwe',
    period: '2020 — 2024',
    dissertationTitle: 'Deep Learning for Pneumonia Detection in Chest X-Rays',
    dissertationDetail:
      'CNN prototype built in Python and TensorFlow with a Flask demonstration interface.',
  },
};

export const HIRING_SNAPSHOT = [
  {
    index: '01',
    label: 'Engineering Leadership',
    value: 'Lead Software Engineer',
    detail: 'Sichel Technologies · Owns specs, architecture, PR reviews & mentoring',
  },
  {
    index: '02',
    label: 'Production Track Record',
    value: '10 Live Systems',
    detail: 'Shipped multi-role SaaS, marketplaces & portals inspectable on Vercel',
  },
  {
    index: '03',
    label: 'CS & Applied AI',
    value: 'BSc Computer Science',
    detail: 'NUST (2020–2024) · TensorFlow CNN medical imaging & agent workflows',
  },
  {
    index: '04',
    label: 'Technical Depth',
    value: 'Worker Sandbox + Code',
    detail: 'Zero-upload Web Worker CSV engine processing up to 20,000 rows locally',
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'analytico',
    slug: 'analytico-ai',
    index: '01',
    monogram: 'A↗',
    title: 'Analytico 2.0',
    domain: 'Decision Intelligence & BI',
    stage: 'Live',
    year: '2026',
    tagline: 'AI-native business intelligence & inspectable local data engine.',
    summary:
      'Executive BI workspace deploying 20 specialized analytics agents for forecasting and insight generation, paired with a zero-upload Web Worker CSV lab.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live platform (analytico-20.vercel.app) + Local Lab',
      roleSummary:
        'Full-stack architecture, data engineering boundaries, and frontend implementation.',
      statusNote: 'Live on Vercel + interactive Web Worker CSV sandbox in Product Lab',
      problem:
        'Business teams either wrestle with slow, opaque BI setup or feed sensitive spreadsheets into black-box AI tools that hallucinate metrics without showing the underlying rows.',
      contribution:
        'Architected both the multi-agent executive BI platform (analytico-20.vercel.app) and the deterministic browser-side CSV engine inside this portfolio Lab.',
      outcome:
        'Parses up to 5 MB / 20,000 CSV rows off the main thread in under a second with zero server uploads, while capping chart marks at 200 sampled points to keep scrolling at 60fps.',
      technicalChallenge:
        'Large CSV uploads normally freeze React’s main thread or force users to upload private financial data to an API before seeing a single chart. To prevent UI lockups and AI metric hallucinations, I isolated CSV tokenization, quoted-comma handling, numeric inference, and ±2σ outlier computation inside a dedicated Web Worker, exposing the deterministic math directly beside raw inspectable rows while downsampling chart SVGs above 200 points.',
      decisions: [
        'Separate deterministic statistical math (deltas, medians, ±2σ outliers) from LLM interpretation.',
        'Run heavy CSV parsing and numeric inference off the main UI thread inside an isolated Web Worker.',
        'Keep raw rows inspectable right next to every computed trend or agent output.',
      ],
      systemSummary:
        'Pairs executive dashboard generation and forecasting workflows on Analytico 2.0 with a strictly bounded browser-local Web Worker sandbox in the Product Lab.',
      systemPoints: [
        'Multi-agent AI analytics workflows and executive KPI forecasting',
        'Off-main-thread Web Worker CSV parser with 5 MB / 20,000-row guardrails',
        'Visible trend formulas, ±2σ anomaly detection, and inline row verification',
      ],
      truthAndBoundaries:
        'Live landing and platform preview available at analytico-20.vercel.app; the embedded Product Lab executes 100% locally in the browser with no external API call or upload endpoint.',
      nextIteration:
        'Expand connector schemas for automated PostgreSQL and warehouse sync with row-level permission scoping.',
      stack: ['TypeScript', 'React', 'Web Workers', 'Applied AI', 'Tailwind CSS'],
      demoRoute: '/lab/analytico',
      liveUrl: 'https://analytico-20.vercel.app/',
    },
  },
  {
    id: 'coverpulse',
    slug: 'coverpulse',
    index: '02',
    monogram: 'CP',
    title: 'CoverPulse',
    domain: 'Healthcare Workforce SaaS',
    stage: 'Live',
    year: '2026',
    tagline: 'Deterministic shift eligibility and automated care coverage.',
    summary:
      'Workforce shift intelligence for aged-care, senior-living, disability-support, and home-care teams—automating eligible shift cover across AU, US, UK, and CA.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live deployment (coverpulse-blush.vercel.app)',
      roleSummary: 'Product architecture, eligibility rule modeling, and frontend engineering.',
      statusNote: 'Live production preview on Vercel',
      problem:
        'When care staff call out unexpectedly, coordinators waste critical hours manually messaging unqualified rosters across spreadsheets, risking compliance gaps and disrupted care.',
      contribution:
        'Designed and built the deterministic shift-matching product workflow, automated offer orchestration screens, and multi-region coverage analytics.',
      outcome:
        'Replaces ad-hoc roster spreadsheets with a deterministic qualification gate so every automated shift offer respects care compliance rules across AU, US, UK, and CA.',
      technicalChallenge:
        'Broadcasting urgent open shifts to an entire care roster causes alert fatigue and regulatory violations if unqualified or double-booked workers accept first. I modeled qualification and availability checks as a deterministic pre-filter step prior to offer dispatch so coordinators audit eligibility state rather than guessing.',
      decisions: [
        'Enforce deterministic eligibility rules before triggering automated multi-channel shift offers.',
        'Model coverage gaps clearly so coordinators see open shifts, pending offers, and confirmed cover in one pass.',
        'Tailor compliance and scheduling semantics across aged-care, senior-living, disability, and home-care.',
      ],
      systemSummary:
        'Structured around deterministic staff eligibility rules, automated outreach workflows, and real-time roster coverage visibility.',
      systemPoints: [
        'Deterministic qualification and availability filtering before outreach',
        'Automated multi-channel shift offer dispatch workflow',
        'Roster fill-rate and coverage gap operational analytics',
      ],
      truthAndBoundaries:
        'Deployed live on Vercel as a product platform preview; customer roster telemetry and third-party SMS gateway keys are scoped out of public preview.',
      nextIteration:
        'Connect live payroll award interpretation and webhook-driven SMS/WhatsApp escalation.',
      stack: ['TypeScript', 'React', 'Next.js', 'Workforce Rules', 'Tailwind CSS'],
      liveUrl: 'https://coverpulse-blush.vercel.app/',
    },
  },
  {
    id: 'quotivo',
    slug: 'quotivo',
    index: '03',
    monogram: 'Q↗',
    title: 'Quotivo',
    domain: 'Commercial FinOps SaaS',
    stage: 'Live',
    year: '2026',
    tagline: 'Commercial quoting, smart invoicing & revision-locked approvals.',
    summary:
      'End-to-end commercial billing workflow generating AI-assisted quotations and smart invoices with revision-locked approvals, auto-emailed sign-offs, and WhatsApp/portal sharing.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live deployment (quotivoking.vercel.app)',
      roleSummary: 'End-to-end product design, approval state modeling, and full-stack engineering.',
      statusNote: 'Live production preview on Vercel',
      problem:
        'Service teams lose revenue and scope alignment when quotes live in static PDFs—clients debate outdated versions, approvals happen over scattered chats, and invoicing lags behind sign-off.',
      contribution:
        'Built the quoting-to-invoice state machine supporting AI-assisted line-item drafting, immutable revision locking on approval, and multi-channel client sharing.',
      outcome:
        'Eliminates post-approval scope drift by freezing signed quote revisions and generating matching invoices and client share links from a single state record.',
      technicalChallenge:
        'Standard document builders let sellers edit line items after sending a PDF, causing billing disputes when client approval references an earlier revision. I separated editable draft states from immutable signed revisions so approved invoices inherit exact snapshot totals.',
      decisions: [
        'Lock quote revisions immutably once approved so invoiced scope matches signed terms.',
        'Pair automated email notifications on sign-off with instant shareable WhatsApp, LinkedIn, and portal links.',
        'Convert approved commercial quotations directly into smart invoices without re-entering line items.',
      ],
      systemSummary:
        'Connects structured commercial line items, revision state locking, client approval portals, and multi-channel distribution.',
      systemPoints: [
        'AI-assisted commercial quotation & smart invoice builder',
        'Revision-locked approval integrity and audit trail',
        'One-click WhatsApp, LinkedIn, email sign-off, and client portal links',
      ],
      truthAndBoundaries:
        'Live interactive web application on Vercel; outbound client email triggers and live payment collection depend on tenant environment credentials.',
      nextIteration:
        'Add multi-currency tax rules and automated Paynow / Stripe settlement reconciliation.',
      stack: ['TypeScript', 'React', 'Next.js', 'State Machines', 'Tailwind CSS'],
      liveUrl: 'https://quotivoking.vercel.app/',
    },
  },
  {
    id: 'outstanding',
    slug: 'outstanding-firms',
    index: '04',
    monogram: 'OF',
    title: 'Outstanding',
    domain: 'Advisory Document Ops',
    stage: 'Live',
    year: '2026',
    tagline: 'Client document collection without messy email threads.',
    summary:
      'Client document collection workspace and zero-friction public upload portal engineered for advisory and accounting firms to track compliance requests cleanly.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live deployment (outstanding-firms.vercel.app)',
      roleSummary: 'Workflow architecture, dual-portal UX, and frontend engineering.',
      statusNote: 'Live production preview on Vercel',
      problem:
        'Accounting and advisory firms spend hours chasing missing tax returns, IDs, and financial statements across buried email threads while clients forget which files remain outstanding.',
      contribution:
        'Architected a dual-surface workflow separating the internal firm tracking workspace from a clean, friction-free public upload portal for clients.',
      outcome:
        'Replaces ambiguous email follow-ups with structured item-by-item document checklists so advisors track missing files at a glance while clients upload without portal passwords.',
      technicalChallenge:
        'Requiring clients to create and remember portal passwords tanks submission completion rates, while open unverified links create security exposure. Separating internal advisor queues from checklist-scoped upload surfaces keeps submission friction near zero without exposing internal workspaces.',
      decisions: [
        'Remove client login friction on the public upload portal while preserving clear per-document status checklists.',
        'Give firm advisors an exception-first dashboard showing outstanding vs. submitted items immediately.',
        'Structure file requests as typed checklist items rather than free-form email attachments.',
      ],
      systemSummary:
        'Combines an internal firm request-tracking workspace with a dedicated public client upload experience.',
      systemPoints: [
        'Firm document-request checklist and completion tracking',
        'Public client upload portal with explicit item-level status',
        'Clear operational separation between firm staff and client upload views',
      ],
      truthAndBoundaries:
        'Live deployment accessible on Vercel; production firm tenants connect isolated encrypted object storage.',
      nextIteration:
        'Automate scheduled reminder cadences and virus/file-type validation pipelines on upload.',
      stack: ['TypeScript', 'React', 'Vite', 'Portal UX', 'Tailwind CSS'],
      liveUrl: 'https://outstanding-firms.vercel.app',
    },
  },
  {
    id: 'lolwapa',
    slug: 'lolwapa-homes',
    index: '05',
    monogram: 'LW',
    title: 'Lolwapa',
    domain: 'PropTech Operations',
    stage: 'Live',
    year: '2026',
    tagline: 'Unified property operations, tenant portals & vendor dispatch.',
    summary:
      'Multi-role property management platform connecting operations dashboards, tenant rent and maintenance portals, and vendor work-order dispatch powered by DiscHub.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live deployment (lolwapa-homes.vercel.app)',
      roleSummary: 'Multi-role systems modeling and full-stack interface engineering.',
      statusNote: 'Live production preview on Vercel',
      problem:
        'Property managers coordinate leases, rent tracking, tenant repair tickets, and external artisans across disconnected spreadsheets and chat groups, losing accountability on every handoff.',
      contribution:
        'Designed and implemented a three-surface operational system aligning property managers, tenants, and maintenance vendors under shared state.',
      outcome:
        'Consolidates rent visibility, tenant maintenance intake, and DiscHub vendor work-order tracking into role-specific interfaces instead of scattered WhatsApp threads.',
      decisions: [
        'Isolate role-appropriate views across manager operations, tenant self-service, and vendor dispatch.',
        'Track maintenance tickets from tenant submission through vendor assignment and completion.',
        'Keep rent ledger clarity and lease visibility front and center for operators.',
      ],
      systemSummary:
        'Multi-portal PropTech web application unifying property oversight, tenant requests, and vendor execution.',
      systemPoints: [
        'Property management operations & portfolio status dashboard',
        'Tenant rent overview and structured maintenance ticket portal',
        'Vendor dispatch workspace integrated via DiscHub workflows',
      ],
      truthAndBoundaries:
        'Deployed live on Vercel; live multi-tenant database records depend on connected organization workspace credentials.',
      nextIteration:
        'Add automated lease-renewal reminders and artisan SLA completion scoring.',
      stack: ['TypeScript', 'React', 'Multi-Role Portals', 'Tailwind CSS'],
      liveUrl: 'https://lolwapa-homes.vercel.app',
    },
  },
  {
    id: 'remindwell',
    slug: 'remindwell',
    index: '06',
    monogram: 'RW',
    title: 'Remindwell',
    domain: 'HealthTech Scheduling',
    stage: 'Live',
    year: '2026',
    tagline: 'Clinical scheduling & reliable patient confirmation.',
    summary:
      'Clinical operations platform unifying online patient booking, daily schedule coordination, and automated appointment confirmation to cut costly clinic no-shows.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live deployment (remindwell-app.vercel.app)',
      roleSummary: 'Product engineering, clinical queue UX, and confirmation flow design.',
      statusNote: 'Live production preview on Vercel',
      problem:
        'Outpatient clinics lose practitioner hours daily to missed appointments and manual phone confirmation calls across rigid scheduling calendars.',
      contribution:
        'Engineered a focused scheduling and patient-confirmation interface balancing front-desk daily operations with frictionless online booking.',
      outcome:
        'Surfaces unconfirmed patient bookings directly in the daily clinic queue and replaces manual confirmation dialing with structured digital confirmation.',
      decisions: [
        'Highlight unconfirmed appointments early in the daily clinic operations queue.',
        'Keep online patient booking minimal and mobile-friendly to prevent form drop-off.',
        'Track explicit confirmation states rather than assuming booked slots will attend.',
      ],
      systemSummary:
        'Combines practitioner daily schedule management, patient self-booking, and automated reminder confirmation states.',
      systemPoints: [
        'Daily clinical schedule operations and confirmation status visibility',
        'Patient-facing online appointment booking flow',
        'Automated reminder & confirmation workflow architecture',
      ],
      truthAndBoundaries:
        'Live web preview on Vercel; patient PHI persistence and clinical SMS dispatch require clinic-scoped deployment configuration.',
      nextIteration:
        'Integrate two-way WhatsApp patient rescheduling and waitlist auto-backfill.',
      stack: ['TypeScript', 'React', 'Scheduling State', 'Tailwind CSS'],
      liveUrl: 'https://remindwell-app.vercel.app/',
    },
  },
  {
    id: 'multivate',
    slug: 'multivate-construction',
    index: '07',
    monogram: 'MC',
    title: 'Multivate Construction',
    domain: 'Construction & Cost Tech',
    stage: 'Live',
    year: '2026',
    tagline: 'Transparent construction cost ranges in 60 seconds.',
    summary:
      'Interactive scope-to-cost estimation tool and digital contractor platform for PRAZ-registered, CIFOZ-affiliated residential, commercial, and civil engineering builds.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live deployment (multivate-construction.vercel.app)',
      roleSummary: 'Information architecture, interactive cost estimator, and frontend build.',
      statusNote: 'Live production preview on Vercel',
      problem:
        'Prospective residential and commercial construction clients hesitate to reach out when contractors offer zero upfront cost visibility or clear regulatory credentials.',
      contribution:
        'Engineered an interactive 60-second project cost range estimator paired with clear PRAZ/CIFOZ credibility and structured project intake.',
      outcome:
        'Gives residential and civil clients transparent planning estimates in under 60 seconds while qualifying incoming project enquiries with scope parameters.',
      decisions: [
        'Lead with an interactive transparent cost-range estimator to qualify leads before consultation.',
        'Elevate PRAZ registration and CIFOZ affiliation early for institutional and diaspora trust.',
        'Separate residential, commercial, renovation, and civil works into scannable service tracks.',
      ],
      systemSummary:
        'Responsive contractor web platform featuring an interactive construction cost-range calculator and structured scope capture.',
      systemPoints: [
        '60-second interactive construction cost-range estimator',
        'Service architecture across residential, commercial, and civil works',
        'Regulatory compliance and tender-readiness presentation',
      ],
      truthAndBoundaries:
        'Live deployment on Vercel; cost estimator produces transparent planning ranges rather than binding bills of quantities.',
      nextIteration:
        'Export structured PDF scope summaries directly into contractor tender packets.',
      stack: ['TypeScript', 'React', 'Interactive Calculators', 'Tailwind CSS'],
      liveUrl: 'https://multivate-construction.vercel.app/',
    },
  },
  {
    id: 'mariketi',
    slug: 'mariketi-zimmari',
    index: '08',
    monogram: 'MK',
    title: 'MARIKETI (Zimmari)',
    domain: 'AgriTech Marketplace',
    stage: 'Live',
    year: '2026',
    tagline: 'Verified African livestock trading from discovery to handover.',
    summary:
      'Pan-African livestock marketplace connecting verified farmers and buyers across 54 African nations with structured listing verification, negotiation flows, and handover confidence.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live deployment (zimmari.vercel.app)',
      roleSummary: 'Marketplace workflow modeling and full-stack frontend architecture.',
      statusNote: 'Live production preview on Vercel',
      problem:
        'Cross-border and regional livestock buyers face fragmented informal brokers, unverified herd health claims, and high risk between price agreement and physical handover.',
      contribution:
        'Designed and built the verified marketplace discovery interface, trust-layer structure, and end-to-end negotiation-to-handover user journey.',
      outcome:
        'Replaces informal broker chains with verified farmer listings and milestone-driven discovery-to-handover visibility spanning 54 African markets.',
      decisions: [
        'Surface farmer verification status and herd attributes directly in discovery cards.',
        'Structure transactions cleanly across listing discovery, negotiation, and verified handover.',
        'Design responsive, low-friction navigation resilient across regional mobile connections.',
      ],
      systemSummary:
        'Pan-African digital livestock marketplace spanning Southern Africa, East Africa, and continental agricultural trade.',
      systemPoints: [
        'Verified livestock catalog discovery and structured filtering',
        'Farmer-to-buyer connection and negotiation state flows',
        'Milestone-driven handover workflow designed for agricultural trust',
      ],
      truthAndBoundaries:
        'Live platform preview on Vercel; live escrow settlement rails and veterinary certificate APIs are gated for regional rollouts.',
      nextIteration:
        'Add regional transport logistics quoting and offline-first farmer listing drafts.',
      stack: ['TypeScript', 'React', 'Marketplace Architecture', 'Tailwind CSS'],
      liveUrl: 'https://zimmari.vercel.app/',
    },
  },
  {
    id: 'petnest',
    slug: 'petnest-zimbabwe',
    index: '09',
    monogram: 'PN',
    title: 'PetNest Zimbabwe',
    domain: 'Consumer Marketplace',
    stage: 'Live',
    year: '2026',
    tagline: 'Where pets across Zimbabwe find their home.',
    summary:
      'Trusted pet marketplace across Zimbabwe enabling families to adopt, buy, rehome, or foster pets alongside verified breeders, animal shelters, and pet service providers.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live deployment (petnest-hazel.vercel.app)',
      roleSummary: 'Full-stack marketplace design, verification trust UX, and mobile-first build.',
      statusNote: 'Live production preview on Vercel',
      problem:
        'Pet adoption, rehoming, and responsible breeding in Zimbabwe previously relied on unvetted classifieds and noisy social groups with zero shelter verification or structured search.',
      contribution:
        'Built the multi-intent discovery marketplace unifying adoption, fostering, vetted breeders, animal shelters, and local pet services.',
      outcome:
        'Unifies five disconnected user intents (adopt, foster, buy, rehome, pet services) behind verified shelter profiles on mobile networks across Zimbabwe.',
      decisions: [
        'Support distinct user intents (adopt, foster, buy, rehome, services) without splintering navigation.',
        'Make shelter and breeder verification visible before initiating contact.',
        'Optimize asset loading and fallback resilience for mobile networks across Zimbabwe.',
      ],
      systemSummary:
        'Consumer marketplace architecture featuring intent-based discovery, verified provider profiles, and mobile-first resilience.',
      systemPoints: [
        'Multi-intent pet adoption, rehoming, and fostering workflows',
        'Verified breeder and animal shelter directory structure',
        'Resilient mobile web performance with clean recovery fallbacks',
      ],
      truthAndBoundaries:
        'Live deployment on Vercel; community moderation workflows and live breeder vetting operate asynchronously.',
      nextIteration:
        'Introduce vet record verification badges and direct foster-application tracking.',
      stack: ['TypeScript', 'React', 'PWA Resilience', 'Tailwind CSS'],
      liveUrl: 'https://petnest-hazel.vercel.app/',
    },
  },
  {
    id: 'mist-corporate',
    slug: 'mist',
    index: '10',
    monogram: 'M/',
    title: 'Mist Corporate Services',
    domain: 'Client Web Platform',
    stage: 'Live',
    year: '2026',
    tagline: 'Clarity is a business tool.',
    summary:
      'Production corporate website for a professional compliance and accounting firm at mist.co.zw, turning broad licensing and registration offers into clear enquiry journeys.',
    image: '/mist-scroll-poster.jpg',
    imageAlt: 'Mist Corporate Services public website preview at mist.co.zw',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live public website (mist.co.zw)',
      roleSummary: 'Web development and information architecture.',
      statusNote: 'Live production website at mist.co.zw · Delivered via Webspect AI & Dev',
      problem:
        'Mist Corporate Services offers company registration, accounting, compliance, licensing, and advisory services. Visitors need to understand offerings quickly and reach the right enquiry path.',
      contribution: 'Web development and information architecture.',
      outcome:
        'Clarified complex corporate compliance and registration packages into direct, mobile-accessible client enquiry funnels running live at mist.co.zw.',
      decisions: [
        'Organize services and packages around concrete client questions.',
        'Keep enquiry paths visible across both mobile and desktop viewports.',
        'Use a structured, dependable presentation suited for corporate compliance clients.',
      ],
      systemSummary:
        'Responsive production website with structured service, package, and contact journeys.',
      systemPoints: [
        'Service and package exploration architecture',
        'Responsive navigation across mobile and desktop',
        'Direct enquiry paths for company registration and advisory',
      ],
      truthAndBoundaries:
        'Live in production at mist.co.zw. Internal client conversion analytics remain private to the business.',
      nextIteration:
        'Add measured before-and-after results with client permission.',
      stack: ['Web Development', 'Responsive Design', 'Information Architecture'],
      liveUrl: 'https://mist.co.zw',
    },
  },
  {
    id: 'lifeos',
    slug: 'lifeos',
    index: '11',
    monogram: 'L+',
    title: 'LifeOS',
    domain: 'Productivity Systems',
    stage: 'Complete',
    year: '2026',
    tagline: 'Room for the important.',
    summary:
      'Component-driven personal operating workspace unifying daily execution, weekly priorities, and review context across a cohesive frontend architecture.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Completed frontend; visual walkthrough forthcoming',
      roleSummary: 'Independent product: interface and frontend engineering.',
      statusNote: 'Frontend complete · Public captures & persistence walkthrough pending',
      problem:
        'Personal planning tools scatter tasks, priorities, and review context across disconnected views. LifeOS brings them into one coherent workflow.',
      contribution: 'Independent product: interface and frontend engineering.',
      outcome:
        'Consolidated daily execution, weekly review cycles, and priority tracking into one reusable component architecture prepared for database persistence.',
      decisions: [
        'Use repeatable interface patterns across daily and weekly planning flows.',
        'Keep primary navigation predictable as feature depth scales.',
        'Build a typed component foundation ready for persistent backend sync.',
      ],
      systemSummary:
        'Modular React and TypeScript frontend architecture prepared for backend persistence.',
      systemPoints: [
        'Connected personal planning views',
        'Responsive layouts across desktop and mobile',
        'Reusable navigation and state patterns',
      ],
      truthAndBoundaries:
        'Frontend implementation is complete; cloud persistence and public walkthrough captures are separated intentionally.',
      nextIteration:
        'Connect relational persistence and publish an interactive demo deployment.',
      stack: ['React', 'TypeScript', 'Frontend Architecture'],
    },
  },
  {
    id: 'killzone-ai',
    slug: 'killzone-ai',
    index: '12',
    monogram: 'K/',
    title: 'Killzone AI',
    domain: 'Applied AI Workflow',
    stage: 'Complete',
    year: '2026',
    tagline: 'Constrained AI execution with inspectable human review.',
    summary:
      'Independent AI-enabled application build constraining prompt inputs and surfacing structured outputs for human review before downstream execution.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Details and assets requested',
      roleSummary: 'Independent product design and full-stack build.',
      statusNote: 'Complete · Public walkthrough pending',
      problem:
        'Analytical AI workflows lose reliability when prompt logic, application state, and output verification live in separate tools.',
      contribution:
        'Designed and implemented the end-to-end application interface and typed workflow boundary.',
      outcome:
        'Enforces explicit input schemas and a mandatory human review gate before downstream AI workflow actions fire.',
      decisions: [
        'Constrain AI steps to explicit inputs and inspectable structured outputs.',
        'Keep human approval central before any downstream action runs.',
      ],
      systemSummary:
        'Completed application build awaiting public walkthrough preparation.',
      systemPoints: [
        'Completed full-stack application build',
        'Explicit AI boundary and output inspection design',
      ],
      truthAndBoundaries:
        'Listed in the project index for full context; public walkthrough and deployment link are pending.',
      nextIteration: 'Publish recorded architecture walkthrough.',
      stack: ['TypeScript', 'React', 'Next.js', 'Applied AI'],
    },
  },
  {
    id: 'relay-ai',
    slug: 'relay-ai',
    index: '13',
    monogram: 'R→',
    title: 'Relay AI',
    domain: 'CRM & Pipeline Automation',
    stage: 'Preview',
    year: '2026',
    tagline: 'Pipeline clarity and human-reviewed follow-ups for lean teams.',
    summary:
      'Sales pipeline tracking and assisted follow-up drafting built to help small commercial teams act on warm deals without CRM bloat.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Demo and status requested',
      roleSummary: 'Independent product architecture and engineering.',
      statusNote: 'Preview · Active product development',
      problem:
        'Lean commercial teams miss warm follow-ups when traditional CRMs demand heavy manual data entry at every step.',
      contribution:
        'Shaping pipeline state transitions, deal visibility, and human-reviewed outreach drafting.',
      outcome:
        'Cuts CRM configuration overhead down to typed pipeline stages with editable, human-approved follow-up drafts.',
      decisions: [
        'Prioritize follow-up visibility over dense configuration screens.',
        'Require human review and editability on every assisted outreach draft.',
      ],
      systemSummary: 'Active product preview under Webspect AI & Dev.',
      systemPoints: [
        'Typed lead pipeline state transitions',
        'Human-in-the-loop follow-up drafting',
      ],
      truthAndBoundaries:
        'In active preview; public sandbox credentials and customer usage numbers are not yet published.',
      nextIteration: 'Publish interactive pipeline preview.',
      stack: ['TypeScript', 'React', 'PostgreSQL', 'AI Workflows'],
    },
  },
  {
    id: 'farmcare-zim',
    slug: 'farmcare-zim',
    index: '14',
    monogram: 'F_',
    title: 'FarmCare Zim',
    domain: 'AgriTech Field Ops',
    stage: 'In progress',
    year: '2026',
    tagline: 'Mobile-first field tools for farm tasks and incident logs.',
    summary:
      'Field operations web application for recording daily farm tasks, equipment checks, and livestock incident workflows reliably on mobile devices.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Progress screenshots requested',
      roleSummary: 'Product scoping and mobile-first full-stack engineering.',
      statusNote: 'In progress · Featured on Public CV',
      problem:
        'Farm operations teams track daily field assignments and equipment/livestock incidents across paper notebooks and informal chat threads.',
      contribution:
        'Designing and building touch-first task queues and structured incident logging workflows.',
      outcome:
        'Standardizes paper-and-WhatsApp farm incident reports into structured, searchable mobile operational queues.',
      decisions: [
        'Optimize layouts for outdoor readability on mid-range smartphones.',
        'Keep incident reporting concise so field staff complete logs reliably.',
      ],
      systemSummary: 'Active agriculture operations web application build.',
      systemPoints: [
        'Mobile-first task and incident capture flows',
        'Structured operational history for farm managers',
      ],
      truthAndBoundaries:
        'In active development; progress screenshots and pilot results will be published upon field testing.',
      nextIteration: 'Finalize field incident workflows and capture UI walkthrough.',
      stack: ['React', 'TypeScript', 'PHP / Laravel', 'SQL'],
    },
  },
  {
    id: 'hotel-management',
    slug: 'hotel-management',
    index: '15',
    monogram: 'H°',
    title: 'Hotel Management',
    domain: 'Hospitality Operations',
    stage: 'In progress',
    year: '2026',
    tagline: 'Unifying room readiness, bookings, and front-desk handoffs.',
    summary:
      'Hospitality operations software replacing manual booking sheets and verbal housekeeping updates with role-based room turnover state.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Brief and screenshots requested',
      roleSummary: 'Full-stack product engineering and domain modeling.',
      statusNote: 'In progress · Public scope being defined',
      problem:
        'Independent hospitality properties coordinate room bookings on spreadsheets while relaying housekeeping status verbally.',
      contribution:
        'Modeling reservation state transitions alongside reception and housekeeping workflows.',
      outcome:
        'Gives reception and housekeeping one shared source of truth for room readiness and guest turnover.',
      decisions: [
        'Maintain a single source of truth for room readiness and arrivals.',
        'Separate reception desk and operations views cleanly.',
      ],
      systemSummary: 'Operations product currently in active scoping and implementation.',
      systemPoints: ['Room status & turnover workflow', 'Reservation & handoff view'],
      truthAndBoundaries: 'In progress; public brief and interface screenshots are pending.',
      nextIteration: 'Publish public scope brief and UI captures.',
      stack: ['TypeScript', 'Laravel', 'MySQL', 'Tailwind CSS'],
    },
  },
  {
    id: 'towmate',
    slug: 'towmate',
    index: '16',
    monogram: 'T↗',
    title: 'TowMate',
    domain: 'Mobility Dispatch',
    stage: 'In progress',
    year: '2026',
    tagline: 'Dependable roadside recovery & transparent operator dispatch.',
    summary:
      'Roadside assistance dispatch concept replacing ambiguous arrival estimates with clear operator checkpoints and low-stress motorist intake.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Brief and prototype requested',
      roleSummary: 'Product exploration and prototype engineering.',
      statusNote: 'In progress · Brief and prototype underway',
      problem:
        'Roadside breakdowns create high stress when motorists receive no structured dispatch confirmation or arrival checkpoint updates.',
      contribution:
        'Exploring streamlined mobile request flows and operator coordination checkpoints.',
      outcome:
        'Structures stressful roadside recovery requests into explicit dispatch milestones rather than unverified wait estimates.',
      decisions: [
        'Keep the emergency request flow minimal under stressful conditions.',
        'Surface discrete dispatch checkpoints instead of vague wait times.',
      ],
      systemSummary: 'Early-stage mobility prototype under exploration.',
      systemPoints: ['Motorist request intake', 'Operator dispatch status tracking'],
      truthAndBoundaries: 'Exploratory build in progress; prototype captures and brief pending.',
      nextIteration: 'Complete clickable dispatch prototype.',
      stack: ['TypeScript', 'React', 'Next.js', 'Supabase'],
    },
  },
];

export const CAPABILITIES: CapabilityPillar[] = [
  {
    index: '01.',
    kicker: 'Product Engineering',
    title: 'Ship cohesive systems, not disconnected screens.',
    summary:
      'I take ambiguous business requirements from scoping and domain modeling through typed TypeScript/React interfaces, state management, and production Vercel/cloud releases.',
    bullets: [
      'Accessible React / TypeScript / Next.js interfaces with responsive PWA discipline',
      'Multi-role portals, onboarding funnels, interactive calculators & billing workflows',
      'End-to-end ownership from technical specs through PR reviews and release hygiene',
    ],
    ctaLabel: 'Inspect shipped systems',
    ctaRoute: '/work',
  },
  {
    index: '02.',
    kicker: 'AI Systems with Boundaries',
    title: 'Put models where they create verifiable leverage.',
    summary:
      'I separate deterministic business rules and statistical calculations from LLM synthesis—keeping latency, error handling, human sign-off, and inspectable data boundaries explicit.',
    bullets: [
      'OpenAI, Gemini & n8n workflow integrations with explicit validation guardrails',
      'Browser Web Workers for non-blocking parsing and deterministic scoring',
      'Research grounding in Deep Learning (TensorFlow CNN Chest X-Ray classification)',
    ],
    ctaLabel: 'See engineering boundary',
    ctaRoute: '/engineering',
  },
  {
    index: '03.',
    kicker: 'Full-Stack & Data Reliability',
    title: 'Engineer backends built for real operating conditions.',
    summary:
      'Production fluency across TypeScript, Node, PHP/Laravel, Python, and relational SQL databases—designed for data integrity, payment rails, testing, and team maintainability.',
    bullets: [
      'REST APIs, relational schemas (PostgreSQL, MySQL, Supabase, SQLite) & Redis',
      'Automated testing discipline, Docker, CI/CD, Linux & Paynow payment integrations',
      'Technical leadership mentoring junior engineers and raising code review standards',
    ],
    ctaLabel: 'Launch Analytico Lab',
    ctaRoute: '/lab/analytico',
  },
];

export const TOOLKIT: ToolkitGroup[] = [
  {
    index: '01.',
    title: 'Product Interfaces',
    principle: 'Typed component architecture, fast build pipelines, and resilient cross-device UI.',
    tools: [
      { name: 'TypeScript', icon: '/tech-icons/typescript.svg' },
      { name: 'React', icon: '/tech-icons/react.svg' },
      { name: 'Next.js', icon: '/tech-icons/nextjs.svg' },
      { name: 'Tailwind CSS', icon: '/tech-icons/tailwindcss.svg' },
      { name: 'Vite', icon: '/tech-icons/vite.svg' },
    ],
  },
  {
    index: '02.',
    title: 'Systems & Storage',
    principle: 'Predictable service boundaries, transactional integrity, and durable SQL storage.',
    tools: [
      { name: 'PHP', icon: '/tech-icons/php.svg' },
      { name: 'Laravel', icon: '/tech-icons/laravel.svg' },
      { name: 'MySQL', icon: '/tech-icons/mysql.svg' },
      { name: 'PostgreSQL', icon: '/tech-icons/postgresql.svg' },
      { name: 'Supabase', icon: '/tech-icons/supabase.svg' },
    ],
  },
  {
    index: '03.',
    title: 'Data & Delivery',
    principle: 'Inspectable visualization, caching, structured search, and reliable release workflows.',
    tools: [
      { name: 'D3.js', icon: '/tech-icons/d3.svg' },
      { name: 'Redis', icon: '/tech-icons/redis.svg' },
      { name: 'Elasticsearch', icon: '/tech-icons/elasticsearch.svg' },
      { name: 'Git', icon: '/tech-icons/git.svg' },
    ],
  },
];

export interface TechProofDetail {
  name: string;
  group: string;
  experience: string;
  usedIn: string[];
  projectSlug?: string;
}

export const TECH_PROOF_MAP: Record<string, TechProofDetail> = {
  TypeScript: {
    name: 'TypeScript',
    group: 'Product Interfaces',
    experience:
      'Primary language across all 10 live web platforms, typed CSV Web Worker contracts, approval state machines, and strict API boundary models.',
    usedIn: ['Analytico 2.0', 'CoverPulse', 'Quotivo', 'Outstanding'],
    projectSlug: 'analytico-ai',
  },
  React: {
    name: 'React',
    group: 'Product Interfaces',
    experience:
      'Powers multi-portal SaaS apps, marketplaces, clinical scheduling tools, and interactive client dashboards with accessible keyboard navigation.',
    usedIn: ['CoverPulse', 'Lolwapa', 'Remindwell', 'MARIKETI'],
    projectSlug: 'coverpulse',
  },
  'Next.js': {
    name: 'Next.js',
    group: 'Product Interfaces',
    experience:
      'Production full-stack React framework for SEO-critical marketplaces, corporate client sites, and structured SaaS routing.',
    usedIn: ['Quotivo', 'Mist Corporate Services', 'Killzone AI'],
    projectSlug: 'quotivo',
  },
  'Tailwind CSS': {
    name: 'Tailwind CSS',
    group: 'Product Interfaces',
    experience:
      'Consistent design tokens, dual-theme light/dark contrast pairs, and mobile-to-desktop layouts across client and SaaS deployments.',
    usedIn: ['Outstanding', 'Multivate Construction', 'PetNest Zimbabwe'],
    projectSlug: 'outstanding-firms',
  },
  Vite: {
    name: 'Vite',
    group: 'Product Interfaces',
    experience:
      'Rapid local iteration and zero-bloat production bundling for client portals, Web Worker sandboxes, and edge deployments on Vercel.',
    usedIn: ['Outstanding', 'Analytico Lab', 'LifeOS'],
    projectSlug: 'outstanding-firms',
  },
  PHP: {
    name: 'PHP',
    group: 'Systems & Storage',
    experience:
      'Production backend services, business logic enforcement, and Paynow payment integrations across commercial web applications.',
    usedIn: ['Sichel Technologies', 'Webspect Client Systems', 'FarmCare Zim'],
    projectSlug: 'farmcare-zim',
  },
  Laravel: {
    name: 'Laravel',
    group: 'Systems & Storage',
    experience:
      'Structured MVC/API architecture, schema migrations, role-based access control, and automated testing for operational software.',
    usedIn: ['Sichel Technologies', 'Hotel Management', 'FarmCare Zim'],
    projectSlug: 'hotel-management',
  },
  MySQL: {
    name: 'MySQL',
    group: 'Systems & Storage',
    experience:
      'Relational schema design, query indexing, and transactional consistency for client operations and business applications.',
    usedIn: ['Sichel Technologies', 'Webspect AI & Dev', 'Hotel Management'],
    projectSlug: 'hotel-management',
  },
  PostgreSQL: {
    name: 'PostgreSQL',
    group: 'Systems & Storage',
    experience:
      'Strict relational modeling, reporting queries, and durable persistence for SaaS operations and AI workflow platforms.',
    usedIn: ['Relay AI', 'SaaS Backends'],
    projectSlug: 'relay-ai',
  },
  Supabase: {
    name: 'Supabase',
    group: 'Systems & Storage',
    experience:
      'Postgres-backed authentication, row-level security policies, and rapid real-time operational state prototyping.',
    usedIn: ['TowMate', 'Marketplace & SaaS Prototypes'],
    projectSlug: 'towmate',
  },
  'D3.js': {
    name: 'D3.js',
    group: 'Data & Delivery',
    experience:
      'Precision scale calculations, trend geometry, and custom SVG visual encoding for inspectable BI and data interfaces.',
    usedIn: ['Analytico 2.0', 'Data Visualization Prototypes'],
    projectSlug: 'analytico-ai',
  },
  Redis: {
    name: 'Redis',
    group: 'Data & Delivery',
    experience:
      'Response caching, rate-limiting guardrails, and background queue coordination under production traffic.',
    usedIn: ['Sichel Technologies', 'Backend Services'],
  },
  Elasticsearch: {
    name: 'Elasticsearch',
    group: 'Data & Delivery',
    experience:
      'Structured full-text search and fast filtering across large operational and marketplace records.',
    usedIn: ['Operational Search Systems'],
  },
  Git: {
    name: 'Git',
    group: 'Data & Delivery',
    experience:
      'Pull-request code review, release branching, CI/CD checks, and mentoring junior developers on clean commit discipline.',
    usedIn: ['Sichel Technologies', 'All Repositories'],
  },
};

export const FULL_SKILLS_MATRIX = [
  {
    category: 'Frontend',
    items: 'TypeScript · JavaScript · React · Next.js · HTML · CSS · Tailwind CSS · Responsive PWA Design',
  },
  {
    category: 'Backend',
    items: 'PHP · Laravel · Python · REST APIs · Paynow Payment Integrations · Authentication & RBAC',
  },
  {
    category: 'Data',
    items: 'PostgreSQL · MySQL · Supabase · SQLite · Redis · Elasticsearch · D3.js · Web Worker CSV Processing',
  },
  {
    category: 'AI & Automation',
    items: 'OpenAI & Gemini APIs · n8n Workflow Automation · TensorFlow (CNN Imaging) · Deterministic Boundaries',
  },
  {
    category: 'Delivery',
    items: 'Git · Pull-Request Code Review · Docker · CI/CD · Linux · Automated Testing · Vercel Deployments',
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    index: '01',
    period: 'Jul 2024 — Present',
    stage: 'Engineering Leadership',
    role: 'Lead Software Engineer',
    organization: 'Sichel Technologies',
    locationOrScope: 'Role context only · internal work is private',
    headline: 'Owning delivery with a team.',
    summary:
      'As Lead Software Engineer, I architect and deliver software for live business operations—driving technical decisions, reviewing code across the stack, and mentoring engineers.',
    highlights: [
      'Lead engineering delivery for business applications from requirements and system design through implementation and release.',
      'Build and review frontend, backend, and SQL database features while improving testing coverage and deployment consistency.',
      'Mentor two junior developers through structured PR feedback and engineering standards.',
    ],
  },
  {
    index: '02',
    period: 'Jul 2022 — Present',
    stage: 'Independent Practice',
    role: 'Web Developer & Founder',
    organization: 'Webspect AI & Dev',
    locationOrScope: 'Formerly Webspect IT Solutions',
    headline: 'Shipping full-stack products from zero to live.',
    summary:
      'Through Webspect AI & Dev, I partner with businesses and ship independent SaaS, marketplace, and applied-AI products end-to-end.',
    highlights: [
      'Architected and deployed production SaaS platforms and portals including CoverPulse, Quotivo, Outstanding, Lolwapa, Remindwell, MARIKETI, and PetNest Zimbabwe.',
      'Develop full-stack features across TypeScript, React, Next.js, PHP, Laravel, and relational SQL databases.',
      'Delivered live client platforms including Mist Corporate Services (mist.co.zw) and Multivate Construction.',
    ],
  },
  {
    index: '03',
    period: 'Aug 2022 — Dec 2023',
    stage: 'Industry Internship',
    role: 'Web Development Intern',
    organization: 'Chigs Technologies',
    locationOrScope: 'Production web & payment integration',
    headline: 'Shipping client features and payment rails.',
    summary:
      'Built commercial application features, payment integrations, and responsive frontends in active client engagements.',
    highlights: [
      'Developed and maintained production web and application features across active client accounts.',
      'Integrated Paynow payment flows and improved responsive mobile/desktop interfaces.',
    ],
  },
  {
    index: '04',
    period: 'Feb 2022 — Aug 2022',
    stage: 'Systems & Design Support',
    role: 'Creative Designer & IT Support Specialist',
    organization: 'Finmas Business Consultancy',
    locationOrScope: 'Zimbabwe',
    headline: 'Bridging visual clarity and operational IT.',
    summary:
      'Combined visual communication with frontline technical troubleshooting and internal process documentation.',
    highlights: [
      'Produced client marketing materials and structured visual collateral.',
      'Resolved hardware/network faults and documented repeatable IT procedures.',
    ],
  },
];

export const ENGINEERING_DATA_PATH: EngineeringLayer[] = [
  {
    index: '01',
    tier: 'Input',
    component: 'CSV file (Sample or local selection)',
    detail: 'Validates file format and enforces the 5 MB browser memory cap before parsing.',
    rule: '5 MB file cap',
  },
  {
    index: '02',
    tier: 'Boundary',
    component: 'Web Worker (Off main thread)',
    detail: 'Parses and validates rows in an isolated worker thread up to 20,000 rows.',
    rule: '20,000 row cap',
  },
  {
    index: '03',
    tier: 'Result',
    component: 'Typed deterministic analysis',
    detail: 'Computes first-to-last trend delta and flags values beyond ±2σ from mean.',
    rule: 'No AI API call',
  },
  {
    index: '04',
    tier: 'Interface',
    component: 'Chart + Inspectable rows',
    detail: 'Samples chart marks above 200 points while keeping raw table rows inspectable beside rules.',
    rule: '200-pt chart cap',
  },
];

export const FIELD_NOTES: FieldNote[] = [
  {
    id: 'explanation-with-chart',
    index: '01',
    category: 'Data Product / Analytico',
    year: '2026',
    readTime: '3 min read',
    title: 'An explanation should travel with the chart.',
    summary:
      'Analytico pairs deterministic statistical checks with raw table inspection so every visual finding can be verified directly.',
    actionLabel: 'Try Analytico Lab',
    actionRoute: '/lab/analytico',
    sections: [
      {
        heading: 'Visible rules build trust faster than opaque summaries',
        body: 'A trend from first to last value and a two-standard-deviation outlier check are intentionally simple. The important design choice is that each finding sits directly beside the raw table rows so any reader can verify or challenge the conclusion.',
      },
      {
        heading: 'No overclaimed inference',
        body: 'Deterministic calculations highlight movement and variance clearly before any higher-level AI agent synthesis touches the dataset.',
      },
    ],
  },
  {
    id: 'local-privacy-boundary',
    index: '02',
    category: 'System Boundary / Privacy',
    year: '2026',
    readTime: '4 min read',
    title: 'A local demo should say where the file goes.',
    summary:
      'The public Analytico sandbox parses CSV in a browser Web Worker with a 5 MB input limit and 20,000-row cap.',
    actionLabel: 'Read the engineering architecture',
    actionRoute: '/engineering',
    sections: [
      {
        heading: 'Trust boundary built into the UX',
        body: 'The embedded Analytico sandbox has no upload endpoint and makes no external model call. Every byte stays on the visitor’s device—and stating that boundary plainly is part of reliable software engineering.',
      },
      {
        heading: 'Explicit rejection on bad input',
        body: 'If a file exceeds 5 MB, crosses 20,000 rows, or lacks numeric columns, the worker returns a clear error instead of quietly falling back to sample data.',
      },
    ],
  },
  {
    id: 'fallback-product-decision',
    index: '03',
    category: 'Delivery / Compatibility',
    year: '2026',
    readTime: '3 min read',
    title: 'A fallback is a real product decision.',
    summary:
      'Designing resilient interfaces, fast initial payloads, and explicit failure states ensures real users never hit broken screens.',
    actionLabel: 'Explore shipped systems',
    actionRoute: '/work',
    sections: [
      {
        heading: 'Designing for real-world devices and networks',
        body: 'Not every user or hiring manager reviews a product on fiber internet and a flagship laptop. Keeping core workflows, previews, and contact paths resilient across constrained devices is foundational engineering.',
      },
      {
        heading: 'Progressive enhancement',
        body: 'Core content renders immediately, while live interactive previews and Web Worker sandboxes hydrate progressively with styled fallbacks.',
      },
    ],
  },
];
