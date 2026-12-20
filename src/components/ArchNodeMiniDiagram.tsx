import type { ArchNode } from '../data/profileData';

/**
 * Compact, theme-aware editorial mini-infographics rendered inside
 * the Mosadad Node Inspector panel so each of the 6 architecture cards
 * communicates its purpose visually in under 2 seconds.
 */
export function ArchNodeMiniDiagram({
  nodeId,
  securityMode
}: {
  nodeId: ArchNode['id'];
  securityMode: boolean;
}) {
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
      {nodeId === 'traffic' && (
        <svg viewBox="0 0 360 112" className="h-auto w-full" role="img" aria-label="UAE Traffic Authorities flow diagram">
          {/* Source Feeds */}
          <rect x="8" y="14" width="92" height="36" rx="9" fill={warmSoft} stroke={warmBorder} strokeWidth="1.2" />
          <text x="54" y="30" textAnchor="middle" fill={ink} fontSize="11" fontWeight="600">Rafid Feed</text>
          <text x="54" y="43" textAnchor="middle" fill={muted} fontSize="8.5">Incident Data</text>

          <rect x="8" y="62" width="92" height="36" rx="9" fill={warmSoft} stroke={warmBorder} strokeWidth="1.2" />
          <text x="54" y="78" textAnchor="middle" fill={ink} fontSize="11" fontWeight="600">Saaed Feed</text>
          <text x="54" y="91" textAnchor="middle" fill={muted} fontSize="8.5">Fault Reports</text>

          {/* Encrypted Pipe */}
          <line x1="100" y1="32" x2="148" y2="56" stroke={securityMode ? forest : accent} strokeWidth="1.5" strokeDasharray="4 4" className="svg-flow-slow" />
          <line x1="100" y1="80" x2="148" y2="56" stroke={securityMode ? forest : accent} strokeWidth="1.5" strokeDasharray="4 4" className="svg-flow-slow" />

          <rect x="148" y="34" width="82" height="44" rx="10" fill={securityMode ? forestSoft : infoSoft} stroke={securityMode ? forestBorder : infoBorder} strokeWidth="1.3" />
          <text x="189" y="53" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="600">TLS 1.2+</text>
          <text x="189" y="67" textAnchor="middle" fill={securityMode ? forest : muted} fontSize="8.5">Key Vault Auth</text>

          <line x1="230" y1="56" x2="262" y2="56" stroke={accent} strokeWidth="1.6" strokeDasharray="4 4" className="svg-flow" />

          {/* Target */}
          <rect x="262" y="28" width="90" height="56" rx="11" fill={accentSoft} stroke={accentBorder} strokeWidth="1.4" />
          <text x="307" y="52" textAnchor="middle" fill={ink} fontSize="12" fontWeight="700">IntHub</text>
          <text x="307" y="67" textAnchor="middle" fill={accent} fontSize="8.5" fontWeight="600">AKS Ingest</text>
        </svg>
      )}

      {nodeId === 'portals' && (
        <svg viewBox="0 0 360 112" className="h-auto w-full" role="img" aria-label="Entity and Admin Portals diagram">
          {/* Entity Browser */}
          <rect x="8" y="14" width="126" height="84" rx="10" fill={surface} stroke={accentBorder} strokeWidth="1.3" />
          <rect x="8" y="14" width="126" height="20" rx="10" fill={accentSoft} />
          <circle cx="20" cy="24" r="3" fill={warm} />
          <circle cx="30" cy="24" r="3" fill={accent} />
          <circle cx="40" cy="24" r="3" fill={forest} />
          <text x="71" y="51" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">Entity Portal</text>
          <text x="71" y="65" textAnchor="middle" fill={muted} fontSize="8.5">Insurance Companies</text>
          <rect x="28" y="75" width="86" height="14" rx="4" fill={accentSoft} />
          <text x="71" y="85" textAnchor="middle" fill={accent} fontSize="8" fontWeight="600">Angular 19 · Claims</text>

          {/* Admin Browser */}
          <rect x="148" y="14" width="126" height="84" rx="10" fill={surface} stroke={infoBorder} strokeWidth="1.3" />
          <rect x="148" y="14" width="126" height="20" rx="10" fill={infoSoft} />
          <circle cx="160" cy="24" r="3" fill={warm} />
          <circle cx="170" cy="24" r="3" fill={info} />
          <circle cx="180" cy="24" r="3" fill={forest} />
          <text x="211" y="51" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">Admin Portal</text>
          <text x="211" y="65" textAnchor="middle" fill={muted} fontSize="8.5">CBUAE &amp; RAK Oversight</text>
          <rect x="168" y="75" width="86" height="14" rx="4" fill={infoSoft} />
          <text x="211" y="85" textAnchor="middle" fill={info} fontSize="8" fontWeight="600">Live SLA &amp; Alerts</text>

          {/* Lock Shield */}
          <rect x="288" y="22" width="64" height="68" rx="10" fill={securityMode ? forestSoft : surface} stroke={securityMode ? forestBorder : line} strokeWidth="1.3" />
          <text x="320" y="48" textAnchor="middle" fill={securityMode ? forest : muted} fontSize="9.5" fontWeight="700">SCM</text>
          <text x="320" y="61" textAnchor="middle" fill={securityMode ? forest : muted} fontSize="9.5" fontWeight="700">LOCK</text>
          <text x="320" y="77" textAnchor="middle" fill={muted} fontSize="7.5">IP Allowlist</text>
        </svg>
      )}

      {nodeId === 'gateway' && (
        <svg viewBox="0 0 360 112" className="h-auto w-full" role="img" aria-label="APIM and Application Gateway WAF_v2 diagram">
          <rect x="8" y="34" width="66" height="44" rx="9" fill={surface} stroke={line} strokeWidth="1.2" />
          <text x="41" y="54" textAnchor="middle" fill={ink} fontSize="10" fontWeight="600">Clients</text>
          <text x="41" y="67" textAnchor="middle" fill={muted} fontSize="8">HTTPS</text>

          <line x1="74" y1="56" x2="96" y2="56" stroke={warm} strokeWidth="1.5" strokeDasharray="4 4" className="svg-flow" />

          <rect x="96" y="24" width="76" height="64" rx="10" fill={securityMode ? forestSoft : warmSoft} stroke={securityMode ? forestBorder : warmBorder} strokeWidth="1.4" />
          <text x="134" y="48" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">AppGW</text>
          <text x="134" y="62" textAnchor="middle" fill={securityMode ? forest : warm} fontSize="9" fontWeight="600">WAF_v2</text>
          <text x="134" y="76" textAnchor="middle" fill={muted} fontSize="7.5">NSG Locked</text>

          <line x1="172" y1="56" x2="194" y2="56" stroke={accent} strokeWidth="1.5" strokeDasharray="4 4" className="svg-flow" />

          <rect x="194" y="24" width="64" height="64" rx="10" fill={accentSoft} stroke={accentBorder} strokeWidth="1.4" />
          <text x="226" y="52" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">APIM</text>
          <text x="226" y="66" textAnchor="middle" fill={accent} fontSize="8" fontWeight="600">Rate Limit</text>

          {/* Route fan-out */}
          {['/claims', '/tenant', '/invoice', '/settle'].map((rt, i) => {
            const y = 20 + i * 24;
            return (
              <g key={rt}>
                <line x1="258" y1="56" x2="282" y2={y} stroke={info} strokeWidth="1.2" />
                <rect x="282" y={y - 9} width="70" height="18" rx="5" fill={infoSoft} stroke={infoBorder} strokeWidth="1" />
                <text x="317" y={y + 3} textAnchor="middle" fill={ink} fontSize="8.5" fontWeight="500">{rt}</text>
              </g>
            );
          })}
        </svg>
      )}

      {nodeId === 'aks' && (
        <svg viewBox="0 0 360 112" className="h-auto w-full" role="img" aria-label="AKS Cluster Core 2 to 8 nodes and 24 HPA diagram">
          <rect x="8" y="10" width="234" height="92" rx="12" fill={surface} stroke={accentBorder} strokeWidth="1.3" strokeDasharray="5 4" />
          <text x="20" y="26" fill={accent} fontSize="8.5" fontWeight="700">AKS · 2–8 NODES (D4as_v5)</text>
          {[
            ['Claims', 20, 36], ['IntHub', 94, 36], ['Invoice', 168, 36],
            ['Quote', 20, 66], ['Settle', 94, 66], ['Tenant', 168, 66]
          ].map(([name, x, y]) => (
            <g key={String(name)}>
              <rect x={Number(x)} y={Number(y)} width="62" height="22" rx="6" fill={accentSoft} stroke={accentBorder} strokeWidth="1" />
              <text x={Number(x) + 31} y={Number(y) + 14} textAnchor="middle" fill={ink} fontSize="8.5" fontWeight="600">{String(name)}</text>
            </g>
          ))}

          {/* Right metrics stack */}
          <rect x="254" y="10" width="98" height="27" rx="8" fill={infoSoft} stroke={infoBorder} strokeWidth="1.1" />
          <text x="303" y="22" textAnchor="middle" fill={ink} fontSize="9.5" fontWeight="700">24 HPA</text>
          <text x="303" y="32" textAnchor="middle" fill={muted} fontSize="7.5">CPU 70% · Mem 80%</text>

          <rect x="254" y="43" width="98" height="27" rx="8" fill={forestSoft} stroke={forestBorder} strokeWidth="1.1" />
          <text x="303" y="55" textAnchor="middle" fill={ink} fontSize="9.5" fontWeight="700">18 KV Keys</text>
          <text x="303" y="65" textAnchor="middle" fill={forest} fontSize="7.5">CSI Secret Store</text>

          <rect x="254" y="76" width="98" height="26" rx="8" fill={warmSoft} stroke={warmBorder} strokeWidth="1.1" />
          <text x="303" y="88" textAnchor="middle" fill={ink} fontSize="9" fontWeight="700">7 Services</text>
          <text x="303" y="98" textAnchor="middle" fill={muted} fontSize="7.5">.NET 8 + Kustomize</text>
        </svg>
      )}

      {nodeId === 'data' && (
        <svg viewBox="0 0 360 112" className="h-auto w-full" role="img" aria-label="Data, caching, messaging, and telemetry diagram">
          {[
            { title: 'MongoDB', sub: 'Private vCore', x: 10, bg: forestSoft, bd: forestBorder },
            { title: 'Redis', sub: 'Cache & Auth', x: 97, bg: warmSoft, bd: warmBorder },
            { title: 'Svc Bus', sub: 'Async Events', x: 184, bg: infoSoft, bd: infoBorder },
            { title: '91,724', sub: 'Migrated Blobs', x: 271, bg: accentSoft, bd: accentBorder }
          ].map((b) => (
            <g key={b.title}>
              <rect x={b.x} y="14" width="79" height="44" rx="10" fill={b.bg} stroke={b.bd} strokeWidth="1.2" />
              <text x={b.x + 39.5} y="34" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">{b.title}</text>
              <text x={b.x + 39.5} y="48" textAnchor="middle" fill={muted} fontSize="8">{b.sub}</text>
              <line x1={b.x + 39.5} y1="58" x2={b.x + 39.5} y2="70" stroke={line} strokeWidth="1.4" />
            </g>
          ))}
          <rect x="10" y="70" width="340" height="30" rx="9" fill={surface} stroke={accentBorder} strokeWidth="1.2" />
          <text x="180" y="88" textAnchor="middle" fill={ink} fontSize="9.5" fontWeight="600">
            30-Day VNet Flow Logs · 4 Alert Rules · Grafana + App Insights
          </text>
        </svg>
      )}

      {nodeId === 'wallets' && (
        <svg viewBox="0 0 360 112" className="h-auto w-full" role="img" aria-label="5-step UAE Bank Settlement rail diagram">
          {['Raise', 'Review', 'Negotiate', 'Settle', 'Reconcile'].map((st, idx) => {
            const x = 10 + idx * 70;
            const isActive = idx === 3;
            return (
              <g key={st}>
                <rect
                  x={x}
                  y="18"
                  width="60"
                  height="38"
                  rx="9"
                  fill={isActive ? accent : surface}
                  stroke={isActive ? accent : accentBorder}
                  strokeWidth="1.2"
                />
                <text
                  x={x + 30}
                  y="33"
                  textAnchor="middle"
                  fill={isActive ? 'var(--accent-ink)' : muted}
                  fontSize="7.5"
                  fontWeight="600"
                >
                  0{idx + 1}
                </text>
                <text
                  x={x + 30}
                  y="47"
                  textAnchor="middle"
                  fill={isActive ? 'var(--accent-ink)' : ink}
                  fontSize="8.8"
                  fontWeight="700"
                >
                  {st}
                </text>
                {idx < 4 && (
                  <line x1={x + 60} y1="37" x2={x + 70} y2="37" stroke={accent} strokeWidth="1.5" />
                )}
              </g>
            );
          })}
          <rect x="10" y="70" width="166" height="28" rx="8" fill={forestSoft} stroke={forestBorder} strokeWidth="1.1" />
          <text x="93" y="88" textAnchor="middle" fill={forest} fontSize="8.8" fontWeight="600">UAE Data Residency · PDPL</text>
          <rect x="184" y="70" width="166" height="28" rx="8" fill={infoSoft} stroke={infoBorder} strokeWidth="1.1" />
          <text x="267" y="88" textAnchor="middle" fill={ink} fontSize="8.8" fontWeight="600">SOC 2 → ISO 27001 Path</text>
        </svg>
      )}
    </div>
  );
}
