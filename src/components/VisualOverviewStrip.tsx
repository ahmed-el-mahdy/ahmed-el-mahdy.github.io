import { ArrowRight, Boxes, CloudCog, GitBranch, Layers, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import type { ComponentType } from 'react';

interface FlowStep {
  step: string;
  label: string;
  sub: string;
  icon: ComponentType<{ className?: string }>;
  tone?: 'pine' | 'clay' | 'slate' | 'forest';
}

const TONE_STYLES = {
  pine: { bg: 'var(--accent-soft)', border: 'var(--accent-border)', color: 'var(--accent)' },
  clay: { bg: 'var(--accent-warm-soft)', border: 'var(--accent-warm-border)', color: 'var(--accent-warm)' },
  slate: { bg: 'var(--slate-info-soft)', border: 'var(--slate-info-border)', color: 'var(--slate-info)' },
  forest: { bg: 'var(--forest-soft)', border: 'var(--forest-border)', color: 'var(--forest)' }
};

function VisualFlowRow({ steps, liveSheen = false }: { steps: FlowStep[]; liveSheen?: boolean }) {
  const sheenTiers = ['sheen-platinum', 'sheen-gold', 'sheen-silver', 'sheen-bronze'];
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((item, idx) => {
        const Icon = item.icon;
        const tone = TONE_STYLES[item.tone ?? 'pine'];
        const sheenCls = liveSheen ? `${sheenTiers[idx % 4]} sheen-live sheen-d${idx % 6}` : '';
        return (
          <div key={item.step} className="group relative flex">
            <div className={`carbon-panel ${sheenCls} flex w-full items-start gap-3 p-4`}>
              <div
                className="icon-motion flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                style={{ backgroundColor: tone.bg, borderColor: tone.border, color: tone.color }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div
                  className="font-mono text-[10px] font-medium uppercase tracking-wider"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {item.step}
                </div>
                <div className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {item.label}
                </div>
                <div className="mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                  {item.sub}
                </div>
              </div>
            </div>
            {idx < steps.length - 1 && (
              <ArrowRight
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 lg:block"
                style={{ color: 'var(--ink-muted)' }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

const OVERVIEW_PILLARS: FlowStep[] = [
  { step: '01 · Cloud', label: 'Hybrid Cloud & IaC', sub: 'Azure · AWS · Terraform', icon: CloudCog, tone: 'pine' },
  { step: '02 · Scale', label: 'Kubernetes & GitOps', sub: 'AKS · Helm · Argo CD', icon: Boxes, tone: 'slate' },
  { step: '03 · Trust', label: 'DevSecOps & CI/CD', sub: 'SOC 2 · Zero Drift', icon: ShieldCheck, tone: 'forest' },
  { step: '04 · Auto', label: 'AI Workflows', sub: 'n8n · Agents · Automation', icon: Sparkles, tone: 'clay' }
];

const MOSADAD_FLOW: FlowStep[] = [
  { step: 'Start', label: '0 Documentation', sub: 'Inherited Azure estate', icon: Layers, tone: 'clay' },
  { step: 'Build', label: 'Cross-Sub Migration', sub: 'Terraform + K8s parity', icon: CloudCog, tone: 'pine' },
  { step: 'Scale', label: '4 Live Environments', sub: 'DEV · QA · STAGING · PROD', icon: Boxes, tone: 'slate' },
  { step: 'Outcome', label: '0 Drift · SOC 2 Path', sub: 'ISO 27001 readiness', icon: ShieldCheck, tone: 'forest' }
];

const ACTIONAI_FLOW: FlowStep[] = [
  { step: 'Platform', label: '16 Helm Charts', sub: 'AKS · Kafka · GitOps estate', icon: Boxes, tone: 'slate' },
  { step: 'Owned (1/16)', label: 'Accounts-MS', sub: 'End-to-end onboarding', icon: GitBranch, tone: 'pine' },
  { step: 'Pipeline', label: '10-Stage DevSecOps', sub: 'Argo CD + shared CI/CD', icon: Workflow, tone: 'clay' },
  { step: 'Result', label: 'Dev · QA · Staging', sub: 'Live Swagger / APIM', icon: ShieldCheck, tone: 'forest' }
];

export function OverviewPillarInfographic() {
  return <VisualFlowRow steps={OVERVIEW_PILLARS} liveSheen />;
}

export function MosadadVisualSummary() {
  return <VisualFlowRow steps={MOSADAD_FLOW} />;
}

export function ActionAIVisualSummary() {
  return <VisualFlowRow steps={ACTIONAI_FLOW} />;
}

/**
 * Creative editorial SVG system diagram: communicates Ahmed's entire
 * cloud/DevOps/AI engineering footprint in a single glance (no prose wall).
 */
export function CareerVisualMap() {
  const rings = [
    { label: 'Hybrid Cloud', sub: 'Azure · AWS', x: 92, y: 74, color: 'var(--accent)', bg: 'var(--accent-soft)', border: 'var(--accent-border)' },
    { label: 'Kubernetes', sub: 'AKS · GitOps', x: 308, y: 74, color: 'var(--slate-info)', bg: 'var(--slate-info-soft)', border: 'var(--slate-info-border)' },
    { label: 'DevSecOps', sub: 'CI/CD · SOC 2', x: 92, y: 214, color: 'var(--forest)', bg: 'var(--forest-soft)', border: 'var(--forest-border)' },
    { label: 'AI Automation', sub: 'n8n · Agents', x: 308, y: 214, color: 'var(--accent-warm)', bg: 'var(--accent-warm-soft)', border: 'var(--accent-warm-border)' }
  ];

  return (
    <div className="carbon-panel no-card-hover p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wide" style={{ color: 'var(--ink-primary)' }}>
          Platform Architecture at a Glance
        </span>
        <span
          className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium"
          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
        >
          4 Core Pillars
        </span>
      </div>

      <svg
        viewBox="0 0 400 288"
        className="h-auto w-full"
        role="img"
        aria-label="Visual map of Ahmed Elmahdy's 4 core pillars: Hybrid Cloud, Kubernetes, DevSecOps, and AI Automation connected to Production Reliability."
      >
        {/* Soft architectural concentric guides */}
        <circle cx="200" cy="144" r="106" fill="none" stroke="var(--border-hairline)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="200" cy="144" r="68" fill="none" stroke="var(--border-hairline)" strokeWidth="1" />

        {/* Flowing connection lines from center hub to 4 pillars */}
        {rings.map((n) => (
          <line
            key={`line-${n.label}`}
            x1="200"
            y1="144"
            x2={n.x}
            y2={n.y}
            stroke={n.color}
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="svg-flow-slow"
          />
        ))}

        {/* 4 Pillar Nodes */}
        {rings.map((n) => (
          <g key={n.label}>
            <rect
              x={n.x - 74}
              y={n.y - 28}
              width="148"
              height="56"
              rx="14"
              fill={n.bg}
              stroke={n.border}
              strokeWidth="1.25"
            />
            <text
              x={n.x}
              y={n.y - 4}
              textAnchor="middle"
              fill="var(--ink-primary)"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            >
              {n.label}
            </text>
            <text
              x={n.x}
              y={n.y + 14}
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {n.sub}
            </text>
          </g>
        ))}

        {/* Center Core Hub */}
        <g>
          <circle cx="200" cy="144" r="46" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.75" />
          <circle cx="200" cy="144" r="39" fill="var(--accent-soft)" />
          <text
            x="200"
            y="141"
            textAnchor="middle"
            fill="var(--ink-primary)"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="Fraunces, Georgia, serif"
          >
            Zero-Drift
          </text>
          <text
            x="200"
            y="156"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            RELIABILITY
          </text>
        </g>
      </svg>

      {/* Visual Impact Mini-Bars (no prose needed!) */}
      <div className="mt-3 grid grid-cols-3 gap-2.5 border-t pt-3" style={{ borderColor: 'var(--border-hairline)' }}>
        {[
          { label: 'IaC Drift', val: '0%', pct: '100%', tone: 'var(--forest)' },
          { label: 'CI/CD Stages', val: '10/10', pct: '100%', tone: 'var(--accent)' },
          { label: 'Envs Live', val: '4/4', pct: '100%', tone: 'var(--accent-warm)' }
        ].map((bar) => (
          <div key={bar.label}>
            <div className="flex items-baseline justify-between text-[11px]">
              <span style={{ color: 'var(--ink-muted)' }}>{bar.label}</span>
              <span className="font-mono font-semibold" style={{ color: 'var(--ink-primary)' }}>
                {bar.val}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
              <div className="h-full rounded-full" style={{ width: bar.pct, backgroundColor: bar.tone }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
