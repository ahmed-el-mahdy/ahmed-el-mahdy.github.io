import { motion } from 'framer-motion';

/** 1. Mosadad Live Motion Architecture & Cross-Subscription Migration Infographic */
export function MosadadInfographic() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="carbon-panel no-card-hover mt-8 overflow-hidden p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#26d7c2]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#26d7c2]" />
            <span>LIVE MOTION INFOGRAPHIC 01 // AZURE ARCHITECTURE &amp; SUBSCRIPTION MIGRATION</span>
          </div>
          <div className="mt-0.5 text-sm font-semibold text-white">
            Live Data Flow: UAE Traffic Authorities &amp; Portals → APIM/WAF → AKS Core → Bank Settlement
          </div>
        </div>
        <span className="border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
          SOC 2 → ISO 27001 · UAE PDPL · 0 STAGING DRIFT
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox="0 0 1120 340" className="h-auto w-full min-w-[760px]" role="img" aria-label="Animated Mosadad Azure Platform and Cross-Subscription Migration Infographic">
          <defs>
            <linearGradient id="secBox" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(16,185,129,0.12)" />
              <stop offset="100%" stopColor="rgba(38,215,194,0.03)" />
            </linearGradient>
            <filter id="orbGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <marker id="arrowTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#26d7c2" />
            </marker>
            <marker id="arrowAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f5b84b" />
            </marker>
          </defs>

          {/* Animated Outer Security & UAE Data Residency Perimeter */}
          <rect
            x="210"
            y="14"
            width="690"
            height="218"
            rx="6"
            fill="url(#secBox)"
            stroke="#10b981"
            strokeOpacity="0.6"
            className="svg-flow-slow"
          />
          <text x="226" y="34" fill="#34d399" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            AZURE UAE NORTH &amp; CENTRAL PERIMETER // NSG HARDENED · POLICY DENY PUBLIC IP · 30-DAY VNET FLOW LOGS
          </text>

          {/* Node 1: Traffic Authorities */}
          <rect x="14" y="54" width="168" height="72" rx="4" fill="#0a0f17" stroke="#38bdf8" strokeOpacity="0.7" />
          <text x="26" y="76" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace">TRAFFIC FEEDS</text>
          <text x="26" y="96" fill="#ffffff" fontSize="13" fontWeight="700">Rafid &amp; Saaed</text>
          <text x="26" y="114" fill="#94a3b8" fontSize="10">Real-time UAE accidents</text>

          {/* Node 2: Users & Portals */}
          <rect x="14" y="144" width="168" height="72" rx="4" fill="#0a0f17" stroke="#26d7c2" strokeOpacity="0.7" />
          <text x="26" y="166" fill="#26d7c2" fontSize="10" fontFamily="JetBrains Mono, monospace">2 ANGULAR PORTALS</text>
          <text x="26" y="186" fill="#ffffff" fontSize="13" fontWeight="700">Entity &amp; Admin</text>
          <text x="26" y="204" fill="#94a3b8" fontSize="10">Insurers + CBUAE/RAK</text>

          {/* Animated Flow Arrows */}
          <path id="mosadadPathTop" d="M 182 90 L 230 120 L 434 133 L 708 133 L 932 133" fill="none" stroke="none" />
          <path id="mosadadPathBot" d="M 182 180 L 230 148 L 434 133 L 708 133 L 932 133" fill="none" stroke="none" />

          <line x1="182" y1="90" x2="226" y2="120" stroke="#26d7c2" strokeWidth="1.8" className="svg-flow" markerEnd="url(#arrowTeal)" />
          <line x1="182" y1="180" x2="226" y2="148" stroke="#26d7c2" strokeWidth="1.8" className="svg-flow" markerEnd="url(#arrowTeal)" />

          {/* Node 3: Edge APIM + AppGW WAF */}
          <rect x="232" y="78" width="160" height="110" rx="4" fill="#101622" stroke="#26d7c2" strokeWidth="1.4" />
          <text x="246" y="100" fill="#26d7c2" fontSize="10" fontFamily="JetBrains Mono, monospace">EDGE CONTROL</text>
          <text x="246" y="120" fill="#ffffff" fontSize="13" fontWeight="700">APIM + WAF_v2</text>
          <text x="246" y="139" fill="#cbd5e1" fontSize="10">• Auto Swagger Import</text>
          <text x="246" y="155" fill="#cbd5e1" fontSize="10">• SCM Locked (MEX-191)</text>
          <text x="246" y="171" fill="#cbd5e1" fontSize="10">• Azure Firewall + B2C</text>

          <line x1="392" y1="133" x2="430" y2="133" stroke="#26d7c2" strokeWidth="2" className="svg-flow" markerEnd="url(#arrowTeal)" />

          {/* Node 4: AKS Core with Live Pulsing Pods */}
          <rect x="436" y="54" width="234" height="158" rx="4" fill="#0d1522" stroke="#38bdf8" strokeWidth="1.6" />
          <text x="450" y="76" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace">4 AKS CLUSTERS (k8s-manifests)</text>
          <text x="450" y="96" fill="#ffffff" fontSize="14" fontWeight="700">7 .NET 8 Microservices</text>
          {[
            { x: 450, y: 106, w: 66, label: 'Claims', stroke: '#26d7c2', delay: '0s' },
            { x: 522, y: 106, w: 66, label: 'IntHub', stroke: '#26d7c2', delay: '0.4s' },
            { x: 594, y: 106, w: 64, label: 'Tenant', stroke: '#26d7c2', delay: '0.8s' },
            { x: 450, y: 134, w: 66, label: 'Invoice', stroke: '#38bdf8', delay: '1.2s' },
            { x: 522, y: 134, w: 66, label: 'Quotation', stroke: '#38bdf8', delay: '1.6s' },
            { x: 594, y: 134, w: 64, label: 'Settle', stroke: '#38bdf8', delay: '2.0s' }
          ].map((pod) => (
            <g key={pod.label} className="svg-pulse" style={{ animationDelay: pod.delay }}>
              <rect x={pod.x} y={pod.y} width={pod.w} height="22" rx="2" fill="#162235" stroke={pod.stroke} strokeOpacity="0.7" />
              <text x={pod.x + 8} y={pod.y + 15} fill="#e2e8f0" fontSize="10" fontFamily="JetBrains Mono, monospace">
                {pod.label}
              </text>
            </g>
          ))}
          <text x="450" y="176" fill="#34d399" fontSize="10" fontFamily="JetBrains Mono, monospace">HPA: 24 policies (70% CPU / 80% Mem)</text>
          <text x="450" y="194" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">Nodes: 2–8 Standard_D4as_v5 + TriggerHub</text>

          <line x1="670" y1="133" x2="704" y2="133" stroke="#26d7c2" strokeWidth="2" className="svg-flow" markerEnd="url(#arrowTeal)" />

          {/* Node 5: Data & Vault */}
          <rect x="710" y="54" width="174" height="158" rx="4" fill="#101622" stroke="#10b981" strokeOpacity="0.75" />
          <text x="724" y="76" fill="#34d399" fontSize="10" fontFamily="JetBrains Mono, monospace">DATA &amp; SECRETS</text>
          <text x="724" y="96" fill="#ffffff" fontSize="13" fontWeight="700">State &amp; Vault Core</text>
          <text x="724" y="118" fill="#cbd5e1" fontSize="10">• MongoDB (Private Subnet)</text>
          <text x="724" y="136" fill="#cbd5e1" fontSize="10">• Redis Token Blacklist</text>
          <text x="724" y="154" fill="#cbd5e1" fontSize="10">• 18-Key Key Vault CSI</text>
          <text x="724" y="172" fill="#cbd5e1" fontSize="10">• 91,724 Blobs + ServiceBus</text>
          <text x="724" y="192" fill="#26d7c2" fontSize="10" fontFamily="JetBrains Mono, monospace">Grafana · Prometheus · Alerts</text>

          <line x1="884" y1="133" x2="928" y2="133" stroke="#26d7c2" strokeWidth="2" className="svg-flow" markerEnd="url(#arrowTeal)" />

          {/* Node 6: Bank Settlement */}
          <rect x="934" y="74" width="172" height="118" rx="4" fill="#0a0f17" stroke="#f5b84b" strokeOpacity="0.8" />
          <text x="948" y="96" fill="#f5b84b" fontSize="10" fontFamily="JetBrains Mono, monospace">HUB71 · CBUAE</text>
          <text x="948" y="116" fill="#ffffff" fontSize="13" fontWeight="700">UAE Bank Wallets</text>
          <text x="948" y="137" fill="#cbd5e1" fontSize="10">Virtual pre-funded</text>
          <text x="948" y="153" fill="#cbd5e1" fontSize="10">inter-insurer settlement</text>
          <text x="948" y="173" fill="#34d399" fontSize="10" fontFamily="JetBrains Mono, monospace">Days, not months ✓</text>

          {/* Moving Glowing Data Packets Along Architecture */}
          <circle r="4" fill="#26d7c2" filter="url(#orbGlow)">
            <animateMotion dur="4.2s" repeatCount="indefinite" path="M 182 90 L 230 120 L 392 133 L 436 133 L 670 133 L 710 133 L 934 133" />
          </circle>
          <circle r="3.5" fill="#38bdf8" filter="url(#orbGlow)">
            <animateMotion dur="4.2s" begin="2.1s" repeatCount="indefinite" path="M 182 180 L 230 148 L 392 133 L 436 133 L 670 133 L 710 133 L 934 133" />
          </circle>

          {/* Bottom Strip: Animated Cross-Subscription Migration Pipeline */}
          <rect x="14" y="252" width="1092" height="74" rx="4" fill="#0a0f17" stroke="#242c3c" />
          <text x="30" y="274" fill="#f5b84b" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            CROSS-SUBSCRIPTION MIGRATION (SAME ENTRA TENANT) // RE-PROVISIONED VIA TERRAFORM (iac) + k8s-manifests
          </text>

          {[
            { x: 30, label: 'LEGACY SUB', sub: 'Undocumented baseline', color: '#94a3b8' },
            { x: 245, label: '01 · DEV', sub: 'Terraform iac + manifests', color: '#38bdf8' },
            { x: 460, label: '02 · QA', sub: 'B2C + APIM + HPA', color: '#38bdf8' },
            { x: 675, label: '03 · STAGING2', sub: '91,724 blobs · 0 drift', color: '#26d7c2' },
            { x: 890, label: '04 · PROD LIVE', sub: '100% parity + upgrades', color: '#10b981' }
          ].map((step, i) => (
            <g key={step.label}>
              <rect x={step.x} y="284" width="182" height="32" rx="3" fill="#101622" stroke={step.color} strokeOpacity="0.7" />
              <text x={step.x + 10} y="299" fill={step.color} fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                {step.label}
              </text>
              <text x={step.x + 10} y="311" fill="#cbd5e1" fontSize="9.5">
                {step.sub}
              </text>
              {i < 4 && (
                <line
                  x1={step.x + 182}
                  y1="300"
                  x2={step.x + 210}
                  y2="300"
                  stroke="#f5b84b"
                  strokeWidth="1.8"
                  className="svg-flow"
                  markerEnd="url(#arrowAmber)"
                />
              )}
            </g>
          ))}

          {/* Moving Migration Signal Orb */}
          <circle r="3.5" fill="#f5b84b" filter="url(#orbGlow)">
            <animateMotion dur="5s" repeatCount="indefinite" path="M 120 300 L 980 300" />
          </circle>
        </svg>
      </div>
    </motion.div>
  );
}

