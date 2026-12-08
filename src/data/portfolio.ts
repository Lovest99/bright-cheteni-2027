export type ProjectStage = 'All' | 'Live' | 'Complete' | 'In progress' | 'Preview';

export interface ProjectCaseStudy {
  documented: boolean;
  publicEvidenceLabel: string;
  roleSummary: string;
  statusNote: string;
  problem: string;
  contribution: string;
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
  shortRole: 'AI Systems Engineer',
  fullTitle: 'AI Systems Engineer & Full-Stack Product Developer',
  availability: 'Open to senior engineering roles & select collaborations',
  location: 'Zimbabwe · Working globally',
  heroHeadline: 'Complex ideas.',
  heroHeadlineAccent: 'Working systems.',
  heroLead:
    'I turn ambitious ideas and tangled workflows into products people can actually use—combining product thinking, full-stack engineering and practical AI.',
  email: 'bright@webspectit.com',
  hiringMailto:
    'mailto:bright@webspectit.com?subject=Engineering%20role%20for%20Bright',
  founderWhatsappUrl:
    'https://wa.me/263787679376?text=Hi%20Bright%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20product.',
  whatsappNumber: '+263 78 767 9376',
  whatsappUrl:
    'https://wa.me/263787679376?text=Hi%20Bright%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20talk.',
  linkedinUrl: 'https://www.linkedin.com/in/bright-cheteni-6a2597177/',
  cvPdfUrl: '/Bright_Cheteni_Public_CV.pdf',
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
    label: 'Current Leadership',
    value: 'Lead Software Engineer',
    detail: 'Sichel Technologies · Mentors 2 junior devs · Owns planning to release',
  },
  {
    index: '02',
    label: 'Independent Practice',
    value: 'Webspect AI & Dev',
    detail: 'Full-stack TypeScript, React, PHP/Laravel & SQL client builds',
  },
  {
    index: '03',
    label: 'Degree & Research',
    value: 'BSc Computer Science',
    detail: 'NUST (2020–2024) · TensorFlow CNN Pneumonia Detection',
  },
  {
    index: '04',
    label: 'Public Verification',
    value: 'Live Site + Local Lab',
    detail: 'mist.co.zw in production · Analytico Web Worker CSV demo',
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'analytico',
    slug: 'analytico-ai',
    index: '01',
    monogram: 'A↗',
    title: 'Analytico',
    domain: 'Data & AI',
    stage: 'Preview',
    year: '2026',
    tagline: 'Data you can question.',
    summary:
      'CSV exploration with local parsing, visible trend rules, outlier explanations, and inspectable rows.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Interactive local demo',
      roleSummary:
        'Independent product: product direction, experience design, and frontend engineering.',
      statusNote: 'Interactive local demo live in Product Lab · No upload endpoint',
      problem:
        'A spreadsheet can hold the answer to a business question, but the first useful view often takes too much setup. Analytico explores a faster path from CSV to understandable patterns and questions.',
      contribution:
        'Independent product: product direction, experience design, and frontend engineering.',
      decisions: [
        'Start with a CSV rather than requiring integrations or account setup.',
        'Show the raw data beside each finding so a visitor can check the conclusion.',
        'Distinguish deterministic local analysis from AI-assisted interpretation.',
      ],
      systemSummary:
        'The public Product Lab demo parses CSV files in a Web Worker, infers numeric columns, then computes summaries and chart series locally. Its analysis does not call an AI model or upload the file.',
      systemPoints: [
        'Instant sample dataset and local CSV file upload',
        'Column selection, chart, first-to-last trend, and 2σ outlier explanation',
        'Responsive table, explicit parse errors, and 5 MB / 20,000-row limits',
      ],
      truthAndBoundaries:
        'An interactive local demo is available in the Product Lab. Product adoption and outcome metrics are not yet published. The public demo is intentionally bounded to a 5 MB CSV and 20,000 rows—a browser-side demonstration, not a hosted production analytics service.',
      nextIteration:
        'Add richer type inference and saved analysis when product infrastructure is ready.',
      stack: ['React', 'TypeScript', 'Web Worker', 'SVG Charts', 'Tailwind CSS'],
      demoRoute: '/lab/analytico',
    },
  },
  {
    id: 'mist-corporate',
    slug: 'mist',
    index: '02',
    monogram: 'M/',
    title: 'Mist Corporate Services',
    domain: 'Client Website',
    stage: 'Live',
    year: '2026',
    tagline: 'Clarity is a business tool.',
    summary:
      'A live public website for a broad professional services offer, with a direct path to enquiry.',
    image: '/mist-scroll-poster.jpg',
    imageAlt: 'Mist Corporate Services public website preview at mist.co.zw',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Live public website (mist.co.zw)',
      roleSummary: 'Web development and information architecture.',
      statusNote: 'Live public website at mist.co.zw · Delivered via Webspect AI & Dev',
      problem:
        'Mist Corporate Services offers company registration, accounting, compliance, licensing, and advisory services. Visitors need to understand the services quickly and find a clear path to enquire.',
      contribution: 'Web development and information architecture.',
      decisions: [
        'Organize services and packages around concrete client questions.',
        'Keep enquiry paths visible across both mobile and desktop viewports.',
        'Use a polished, practical presentation suited for a service-led corporate business.',
      ],
      systemSummary:
        'A responsive public website with structured service, package, and contact journeys. Internal implementation details are omitted unless verified from source.',
      systemPoints: [
        'Service and package exploration architecture',
        'Responsive navigation across mobile and desktop',
        'Direct enquiry paths for company registration and advisory',
      ],
      truthAndBoundaries:
        'The website is live at mist.co.zw. Traffic and conversion results have not been supplied, so this public case study uses only the live website and work I can directly describe—no client analytics numbers are fabricated.',
      nextIteration:
        'Add measured before-and-after results with client permission.',
      stack: ['Web Development', 'Responsive Design', 'Information Architecture'],
      liveUrl: 'https://mist.co.zw',
    },
  },
  {
    id: 'lifeos',
    slug: 'lifeos',
    index: '03',
    monogram: 'L+',
    title: 'LifeOS',
    domain: 'Personal Product',
    stage: 'Complete',
    year: '2026',
    tagline: 'Room for the important.',
    summary:
      'A connected frontend for personal planning. Product screenshots and a public walkthrough are being prepared.',
    caseStudy: {
      documented: true,
      publicEvidenceLabel: 'Completed frontend; visual walkthrough forthcoming',
      roleSummary: 'Independent product: interface and frontend engineering.',
      statusNote: 'Frontend complete · Public captures & persistence walkthrough pending',
      problem:
        'Personal planning tools often scatter tasks, priorities, and review context across disconnected views. LifeOS brings them into a calmer connected experience.',
      contribution: 'Independent product: interface and frontend engineering.',
      decisions: [
        'Use repeatable interface patterns across daily and weekly planning flows.',
        'Keep primary navigation consistent as features grow.',
        'Build a responsive component foundation ready for backend persistence.',
      ],
      systemSummary:
        'A component-driven frontend architecture. Public repository and deployment links are awaiting verification.',
      systemPoints: [
        'Connected personal planning views',
        'Responsive layouts across desktop and mobile',
        'Reusable navigation and card patterns',
      ],
      truthAndBoundaries:
        'Frontend work is complete. A public demo, screenshots, and measured outcomes are awaiting capture assets. The completed frontend is explicitly distinguished from future backend and data integration.',
      nextIteration:
        'Connect persistent storage and publish a visual walkthrough when ready.',
      stack: ['React', 'Frontend Architecture', 'Product Design'],
    },
  },
  {
    id: 'killzone-ai',
    slug: 'killzone-ai',
    index: '04',
    monogram: 'K/',
    title: 'Killzone AI',
    domain: 'Independent Product',
    stage: 'Complete',
    year: '2026',
    tagline: 'A completed product awaiting a public walkthrough.',
    summary:
      'Independent AI-enabled product build completed; public walkthrough and documentation assets are currently being prepared.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Details and assets requested',
      roleSummary: 'Independent product design and full-stack build.',
      statusNote: 'Complete · Public walkthrough pending',
      problem:
        'Complex analytical workflows lose momentum when prompt logic, state, and output inspection live across separate tools.',
      contribution:
        'Designed and implemented the end-to-end application interface and workflow logic.',
      decisions: [
        'Constrain AI steps to explicit inputs and inspectable outputs.',
        'Keep human review central before downstream actions.',
      ],
      systemSummary:
        'Completed product build held offline pending public walkthrough preparation.',
      systemPoints: [
        'Completed application build',
        'Public screenshots and walkthrough scheduled next',
      ],
      truthAndBoundaries:
        'Listed in the project index for full context. Public walkthrough, repository link, and verified metrics are not yet published.',
      nextIteration: 'Publish recorded walkthrough and public overview.',
      stack: ['TypeScript', 'React', 'Next.js', 'Applied AI'],
    },
  },
  {
    id: 'relay-ai',
    slug: 'relay-ai',
    index: '05',
    monogram: 'R→',
    title: 'Relay AI',
    domain: 'Independent Product',
    stage: 'Preview',
    year: '2026',
    tagline: 'A sales pipeline product in development.',
    summary:
      'Pipeline clarity and timely follow-ups for lean teams, currently in active preview with demo documentation underway.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Demo and status requested',
      roleSummary: 'Independent product architecture and engineering.',
      statusNote: 'Preview · Active product development',
      problem:
        'Small teams miss warm follow-ups when traditional CRMs require heavy manual data entry at every stage.',
      contribution:
        'Shaping the pipeline workflow, status tracking, and human-reviewed follow-up assistance.',
      decisions: [
        'Prioritize follow-up visibility over bloated configuration panels.',
        'Keep every assisted outreach message editable before sending.',
      ],
      systemSummary:
        'Active product preview under Webspect AI & Dev.',
      systemPoints: [
        'Lead pipeline state transitions',
        'Human-in-the-loop follow-up drafting',
      ],
      truthAndBoundaries:
        'Currently in active preview; public demo credentials and customer metrics are not yet published.',
      nextIteration: 'Release interactive sandbox preview.',
      stack: ['TypeScript', 'React', 'PostgreSQL', 'AI Workflows'],
    },
  },
  {
    id: 'farmcare-zim',
    slug: 'farmcare-zim',
    index: '06',
    monogram: 'F_',
    title: 'FarmCare Zim',
    domain: 'Agriculture Tech',
    stage: 'In progress',
    year: '2026',
    tagline: 'Mobile-friendly tools for farm tasks and incidents.',
    summary:
      'Field-oriented web tools for recording farm operations, daily tasks, and incident workflows on mobile devices.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Progress screenshots requested',
      roleSummary: 'Product scoping and full-stack mobile-first engineering.',
      statusNote: 'In progress · Featured on Public CV',
      problem:
        'Farm operations teams often track field tasks and equipment or livestock incidents across paper notebooks and informal chat threads.',
      contribution:
        'Designing and building mobile-friendly task queues and structured incident reporting workflows.',
      decisions: [
        'Design touch-first mobile layouts usable outdoors on mid-range smartphones.',
        'Keep incident logging short so field workers actually complete entries.',
      ],
      systemSummary:
        'Active agriculture operations web application build.',
      systemPoints: [
        'Mobile-first task and incident capture flows',
        'Structured operational history for farm managers',
      ],
      truthAndBoundaries:
        'In active development; progress screenshots and field pilot metrics will be added once captured.',
      nextIteration: 'Finalize field incident workflows and capture UI walkthrough.',
      stack: ['React', 'TypeScript', 'PHP / Laravel', 'SQL'],
    },
  },
  {
    id: 'hotel-management',
    slug: 'hotel-management',
    index: '07',
    monogram: 'H°',
    title: 'Hotel Management',
    domain: 'Operations Product',
    stage: 'In progress',
    year: '2026',
    tagline: 'An operations product whose public scope is being defined.',
    summary:
      'Hospitality operations software unifying room status, guest check-in readiness, and front-desk handoffs.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Brief and screenshots requested',
      roleSummary: 'Full-stack product engineering and domain modeling.',
      statusNote: 'In progress · Public scope being defined',
      problem:
        'Smaller hospitality properties juggle spreadsheets for bookings and verbal updates for housekeeping turnover.',
      contribution:
        'Modeling reservation state transitions alongside front-desk and housekeeping workflows.',
      decisions: [
        'Single source of truth for room readiness and guest arrivals.',
        'Clear role-based views for reception and operations staff.',
      ],
      systemSummary: 'Operations product currently in active scoping and build.',
      systemPoints: ['Room status & turnover workflow', 'Reservation & handoff view'],
      truthAndBoundaries:
        'In progress; public brief and interface screenshots are pending.',
      nextIteration: 'Publish public scope brief and UI captures.',
      stack: ['TypeScript', 'Laravel', 'MySQL', 'Tailwind CSS'],
    },
  },
  {
    id: 'towmate',
    slug: 'towmate',
    index: '08',
    monogram: 'T↗',
    title: 'TowMate',
    domain: 'Mobility Product',
    stage: 'In progress',
    year: '2026',
    tagline: 'Exploring a more dependable towing experience.',
    summary:
      'Roadside recovery and towing dispatch concept focused on transparent operator status and faster motorist coordination.',
    caseStudy: {
      documented: false,
      publicEvidenceLabel: 'Brief and prototype requested',
      roleSummary: 'Product exploration and prototype engineering.',
      statusNote: 'In progress · Brief and prototype underway',
      problem:
        'Roadside breakdowns create high stress when motorists lack clear dispatch confirmation and realistic arrival visibility.',
      contribution:
        'Exploring mobile request flows and dispatcher coordination patterns.',
      decisions: [
        'Keep the emergency request flow minimal under high-stress conditions.',
        'Provide clear dispatch checkpoints rather than ambiguous wait estimates.',
      ],
      systemSummary: 'Early-stage mobility prototype under exploration.',
      systemPoints: ['Motorist request intake', 'Operator dispatch status tracking'],
      truthAndBoundaries:
        'Exploratory build in progress; prototype captures and brief pending.',
      nextIteration: 'Complete clickable dispatch prototype.',
      stack: ['TypeScript', 'React', 'Next.js', 'Supabase'],
    },
  },
];

