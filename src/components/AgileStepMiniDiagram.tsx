/**
 * Tailored Before -> Guard -> Outcome visual storyboards for every story
 * in "How I Break Executive Decisions Into Team-Ready Delivery".
 * Designed so both executives and engineers grasp the exact problem & result in <2 seconds.
 */
export function AgileStepMiniDiagram({
  epicKey,
  storyKey,
  subtaskCount,
  status
}: {
  epicKey: string;
  storyKey: string;
  subtaskCount: number;
  status: string;
}) {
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
    <div
      className="rounded-xl border p-3.5 transition-colors"
      style={{ backgroundColor: subtle, borderColor: line }}
    >
      {storyKey === 'MEX-190' ? (
        <svg viewBox="0 0 420 108" className="h-auto w-full" role="img" aria-label="Network exposure risk reduction visual storyboard">
          <text x="10" y="16" fill={muted} fontSize="8.5" fontWeight="700">BEFORE → CONTROL → OUTCOME ({storyKey})</text>
          {/* Risk Before */}
          <rect x="10" y="26" width="118" height="66" rx="11" fill={warmSoft} stroke={warmBorder} strokeWidth="1.4" />
          <text x="69" y="47" textAnchor="middle" fill={warm} fontSize="8.5" fontWeight="700">RISK BEFORE</text>
          <text x="69" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">AllowAll NSG</text>
          <text x="69" y="77" textAnchor="middle" fill={muted} fontSize="8">Open SSH / DB / IPs</text>

          <line x1="128" y1="59" x2="152" y2="59" stroke={warm} strokeWidth="1.6" strokeDasharray="4 3" className="svg-flow" />

          {/* Control Applied */}
          <rect x="152" y="26" width="116" height="66" rx="11" fill={accentSoft} stroke={accentBorder} strokeWidth="1.4" />
          <text x="210" y="47" textAnchor="middle" fill={accent} fontSize="8.5" fontWeight="700">LOCK APPLIED</text>
          <text x="210" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">Office IP Rules</text>
          <text x="210" y="77" textAnchor="middle" fill={muted} fontSize="8">Clean Orphan IPs</text>

          <line x1="268" y1="59" x2="292" y2="59" stroke={forest} strokeWidth="1.6" strokeDasharray="4 3" className="svg-flow" />

          {/* Verified After */}
          <rect x="292" y="26" width="118" height="66" rx="11" fill={forestSoft} stroke={forestBorder} strokeWidth="1.4" />
          <text x="351" y="47" textAnchor="middle" fill={forest} fontSize="8.5" fontWeight="700">VERIFIED AFTER</text>
          <text x="351" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">HTTP 200 OK</text>
          <text x="351" y="77" textAnchor="middle" fill={forest} fontSize="8" fontWeight="600">0 Downtime ✓</text>
        </svg>
      ) : storyKey === 'MEX-191' ? (
        <svg viewBox="0 0 420 108" className="h-auto w-full" role="img" aria-label="App Service admin access control visual storyboard">
          <text x="10" y="16" fill={muted} fontSize="8.5" fontWeight="700">ADMIN ACCESS LOCKDOWN ({storyKey})</text>
          <rect x="10" y="26" width="118" height="66" rx="11" fill={warmSoft} stroke={warmBorder} strokeWidth="1.4" />
          <text x="69" y="47" textAnchor="middle" fill={warm} fontSize="8.5" fontWeight="700">ADMIN SURFACE</text>
          <text x="69" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">SCM / Kudu</text>
          <text x="69" y="77" textAnchor="middle" fill={muted} fontSize="8">Entity + Admin Portals</text>

          <line x1="128" y1="59" x2="152" y2="59" stroke={accent} strokeWidth="1.6" strokeDasharray="4 3" className="svg-flow" />

          <rect x="152" y="26" width="116" height="66" rx="11" fill={accentSoft} stroke={accentBorder} strokeWidth="1.4" />
          <text x="210" y="47" textAnchor="middle" fill={accent} fontSize="8.5" fontWeight="700">GUARDRAILS</text>
          <text x="210" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">Default Deny</text>
          <text x="210" y="77" textAnchor="middle" fill={muted} fontSize="8">TLS 1.2+ · Managed ID</text>

          <line x1="268" y1="59" x2="292" y2="59" stroke={forest} strokeWidth="1.6" strokeDasharray="4 3" className="svg-flow" />

          <rect x="292" y="26" width="118" height="66" rx="11" fill={forestSoft} stroke={forestBorder} strokeWidth="1.4" />
          <text x="351" y="47" textAnchor="middle" fill={forest} fontSize="8.5" fontWeight="700">TEAM IMPACT</text>
          <text x="351" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">CI/CD Intact</text>
          <text x="351" y="77" textAnchor="middle" fill={forest} fontSize="8" fontWeight="600">Zero Disruption ✓</text>
        </svg>
      ) : storyKey.startsWith('MEX-192') ? (
        <svg viewBox="0 0 420 108" className="h-auto w-full" role="img" aria-label="Monitoring readiness and Azure Policy governance diagram">
          <text x="10" y="16" fill={muted} fontSize="8.5" fontWeight="700">CENTRALIZED MONITORING &amp; POLICY ({storyKey})</text>
          {[
            ['Key Vault', 26],
            ['Storage', 50],
            ['Activity', 74]
          ].map(([label, y]) => (
            <g key={String(label)}>
              <rect x="10" y={Number(y)} width="92" height="20" rx="6" fill={infoSoft} stroke={infoBorder} strokeWidth="1.1" />
              <text x="56" y={Number(y) + 13} textAnchor="middle" fill={ink} fontSize="8.8" fontWeight="600">{String(label)} Logs</text>
              <line x1="102" y1={Number(y) + 10} x2="144" y2="59" stroke={accent} strokeWidth="1.3" strokeDasharray="3 3" className="svg-flow-slow" />
            </g>
          ))}

          <rect x="144" y="28" width="124" height="62" rx="11" fill={accentSoft} stroke={accentBorder} strokeWidth="1.4" />
          <text x="206" y="51" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">Log Analytics</text>
          <text x="206" y="65" textAnchor="middle" fill={accent} fontSize="8" fontWeight="600">UAE Policy · Audit First</text>
          <text x="206" y="78" textAnchor="middle" fill={muted} fontSize="7.5">Public IP Deny + Tags</text>

          <line x1="268" y1="59" x2="294" y2="59" stroke={forest} strokeWidth="1.6" strokeDasharray="4 3" className="svg-flow" />

          <rect x="294" y="28" width="116" height="62" rx="11" fill={forestSoft} stroke={forestBorder} strokeWidth="1.4" />
          <text x="352" y="50" textAnchor="middle" fill={forest} fontSize="8.5" fontWeight="700">EXECUTIVE BRIEF</text>
          <text x="352" y="65" textAnchor="middle" fill={ink} fontSize="9.8" fontWeight="700">Defender Matrix</text>
          <text x="352" y="78" textAnchor="middle" fill={muted} fontSize="7.5">Plan 1 vs Plan 2 Cost</text>
        </svg>
      ) : storyKey === 'MEX-185' ? (
        <svg viewBox="0 0 420 108" className="h-auto w-full" role="img" aria-label="Workload right-sizing diagram">
          <text x="10" y="16" fill={muted} fontSize="8.5" fontWeight="700">POD RIGHT-SIZING · 8 PROD PODS ({storyKey})</text>
          <rect x="10" y="26" width="118" height="66" rx="11" fill={warmSoft} stroke={warmBorder} strokeWidth="1.4" />
          <text x="69" y="47" textAnchor="middle" fill={warm} fontSize="8.5" fontWeight="700">BOTTLENECK</text>
          <text x="69" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">PDF OOM Risk</text>
          <text x="69" y="77" textAnchor="middle" fill={muted} fontSize="8">Unbalanced Limits</text>

          <line x1="128" y1="59" x2="152" y2="59" stroke={accent} strokeWidth="1.6" strokeDasharray="4 3" className="svg-flow" />

          <rect x="152" y="26" width="116" height="66" rx="11" fill={accentSoft} stroke={accentBorder} strokeWidth="1.4" />
          <text x="210" y="47" textAnchor="middle" fill={accent} fontSize="8.5" fontWeight="700">TUNED SPEC</text>
          <text x="210" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">1 vCPU / 2Gi</text>
          <text x="210" y="77" textAnchor="middle" fill={muted} fontSize="8">Kustomize Overlays</text>

          <line x1="268" y1="59" x2="292" y2="59" stroke={forest} strokeWidth="1.6" strokeDasharray="4 3" className="svg-flow" />

          <rect x="292" y="26" width="118" height="66" rx="11" fill={forestSoft} stroke={forestBorder} strokeWidth="1.4" />
          <text x="351" y="47" textAnchor="middle" fill={forest} fontSize="8.5" fontWeight="700">RESULT</text>
          <text x="351" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">0 OOM Crashes</text>
          <text x="351" y="77" textAnchor="middle" fill={forest} fontSize="8" fontWeight="600">Grafana Baselines ✓</text>
        </svg>
      ) : storyKey.startsWith('MEX-186') ? (
        <svg viewBox="0 0 420 108" className="h-auto w-full" role="img" aria-label="AKS Cluster Autoscaler and 24 HPA visual diagram">
          <text x="10" y="16" fill={muted} fontSize="8.5" fontWeight="700">ELASTIC AUTOSCALING ({storyKey})</text>
          <rect x="10" y="26" width="118" height="66" rx="11" fill={infoSoft} stroke={infoBorder} strokeWidth="1.4" />
          <text x="69" y="47" textAnchor="middle" fill={info} fontSize="8.5" fontWeight="700">CLUSTER POOL</text>
          <text x="69" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">2 → 8 Nodes</text>
          <text x="69" y="77" textAnchor="middle" fill={muted} fontSize="8">Standard_D4as_v5</text>

          <line x1="128" y1="59" x2="152" y2="59" stroke={accent} strokeWidth="1.6" strokeDasharray="4 3" className="svg-flow" />

          <rect x="152" y="26" width="116" height="66" rx="11" fill={accentSoft} stroke={accentBorder} strokeWidth="1.4" />
          <text x="210" y="47" textAnchor="middle" fill={accent} fontSize="8.5" fontWeight="700">POD SCALING</text>
          <text x="210" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">24 HPA Rules</text>
          <text x="210" y="77" textAnchor="middle" fill={muted} fontSize="8">CPU 70% · Mem 80%</text>

          <line x1="268" y1="59" x2="292" y2="59" stroke={forest} strokeWidth="1.6" strokeDasharray="4 3" className="svg-flow" />

          <rect x="292" y="26" width="118" height="66" rx="11" fill={forestSoft} stroke={forestBorder} strokeWidth="1.4" />
          <text x="351" y="47" textAnchor="middle" fill={forest} fontSize="8.5" fontWeight="700">GOVERNANCE</text>
          <text x="351" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">Terraform Sync</text>
          <text x="351" y="77" textAnchor="middle" fill={forest} fontSize="8" fontWeight="600">Runbooks Live ✓</text>
        </svg>
      ) : (
        <svg viewBox="0 0 420 108" className="h-auto w-full" role="img" aria-label={`Agile breakdown from Epic ${epicKey} to Story ${storyKey}`}>
          <text x="10" y="16" fill={muted} fontSize="8.5" fontWeight="700">VISION → EPIC → {subtaskCount} SUB-TASKS ({status})</text>
          <rect x="10" y="26" width="118" height="66" rx="11" fill={surface} stroke={warmBorder} strokeWidth="1.4" />
          <text x="69" y="47" textAnchor="middle" fill={warm} fontSize="8.5" fontWeight="700">LEGACY SUB</text>
          <text x="69" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">0 Docs State</text>
          <text x="69" y="77" textAnchor="middle" fill={muted} fontSize="8">Manual Setup</text>

          <line x1="128" y1="59" x2="152" y2="59" stroke={accent} strokeWidth="1.6" strokeDasharray="4 3" className="svg-flow" />

          <rect x="152" y="26" width="116" height="66" rx="11" fill={accentSoft} stroke={accentBorder} strokeWidth="1.4" />
          <text x="210" y="47" textAnchor="middle" fill={accent} fontSize="8.5" fontWeight="700">TERRAFORM + KV</text>
          <text x="210" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">91,724 Blobs</text>
          <text x="210" y="77" textAnchor="middle" fill={muted} fontSize="8">18 KV CSI Keys</text>

          <line x1="268" y1="59" x2="292" y2="59" stroke={forest} strokeWidth="1.6" strokeDasharray="4 3" className="svg-flow" />

          <rect x="292" y="26" width="118" height="66" rx="11" fill={forestSoft} stroke={forestBorder} strokeWidth="1.4" />
          <text x="351" y="47" textAnchor="middle" fill={forest} fontSize="8.5" fontWeight="700">DELIVERED</text>
          <text x="351" y="63" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">4/4 Envs Live</text>
          <text x="351" y="77" textAnchor="middle" fill={forest} fontSize="8" fontWeight="600">100% Parity ✓</text>
        </svg>
      )}
    </div>
  );
}