/** 2. ActionAI Live Motion 10-Stage DevSecOps Pipeline Infographic */
export function ActionAIInfographic() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="carbon-panel no-card-hover mt-8 overflow-hidden p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sky-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
            <span>LIVE MOTION INFOGRAPHIC 02 // ACCOUNTS-MS 10-STAGE DEVSECOPS PIPELINE</span>
          </div>
          <div className="mt-0.5 text-sm font-semibold text-white">
            Automated Artifact Flow: Key Vault → Unit Tests → SonarQube → Docker/ACR → Trivy → Argo CD → APIM
          </div>
        </div>
        <span className="border border-sky-500/40 bg-sky-500/10 px-2.5 py-1 font-mono text-[10px] text-sky-300">
          DEV · QA · STAGING VERIFIED
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox="0 0 1120 225" className="h-auto w-full min-w-[760px]" role="img" aria-label="Animated ActionAI 10-Stage DevSecOps CI/CD Pipeline Infographic">
          <defs>
            <filter id="skyGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <marker id="arrowSky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
            </marker>
            <marker id="arrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
            </marker>
          </defs>

          {/* Row 1: Stages 01 -> 05 */}
          {[
            { x: 16, num: '01', name: 'Setup Matrix', sub: 'Env + Branch guard', color: '#38bdf8' },
            { x: 236, num: '02', name: 'Key Vault Secrets', sub: 'SP RBAC + Masked CI', color: '#10b981' },
            { x: 456, num: '03', name: '.NET Unit Tests', sub: '80% coverage gate', color: '#38bdf8' },
            { x: 676, num: '04', name: 'SonarQube Gate', sub: 'Static code quality', color: '#26d7c2' },
            { x: 896, num: '05', name: 'Docker -> ACR', sub: 'Immutable SHA tag', color: '#38bdf8' }
          ].map((node, idx) => (
            <g key={node.num}>
              <rect x={node.x} y="18" width="194" height="66" rx="4" fill="#0a0f17" stroke={node.color} strokeOpacity="0.7" />
              <text x={node.x + 12} y="38" fill={node.color} fontSize="10" fontFamily="JetBrains Mono, monospace">JOB {node.num}</text>
              <text x={node.x + 12} y="56" fill="#ffffff" fontSize="12.5" fontWeight="700">{node.name}</text>
              <text x={node.x + 12} y="73" fill="#94a3b8" fontSize="10">{node.sub}</text>
              {idx < 4 && (
                <line x1={node.x + 194} y1="51" x2={node.x + 232} y2="51" stroke="#38bdf8" strokeWidth="1.8" className="svg-flow" markerEnd="url(#arrowSky)" />
              )}
            </g>
          ))}

          {/* Animated Serpentine Connector 05 -> 06 */}
          <path
            d="M 993 84 L 993 108 L 113 108 L 113 130"
            fill="none"
            stroke="#26d7c2"
            strokeWidth="1.8"
            className="svg-flow"
            markerEnd="url(#arrowGreen)"
          />

          {/* Row 2: Stages 06 -> 10 */}
          {[
            { x: 16, num: '06', name: 'Trivy CVE Scan', sub: 'SARIF -> GH Security', color: '#10b981' },
            { x: 236, num: '07', name: 'Helm + Argo CD', sub: 'GitOps App-of-Apps', color: '#26d7c2' },
            { x: 456, num: '08', name: 'APIM Auto-Import', sub: 'OpenAPI / Swagger', color: '#38bdf8' },
            { x: 676, num: '09', name: 'Health Checks', sub: 'Dev / QA / Staging', color: '#10b981' },
            { x: 896, num: '10', name: 'Teams Telemetry', sub: 'Live status card ✓', color: '#f5b84b' }
          ].map((node, idx) => (
            <g key={node.num}>
              <rect x={node.x} y="136" width="194" height="66" rx="4" fill="#101622" stroke={node.color} strokeOpacity="0.75" />
              <text x={node.x + 12} y="156" fill={node.color} fontSize="10" fontFamily="JetBrains Mono, monospace">JOB {node.num}</text>
              <text x={node.x + 12} y="174" fill="#ffffff" fontSize="12.5" fontWeight="700">{node.name}</text>
              <text x={node.x + 12} y="191" fill="#94a3b8" fontSize="10">{node.sub}</text>
              {idx < 4 && (
                <line x1={node.x + 194} y1="169" x2={node.x + 232} y2="169" stroke="#10b981" strokeWidth="1.8" className="svg-flow" markerEnd="url(#arrowGreen)" />
              )}
            </g>
          ))}

          {/* Live CI/CD Build Packet Traversing All 10 Jobs */}
          <circle r="4.5" fill="#26d7c2" filter="url(#skyGlow)">
            <animateMotion
              dur="6.5s"
              repeatCount="indefinite"
              path="M 113 51 L 993 51 L 993 108 L 113 108 L 113 169 L 993 169"
            />
          </circle>
        </svg>
      </div>
    </motion.div>
  );
}

