import { ArrowDown, ArrowRight, Boxes, CheckCircle2, CloudCog, ShieldCheck, AlertTriangle } from 'lucide-react';
import { MOSADAD_BEFORE_AFTER, MOSADAD_MIGRATION_PHASES } from '../data/profileData';

/**
 * Visual Cross-Subscription Migration Pipeline + 4-Env Progress Cards
 */
export function MosadadMigrationVisual() {
  const accent = 'var(--accent)';
  const accentSoft = 'var(--accent-soft)';
  const accentBorder = 'var(--accent-border)';
  const forest = 'var(--forest)';
  const forestSoft = 'var(--forest-soft)';
  const forestBorder = 'var(--forest-border)';
  const warm = 'var(--accent-warm)';
  const warmSoft = 'var(--accent-warm-soft)';
  const warmBorder = 'var(--accent-warm-border)';
  const info = 'var(--slate-info)';
  const infoSoft = 'var(--slate-info-soft)';
  const infoBorder = 'var(--slate-info-border)';
  const ink = 'var(--ink-primary)';
  const muted = 'var(--ink-muted)';
  const surface = 'var(--bg-surface)';
  const subtle = 'var(--bg-subtle)';
  const line = 'var(--border-hairline)';

  return (
    <div className="mt-8 space-y-5">
      {/* Hero Visual Pipeline SVG */}
      <div className="carbon-panel no-card-hover overflow-hidden p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: accent }}>
              Cross-Subscription Migration Flow · Same Entra Tenant
            </div>
            <h3 className="mt-0.5 text-lg font-bold sm:text-xl" style={{ color: ink }}>
              Legacy Azure Sub → Rebuilt IaC Target → 4/4 Envs Live
            </h3>
          </div>
          <span
            className="rounded-full border px-3 py-1 font-mono text-[11px] font-semibold"
            style={{ backgroundColor: forestSoft, borderColor: forestBorder, color: forest }}
          >
            4 / 4 ENVS · 100% PARITY
          </span>
        </div>

        <div className="rounded-xl border p-3.5" style={{ backgroundColor: subtle, borderColor: line }}>
          <svg
            viewBox="0 0 880 120"
            className="h-auto w-full"
            role="img"
            aria-label="Visual cross-subscription Azure migration pipeline from Legacy Sub to Terraform IaC, Kubernetes & Blobs, and 4 live environments"
          >
            {/* 1. Legacy */}
            <rect x="12" y="20" width="166" height="80" rx="12" fill={warmSoft} stroke={warmBorder} strokeWidth="1.4" />
            <text x="95" y="47" textAnchor="middle" fill={warm} fontSize="10" fontWeight="700">SOURCE (LEGACY)</text>
            <text x="95" y="66" textAnchor="middle" fill={ink} fontSize="13" fontWeight="700">Old Azure Sub</text>
            <text x="95" y="83" textAnchor="middle" fill={muted} fontSize="10">0 Docs · Drift Risk</text>

            <line x1="178" y1="60" x2="218" y2="60" stroke={warm} strokeWidth="2" strokeDasharray="5 4" className="svg-flow" />

            {/* 2. Terraform */}
            <rect x="218" y="20" width="166" height="80" rx="12" fill={accentSoft} stroke={accentBorder} strokeWidth="1.4" />
            <text x="301" y="47" textAnchor="middle" fill={accent} fontSize="10" fontWeight="700">STEP 1 · REBUILD</text>
            <text x="301" y="66" textAnchor="middle" fill={ink} fontSize="13" fontWeight="700">Terraform (iac)</text>
            <text x="301" y="83" textAnchor="middle" fill={muted} fontSize="10">0 Staging Drift</text>

            <line x1="384" y1="60" x2="424" y2="60" stroke={accent} strokeWidth="2" strokeDasharray="5 4" className="svg-flow" />

            {/* 3. K8s + Data */}
            <rect x="424" y="20" width="172" height="80" rx="12" fill={infoSoft} stroke={infoBorder} strokeWidth="1.4" />
            <text x="510" y="47" textAnchor="middle" fill={info} fontSize="10" fontWeight="700">STEP 2 · DEPLOY</text>
            <text x="510" y="66" textAnchor="middle" fill={ink} fontSize="13" fontWeight="700">K8s + 91,724 Blobs</text>
            <text x="510" y="83" textAnchor="middle" fill={muted} fontSize="10">18 Key Vault CSI Keys</text>

            <line x1="596" y1="60" x2="636" y2="60" stroke={forest} strokeWidth="2" strokeDasharray="5 4" className="svg-flow" />

            {/* 4. 4 Live Envs */}
            <rect x="636" y="14" width="232" height="92" rx="12" fill={forestSoft} stroke={forestBorder} strokeWidth="1.5" />
            <text x="752" y="36" textAnchor="middle" fill={forest} fontSize="10" fontWeight="700">TARGET · 100% PARITY</text>
            {['DEV', 'QA', 'STAGING', 'PROD'].map((env, i) => (
              <g key={env}>
                <rect
                  x={652 + i * 52}
                  y="48"
                  width="46"
                  height="26"
                  rx="6"
                  fill={i === 3 ? forest : surface}
                  stroke={forestBorder}
                  strokeWidth="1.1"
                />
                <text
                  x={675 + i * 52}
                  y="65"
                  textAnchor="middle"
                  fill={i === 3 ? 'var(--accent-ink)' : ink}
                  fontSize="8.5"
                  fontWeight="700"
                >
                  {env}
                </text>
              </g>
            ))}
            <text x="752" y="92" textAnchor="middle" fill={forest} fontSize="9.5" fontWeight="600">
              Security + CI/CD Upgraded ✓
            </text>
          </svg>
        </div>
      </div>

      {/* Compact Visual Environment Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {MOSADAD_MIGRATION_PHASES.map((phase, idx) => {
          const pct = (idx + 1) * 25;
          return (
            <div key={phase.env} className="carbon-panel flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-lg border px-2.5 py-1 font-mono text-xs font-bold"
                      style={{ backgroundColor: accentSoft, borderColor: accentBorder, color: accent }}
                    >
                      {phase.env}
                    </span>
                    <span className="text-xs font-medium" style={{ color: muted }}>
                      {phase.stage}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-bold" style={{ color: forest }}>
                    {pct}%
                  </span>
                </div>

                {/* Progress Rail */}
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: subtle }}>
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: forest }} />
                </div>

                {/* Visual Icon Summary Rows */}
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  <div className="rounded-xl border p-3" style={{ backgroundColor: subtle, borderColor: line }}>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase" style={{ color: info }}>
                      <CloudCog className="h-3.5 w-3.5" />
                      <span>Terraform IaC</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed" style={{ color: ink }}>
                      {phase.iacScope}
                    </p>
                  </div>
                  <div className="rounded-xl border p-3" style={{ backgroundColor: subtle, borderColor: line }}>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase" style={{ color: accent }}>
                      <Boxes className="h-3.5 w-3.5" />
                      <span>K8s Rollout</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed" style={{ color: ink }}>
                      {phase.k8sScope}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 border-t pt-3" style={{ borderColor: line }}>
                {phase.upgrades.map((u) => (
                  <span
                    key={u}
                    className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-medium"
                    style={{ backgroundColor: forestSoft, borderColor: forestBorder, color: forest }}
                  >
                    <CheckCircle2 className="h-3 w-3 shrink-0" />
                    <span className="truncate max-w-[210px]">{u}</span>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Visual Before vs. After Transformation Scorecard & Side-by-Side Flow Cards
 */
export function MosadadBeforeAfterVisual() {
  const forest = 'var(--forest)';
  const forestSoft = 'var(--forest-soft)';
  const forestBorder = 'var(--forest-border)';
  const warm = 'var(--accent-warm)';
  const warmSoft = 'var(--accent-warm-soft)';
  const warmBorder = 'var(--accent-warm-border)';
  const ink = 'var(--ink-primary)';
  const muted = 'var(--ink-muted)';
  const subtle = 'var(--bg-subtle)';
  const line = 'var(--border-hairline)';

  const meters = [
    { label: 'IaC Drift', before: 'Manual', after: '0% Drift', pct: 100 },
    { label: 'Public Exposure', before: 'AllowAll', after: 'Locked', pct: 100 },
    { label: 'Pod Scaling', before: 'Static', after: '24 HPA', pct: 100 },
    { label: 'Audit Docs', before: '0 Docs', after: 'Runbooks', pct: 100 }
  ];

  return (
    <div className="mt-8 space-y-5">
      {/* Visual Transformation Meters */}
      <div className="carbon-panel no-card-hover p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>
              Transformation Scorecard
            </div>
            <h3 className="mt-0.5 text-lg font-bold sm:text-xl" style={{ color: ink }}>
              Visual Impact: Before Recovery → After Stabilization
            </h3>
          </div>
          <span className="rounded-full border px-3 py-1 font-mono text-[11px] font-semibold" style={{ backgroundColor: forestSoft, borderColor: forestBorder, color: forest }}>
            ZERO DOWNTIME
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {meters.map((m) => (
            <div key={m.label} className="rounded-xl border p-3.5" style={{ backgroundColor: subtle, borderColor: line }}>
              <div className="text-xs font-semibold" style={{ color: ink }}>{m.label}</div>
              <div className="mt-2 flex items-center justify-between gap-1 font-mono text-[10px]">
                <span className="rounded px-1.5 py-0.5" style={{ backgroundColor: warmSoft, color: warm }}>{m.before}</span>
                <ArrowRight className="h-3 w-3 shrink-0" style={{ color: muted }} />
                <span className="rounded px-1.5 py-0.5 font-bold" style={{ backgroundColor: forestSoft, color: forest }}>{m.after}</span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-surface)' }}>
                <div className="h-full rounded-full" style={{ width: `${m.pct}%`, backgroundColor: forest }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Visual Before -> Arrow -> After Split Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {MOSADAD_BEFORE_AFTER.map((row) => (
          <div key={row.area} className="carbon-panel flex flex-col gap-3 p-5">
            <div className="flex items-center justify-between gap-2 border-b pb-2.5" style={{ borderColor: line }}>
              <span className="text-sm font-bold" style={{ color: ink }}>{row.area}</span>
              <span className="rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold" style={{ backgroundColor: forestSoft, color: forest }}>
                RESOLVED ✓
              </span>
            </div>

            <div className="grid items-stretch gap-2.5">
              <div className="flex items-start gap-2.5 rounded-xl border p-3" style={{ backgroundColor: warmSoft, borderColor: warmBorder }}>
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: warm }} />
                <div>
                  <div className="font-mono text-[9.5px] font-bold uppercase tracking-wider" style={{ color: warm }}>Before</div>
                  <p className="mt-0.5 text-xs leading-relaxed" style={{ color: ink }}>{row.before}</p>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border p-3" style={{ backgroundColor: forestSoft, borderColor: forestBorder }}>
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: forest }} />
                <div>
                  <div className="font-mono text-[9.5px] font-bold uppercase tracking-wider" style={{ color: forest }}>After</div>
                  <p className="mt-0.5 text-xs leading-relaxed" style={{ color: ink }}>{row.after}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