export const CAPABILITIES: CapabilityPillar[] = [
  {
    index: '01.',
    kicker: 'Product Engineering',
    title: 'Find the useful first release.',
    summary:
      'Take a useful idea from unclear requirements to a working experience. I shape the user journey, model the important states, build the frontend, and connect the service boundary.',
    bullets: [
      'A first release coherent enough to learn from—not disconnected screens',
      'Typed React / TypeScript / Next.js interfaces with responsive PWA discipline',
      'Direct ownership from requirements and planning through code review',
    ],
    ctaLabel: 'Inspect the Analytico demo',
    ctaRoute: '/lab/analytico',
  },
  {
    index: '02.',
    kicker: 'AI Systems with Boundaries',
    title: 'Make intelligence inspectable.',
    summary:
      'Put models where they improve a real decision or workflow. I separate deterministic processing from model interpretation, show what generated an answer, and design for uncertainty and human review.',
    bullets: [
      'LLM/API integrations (OpenAI, Gemini, n8n) with explicit system boundaries',
      'Research foundation in Deep Learning (TensorFlow CNN for Chest X-Rays)',
      'Clear separation between deterministic local rules and model calls',
    ],
    ctaLabel: 'See engineering boundary',
    ctaRoute: '/engineering',
  },
  {
    index: '03.',
    kicker: 'Full-Stack Delivery',
    title: 'Build for real operating conditions.',
    summary:
      'Build the interface and the system that makes it dependable. My toolkit spans TypeScript, React, Next.js, PHP, Laravel, Python, and SQL—chosen for reliability, validation, and maintainability.',
    bullets: [
      'REST APIs, relational data modeling (MySQL, PostgreSQL, Supabase, SQLite)',
      'Testing consistency, Docker, CI/CD, Linux, and Paynow payment integrations',
      'Mentoring junior engineers and enforcing implementation quality',
    ],
    ctaLabel: 'Browse selected work',
    ctaRoute: '/work',
  },
];

