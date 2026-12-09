export type ProjectStage = 'All' | 'Live' | 'Complete' | 'In progress' | 'Preview';

export type ProjectCategory =
  | 'Personal Product'
  | 'Client Engagement'
  | 'Collaborative Work'
  | 'Experimental Build';

export interface ProjectTechnology {
  name: string;
  role: string;
}

export interface ProjectCaseStudy {
  documented: boolean;
  priorityFive?: boolean;
  publicEvidenceLabel: string;
  roleSummary: string;
  statusNote: string;
  problem: string;
  context: string;
  contribution: string;
  architectureSummary: string;
  outcome: string;
  technicalChallenge: string;
  decisions: string[];
  technologies: ProjectTechnology[];
  systemSummary: string;
  systemPoints: string[];
  truthAndBoundaries: string;
  sourceStatus: string;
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
  category: ProjectCategory;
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

export interface EngineeringDomainCapability {
  index: string;
  domain: string;
  headline: string;
  summary: string;
  stack: string[];
  proofReference: string;
  route: string;
}

export interface CollaborativeTrack {
  index: string;
  organization: string;
  role: string;
  period: string;
  scope: string;
  confidentialityNote: string;
  architectureOwnership: string[];
  stack: string[];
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
  fullTitle: 'Full-Stack Software Engineer | Applied AI & Automation',
  availability: 'Open to Remote Software Engineering Roles · Interviewing for 2026–2027',
  location: 'Zimbabwe · Available for remote opportunities',
  timezone: 'UTC+2 (CAT) · Full UK/EU overlap & US East morning overlap',
  heroHeadline: 'Full-Stack Software Engineer',
  heroHeadlineAccent: 'Applied AI & Automation.',
  heroLead:
    'Lead Software Engineer at Sichel Technologies and founder at Webspect AI & Dev. I build typed TypeScript/React applications, PHP/Laravel and PostgreSQL backends, and deterministic AI workflows—with 10 live systems deployed.',
  email: 'bright@webspectit.com',
  hiringMailto:
    'mailto:bright@webspectit.com?subject=Software%20Engineering%20Interview%20%E2%80%94%20Bright%20Cheteni',
  founderWhatsappUrl:
    'https://wa.me/263787679376?text=Hi%20Bright%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20product.',
  whatsappNumber: '+263 78 767 9376',
  whatsappUrl:
    'https://wa.me/263787679376?text=Hi%20Bright%2C%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect%20about%20a%20Software%20Engineering%20role.',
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
      'Convolutional Neural Network (CNN) classification prototype engineered in Python and TensorFlow, served through a Flask web interface for clinician-in-the-loop review.',
  },
};

export const HIRING_SNAPSHOT = [
  {
    index: '01',
    label: 'Leadership & Ownership',
    value: 'Lead Software Engineer',
    detail: 'Sichel Technologies · Owns specs, architecture, PR reviews & mentoring 2 juniors',
  },
  {
    index: '02',
    label: 'Live Deployments',
    value: '10 Public Systems',
    detail: 'SaaS, FinOps, marketplaces & portals live on Vercel + mist.co.zw',
  },
  {
    index: '03',
    label: 'CS & AI Dissertation',
    value: 'BSc CS · NUST (2020–2024)',
    detail: 'Deep Learning Pneumonia Detection in Chest X-Rays (TensorFlow + Flask)',
  },
  {
    index: '04',
    label: 'Inspectable Runtime',
    value: 'Web Worker CSV Engine',
    detail: 'Parses 20,000 rows off-thread locally with zero server uploads in Product Lab',
  },
];

export const ENGINEERING_CAPABILITIES_6: EngineeringDomainCapability[] = [
  {
    index: '01',
    domain: 'Frontend',
    headline: 'Typed, accessible interfaces built for complex state',
    summary:
      'Production React, TypeScript, and Next.js applications engineered for responsiveness, WCAG AA keyboard navigation, low CLS, and off-main-thread Web Worker compute.',
    stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Vite', 'D3.js', 'Web Workers'],
    proofReference: 'Analytico 2.0, Quotivo & CoverPulse UI systems',
    route: '/lab/analytico',
  },
  {
    index: '02',
    domain: 'Backend',
    headline: 'Service boundaries, auth, RBAC & payment rails',
    summary:
      'REST API design, role-based access control, state-machine enforcement, and commercial payment integrations across PHP/Laravel, Python/Flask, and Node/TypeScript.',
    stack: ['PHP', 'Laravel', 'Python', 'Flask', 'REST APIs', 'RBAC', 'Paynow Rails'],
    proofReference: 'Sichel Technologies & Chigs commercial backends',
    route: '/about',
  },
  {
    index: '03',
    domain: 'Databases',
    headline: 'Relational integrity, caching & structured search',
    summary:
      'Normalized SQL schema modeling, migration hygiene, query indexing, Redis caching layers, and Elasticsearch indexing designed for predictable operational workloads.',
    stack: ['PostgreSQL', 'MySQL', 'Supabase', 'SQLite', 'Redis', 'Elasticsearch'],
    proofReference: 'Multi-tenant operational data & search stores',
    route: '/capabilities#stack',
  },
  {
    index: '04',
    domain: 'AI Systems',
    headline: 'Bounded LLM synthesis paired with deterministic math',
    summary:
      'Separating statistical computation and business validation from generative AI synthesis so metrics, classifications, and outputs remain verifiable and auditable.',
    stack: ['OpenAI API', 'Gemini API', 'TensorFlow (CNN)', 'Schema Validation'],
    proofReference: 'Analytico 2.0 & NUST Chest X-Ray CNN dissertation',
    route: '/engineering',
  },
  {
    index: '05',
    domain: 'Agentic Workflows',
    headline: 'Deterministic gates & human-in-the-loop orchestration',
    summary:
      'Coordinating multi-step automation via n8n workflows and specialized task agents with pre-dispatch eligibility checks and explicit human approval checkpoints.',
    stack: ['n8n Automation', 'Multi-Agent Tasks', 'Approval State Machines', 'Pre-Filters'],
    proofReference: 'CoverPulse shift eligibility & Quotivo revision locking',
    route: '/work/coverpulse',
  },
  {
    index: '06',
    domain: 'Deployment',
    headline: 'Release discipline, code review & reliability engineering',
    summary:
      'Shipping edge/SPA builds on Vercel, containerizing services with Docker, maintaining Linux environments, enforcing CI/CD checks, and mentoring via PR reviews.',
    stack: ['Vercel', 'Docker', 'Linux', 'Git PR Reviews', 'CI/CD', 'Automated Testing'],
    proofReference: '10 live public deployments + team release workflows',
    route: '/work',
  },
];

