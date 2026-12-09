import { useState } from 'react';
import { ProjectEntry } from '../data/portfolio';

interface ArchitectureNode {
  id: string;
  tier: string;
  title: string;
  sublabel: string;
  detail: string;
  accent?: 'cobalt' | 'emerald' | 'neutral';
}

interface ArchitectureBlueprint {
  caption: string;
  boundaryNote: string;
  nodes: ArchitectureNode[];
}

const BLUEPRINTS: Record<string, ArchitectureBlueprint> = {
  analytico: {
    caption: 'Local Web Worker Pipeline vs. Executive BI Synthesis Boundary',
    boundaryNote: 'Trust boundary: Local CSV bytes never leave browser memory in Product Lab',
    nodes: [
      {
        id: 'input',
        tier: '01. INPUT',
        title: 'CSV / Dataset',
        sublabel: '5 MB & 20k row gate',
        detail:
          'Validates UTF-8 file format and strictly rejects payloads over 5 MB or 20,000 rows instead of silently truncating.',
        accent: 'neutral',
      },
      {
        id: 'worker',
        tier: '02. WORKER',
        title: 'Web Worker Thread',
        sublabel: 'Off-main-thread parse',
        detail:
          'RFC quoted-comma tokenization and column numeric type inference run isolated from React rendering at 60fps.',
        accent: 'cobalt',
      },
      {
        id: 'stats',
        tier: '03. MATH ENGINE',
        title: 'Deterministic Rules',
        sublabel: 'Mean, deltas, ±2σ flags',
        detail:
          'Computes verifiable statistics deterministically before any LLM interpretation or BI narrative layer is invoked.',
        accent: 'emerald',
      },
      {
        id: 'surface',
        tier: '04. SURFACE',
        title: '200-pt Chart + Rows',
        sublabel: 'Inspectable evidence',
        detail:
          'Downsamples SVG geometry cleanly at 200 points while keeping raw source rows searchable directly beside findings.',
        accent: 'cobalt',
      },
    ],
  },
  coverpulse: {
    caption: 'Deterministic Eligibility Gate Prior to Automated Shift Outreach',
    boundaryNote: 'Compliance gate: Unqualified staff are filtered out before offers fire',
    nodes: [
      {
        id: 'roster',
        tier: '01. INTAKE',
        title: 'Open Shift Signal',
        sublabel: 'AU / US / UK / CA rules',
        detail:
          'Captures urgent shift gaps across aged-care, senior-living, disability-support, and home-care schedules.',
        accent: 'neutral',
      },
      {
        id: 'gate',
        tier: '02. ELIGIBILITY',
        title: 'Qualification Gate',
        sublabel: 'Credentials + conflicts',
        detail:
          'Runs deterministic checks on certifications, availability windows, and double-booking constraints prior to messaging.',
        accent: 'emerald',
      },
      {
        id: 'dispatch',
        tier: '03. OUTREACH',
        title: 'Offer Dispatch',
        sublabel: 'Prioritized shift queue',
        detail:
          'Broadcasts shift offers strictly to verified eligible staff pools without exposing non-compliant rosters.',
        accent: 'cobalt',
      },
      {
        id: 'ledger',
        tier: '04. COVERAGE',
        title: 'Confirmed Fill Log',
        sublabel: 'Audit & fill analytics',
        detail:
          'Locks accepted shifts into live roster coverage while flagging remaining gaps for coordinator escalation.',
        accent: 'neutral',
      },
    ],
  },
  quotivo: {
    caption: 'Revision-Locked Commercial Quoting & Smart Invoice Pipeline',
    boundaryNote: 'Financial invariant: Signed quote totals freeze immutably on client approval',
    nodes: [
      {
        id: 'draft',
        tier: '01. AUTHOR',
        title: 'Draft + AI Assist',
        sublabel: 'Mutable scope items',
        detail:
          'Accelerates structured line-item drafting while allowing commercial edits before external issue.',
        accent: 'neutral',
      },
      {
        id: 'portal',
        tier: '02. DISTRIBUTE',
        title: 'Client Share Portal',
        sublabel: 'WhatsApp / Email / Link',
        detail:
          'Issues clean interactive quote views with one-click shareable channels and tracked client review.',
        accent: 'cobalt',
      },
      {
        id: 'lock',
        tier: '03. APPROVAL GATE',
        title: 'Revision Lock',
        sublabel: 'Immutable snapshot',
        detail:
          'On client approval, creates a read-only revision snapshot preventing quiet post-approval scope edits.',
        accent: 'emerald',
      },
      {
        id: 'invoice',
        tier: '04. BILLING',
        title: 'Smart Invoice',
        sublabel: '1:1 reconciled totals',
        detail:
          'Generates matched smart invoices and automated email confirmation alerts directly from locked sign-off.',
        accent: 'cobalt',
      },
    ],
  },
  outstanding: {
    caption: 'Dual-Surface Advisory Document Collection Boundary',
    boundaryNote: 'Permission split: Public upload slots remain isolated from internal firm queues',
    nodes: [
      {
        id: 'firm',
        tier: '01. ADVISOR',
        title: 'Checklist Request',
        sublabel: 'Typed file slots',
        detail:
          'Accounting staff define structured tax/KYC document checklists instead of chasing ambiguous email threads.',
        accent: 'neutral',
      },
      {
        id: 'boundary',
        tier: '02. BOUNDARY',
        title: 'Scoped Portal Link',
        sublabel: 'No password friction',
        detail:
          'Exposes strictly the requested checklist upload slots to external clients without revealing internal workspace state.',
        accent: 'cobalt',
      },
      {
        id: 'upload',
        tier: '03. CLIENT',
        title: 'Slot-by-Slot Upload',
        sublabel: 'Explicit file progress',
        detail:
          'Clients upload requested PDFs and IDs from mobile or desktop while seeing remaining missing items.',
        accent: 'emerald',
      },
      {
        id: 'audit',
        tier: '04. COMPLIANCE',
        title: 'Exception Queue',
        sublabel: 'Pending vs. Verified',
        detail:
          'Surfaces incomplete client checklists immediately to firm staff for follow-up or verification.',
        accent: 'neutral',
      },
    ],
  },
  'mist-corporate': {
    caption: 'Intent-Routed Client Compliance Information Architecture',
    boundaryNote: 'Commercial delivery: Live public enquiry flows running at mist.co.zw',
    nodes: [
      {
        id: 'intent',
        tier: '01. INTENT',
        title: 'Founder Question',
        sublabel: 'Reg / Tax / Licensing',
        detail:
          'Maps plain-language corporate needs directly to compliance tracks instead of burying users under org jargon.',
        accent: 'neutral',
      },
      {
        id: 'compare',
        tier: '02. STRUCTURE',
        title: 'Package Matrix',
        sublabel: 'Clear scope tiers',
        detail:
          'Contrasts registration bundles and ongoing advisory retainers cleanly on mobile and desktop viewports.',
        accent: 'cobalt',
      },
      {
        id: 'route',
        tier: '03. ACTION',
        title: 'Enquiry Routing',
        sublabel: 'Zero dead ends',
        detail:
          'Provides persistent contact and consultation touchpoints tailored for SMEs and diaspora directors.',
        accent: 'emerald',
      },
      {
        id: 'prod',
        tier: '04. LIVE SITE',
        title: 'mist.co.zw',
        sublabel: 'Production hosting',
        detail:
          'Deployed live in commercial operation serving corporate compliance leads.',
        accent: 'neutral',
      },
    ],
  },
};