/** 3. Agile Vision -> Epic -> Story -> Sub-task -> Ownership Motion Infographic */
export function AgileFlowInfographic() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="carbon-panel no-card-hover mt-8 overflow-hidden p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
            <span>LIVE MOTION INFOGRAPHIC 03 // AGILE DELIVERY &amp; STAKEHOLDER ALIGNMENT LOOP</span>
          </div>
          <div className="mt-0.5 text-sm font-semibold text-white">
            Executive Vision Flowing Continuously Into Scoped Jira Epics, Daily Standup Ownership &amp; Production Proof
          </div>
        </div>
        <span className="border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] text-amber-300">
          DAILY STANDUPS + WEEKLY PO REVIEWS
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox="0 0 1120 140" className="h-auto w-full min-w-[760px]" role="img" aria-label="Animated Agile Leadership and Jira Decomposition Flow">
          <defs>
            <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <marker id="arrowGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f5b84b" />
            </marker>
          </defs>

          {[
            { x: 14, tag: 'WEEKLY REVIEW', title: 'Business Vision', line1: 'Management & POs', line2: 'Cost & SOC 2 goals', color: '#f5b84b' },
            { x: 236, tag: 'JIRA BOARD', title: 'Scoped Epics', line1: 'MEX-167 (35/31 pts)', line2: 'MEX-181 Autoscaling', color: '#38bdf8' },
            { x: 458, tag: 'DECOMPOSITION', title: 'Stories & Tasks', line1: 'MEX-185..205 slices', line2: 'Clear acceptance criteria', color: '#26d7c2' },
            { x: 680, tag: 'DAILY STANDUP', title: 'Team Ownership', line1: 'Assign & unblock devs', line2: 'Feed configs & runbooks', color: '#26d7c2' },
            { x: 902, tag: 'VERIFIED IMPACT', title: 'Live Delivery', line1: '0-downtime releases', line2: 'Confluence & audit proof', color: '#10b981' }
          ].map((col, idx) => (
            <g key={col.title}>
              <rect x={col.x} y="16" width="196" height="106" rx="4" fill="#0a0f17" stroke={col.color} strokeOpacity="0.75" />
              <text x={col.x + 12} y="38" fill={col.color} fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                {col.tag}
              </text>
              <text x={col.x + 12} y="60" fill="#ffffff" fontSize="14" fontWeight="700">{col.title}</text>
              <text x={col.x + 12} y="83" fill="#cbd5e1" fontSize="10.5">• {col.line1}</text>
              <text x={col.x + 12} y="102" fill="#94a3b8" fontSize="10.5">• {col.line2}</text>
              {idx < 4 && (
                <line x1={col.x + 196} y1="69" x2={col.x + 232} y2="69" stroke="#f5b84b" strokeWidth="1.8" className="svg-flow" markerEnd="url(#arrowGold)" />
              )}
            </g>
          ))}

          {/* Moving Agile Sprint Pulse */}
          <circle r="4" fill="#f5b84b" filter="url(#goldGlow)">
            <animateMotion dur="4.6s" repeatCount="indefinite" path="M 112 69 L 1000 69" />
          </circle>
        </svg>
      </div>
    </motion.div>
  );
}