export const COLLABORATIVE_TRACKS: CollaborativeTrack[] = [
  {
    index: '01',
    organization: 'Sichel Technologies',
    role: 'Lead Software Engineer',
    period: 'Jul 2024 — Present',
    scope: 'Cross-functional internal business software delivery & team leadership (NDA protected)',
    confidentialityNote:
      'Source repositories and business domain metrics remain private under employer confidentiality.',
    architectureOwnership: [
      'Own technical specification reviews, SQL relational schema planning, and full-stack implementation across TypeScript/React and PHP/Laravel services.',
      'Conduct structured pull-request code reviews focused on authorization boundaries, edge-case error handling, and query performance.',
      'Mentor two junior developers on branching discipline, automated testing practices, and maintainable component boundaries.',
    ],
    stack: ['TypeScript', 'React', 'PHP', 'Laravel', 'MySQL', 'Redis', 'Git CI/CD'],
  },
  {
    index: '02',
    organization: 'Chigs Technologies',
    role: 'Web Development Intern (Team Engineering)',
    period: 'Aug 2022 — Dec 2023',
    scope: 'Collaborative commercial web features and Zimbabwe payment rail integration',
    confidentialityNote:
      'Client account repositories remain proprietary to Chigs Technologies.',
    architectureOwnership: [
      'Collaborated with senior engineers to build, debug, and ship production web application modules across active client accounts.',
      'Integrated Paynow electronic payment verification workflows and improved mobile-to-desktop layout responsiveness.',
    ],
    stack: ['JavaScript', 'PHP', 'Paynow APIs', 'HTML/CSS', 'SQL'],
  },
  {
    index: '03',
    organization: 'National University of Science and Technology (NUST)',
    role: 'BSc Computer Science Honours Researcher',
    period: '2020 — 2024',
    scope: 'Academic Research Prototype: Deep Learning for Pneumonia Detection in Chest X-Rays',
    confidentialityNote:
      'Academic dissertation artifact documented on Public CV and Engineering page.',
    architectureOwnership: [
      'Trained and evaluated a Convolutional Neural Network (CNN) classifier using Python and TensorFlow on radiographic chest X-ray datasets.',
      'Wrapped inference inside a Flask demonstration interface displaying confidence scores alongside visual review context rather than black-box verdicts.',
    ],
    stack: ['Python', 'TensorFlow', 'CNN Classification', 'Flask'],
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
    category: 'Personal Product',
    stage: 'Live',
    year: '2026',
    tagline: 'AI-native business intelligence & inspectable local data engine.',
    summary:
      'Executive BI platform deploying 20 specialized analytics agents for forecasting and insight synthesis, paired with an inspectable zero-upload browser Web Worker CSV lab.',
    caseStudy: {
      documented: true,
      priorityFive: true,
      publicEvidenceLabel: 'Live platform (analytico-20.vercel.app) + Browser Worker Lab',
      roleSummary:
        'Sole product architect: data boundary design, Web Worker engine, and full-stack UI.',
      statusNote: 'Live on Vercel + interactive Web Worker CSV sandbox in Product Lab',
      problem:
        'Business operators either wrestle with slow, opaque BI tooling or paste sensitive spreadsheets into generic chat wrappers that hallucinate KPI deltas without showing verifiable source rows.',
      context:
        'Built for decision-makers and analysts who need instant movement/outlier inspection across revenue and cohort CSVs without exposing raw financial records to unverified third-party prompts.',
      contribution:
        'Architected both the executive BI product experience (analytico-20.vercel.app) and the deterministic client-side Web Worker engine embedded inside this portfolio Lab—isolating statistical math cleanly from agent synthesis.',
      architectureSummary:
        'Split execution pipeline: private local CSV parsing, numeric inference, and ±2σ statistical detection run inside a dedicated browser Web Worker (5 MB / 20,000-row cap) with SVG chart downsampling above 200 marks, decoupled from server-side executive BI agent synthesis.',
      outcome:
        'Parses up to 5 MB / 20,000 CSV rows off React’s main thread locally with zero server uploads, while bounding SVG chart marks at 200 sampled points and exposing raw rows directly beside computed rules.',
      technicalChallenge:
        'Client-side CSV parsing and DOM SVG rendering above a few thousand rows lock React’s main thread during typing or scrolling, while delegating raw arithmetic to LLMs produces subtle rounding errors. I moved tokenization, quoted-comma RFC handling, numeric inference, and ±2σ mean/deviation checks into an isolated Web Worker thread and bounded chart geometry cleanly.',
      decisions: [
        'Separate deterministic statistical math (first-to-last deltas, means, ±2σ outliers) from LLM interpretation.',
        'Isolate heavy CSV parsing and numeric inference off the main UI thread inside a typed Web Worker.',
        'Keep every underlying source row searchable and inspectable right alongside computed findings.',
      ],
      technologies: [
        { name: 'TypeScript', role: 'Strict worker message contracts, CSV parser typing, and state models' },
        { name: 'React & Vite', role: 'Responsive analytics workbench and zero-latency preset switching' },
        { name: 'Web Workers', role: 'Non-blocking background parsing capped at 5 MB and 20,000 rows' },
        { name: 'SVG / D3 Scales', role: 'Deterministic 200-point sampled trend chart with outlier markers' },
        { name: 'Applied AI Agents', role: 'Role-specialized narrative synthesis separated from numeric truth' },
      ],
      systemSummary:
        'Pairs executive dashboard generation and forecasting workflows on Analytico 2.0 with a strictly bounded browser-local Web Worker sandbox in the Product Lab.',
      systemPoints: [
        'Multi-agent AI analytics workflows and executive KPI forecasting',
        'Off-main-thread Web Worker CSV parser with explicit 5 MB / 20,000-row rejection guardrails',
        'Visible trend formulas, ±2σ anomaly detection, and inline row verification',
      ],
      truthAndBoundaries:
        'Live deployment inspectable at analytico-20.vercel.app; the embedded Product Lab executes 100% locally in your browser with zero upload endpoint or external AI API call.',
      sourceStatus:
        'Working Web Worker engine & interactive UI run directly in this portfolio under /lab/analytico; full commercial repository stays private.',
      nextIteration:
        'Add read-only PostgreSQL connector schemas with row-level permission scoping.',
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
    category: 'Personal Product',
    stage: 'Live',
    year: '2026',
    tagline: 'Deterministic shift eligibility and automated care coverage.',
    summary:
      'Workforce shift coverage platform for aged-care, senior-living, disability-support, and home-care coordinators—gating automated shift outreach behind strict qualification rules across AU, US, UK, and CA.',
    caseStudy: {
      documented: true,
      priorityFive: true,
      publicEvidenceLabel: 'Live deployment (coverpulse-blush.vercel.app)',
      roleSummary: 'Product architecture, deterministic eligibility rule modeling, and full frontend build.',
      statusNote: 'Live product deployment on Vercel',
      problem:
        'When care staff call out at short notice, roster coordinators lose hours manually texting unqualified staff pools from spreadsheets, creating shift-fill delays and regulatory compliance risks.',
      context:
        'Designed around regulated care delivery across Australia, the United States, the United Kingdom, and Canada where credential expiry, fatigue limits, and role scope vary per facility.',
      contribution:
        'Designed and implemented the deterministic eligibility pre-filter model, automated multi-channel offer orchestration UI, and operational coverage-gap visibility.',
      architectureSummary:
        'Two-stage shift orchestration architecture: open-shift requests pass through a deterministic qualification & conflict gate (credentials, availability, jurisdiction rules) before entering automated multi-channel offer dispatch and coordinator escalation queues.',
      outcome:
        'Replaces ad-hoc broadcast texting with an inspectable qualification gate so automated shift offers only reach compliant, available care workers across AU, US, UK, and CA contexts.',
      technicalChallenge:
        'Sending open-shift blasts to an entire workforce causes alert fatigue and compliance breaches if an uncertified or double-booked worker accepts first. I modeled eligibility verification as a strict pre-dispatch gate decoupled from outreach mechanics so coordinators inspect exact exclusion reasons before offers trigger.',
      decisions: [
        'Enforce deterministic credential and availability rules before triggering automated shift offers.',
        'Consolidate open shifts, pending worker responses, and confirmed cover into one operational view.',
        'Scope compliance semantics cleanly across aged-care, senior-living, disability, and home-care verticals.',
      ],
      technologies: [
        { name: 'TypeScript', role: 'Typed shift states, credential rule predicates, and multi-region enum constraints' },
        { name: 'React & Next.js', role: 'Coordinator operations interface, fast route transitions, and responsive layouts' },
        { name: 'Workflow Engine', role: 'Deterministic pre-filter gating prior to multi-channel offer dispatch' },
        { name: 'Tailwind CSS', role: 'High-clarity operational status hierarchy without visual clutter' },
      ],
      systemSummary:
        'Structured around deterministic staff eligibility rules, automated outreach workflows, and real-time roster coverage visibility.',
      systemPoints: [
        'Deterministic qualification and availability filtering before outreach',
        'Automated multi-channel shift offer dispatch workflow',
        'Roster fill-rate and coverage gap operational analytics',
      ],
      truthAndBoundaries:
        'Deployed live on Vercel as a functional product platform; live facility EHR integrations and external SMS carrier billing keys remain outside public preview scope.',
      sourceStatus:
        'Live interactive deployment inspectable via coverpulse-blush.vercel.app; application source repository is private.',
      nextIteration:
        'Integrate live payroll award interpretation and two-way SMS/WhatsApp escalation webhooks.',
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
    category: 'Personal Product',
    stage: 'Live',
    year: '2026',
    tagline: 'Commercial quoting, smart invoicing & revision-locked approvals.',
    summary:
      'End-to-end commercial billing platform generating AI-assisted quotations and smart invoices with immutable revision locking on approval, automated sign-off alerts, and WhatsApp/portal sharing.',
    caseStudy: {
      documented: true,
      priorityFive: true,
      publicEvidenceLabel: 'Live deployment (quotivoking.vercel.app)',
      roleSummary: 'End-to-end product architecture, state-machine modeling, and full-stack frontend engineering.',
      statusNote: 'Live product deployment on Vercel',
      problem:
        'Agencies and B2B service teams lose margin and trust when commercial quotes exist as editable PDFs—clients approve outdated versions over WhatsApp while subsequent invoices drift from signed scope.',
      context:
        'Engineered for fast-moving commercial teams quoting custom services across email, LinkedIn, and WhatsApp where auditability and zero-friction client sign-off directly govern cash flow.',
      contribution:
        'Designed the commercial state machine separating mutable quote drafts from immutable approved revisions, AI-assisted line-item drafting, and one-click invoice conversion.',
      architectureSummary:
        'State-locked commercial pipeline: AI-assisted draft authoring feeds structured line items; sending creates a versioned client portal payload; client approval freezes an immutable revision snapshot that generates matching smart invoice records and dispatch notifications.',
      outcome:
        'Eliminates post-approval scope drift by freezing signed quote revisions and generating matching invoices and multi-channel client links from one authoritative state record.',
      technicalChallenge:
        'Typical quoting tools mutate a single document record in place, allowing sellers to edit line items after sending a link and causing disputes over what clients actually signed. Separating draft buffers from immutable signed revision snapshots guarantees every invoice reconciles line-for-line against approved terms.',
      decisions: [
        'Lock quote revisions immutably upon client sign-off so invoiced totals always match signed scope.',
        'Combine auto-emailed approval confirmations with instant WhatsApp, LinkedIn, and client portal share links.',
        'Convert approved commercial quotations directly into smart invoices without manual re-entry.',
      ],
      technologies: [
        { name: 'TypeScript', role: 'Strict union state transitions (Draft → Sent → Locked/Approved → Invoiced)' },
        { name: 'React & Next.js', role: 'Interactive line-item editor, client portal views, and routing' },
        { name: 'AI Drafting Assist', role: 'Optional scope-to-line-item structuring with manual price validation' },
        { name: 'Tailwind CSS', role: 'Print-grade document layout across mobile and desktop screens' },
      ],
      systemSummary:
        'Connects structured commercial line items, revision state locking, client approval portals, and multi-channel distribution.',
      systemPoints: [
        'AI-assisted commercial quotation & smart invoice builder',
        'Revision-locked approval integrity and version audit trail',
        'One-click WhatsApp, LinkedIn, email sign-off, and client portal links',
      ],
      truthAndBoundaries:
        'Live interactive web application on Vercel; production outbound SMTP triggers and live merchant settlement require tenant credentials.',
      sourceStatus:
        'Live platform inspectable via quotivoking.vercel.app; codebase walkthrough available during technical interviews.',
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
    category: 'Personal Product',
    stage: 'Live',
    year: '2026',
    tagline: 'Client document collection without messy email threads.',
    summary:
      'Dual-surface client document operations workspace pairing an internal firm checklist tracker with a zero-login public client upload portal built for accounting and compliance teams.',
    caseStudy: {
      documented: true,
      priorityFive: true,
      publicEvidenceLabel: 'Live deployment (outstanding-firms.vercel.app)',
      roleSummary: 'Workflow architecture, dual-portal UX boundary, and frontend engineering.',
      statusNote: 'Live product deployment on Vercel',
      problem:
        'Accounting, tax, and advisory firms waste billable hours chasing missing IDs, bank statements, and compliance filings across scattered email chains while clients lose track of outstanding files.',
      context:
        'Tailored for client-facing advisory teams whose non-technical clients routinely abandon traditional client portals when forced through multi-step account registration just to upload two PDFs.',
      contribution:
        'Architected a dual-surface permission and UX split—internal exception-first tracking for firm staff paired with a scoped, zero-login upload checklist for clients.',
      architectureSummary:
        'Isolated dual-surface architecture: internal firm dashboard manages typed request checklists and status transitions (Pending → Uploaded → Verified) while scoped public upload tokens expose strictly the requested checklist slots without leaking tenant files.',
      outcome:
        'Replaces ambiguous email follow-ups with structured item-by-item document checklists so advisors inspect missing compliance artifacts immediately while clients upload without portal passwords.',
      technicalChallenge:
        'Forcing external clients to create portal passwords slashes document completion rates, yet open upload links risk cross-client data leaks. Scoping the public surface strictly to checklist-item upload slots while isolating internal advisor queues preserves both security boundaries and low submission friction.',
      decisions: [
        'Remove client login friction on the scoped upload portal while keeping item-level status explicit.',
        'Give advisors an exception-first queue highlighting missing vs. submitted documents immediately.',
        'Model every compliance request as a typed checklist item rather than unstructured email attachments.',
      ],
      technologies: [
        { name: 'TypeScript', role: 'Typed request checklists, file-slot status enums, and validation guards' },
        { name: 'React & Vite', role: 'Fast dual-view dashboard and lightweight public client upload portal' },
        { name: 'Portal Boundary UX', role: 'Zero-friction public submission separated from internal firm state' },
        { name: 'Tailwind CSS', role: 'Clean tabular checklists optimized for mobile upload completion' },
      ],
      systemSummary:
        'Combines an internal firm request-tracking workspace with a dedicated public client upload experience.',
      systemPoints: [
        'Firm document-request checklist and completion tracking',
        'Public client upload portal with explicit item-level status',
        'Clear operational separation between firm staff and client upload views',
      ],
      truthAndBoundaries:
        'Live deployment inspectable on Vercel; live enterprise firm tenants attach isolated encrypted object storage buckets.',
      sourceStatus:
        'Live deployment accessible at outstanding-firms.vercel.app; source walkthrough available on request.',
      nextIteration:
        'Automate scheduled email/WhatsApp reminder cadences and MIME/virus upload scanning.',
      stack: ['TypeScript', 'React', 'Vite', 'Portal UX', 'Tailwind CSS'],
      liveUrl: 'https://outstanding-firms.vercel.app',
    },
  },
  {
    id: 'mist-corporate',
    slug: 'mist',
    index: '05',
    monogram: 'M/',
    title: 'Mist Corporate Services',
    domain: 'Client Web Platform',
    category: 'Client Engagement',
    stage: 'Live',
    year: '2026',
    tagline: 'Clarity is a business tool.',
    summary:
      'Production corporate website engineered for a registered accounting, licensing, and corporate compliance consultancy at mist.co.zw—turning broad statutory services into scannable client enquiry journeys.',
    image: '/mist-scroll-poster.jpg',
    imageAlt: 'Mist Corporate Services live website screenshot displayed in a Mac mockup',
    caseStudy: {
      documented: true,
      priorityFive: true,
      publicEvidenceLabel: 'Live client website (mist.co.zw) + Mac screenshot',
      roleSummary: 'Client delivery via Webspect AI & Dev: information architecture, responsive UX & web build.',
      statusNote: 'Live client production website at mist.co.zw',
      problem:
        'Corporate founders seeking company registration, tax clearance, or regulatory licensing struggled to compare service scopes and find the right enquiry path across dense advisory copy.',
      context:
        'Real commercial client engagement for Mist Corporate Services in Zimbabwe, serving SMEs and diaspora founders browsing primarily over mobile connections.',
      contribution:
        'Led stakeholder scoping, restructured services around explicit founder questions, designed comparison clarity, and shipped the responsive production site to mist.co.zw.',
      architectureSummary:
        'Intent-routed information architecture: visitor questions map to three clear compliance verticals (Company Registration, Tax & Accounting, Regulatory Licensing), funneling into structured package scopes and direct mobile/desktop consultation touchpoints.',
      outcome:
        'Live in commercial production at mist.co.zw—turning complex corporate compliance packages into clear, mobile-accessible client enquiry journeys.',
      technicalChallenge:
        'Corporate advisory clients typically arrive with a specific urgent problem ("register a PBC", "get ZIMRA tax clearance") rather than knowing internal accounting taxonomy. Re-indexing the site around plain-language founder questions rather than firm org charts made every service scannable within seconds on 375px viewports.',
      decisions: [
        'Organize services and packages around concrete founder questions rather than internal jargon.',
        'Keep direct enquiry paths persistent and unobstructed on both mobile and desktop screens.',
        'Use restrained institutional typography and structured tables suited for compliance buyers.',
      ],
      technologies: [
        { name: 'Information Architecture', role: 'Question-indexed navigation and clear package comparison matrices' },
        { name: 'Responsive Frontend', role: 'Fast-loading mobile-first layouts calibrated for real corporate visitors' },
        { name: 'Production SEO', role: 'Semantic headings, descriptive metadata, and clean route structure' },
      ],
      systemSummary:
        'Responsive production corporate website with structured service, package, and direct consultation journeys.',
      systemPoints: [
        'Question-driven service and package exploration architecture',
        'Responsive navigation across mobile and desktop viewports',
        'Direct enquiry routing for company registration, tax, and licensing',
      ],
      truthAndBoundaries:
        'Live client site running in production at mist.co.zw. Internal client lead counts and CRM telemetry remain private to Mist Corporate Services.',
      sourceStatus:
        'Live public client production site at mist.co.zw; client repository remains private.',
      nextIteration:
        'Publish measurable client conversion metrics subject to stakeholder approval.',
      stack: ['Web Development', 'Responsive Design', 'Information Architecture', 'SEO'],
      liveUrl: 'https://mist.co.zw',
    },
  },
  {
    id: 'lolwapa',
    slug: 'lolwapa-homes',
    index: '06',
    monogram: 'LW',
    title: 'Lolwapa',
    domain: 'PropTech Operations',
    category: 'Personal Product',
    stage: 'Live',
    year: '2026',
    tagline: 'Unified property operations, tenant portals & vendor dispatch.',
    summary:
      'Multi-role property management platform connecting landlord operations dashboards, tenant rent/maintenance portals, and artisan work-order dispatch via DiscHub workflows.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live deployment (lolwapa-homes.vercel.app)',
      roleSummary: 'Multi-role systems modeling and full-stack interface engineering.',
      statusNote: 'Live production preview on Vercel',
      problem:
        'Property managers coordinate leases, rent tracking, tenant repair tickets, and external artisans across disconnected spreadsheets and chat groups, losing accountability on every handoff.',
      context:
        'Built for residential and multi-unit property managers coordinating three distinct user roles (operators, tenants, external maintenance vendors) under varying technical literacy.',
      contribution:
        'Designed and implemented the three-surface role architecture aligning manager oversight, tenant self-service, and DiscHub vendor work-order dispatch under shared state.',
      architectureSummary:
        'Three-surface RBAC UI model sharing one normalized ticket/lease lifecycle: Tenant intake creates structured maintenance states; Operator review approves scope; Vendor dispatch tracks artisan SLA completion.',
      outcome:
        'Consolidates rent visibility, tenant maintenance intake, and vendor work-order dispatch into role-scoped interfaces instead of scattered WhatsApp threads.',
      technicalChallenge:
        'Combining landlord financials, tenant tickets, and contractor jobs in one monolithic screen risks exposing sensitive rent ledgers or overwhelming users. Isolating role-scoped routes with explicit ticket state transitions keeps each participant focused strictly on actionable next steps.',
      decisions: [
        'Isolate role-appropriate views across manager operations, tenant self-service, and vendor dispatch.',
        'Track maintenance tickets from tenant submission through vendor assignment and completion.',
        'Keep rent ledger clarity and lease visibility front and center for operators.',
      ],
      technologies: [
        { name: 'TypeScript', role: 'Strict multi-role permission states and maintenance ticket lifecycles' },
        { name: 'React', role: 'Dedicated manager, tenant, and vendor surfaces sharing UI primitives' },
        { name: 'Tailwind CSS', role: 'Scannable operational tables and mobile-ready tenant reporting forms' },
      ],
      systemSummary:
        'Multi-portal PropTech web application unifying property oversight, tenant requests, and vendor execution.',
      systemPoints: [
        'Property management operations & portfolio status dashboard',
        'Tenant rent overview and structured maintenance ticket portal',
        'Vendor dispatch workspace integrated via DiscHub workflows',
      ],
      truthAndBoundaries:
        'Deployed live on Vercel; live multi-tenant lease records depend on connected organization workspace credentials.',
      sourceStatus:
        'Live deployment inspectable at lolwapa-homes.vercel.app; repository private.',
      nextIteration:
        'Add automated lease-renewal alerts and artisan SLA completion scoring.',
      stack: ['TypeScript', 'React', 'Multi-Role Portals', 'Tailwind CSS'],
      liveUrl: 'https://lolwapa-homes.vercel.app',
    },
  },
  {
    id: 'remindwell',
    slug: 'remindwell',
    index: '07',
    monogram: 'RW',
    title: 'Remindwell',
    domain: 'HealthTech Scheduling',
    category: 'Personal Product',
    stage: 'Live',
    year: '2026',
    tagline: 'Clinical scheduling & reliable patient confirmation.',
    summary:
      'Clinical operations platform unifying online patient booking, daily schedule coordination, and automated appointment confirmation states to reduce costly clinic no-shows.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live deployment (remindwell-app.vercel.app)',
      roleSummary: 'Product engineering, clinical queue UX, and confirmation flow design.',
      statusNote: 'Live production preview on Vercel',
      problem:
        'Outpatient clinics lose practitioner hours daily to missed appointments and manual phone confirmation calls across rigid scheduling calendars.',
      context:
        'Built for small-to-mid-sized outpatient clinics managing busy front-desk intake alongside mobile patient self-booking.',
      contribution:
        'Engineered the front-desk daily confirmation queue and low-friction mobile online booking workflow.',
      architectureSummary:
        'Dual-flow scheduling engine: patient self-booking captures slot availability; front-desk confirmation queue prioritizes unconfirmed upcoming slots and tracks explicit confirmed/rescheduled transitions.',
      outcome:
        'Surfaces unconfirmed patient bookings directly in the daily clinic queue and replaces manual phone dialing with structured digital confirmation.',
      technicalChallenge:
        'Calendar grids bury unconfirmed appointments inside uniform blocks, forcing staff to click slot-by-slot before clinic opens. Extracting confirmation urgency as a first-class queue filter surfaces at-risk bookings before practitioner time is wasted.',
      decisions: [
        'Highlight unconfirmed appointments early in the daily clinic operations queue.',
        'Keep online patient booking minimal and mobile-friendly to prevent form drop-off.',
        'Track explicit confirmation states rather than assuming booked slots will attend.',
      ],
      technologies: [
        { name: 'TypeScript', role: 'Typed appointment slots, confirmation state enums, and validation' },
        { name: 'React', role: 'Front-desk queue interface and mobile patient booking stepper' },
        { name: 'Tailwind CSS', role: 'Clear visual status hierarchy between confirmed and unconfirmed slots' },
      ],
      systemSummary:
        'Combines practitioner daily schedule management, patient self-booking, and automated reminder confirmation states.',
      systemPoints: [
        'Daily clinical schedule operations and confirmation status visibility',
        'Patient-facing online appointment booking flow',
        'Automated reminder & confirmation workflow architecture',
      ],
      truthAndBoundaries:
        'Live web preview on Vercel; patient PHI storage and live clinical SMS dispatch require clinic-scoped deployment setup.',
      sourceStatus:
        'Live preview running at remindwell-app.vercel.app; private repository.',
      nextIteration:
        'Integrate two-way WhatsApp patient rescheduling and waitlist auto-backfill.',
      stack: ['TypeScript', 'React', 'Scheduling State', 'Tailwind CSS'],
      liveUrl: 'https://remindwell-app.vercel.app/',
    },
  },
  {
    id: 'multivate',
    slug: 'multivate-construction',
    index: '08',
    monogram: 'MC',
    title: 'Multivate Construction',
    domain: 'Construction & Cost Tech',
    category: 'Client Engagement',
    stage: 'Live',
    year: '2026',
    tagline: 'Transparent construction cost ranges in 60 seconds.',
    summary:
      'Interactive scope-to-cost estimation tool and digital contractor platform for PRAZ-registered, CIFOZ-affiliated residential, commercial, and civil engineering builds.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live client platform (multivate-construction.vercel.app)',
      roleSummary: 'Client delivery via Webspect AI & Dev: information architecture, interactive cost calculator & frontend build.',
      statusNote: 'Live deployment on Vercel',
      problem:
        'Prospective residential, diaspora, and commercial construction clients hesitate to reach out when contractors offer zero upfront cost visibility or clear regulatory credentials.',
      context:
        'Built for a PRAZ-registered and CIFOZ-affiliated Zimbabwe construction contractor serving residential builders and institutional tenders.',
      contribution:
        'Engineered the interactive 60-second project cost range estimator paired with regulatory credential presentation and structured scope intake.',
      architectureSummary:
        'Client-side deterministic estimation model: inputs (build track, floor area/rooms, finish specification tier) compute transparent low/high planning bands dynamically without backend latency before handing structured parameters into client enquiry.',
      outcome:
        'Gives residential and civil clients transparent planning cost bands in under 60 seconds while qualifying incoming contractor enquiries with concrete scope parameters.',
      technicalChallenge:
        'Construction quotes depend on dozens of site variables, yet showing zero numbers loses early client trust. Framing the calculator around transparent parametric range bands plus explicit caveats sets honest expectations without misrepresenting binding Bills of Quantities.',
      decisions: [
        'Lead with an interactive transparent cost-range estimator to qualify leads before consultation.',
        'Elevate PRAZ registration and CIFOZ affiliation early for institutional and diaspora trust.',
        'Separate residential, commercial, renovation, and civil works into scannable service tracks.',
      ],
      technologies: [
        { name: 'TypeScript', role: 'Parametric cost-band formula engine and scope input bounds' },
        { name: 'React', role: 'Real-time interactive cost estimator and responsive showcase sections' },
        { name: 'Tailwind CSS', role: 'Structured service comparison grids across mobile and desktop' },
      ],
      systemSummary:
        'Responsive contractor web platform featuring an interactive construction cost-range calculator and structured scope capture.',
      systemPoints: [
        '60-second interactive construction cost-range estimator',
        'Service architecture across residential, commercial, and civil works',
        'Regulatory compliance and tender-readiness presentation',
      ],
      truthAndBoundaries:
        'Live deployment on Vercel; cost estimator yields transparent planning ranges rather than binding structural bills of quantities.',
      sourceStatus:
        'Live client platform inspectable at multivate-construction.vercel.app; private source.',
      nextIteration:
        'Export structured PDF scope summaries directly into contractor tender packets.',
      stack: ['TypeScript', 'React', 'Interactive Calculators', 'Tailwind CSS'],
      liveUrl: 'https://multivate-construction.vercel.app/',
    },
  },
  {
    id: 'mariketi',
    slug: 'mariketi-zimmari',
    index: '09',
    monogram: 'MK',
    title: 'MARIKETI (Zimmari)',
    domain: 'AgriTech Marketplace',
    category: 'Personal Product',
    stage: 'Live',
    year: '2026',
    tagline: 'Verified African livestock trading from discovery to handover.',
    summary:
      'Pan-African livestock marketplace connecting verified farmers and buyers across 54 African nations with structured listing verification, negotiation flows, and handover confidence.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live deployment (zimmari.vercel.app)',
      roleSummary: 'Marketplace workflow modeling and responsive full-stack frontend architecture.',
      statusNote: 'Live production preview on Vercel',
      problem:
        'Cross-border and regional livestock buyers face fragmented informal brokers, unverified herd health claims, and high settlement risk between price agreement and physical handover.',
      context:
        'Designed for agricultural buyers and verified livestock farmers across Southern Africa, East Africa, and continental trade corridors on variable mobile bandwidth.',
      contribution:
        'Designed and built the verified marketplace discovery interface, trust-attribute layout, and milestone-based discovery-to-handover user journey.',
      architectureSummary:
        'Structured marketplace flow: regional/breed discovery filters surface verification-checked farmer listings, feeding into negotiation state transitions and milestone handover verification.',
      outcome:
        'Replaces informal broker chains with verified farmer listings and milestone-driven discovery-to-handover visibility spanning 54 African markets.',
      technicalChallenge:
        'General e-commerce cards hide trust cues critical to high-value agricultural transactions. Elevating herd health context, breed attributes, and verification milestones directly into listing discovery improves buyer evaluation under low-bandwidth mobile scrolling.',
      decisions: [
        'Surface farmer verification status and herd attributes directly in discovery cards.',
        'Structure transactions cleanly across listing discovery, negotiation, and verified handover.',
        'Design responsive, low-friction navigation resilient across regional mobile connections.',
      ],
      technologies: [
        { name: 'TypeScript', role: 'Listing attribute schemas, country corridor mappings, and filter state' },
        { name: 'React', role: 'Fast catalog filtering and guided handover milestone views' },
        { name: 'Tailwind CSS', role: 'Mobile-resilient card layout tuned for outdoor legibility' },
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
      sourceStatus:
        'Live deployment at zimmari.vercel.app; proprietary source repository.',
      nextIteration:
        'Add regional transport logistics quoting and offline-first farmer listing drafts.',
      stack: ['TypeScript', 'React', 'Marketplace Architecture', 'Tailwind CSS'],
      liveUrl: 'https://zimmari.vercel.app/',
    },
  },
  {
    id: 'petnest',
    slug: 'petnest-zimbabwe',
    index: '10',
    monogram: 'PN',
    title: 'PetNest Zimbabwe',
    domain: 'Consumer Marketplace',
    category: 'Personal Product',
    stage: 'Live',
    year: '2026',
    tagline: 'Where pets across Zimbabwe find their home.',
    summary:
      'Trusted pet marketplace across Zimbabwe enabling families to adopt, buy, rehome, or foster pets alongside verified breeders, animal shelters, and pet service providers.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live deployment (petnest-hazel.vercel.app)',
      roleSummary: 'Marketplace design, verification trust UX, and mobile-first frontend engineering.',
      statusNote: 'Live production preview on Vercel',
      problem:
        'Pet adoption, rehoming, and responsible breeding in Zimbabwe previously relied on unvetted classifieds and noisy social groups with zero shelter verification or structured search.',
      context:
        'Built for Zimbabwe pet families, local animal shelters, and ethical breeders navigating mobile web constraints.',
      contribution:
        'Built the multi-intent discovery marketplace unifying adoption, fostering, vetted breeders, animal shelters, and local pet services.',
      architectureSummary:
        'Multi-intent catalog routing: five user journeys (adopt, foster, buy, rehome, services) converge onto unified verification badges and resilient image/fallback asset rendering.',
      outcome:
        'Unifies five disconnected user intents behind verified shelter and breeder profiles on mobile networks across Zimbabwe.',
      technicalChallenge:
        'Supporting five distinct user intents (adopt vs. buy vs. rehome vs. foster vs. services) often fractures navigation into confusing sub-sites. Unifying them under intent-driven filters with shared verification rules keeps discovery clear on 375px screens.',
      decisions: [
        'Support distinct user intents (adopt, foster, buy, rehome, services) without splintering navigation.',
        'Make shelter and breeder verification visible before initiating contact.',
        'Optimize asset loading and fallback resilience for mobile networks across Zimbabwe.',
      ],
      technologies: [
        { name: 'TypeScript', role: 'Intent filtering logic, listing schemas, and provider verification flags' },
        { name: 'React', role: 'Unified catalog routing and responsive mobile-first flows' },
        { name: 'Tailwind CSS', role: 'Accessible visual hierarchy across mobile and desktop viewports' },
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
      sourceStatus:
        'Live deployment inspectable at petnest-hazel.vercel.app; private repository.',
      nextIteration:
        'Introduce vet record verification badges and direct foster-application tracking.',
      stack: ['TypeScript', 'React', 'PWA Resilience', 'Tailwind CSS'],
      liveUrl: 'https://petnest-hazel.vercel.app/',
    },
  },
  {
    id: 'lifeos',
    slug: 'lifeos',
    index: '11',
    monogram: 'L+',
    title: 'LifeOS',
    domain: 'Productivity Systems',
    category: 'Experimental Build',
    stage: 'Complete',
    year: '2026',
    tagline: 'Room for the important.',
    summary:
      'Component-driven personal operating workspace unifying daily execution, weekly priorities, and review context across a cohesive frontend architecture.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Completed frontend architecture; public demo forthcoming',
      roleSummary: 'Independent build: interface architecture and typed frontend engineering.',
      statusNote: 'Frontend complete · Database persistence integration separated',
      problem:
        'Personal planning tools scatter tasks, weekly priorities, and reflection context across disconnected apps.',
      context:
        'Experimental personal productivity workspace exploring predictable information architecture across daily execution and weekly review cadences.',
      contribution:
        'Built the complete reusable React and TypeScript component system with clean state contracts prepared for SQL persistence.',
      architectureSummary:
        'Domain-driven UI store separating daily execution state, weekly priority allocation, and review history into typed React hooks ready for backend adapter swapping.',
      outcome:
        'Consolidated daily execution, weekly review cycles, and priority tracking into one reusable typed component architecture.',
      technicalChallenge:
        'Preventing nested calendar, task, and review screens from drifting into inconsistent UI conventions as views multiply. Enforcing shared design tokens and predictable state hooks kept navigation flat and maintainable.',
      decisions: [
        'Use repeatable interface patterns across daily and weekly planning flows.',
        'Keep primary navigation predictable as feature depth scales.',
        'Build a typed component foundation ready for persistent backend sync.',
      ],
      technologies: [
        { name: 'React & TypeScript', role: 'Modular view composition and strict planner state typing' },
        { name: 'Tailwind CSS', role: 'Consistent spacing, keyboard-navigable lists, and clean density' },
      ],
      systemSummary:
        'Modular React and TypeScript frontend architecture prepared for backend persistence.',
      systemPoints: [
        'Connected personal planning views',
        'Responsive layouts across desktop and mobile',
        'Reusable navigation and state patterns',
      ],
      truthAndBoundaries:
        'Frontend implementation is complete; cloud persistence and public walkthrough captures remain separate.',
      sourceStatus: 'Local experimental build; architecture walkthrough available on interview.',
      nextIteration:
        'Connect PostgreSQL/Supabase persistence and publish an interactive demo deployment.',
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
    category: 'Experimental Build',
    stage: 'Complete',
    year: '2026',
    tagline: 'Constrained AI execution with inspectable human review.',
    summary:
      'Experimental applied-AI application constraining prompt inputs with typed schemas and surfacing structured outputs for human approval before downstream execution.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Experimental build complete; public walkthrough pending',
      roleSummary: 'Independent architecture design and full-stack prototype build.',
      statusNote: 'Complete · Public walkthrough pending',
      problem:
        'Analytical AI workflows lose reliability when prompt logic, application state, and output verification live in separate unguarded tools.',
      context:
        'Experimental engineering exploration validating typed schema constraints and mandatory human sign-off on model-assisted pipelines.',
      contribution:
        'Designed and implemented the end-to-end interface and explicit AI boundary validation layer.',
      architectureSummary:
        'Guarded execution pipeline: structured form inputs → typed LLM prompt wrapper → structured output validation → explicit human review queue prior to downstream dispatch.',
      outcome:
        'Enforces explicit input schemas and a mandatory human review gate before downstream AI workflow actions fire.',
      technicalChallenge:
        'Unconstrained LLM responses frequently drift from downstream API expectations. Wrapping prompts in strict validation schemas and staging outputs in a human approval state removes silent execution failures.',
      decisions: [
        'Constrain AI steps to explicit inputs and inspectable structured outputs.',
        'Keep human approval central before any downstream action runs.',
      ],
      technologies: [
        { name: 'TypeScript & Next.js', role: 'End-to-end typed schema contracts between UI and API routes' },
        { name: 'Applied AI', role: 'Constrained structured generation with explicit human sign-off' },
      ],
      systemSummary:
        'Completed experimental application build exploring human-in-the-loop AI verification.',
      systemPoints: [
        'Completed full-stack application build',
        'Explicit AI boundary and output inspection design',
      ],
      truthAndBoundaries:
        'Listed transparently as a completed experimental build; public live deployment URL is not yet published.',
      sourceStatus: 'Experimental repository; architectural details available on request.',
      nextIteration: 'Publish recorded architecture walkthrough and live demo.',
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
    category: 'Experimental Build',
    stage: 'Preview',
    year: '2026',
    tagline: 'Pipeline clarity and human-reviewed follow-ups for lean teams.',
    summary:
      'Experimental sales pipeline and assisted follow-up tool built to help lean commercial teams act on warm deals without enterprise CRM bloat.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Active preview; interactive sandbox pending',
      roleSummary: 'Independent product architecture and engineering.',
      statusNote: 'Preview · Active development under Webspect AI & Dev',
      problem:
        'Lean commercial teams miss warm follow-ups when traditional CRMs demand heavy manual data entry at every step.',
      context:
        'Exploratory SaaS tool modeling lean deal-stage visibility combined with Postgres-backed context and editable outreach drafts.',
      contribution:
        'Modeling pipeline state transitions, deal visibility queues, and human-reviewed outreach drafting.',
      architectureSummary:
        'Relational deal tracker: PostgreSQL stores structured deal stages and follow-up timers; assisted drafting proposes context-aware notes gated by human editing before dispatch.',
      outcome:
        'Cuts CRM configuration overhead down to typed pipeline stages with editable, human-approved follow-up drafts.',
      technicalChallenge:
        'Auto-sending generic AI sales emails damages brand trust immediately. Designing drafts strictly as editable pre-fills anchored to explicit pipeline state transitions preserves authenticity while removing blank-page friction.',
      decisions: [
        'Prioritize follow-up visibility over dense configuration screens.',
        'Require human review and editability on every assisted outreach draft.',
      ],
      technologies: [
        { name: 'TypeScript & React', role: 'Responsive pipeline columns and draft review workbench' },
        { name: 'PostgreSQL', role: 'Normalized deal stage history and follow-up due timestamps' },
        { name: 'AI Workflows', role: 'Draft assistance strictly bounded to human review' },
      ],
      systemSummary: 'Active experimental preview under Webspect AI & Dev.',
      systemPoints: [
        'Typed lead pipeline state transitions',
        'Human-in-the-loop follow-up drafting',
      ],
      truthAndBoundaries:
        'In active preview; public sandbox credentials and customer usage numbers are not yet published.',
      sourceStatus: 'In active preview; architecture notes available on interview.',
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
    category: 'Experimental Build',
    stage: 'In progress',
    year: '2026',
    tagline: 'Mobile-first field tools for farm tasks and incident logs.',
    summary:
      'Field operations web application for recording daily farm tasks, equipment checks, and livestock incident workflows reliably on mid-range mobile devices.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'In progress · Listed on Public CV',
      roleSummary: 'Product scoping and mobile-first full-stack engineering.',
      statusNote: 'In progress · Featured on Public CV',
      problem:
        'Farm operations teams track daily field assignments and equipment/livestock incidents across paper notebooks and informal chat threads.',
      context:
        'Built for agricultural field managers and supervisors operating outdoors across variable connectivity in Zimbabwe.',
      contribution:
        'Designing and building touch-first task queues and structured incident logging backed by Laravel and SQL.',
      architectureSummary:
        'Low-friction React/TypeScript field client paired with PHP/Laravel REST endpoints and structured SQL incident history tables.',
      outcome:
        'Standardizes paper-and-WhatsApp farm incident reports into structured, searchable mobile operational queues.',
      technicalChallenge:
        'Complex desktop multi-column forms fail on mid-range phones under bright outdoor sunlight. High-contrast touch targets and concise two-step incident capture increase field compliance.',
      decisions: [
        'Optimize layouts for outdoor readability on mid-range smartphones.',
        'Keep incident reporting concise so field staff complete logs reliably.',
      ],
      technologies: [
        { name: 'React & TypeScript', role: 'Touch-friendly task queues and incident intake views' },
        { name: 'PHP / Laravel & SQL', role: 'Structured API validation and durable operational log storage' },
      ],
      systemSummary: 'Active agriculture operations web application build.',
      systemPoints: [
        'Mobile-first task and incident capture flows',
        'Structured operational history for farm managers',
      ],
      truthAndBoundaries:
        'In active development; progress screenshots and field pilot metrics will be published upon testing.',
      sourceStatus: 'Active build; architecture walkthrough available on interview.',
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
    category: 'Experimental Build',
    stage: 'In progress',
    year: '2026',
    tagline: 'Unifying room readiness, bookings, and front-desk handoffs.',
    summary:
      'Hospitality operations build replacing manual booking sheets and verbal housekeeping updates with role-based room turnover state.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'In progress · Public brief documented',
      roleSummary: 'Full-stack product engineering and relational domain modeling.',
      statusNote: 'In progress · Public scope documented',
      problem:
        'Independent hospitality properties coordinate room bookings on spreadsheets while relaying housekeeping turnover status verbally.',
      context:
        'Targeting boutique lodges and independent hotels requiring clean coordination between front-desk reception and housekeeping staff.',
      contribution:
        'Modeling reservation state transitions alongside reception and housekeeping workflows in TypeScript, Laravel, and MySQL.',
      architectureSummary:
        'Relational MySQL booking/room-state schema driven by Laravel API guards distinguishing Available, Occupied, Dirty, and Ready turnover transitions.',
      outcome:
        'Gives reception and housekeeping one shared source of truth for room readiness and guest turnover.',
      technicalChallenge:
        'Concurrent room check-ins and housekeeping updates cause race conditions without strict turnover state transitions. Explicit Laravel transaction locks enforce deterministic room readiness before check-in assignment.',
      decisions: [
        'Maintain a single source of truth for room readiness and arrivals.',
        'Separate reception desk and housekeeping operations views cleanly.',
      ],
      technologies: [
        { name: 'Laravel & MySQL', role: 'Transactional room-state machine and reservation indexing' },
        { name: 'TypeScript & Tailwind CSS', role: 'Fast reception turnover board and housekeeping mobile checklist' },
      ],
      systemSummary: 'Operations product currently in active domain modeling and implementation.',
      systemPoints: ['Room status & turnover workflow', 'Reservation & handoff view'],
      truthAndBoundaries: 'In progress; public brief documented and interface captures pending.',
      sourceStatus: 'Active build; schema and state model available to discuss in interview.',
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
    category: 'Experimental Build',
    stage: 'In progress',
    year: '2026',
    tagline: 'Dependable roadside recovery & transparent operator dispatch.',
    summary:
      'Roadside assistance dispatch concept replacing ambiguous arrival estimates with clear operator checkpoints and low-stress motorist intake.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Experimental prototype underway',
      roleSummary: 'Product exploration and frontend prototype engineering.',
      statusNote: 'In progress · Prototype underway',
      problem:
        'Roadside breakdowns create high stress when motorists receive no structured dispatch confirmation or arrival checkpoint updates.',
      context:
        'Exploratory mobility build designed for strained emergency situations on mobile devices.',
      contribution:
        'Exploring streamlined mobile request flows and discrete operator coordination checkpoints.',
      architectureSummary:
        'Checkpoint-driven dispatch flow backed by Supabase real-time status states connecting motorist intake to recovery operator milestones.',
      outcome:
        'Structures stressful roadside recovery requests into explicit dispatch milestones rather than unverified wait estimates.',
      technicalChallenge:
        'Stranded motorists struggle with complex forms or opaque loading spinners. Minimizing intake steps and rendering discrete dispatch milestones reduces uncertainty.',
      decisions: [
        'Keep the emergency request flow minimal under stressful conditions.',
        'Surface discrete dispatch checkpoints instead of vague wait times.',
      ],
      technologies: [
        { name: 'TypeScript & Next.js', role: 'Low-friction mobile intake and milestone state display' },
        { name: 'Supabase', role: 'Auth and real-time dispatch checkpoint row updates' },
      ],
      systemSummary: 'Early-stage mobility prototype under exploration.',
      systemPoints: ['Motorist request intake', 'Operator dispatch status tracking'],
      truthAndBoundaries: 'Exploratory build in progress; prototype captures pending.',
      sourceStatus: 'Early prototype; design reasoning available on request.',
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
    usedIn: ['Sichel Technologies', 'Chigs Client Systems', 'FarmCare Zim'],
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
    items: 'PHP · Laravel · Python · Flask · REST APIs · Paynow Payment Integrations · Authentication & RBAC',
  },
  {
    category: 'Databases',
    items: 'PostgreSQL · MySQL · Supabase · SQLite · Redis · Elasticsearch · D3.js · Web Worker CSV Processing',
  },
  {
    category: 'AI Systems & Agentic',
    items: 'OpenAI & Gemini APIs · n8n Workflow Automation · TensorFlow (CNN Imaging) · Deterministic Boundaries',
  },
  {
    category: 'Deployment & Delivery',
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
    locationOrScope: 'Full-Stack Leadership · Internal work protected by NDA',
    headline: 'Owning technical architecture, PR quality, and team delivery.',
    summary:
      'As Lead Software Engineer, I own architecture decisions, schema design, code review standards, and end-to-end delivery across internal operational business applications.',
    highlights: [
      'Own full-stack feature architecture from ambiguous operational requirements and SQL schema planning through React/TypeScript UIs, PHP/Laravel APIs, and production releases.',
      'Enforce authorization boundaries, query performance hygiene, automated testing, and consistent deployment discipline across repositories.',
      'Mentor two junior developers through structured pull-request code reviews, debugging walkthroughs, and maintainable TypeScript/SQL conventions.',
    ],
  },
  {
    index: '02',
    period: 'Jul 2022 — Present',
    stage: 'Independent Practice',
    role: 'Web Developer & Founder',
    organization: 'Webspect AI & Dev',
    locationOrScope: 'Formerly Webspect IT Solutions · Public SaaS & Client Work',
    headline: 'Shipping full-stack products and client platforms from zero to live.',
    summary:
      'Through Webspect AI & Dev, I partner directly with businesses and ship independent SaaS, FinOps, PropTech, and applied-AI products end-to-end.',
    highlights: [
      'Architected and deployed live SaaS platforms including Analytico 2.0, CoverPulse, Quotivo, Outstanding, Lolwapa, Remindwell, MARIKETI, and PetNest Zimbabwe.',
      'Shipped live commercial client platforms including Mist Corporate Services (mist.co.zw) and Multivate Construction.',
      'Design deterministic business rule engines paired with bounded AI synthesis and resilient mobile-first interfaces.',
    ],
  },
  {
    index: '03',
    period: 'Aug 2022 — Dec 2023',
    stage: 'Industry Internship',
    role: 'Web Development Intern',
    organization: 'Chigs Technologies',
    locationOrScope: 'Production Web Applications & Payment Integration',
    headline: 'Shipping client features and live Paynow payment rails.',
    summary:
      'Collaborated inside an active engineering team to deliver commercial web application features, electronic payment integrations, and responsive frontends.',
    highlights: [
      'Developed, tested, and maintained production web application modules across active commercial client accounts.',
      'Integrated Paynow electronic payment verification workflows and improved mobile/desktop interface reliability.',
    ],
  },
  {
    index: '04',
    period: 'Feb 2022 — Aug 2022',
    stage: 'Systems & Design Support',
    role: 'Creative Designer & IT Support Specialist',
    organization: 'Finmas Business Consultancy',
    locationOrScope: 'Zimbabwe',
    headline: 'Bridging visual clarity and operational IT reliability.',
    summary:
      'Combined client visual communication with frontline hardware/network troubleshooting and clear technical documentation.',
    highlights: [
      'Produced structured visual collateral and client-facing brand documentation.',
      'Diagnosed workplace hardware/network issues and authored repeatable IT support procedures.',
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