function buildFallbackBlueprint(project: ProjectEntry): ArchitectureBlueprint {
  return {
    caption: `${project.title} — System Flow & Boundary Overview`,
    boundaryNote: `${project.category} · Architecture stage: ${project.stage}`,
    nodes: [
      {
        id: 'surface',
        tier: '01. INTERFACE',
        title: 'Client Surface',
        sublabel: project.caseStudy.stack.slice(0, 2).join(' · ') || 'React / TS',
        detail: `Responsive entry flow engineered for ${project.domain.toLowerCase()} users across mobile and desktop.`,
        accent: 'neutral',
      },
      {
        id: 'logic',
        tier: '02. LOGIC',
        title: 'Validation & State',
        sublabel: 'Explicit transitions',
        detail: project.caseStudy.decisions[0] || project.caseStudy.contribution,
        accent: 'cobalt',
      },
      {
        id: 'system',
        tier: '03. CORE',
        title: `${project.title} Engine`,
        sublabel: project.caseStudy.stack.slice(2, 4).join(' · ') || 'Domain Rules',
        detail: project.caseStudy.systemSummary,
        accent: 'emerald',
      },
      {
        id: 'outcome',
        tier: '04. DELIVERY',
        title: project.caseStudy.liveUrl ? 'Vercel Production' : 'Active Build',
        sublabel: project.caseStudy.liveUrl ? 'Publicly inspectable' : project.stage,
        detail: project.caseStudy.outcome,
        accent: 'neutral',
      },
    ],
  };
}