export const TOOLKIT: ToolkitGroup[] = [
  {
    index: '01.',
    title: 'Product Interfaces',
    principle: 'Shape the experience with typed interfaces, fast iteration, and clear interaction patterns.',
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
    principle: 'Make it dependable with clear service boundaries, business logic, and durable SQL storage.',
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
    principle: 'Make the answer visible with purposeful visualization, caching, search, and clean release hygiene.',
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
      'Primary language for typed UI state, CSV worker contracts, and strict API boundary models across Sichel Technologies and Webspect AI & Dev.',
    usedIn: ['Analytico', 'Mist Corporate Services', 'LifeOS', 'Relay AI'],
    projectSlug: 'analytico-ai',
  },
  React: {
    name: 'React',
    group: 'Product Interfaces',
    experience:
      'Builds responsive, component-driven web applications and PWAs with predictable state flows and accessible keyboard navigation.',
    usedIn: ['Analytico', 'LifeOS', 'FarmCare Zim', 'TowMate'],
    projectSlug: 'lifeos',
  },
  'Next.js': {
    name: 'Next.js',
    group: 'Product Interfaces',
    experience:
      'Powers production client sites and structured multipage portfolios with clean routing, metadata discipline, and optimized assets.',
    usedIn: ['Mist Corporate Services', 'Killzone AI', 'TowMate'],
    projectSlug: 'mist',
  },
  'Tailwind CSS': {
    name: 'Tailwind CSS',
    group: 'Product Interfaces',
    experience:
      'Maintains consistent spacing, typography scales, and responsive mobile-to-desktop layouts across client and internal tools.',
    usedIn: ['Analytico', 'Mist Corporate Services', 'Hotel Management'],
    projectSlug: 'analytico-ai',
  },
  Vite: {
    name: 'Vite',
    group: 'Product Interfaces',
    experience:
      'Fast local iteration and clean production bundling for interactive React workspaces and browser-side Web Worker tools.',
    usedIn: ['LifeOS', 'Analytico Lab'],
    projectSlug: 'lifeos',
  },
  PHP: {
    name: 'PHP',
    group: 'Systems & Storage',
    experience:
      'Production backend services, business rules, and Paynow payment integrations across operational web applications.',
    usedIn: ['Sichel Technologies', 'Webspect Client Systems', 'FarmCare Zim'],
    projectSlug: 'farmcare-zim',
  },
  Laravel: {
    name: 'Laravel',
    group: 'Systems & Storage',
    experience:
      'Structured MVC/API architecture, database migrations, authentication, and automated testing for business-critical software.',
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
      'Strict relational modeling, complex reporting queries, and backend persistence for modern SaaS and AI workflow apps.',
    usedIn: ['Relay AI', 'Data & Workflow Systems'],
    projectSlug: 'relay-ai',
  },
  Supabase: {
    name: 'Supabase',
    group: 'Systems & Storage',
    experience:
      'Rapid Postgres-backed auth, row-level access control, and real-time operational state prototyping.',
    usedIn: ['TowMate', 'Rapid Product Prototypes'],
    projectSlug: 'towmate',
  },
  'D3.js': {
    name: 'D3.js',
    group: 'Data & Delivery',
    experience:
      'Precision scale calculations, trend geometry, and custom SVG visual encoding for inspectable data interfaces.',
    usedIn: ['Analytico', 'Data Visualization Prototypes'],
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
      'Structured full-text search and fast filtering across large operational records.',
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
    category: 'Frontend Engineering',
    items: 'TypeScript · JavaScript · React · Next.js · HTML · CSS · Tailwind CSS · Responsive PWA Design',
  },
  {
    category: 'Backend & Data Systems',
    items: 'PHP · Laravel · Python · REST APIs · MySQL · PostgreSQL · Supabase · SQLite · Redis · Elasticsearch',
  },
  {
    category: 'AI & Delivery Tooling',
    items: 'OpenAI & Gemini APIs · n8n Automation · TensorFlow · Git · Docker · CI/CD · Linux · Automated Testing',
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
      'As Lead Software Engineer, I work on software for real business operations—shaping technical decisions, collaborating across functions, and keeping production systems dependable.',
    highlights: [
      'Lead engineering delivery for business applications from requirements and planning through implementation and review.',
      'Develop and review frontend, backend, and database features while improving testing and release consistency.',
      'Mentor two junior developers and guide implementation quality across the codebase.',
    ],
  },
  {
    index: '02',
    period: 'Jul 2022 — Present',
    stage: 'Independent Practice',
    role: 'Web Developer & Founder',
    organization: 'Webspect AI & Dev',
    locationOrScope: 'Formerly Webspect IT Solutions',
    headline: 'From websites to useful products.',
    summary:
      'Began web development through Webspect IT Solutions. Under Webspect AI & Dev, I bring full-stack engineering, product design, and practical AI work together for clients and independent products.',
    highlights: [
      'Build responsive client websites and web applications from requirements and interface design through delivery.',
      'Develop full-stack features using JavaScript, TypeScript, React, PHP, Laravel, and MySQL.',
      'Delivered the live Mist Corporate Services website (mist.co.zw) with clear service, package, and enquiry journeys.',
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
      'Gained hands-on commercial engineering experience building production application features, payment integrations, and responsive frontends.',
    highlights: [
      'Built and maintained website and web application features across active client engagements.',
      'Integrated Paynow payments and improved responsive mobile/desktop layouts.',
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
      'Combined visual communication with frontline technical troubleshooting and process documentation.',
    highlights: [
      'Produced client marketing materials and visual collateral.',
      'Resolved hardware and network issues and documented internal IT processes.',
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
      'The sample analysis gives visitors the rule and the raw rows alongside the visual result so every finding can be questioned.',
    actionLabel: 'Try Analytico Lab',
    actionRoute: '/lab/analytico',
    sections: [
      {
        heading: 'Visible rules build trust faster than opaque summaries',
        body: 'A trend from first to last value and a two-standard-deviation outlier check are intentionally simple. The important design choice is that each finding sits directly beside the raw table rows so any reader can verify or challenge the conclusion.',
      },
      {
        heading: 'No overclaimed inference',
        body: 'Those simple deterministic rules highlight movement and dispersion clearly without claiming causation or making a black-box forecast.',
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
      'The public Analytico flow parses CSV in a Web Worker inside this browser with a 5 MB input limit and 20,000-row cap.',
    actionLabel: 'Read the engineering architecture',
    actionRoute: '/engineering',
    sections: [
      {
        heading: 'Trust boundary built into the UX',
        body: 'The public Analytico flow has no upload endpoint and makes no external model call. Every byte stays on the visitor’s device—and stating that boundary plainly is part of the product experience.',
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
      'Some older Android and in-app browsers struggle with heavy client bundles—keeping work and contact paths resilient matters.',
    actionLabel: 'Explore selected work',
    actionRoute: '/work',
    sections: [
      {
        heading: 'Designing for real-world devices and networks',
        body: 'Not every hiring manager or founder reviews your portfolio on a desktop workstation. Ensuring core credentials, case studies, CV access, and direct contact work reliably across constrained devices and connections is an engineering decision, not an afterthought.',
      },
      {
        heading: 'Progressive enhancement',
        body: 'Core content renders immediately, while heavier interactive tools like the Web Worker CSV explorer layer cleanly on capable browsers.',
      },
    ],
  },
];