/** 4. Career Progression & Multi-Cloud Mastery Live Motion Infographic */
export function CareerEvolutionInfographic() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="carbon-panel no-card-hover mt-10 overflow-hidden p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#26d7c2]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#26d7c2]" />
            <span>LIVE MOTION INFOGRAPHIC 04 // 2018–2026 CAREER &amp; CLOUD PLATFORM EVOLUTION</span>
          </div>
          <div className="mt-0.5 text-sm font-semibold text-white">
            Continuous Trajectory from 2018 Graduation &amp; ITI System Administration to Enterprise Multi-Cloud Kubernetes &amp; AI Platforms
          </div>
        </div>
        <span className="border border-[#26d7c2]/40 bg-[#26d7c2]/10 px-2.5 py-1 font-mono text-[10px] text-[#26d7c2]">
          ITI SYSADMIN · AWS SAA · SC-300 · CKA-READY
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox="0 0 1120 158" className="h-auto w-full min-w-[820px]" role="img" aria-label="Animated 2018 to 2026 DevOps and Cloud Career Evolution Infographic">
          <line x1="56" y1="60" x2="1064" y2="60" stroke="#1e293b" strokeWidth="4" />
          <line x1="56" y1="60" x2="1064" y2="60" stroke="#26d7c2" strokeWidth="2.2" className="svg-flow-slow" />

          {[
            { x: 82, year: '2018', title: 'Graduated & ITI', detail: '4-Mo SysAdmin Diploma', delay: '0s', current: false },
            { x: 268, year: '2019–2020', title: 'Shatta Infra', detail: 'SysAdmin · Proxmox, VPN', delay: '0.4s', current: false },
            { x: 454, year: '2021–2025', title: 'Julfar Cloud', detail: 'AWS, Linux, Bash (99.9%)', delay: '0.8s', current: false },
            { x: 640, year: '2023–2025', title: 'Certified Cloud', detail: 'AWS SAA · SC-300 · Udacity', delay: '1.2s', current: false },
            { x: 826, year: '2026', title: 'Mosadad & ActionAI', detail: '4 AKS · Cross-Sub · SOC 2', delay: '1.6s', current: false },
            { x: 1018, year: 'DEC 2026 →', title: 'Hyundai AutoEver', detail: 'Hyundai & Genesis · DE', delay: '2.0s', current: true }
          ].map((m) => (
            <g key={m.year}>
              <circle cx={m.x} cy="60" r="15" fill="none" stroke={m.current ? '#10b981' : '#26d7c2'} strokeOpacity="0.5" className="svg-pulse" style={{ animationDelay: m.delay }} />
              <circle cx={m.x} cy="60" r="9" fill="#05080d" stroke={m.current ? '#10b981' : '#26d7c2'} strokeWidth="2.8" />
              <circle cx={m.x} cy="60" r="3.5" fill={m.current ? '#10b981' : '#26d7c2'} />
              <text x={m.x} y="30" textAnchor="middle" fill={m.current ? '#34d399' : '#26d7c2'} fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                {m.year}
              </text>
              <text x={m.x} y="95" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
                {m.title}
              </text>
              <text x={m.x} y="117" textAnchor="middle" fill="#94a3b8" fontSize="9.8">
                {m.detail}
              </text>
            </g>
          ))}

          <circle r="4" fill="#10b981">
            <animateMotion dur="5.6s" repeatCount="indefinite" path="M 56 60 L 1064 60" />
          </circle>
        </svg>
      </div>
    </motion.div>
  );
}