export function ArchitectureDiagram({ project }: { project: ProjectEntry }) {
  const blueprint =
    BLUEPRINTS[project.id] || buildFallbackBlueprint(project);
  const [selectedId, setSelectedId] = useState<string>(blueprint.nodes[1].id);
  const activeNode =
    blueprint.nodes.find((n) => n.id === selectedId) || blueprint.nodes[0];

  return (
    <div className="rounded-2xl bg-white/95 dark:bg-[#090C11]/95 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-5 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
            SYSTEM ARCHITECTURE DIAGRAM
          </div>
          <h3 className="font-display text-lg font-bold text-[#090C11] dark:text-white">
            {blueprint.caption}
          </h3>
        </div>
        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
          {blueprint.boundaryNote}
        </div>
      </div>

      {/* Responsive Interactive SVG + Grid Nodes */}
      <div className="space-y-4">
        {/* Crisp Vector Connector Topology */}
        <svg
          viewBox="0 0 920 156"
          className="w-full h-auto hidden md:block select-none"
          role="img"
          aria-label={`${project.title} system architecture flow diagram: ${blueprint.nodes.map((n) => n.title).join(' to ')}`}
        >
          <defs>
            <marker
              id={`arrow-${project.id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 0 1.5 L 9 5 L 0 8.5 z"
                className="fill-[#2563EB] dark:fill-[#38BDF8]"
              />
            </marker>
          </defs>

          {blueprint.nodes.map((node, i) => {
            const x = i * 235 + 6;
            const width = 202;
            const isSelected = node.id === activeNode.id;
            const strokeClass = isSelected
              ? 'stroke-[#2563EB] dark:stroke-[#38BDF8]'
              : 'stroke-slate-300 dark:stroke-slate-700';
            const fillClass = isSelected
              ? 'fill-blue-50/70 dark:fill-sky-950/35'
              : 'fill-slate-50/90 dark:fill-[#0D1117]';

            return (
              <g
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                className="cursor-pointer"
              >
                {i < blueprint.nodes.length - 1 && (
                  <line
                    x1={x + width + 4}
                    y1={78}
                    x2={x + 229}
                    y2={78}
                    className="stroke-[#2563EB] dark:stroke-[#38BDF8]"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                    markerEnd={`url(#arrow-${project.id})`}
                  />
                )}

                <rect
                  x={x}
                  y={16}
                  width={width}
                  height={124}
                  rx="12"
                  className={`${fillClass} ${strokeClass} transition-colors`}
                  strokeWidth={isSelected ? '2' : '1.25'}
                />

                <text
                  x={x + 16}
                  y={42}
                  className="fill-[#2563EB] dark:fill-[#38BDF8] text-[10px] font-mono font-semibold"
                >
                  {node.tier}
                </text>

                <text
                  x={x + 16}
                  y={74}
                  className="fill-[#090C11] dark:fill-white text-[14px] font-bold"
                >
                  {node.title}
                </text>

                <text
                  x={x + 16}
                  y={104}
                  className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono"
                >
                  {node.sublabel}
                </text>

                <circle
                  cx={x + width - 16}
                  cy={38}
                  r="4"
                  className={
                    node.accent === 'emerald'
                      ? 'fill-[#0D9488] dark:fill-[#34D399]'
                      : node.accent === 'cobalt'
                        ? 'fill-[#2563EB] dark:fill-[#38BDF8]'
                        : 'fill-slate-400 dark:fill-slate-600'
                  }
                />
              </g>
            );
          })}
        </svg>

        {/* Mobile / Keyboard-Navigable Step Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
          {blueprint.nodes.map((node) => {
            const active = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={active}
                className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  active
                    ? 'bg-[#090C11] text-white border-[#090C11] dark:bg-[#2563EB] dark:border-[#2563EB]'
                    : 'bg-slate-50 dark:bg-[#0D1117] text-[#090C11] dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-[#2563EB] dark:hover:border-[#38BDF8]'
                }`}
              >
                <div
                  className={`text-[10px] font-mono font-semibold ${
                    active
                      ? 'text-[#38BDF8] dark:text-blue-100'
                      : 'text-[#2563EB] dark:text-[#38BDF8]'
                  }`}
                >
                  {node.tier}
                </div>
                <div className="font-display text-sm font-bold mt-0.5">
                  {node.title}
                </div>
                <div
                  className={`text-[11px] font-mono mt-0.5 ${
                    active
                      ? 'text-slate-300 dark:text-blue-100'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {node.sublabel}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Node Architectural Contract Detail */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[11px] font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
              INSPECTING · {activeNode.tier} · {activeNode.title}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {activeNode.detail}
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
            Click node to inspect
          </span>
        </div>
      </div>
    </div>
  );
}
