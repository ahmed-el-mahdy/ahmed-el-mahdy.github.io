/**
 * Compact, theme-aware mini-SVG infographics for each of the 10 ActionAI
 * DevSecOps pipeline stages inside the Stage Inspector card.
 */
export function ActionAIPipelineMiniDiagram({ step }: { step: string }) {
  const accent = 'var(--accent)';
  const accentSoft = 'var(--accent-soft)';
  const accentBorder = 'var(--accent-border)';
  const info = 'var(--slate-info)';
  const infoSoft = 'var(--slate-info-soft)';
  const infoBorder = 'var(--slate-info-border)';
  const forest = 'var(--forest)';
  const forestSoft = 'var(--forest-soft)';
  const forestBorder = 'var(--forest-border)';
  const warm = 'var(--accent-warm)';
  const warmSoft = 'var(--accent-warm-soft)';
  const warmBorder = 'var(--accent-warm-border)';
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
      {step === '01' && (
        <svg viewBox="0 0 360 88" className="h-auto w-full" role="img" aria-label="Setup and environment matrix diagram">
          <rect x="8" y="22" width="90" height="44" rx="10" fill={accentSoft} stroke={accentBorder} strokeWidth="1.3" />
          <text x="53" y="42" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">Git Branch</text>
          <text x="53" y="55" textAnchor="middle" fill={accent} fontSize="8">push / PR</text>
          <line x1="98" y1="44" x2="128" y2="44" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="128" y="16" width="92" height="56" rx="10" fill={surface} stroke={infoBorder} strokeWidth="1.3" />
          <text x="174" y="39" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700">Env Matrix</text>
          <text x="174" y="53" textAnchor="middle" fill={muted} fontSize="8">AKS · ACR · APIM</text>
          {['DEV', 'QA', 'STAGE'].map((env, i) => (
            <g key={env}>
              <line x1="220" y1="44" x2="252" y2={20 + i * 24} stroke={info} strokeWidth="1.2" />
              <rect x="252" y={11 + i * 24} width="98" height="18" rx="5" fill={i === 2 ? forestSoft : infoSoft} stroke={i === 2 ? forestBorder : infoBorder} strokeWidth="1" />
              <text x="301" y={23 + i * 24} textAnchor="middle" fill={ink} fontSize="8.5" fontWeight="600">{env} Scoped</text>
            </g>
          ))}
        </svg>
      )}

      {step === '02' && (
        <svg viewBox="0 0 360 88" className="h-auto w-full" role="img" aria-label="Retrieve secrets from Azure Key Vault">
          <rect x="8" y="20" width="98" height="48" rx="10" fill={infoSoft} stroke={infoBorder} strokeWidth="1.3" />
          <text x="57" y="42" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700">OIDC / SPN</text>
          <text x="57" y="55" textAnchor="middle" fill={muted} fontSize="8">Secrets User</text>
          <line x1="106" y1="44" x2="132" y2="44" stroke={forest} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="132" y="16" width="96" height="56" rx="10" fill={forestSoft} stroke={forestBorder} strokeWidth="1.4" />
          <text x="180" y="41" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">Key Vault</text>
          <text x="180" y="55" textAnchor="middle" fill={forest} fontSize="8" fontWeight="600">Encrypted Store</text>
          <line x1="228" y1="44" x2="254" y2="44" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="254" y="20" width="98" height="48" rx="10" fill={surface} stroke={accentBorder} strokeWidth="1.3" />
          <text x="303" y="42" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700">Masked Env</text>
          <text x="303" y="55" textAnchor="middle" fill={muted} fontSize="8">•••••• in Logs</text>
        </svg>
      )}

      {step === '03' && (
        <svg viewBox="0 0 360 88" className="h-auto w-full" role="img" aria-label="Unit tests and 80 percent coverage gate">
          <rect x="8" y="20" width="96" height="48" rx="10" fill={infoSoft} stroke={infoBorder} strokeWidth="1.3" />
          <text x="56" y="42" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">.NET 8 Test</text>
          <text x="56" y="55" textAnchor="middle" fill={muted} fontSize="8">Accounts-MS</text>
          <line x1="104" y1="44" x2="128" y2="44" stroke={accent} strokeWidth="1.5" />
          <rect x="128" y="18" width="128" height="52" rx="10" fill={surface} stroke={accentBorder} strokeWidth="1.3" />
          <text x="192" y="37" textAnchor="middle" fill={ink} fontSize="9.5" fontWeight="700">Coverage Target: 80%</text>
          <rect x="142" y="47" width="100" height="10" rx="5" fill={subtle} />
          <rect x="142" y="47" width="80" height="10" rx="5" fill={forest} />
          <line x1="256" y1="44" x2="280" y2="44" stroke={forest} strokeWidth="1.5" />
          <rect x="280" y="24" width="72" height="40" rx="10" fill={forestSoft} stroke={forestBorder} strokeWidth="1.3" />
          <text x="316" y="48" textAnchor="middle" fill={forest} fontSize="10" fontWeight="700">GATE ✓</text>
        </svg>
      )}

      {step === '04' && (
        <svg viewBox="0 0 360 88" className="h-auto w-full" role="img" aria-label="SonarQube static code analysis">
          <rect x="8" y="20" width="90" height="48" rx="10" fill={surface} stroke={line} strokeWidth="1.3" />
          <text x="53" y="42" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">Source</text>
          <text x="53" y="55" textAnchor="middle" fill={muted} fontSize="8">C# / .NET 8</text>
          <line x1="98" y1="44" x2="124" y2="44" stroke={warm} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="124" y="14" width="112" height="60" rx="11" fill={warmSoft} stroke={warmBorder} strokeWidth="1.4" />
          <text x="180" y="39" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">SonarQube</text>
          <text x="180" y="53" textAnchor="middle" fill={warm} fontSize="8" fontWeight="600">Smells · Bugs · SAST</text>
          <text x="180" y="65" textAnchor="middle" fill={muted} fontSize="7.5">Skip guard if offline</text>
          <line x1="236" y1="44" x2="262" y2="44" stroke={forest} strokeWidth="1.5" />
          <rect x="262" y="22" width="90" height="44" rx="10" fill={forestSoft} stroke={forestBorder} strokeWidth="1.3" />
          <text x="307" y="42" textAnchor="middle" fill={forest} fontSize="10" fontWeight="700">Quality Gate</text>
          <text x="307" y="55" textAnchor="middle" fill={muted} fontSize="8">Consistent</text>
        </svg>
      )}

      {step === '05' && (
        <svg viewBox="0 0 360 88" className="h-auto w-full" role="img" aria-label="Docker build and push to Azure ACR">
          <rect x="8" y="18" width="102" height="52" rx="10" fill={infoSoft} stroke={infoBorder} strokeWidth="1.3" />
          <text x="59" y="40" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700">Docker Build</text>
          <text x="59" y="54" textAnchor="middle" fill={muted} fontSize="8">Multi-stage .NET</text>
          <line x1="110" y1="44" x2="136" y2="44" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="136" y="24" width="92" height="40" rx="10" fill={accentSoft} stroke={accentBorder} strokeWidth="1.3" />
          <text x="182" y="42" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700">SHA Tag</text>
          <text x="182" y="54" textAnchor="middle" fill={accent} fontSize="8">Immutable</text>
          <line x1="228" y1="44" x2="254" y2="44" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="254" y="18" width="98" height="52" rx="10" fill={surface} stroke={accentBorder} strokeWidth="1.4" />
          <text x="303" y="40" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">Azure ACR</text>
          <text x="303" y="54" textAnchor="middle" fill={muted} fontSize="8">Private Registry</text>
        </svg>
      )}

      {step === '06' && (
        <svg viewBox="0 0 360 88" className="h-auto w-full" role="img" aria-label="Trivy container CVE scan">
          <rect x="8" y="20" width="88" height="48" rx="10" fill={surface} stroke={line} strokeWidth="1.3" />
          <text x="52" y="42" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700">ACR Image</text>
          <text x="52" y="55" textAnchor="middle" fill={muted} fontSize="8">Layers</text>
          <line x1="96" y1="44" x2="122" y2="44" stroke={warm} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="122" y="14" width="114" height="60" rx="11" fill={warmSoft} stroke={warmBorder} strokeWidth="1.4" />
          <text x="179" y="38" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">Trivy CVE</text>
          <text x="179" y="52" textAnchor="middle" fill={warm} fontSize="8" fontWeight="600">CRIT · HIGH · MED</text>
          <text x="179" y="64" textAnchor="middle" fill={muted} fontSize="7.5">Image Layer Scan</text>
          <line x1="236" y1="44" x2="262" y2="44" stroke={forest} strokeWidth="1.5" />
          <rect x="262" y="20" width="90" height="48" rx="10" fill={forestSoft} stroke={forestBorder} strokeWidth="1.3" />
          <text x="307" y="41" textAnchor="middle" fill={forest} fontSize="9.5" fontWeight="700">SARIF Tab</text>
          <text x="307" y="54" textAnchor="middle" fill={muted} fontSize="8">GH Security</text>
        </svg>
      )}

      {step === '07' && (
        <svg viewBox="0 0 360 88" className="h-auto w-full" role="img" aria-label="GitOps Helm sync via Argo CD">
          <rect x="8" y="20" width="94" height="48" rx="10" fill={surface} stroke={infoBorder} strokeWidth="1.3" />
          <text x="55" y="41" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700">Helm Commit</text>
          <text x="55" y="54" textAnchor="middle" fill={muted} fontSize="8">Image tag bump</text>
          <line x1="102" y1="44" x2="128" y2="44" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="128" y="16" width="104" height="56" rx="11" fill={accentSoft} stroke={accentBorder} strokeWidth="1.4" />
          <text x="180" y="41" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">Argo CD</text>
          <text x="180" y="55" textAnchor="middle" fill={accent} fontSize="8" fontWeight="600">App-of-Apps Sync</text>
          <line x1="232" y1="44" x2="258" y2="44" stroke={forest} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="258" y="20" width="94" height="48" rx="10" fill={forestSoft} stroke={forestBorder} strokeWidth="1.3" />
          <text x="305" y="41" textAnchor="middle" fill={forest} fontSize="10" fontWeight="700">AKS Pods</text>
          <text x="305" y="54" textAnchor="middle" fill={muted} fontSize="8">Declarative State</text>
        </svg>
      )}

      {step === '08' && (
        <svg viewBox="0 0 360 88" className="h-auto w-full" role="img" aria-label="Azure APIM OpenAPI import">
          <rect x="8" y="20" width="98" height="48" rx="10" fill={accentSoft} stroke={accentBorder} strokeWidth="1.3" />
          <text x="57" y="41" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700">OpenAPI /</text>
          <text x="57" y="54" textAnchor="middle" fill={accent} fontSize="9.5" fontWeight="600">Swagger JSON</text>
          <line x1="106" y1="44" x2="132" y2="44" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="132" y="16" width="96" height="56" rx="11" fill={infoSoft} stroke={infoBorder} strokeWidth="1.4" />
          <text x="180" y="41" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">Azure APIM</text>
          <text x="180" y="55" textAnchor="middle" fill={muted} fontSize="8">Auto Route Sync</text>
          <line x1="228" y1="44" x2="254" y2="44" stroke={forest} strokeWidth="1.5" />
          <rect x="254" y="20" width="98" height="48" rx="10" fill={forestSoft} stroke={forestBorder} strokeWidth="1.3" />
          <text x="303" y="41" textAnchor="middle" fill={forest} fontSize="10" fontWeight="700">0 Drift API</text>
          <text x="303" y="54" textAnchor="middle" fill={muted} fontSize="8">Dev · QA · Stage</text>
        </svg>
      )}

      {step === '09' && (
        <svg viewBox="0 0 360 88" className="h-auto w-full" role="img" aria-label="Integration and health check verification">
          <rect x="8" y="20" width="98" height="48" rx="10" fill={infoSoft} stroke={infoBorder} strokeWidth="1.3" />
          <text x="57" y="41" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700">AKS Rollout</text>
          <text x="57" y="54" textAnchor="middle" fill={muted} fontSize="8">Ready Probes</text>
          <line x1="106" y1="44" x2="132" y2="44" stroke={forest} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="132" y="18" width="96" height="52" rx="10" fill={forestSoft} stroke={forestBorder} strokeWidth="1.4" />
          <text x="180" y="41" textAnchor="middle" fill={forest} fontSize="11" fontWeight="700">HTTP 200</text>
          <text x="180" y="55" textAnchor="middle" fill={muted} fontSize="8">/healthz OK</text>
          <line x1="228" y1="44" x2="254" y2="44" stroke={accent} strokeWidth="1.5" />
          <rect x="254" y="20" width="98" height="48" rx="10" fill={surface} stroke={accentBorder} strokeWidth="1.3" />
          <text x="303" y="41" textAnchor="middle" fill={ink} fontSize="9.5" fontWeight="700">Service Mesh</text>
          <text x="303" y="54" textAnchor="middle" fill={accent} fontSize="8">Reachable ✓</text>
        </svg>
      )}

      {step === '10' && (
        <svg viewBox="0 0 360 88" className="h-auto w-full" role="img" aria-label="MS Teams engineering telemetry webhook">
          <rect x="8" y="20" width="98" height="48" rx="10" fill={accentSoft} stroke={accentBorder} strokeWidth="1.3" />
          <text x="57" y="41" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700">Run Metrics</text>
          <text x="57" y="54" textAnchor="middle" fill={muted} fontSize="8">Pass/Fail + Cov</text>
          <line x1="106" y1="44" x2="132" y2="44" stroke={warm} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="132" y="20" width="96" height="48" rx="10" fill={warmSoft} stroke={warmBorder} strokeWidth="1.3" />
          <text x="180" y="41" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700">KV Webhook</text>
          <text x="180" y="54" textAnchor="middle" fill={warm} fontSize="8">Secured URL</text>
          <line x1="228" y1="44" x2="254" y2="44" stroke={forest} strokeWidth="1.5" strokeDasharray="4 3" className="svg-flow" />
          <rect x="254" y="18" width="98" height="52" rx="10" fill={forestSoft} stroke={forestBorder} strokeWidth="1.4" />
          <text x="303" y="41" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700">MS Teams</text>
          <text x="303" y="54" textAnchor="middle" fill={forest} fontSize="8">Live Status Card</text>
        </svg>
      )}
    </div>
  );
}
