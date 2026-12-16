import { motion } from 'framer-motion';

interface RepoDiagramSpec {
  accent: string;
  badge: string;
  nodes: [string, string, string];
  subs: [string, string, string];
}

const REPO_DIAGRAMS: Record<string, RepoDiagramSpec> = {
  'azure-aks-platform': {
    accent: '#26d7c2',
    badge: 'TERRAFORM MODULES',
    nodes: ['Hub-Spoke', 'AKS Core', 'APIM + KV'],
    subs: ['VNet / NSG', 'Hardened', 'Zero Secrets']
  },
  'argocd-helm-deployments': {
    accent: '#38bdf8',
    badge: 'GITOPS DELIVERY',
    nodes: ['Git Commit', 'Argo CD', 'Helm Sync'],
    subs: ['Values PR', 'App-of-Apps', 'Dev -> Prod']
  },
  'kustomize-multi-env-k8s': {
    accent: '#26d7c2',
    badge: '4-ENV OVERLAYS',
    nodes: ['Base YAML', 'Kustomize', '4 AKS Envs'],
    subs: ['Shared Spec', 'CSI + HPA', 'DEV..PROD']
  },
  'github-actions-reusable-workflows': {
    accent: '#38bdf8',
    badge: 'DRY DEVSECOPS',
    nodes: ['.NET + ACR', 'Trivy Gate', 'AKS + APIM'],
    subs: ['Immutable', '0 High CVE', 'Auto Import']
  },
  'n8n-ngrok-automation': {
    accent: '#f5b84b',
    badge: 'WORKFLOW STACK',
    nodes: ['Docker n8n', 'Nginx SSL', 'Ngrok Sync'],
    subs: ['Ubuntu Host', 'Reverse Prx', 'Live Hooks']
  },
  'hermes-ngrok-automation': {
    accent: '#f5b84b',
    badge: 'AI AGENT OPS',
    nodes: ['AI Runtime', 'Compose', 'Auto Tunnel'],
    subs: ['Self-Hosted', 'Reproducible', 'HTTPS UI']
  },
  'Serverless-Image-Processing-with-S3-and-Lambda': {
    accent: '#10b981',
    badge: '-40% OPS OVERHEAD',
    nodes: ['S3 Upload', 'AWS Event', 'Lambda'],
    subs: ['Source Bkt', 'Auto Trigger', 'Processed']
  },
  'MCIT-DevOps-Project': {
    accent: '#10b981',
    badge: 'AWS EKS 3-TIER',
    nodes: ['Jenkins+TF', 'AWS EKS', 'Prometheus'],
    subs: ['Ansible IaC', 'Ang + .NET', 'Auto-Scale']
  },
  'udapeople-cicd': {
    accent: '#10b981',
    badge: 'UDACITY NANODEGREE',
    nodes: ['CircleCI', 'CFN + Ans', 'AWS 3-Tier'],
    subs: ['Smoke Test', 'Provision', 'Auto Rollbk']
  },
  'CloudFormation-Project2': {
    accent: '#10b981',
    badge: 'HIGH-AVAIL AWS',
    nodes: ['CFN Stack', 'HA VPC/ALB', 'ASG EC2'],
    subs: ['YAML IaC', 'Multi-AZ', 'Auto Heal']
  }
};

export function RepoMiniInfographic({ repoName }: { repoName: string }) {
  const spec: RepoDiagramSpec = REPO_DIAGRAMS[repoName] ?? {
    accent: '#26d7c2',
    badge: 'LIVE BLUEPRINT',
    nodes: ['Source', 'Pipeline', 'Cloud Live'],
    subs: ['Git', 'Automated', 'Verified']
  };

  return (
    <div className="mt-3.5 border border-slate-800/90 bg-[#05080d]/95 p-2.5">
      <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-1.5 text-slate-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ backgroundColor: spec.accent }} />
          <span>FLOW BLUEPRINT</span>
        </span>
        <span style={{ color: spec.accent }}>{spec.badge}</span>
      </div>

      <svg
        viewBox="0 0 320 62"
        className="h-auto w-full"
        role="img"
        aria-label={`Architecture flow for ${repoName}: ${spec.nodes.join(' to ')}`}
      >
        <line x1="88" y1="31" x2="118" y2="31" stroke={spec.accent} strokeWidth="1.5" className="svg-flow" />
        <line x1="202" y1="31" x2="232" y2="31" stroke={spec.accent} strokeWidth="1.5" className="svg-flow" />

        {[
          { x: 4, title: spec.nodes[0], sub: spec.subs[0] },
          { x: 118, title: spec.nodes[1], sub: spec.subs[1] },
          { x: 232, title: spec.nodes[2], sub: spec.subs[2] }
        ].map((box, idx) => (
          <g key={box.title}>
            <rect
              x={box.x}
              y="8"
              width="84"
              height="46"
              rx="3"
              fill="#0c1320"
              stroke={idx === 2 ? spec.accent : '#243044'}
              strokeOpacity={idx === 2 ? '0.8' : '1'}
              strokeWidth="1.1"
            />
            <text
              x={box.x + 42}
              y="28"
              textAnchor="middle"
              fill="#f1f5f9"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              {box.title}
            </text>
            <text
              x={box.x + 42}
              y="43"
              textAnchor="middle"
              fill={idx === 2 ? spec.accent : '#94a3b8'}
              fontSize="8.2"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {box.sub}
            </text>
          </g>
        ))}

        <circle r="2.8" fill={spec.accent}>
          <animateMotion dur="3.4s" repeatCount="indefinite" path="M 46 31 L 274 31" />
        </circle>
      </svg>
    </div>
  );
}

type RepoFilterTab = 'All' | 'Platform Reference' | 'AI & Automation' | 'AWS & DevOps';

const CATEGORY_INFOGRAPHIC: Record<
  RepoFilterTab,
  {
    accent: string;
    eyebrow: string;
    title: string;
    summary: string;
    pillars: { label: string; metric: string; detail: string }[];
  }
> = {
  All: {
    accent: '#26d7c2',
    eyebrow: 'UNIFIED OPEN-SOURCE ECOSYSTEM // 10 VERIFIED REPOSITORIES',
    title: 'Multi-Cloud IaC, GitOps Kubernetes, Self-Hosted AI & AWS Serverless Blueprints',
    summary: 'Every repository is a real, reproducible engineering template — click any card to inspect the live source code on GitHub.',
    pillars: [
      { label: 'PLATFORM REFERENCE', metric: '4 Repos', detail: 'Terraform AKS · Argo CD · Kustomize · GitHub Actions' },
      { label: 'AI & AUTOMATION', metric: '2 Repos', detail: 'Self-Hosted n8n & Hermes AI Agent · Nginx · Ngrok' },
      { label: 'AWS & DEVOPS', metric: '4 Repos', detail: 'Serverless Lambda (-40% ops) · EKS · Udacity 3-Tier' }
    ]
  },
  'Platform Reference': {
    accent: '#38bdf8',
    eyebrow: 'CATEGORY BLUEPRINT // AZURE ENTERPRISE PLATFORM & GITOPS',
    title: 'Production-Ready Azure Terraform, Helm Umbrella, Kustomize & Reusable CI/CD',
    summary: 'Distilled directly from real UAE FinTech & enterprise microservice operations across 4 environments with zero secrets committed.',
    pillars: [
      { label: 'INFRASTRUCTURE AS CODE', metric: '5 TF Modules', detail: 'Hub-Spoke VNet · AKS · APIM · Key Vault · ACR' },
      { label: 'DECLARATIVE K8S', metric: '4-Env Overlays', detail: 'Kustomize CSI Secrets · Argo CD ApplicationSets' },
      { label: 'CALLABLE DEVSECOPS', metric: 'DRY Pipelines', detail: '.NET Build · Trivy CVE Gate · Auto APIM Swagger' }
    ]
  },
  'AI & Automation': {
    accent: '#f5b84b',
    eyebrow: 'CATEGORY BLUEPRINT // SELF-HOSTED AI AGENTS & WORKFLOW ORCHESTRATION',
    title: 'Reproducible Docker Compose Stacks for n8n & Hermes AI Agents with Live Tunnel Sync',
    summary: 'Zero-data-loss containerized AI and automation ops engineered for reliable webhook continuity and rapid SSL-backed deployment.',
    pillars: [
      { label: 'N8N WORKFLOW OPS', metric: 'Docker + SSL', detail: 'Ubuntu Minimal · Nginx Reverse Proxy · Auto Update' },
      { label: 'HERMES AI RUNTIME', metric: 'Self-Hosted', detail: 'Automated Agent & UI Provisioning Script' },
      { label: 'WEBHOOK CONTINUITY', metric: 'Auto Ngrok Sync', detail: 'Dynamic Tunnel URL Refresh Without Manual Edits' }
    ]
  },
  'AWS & DevOps': {
    accent: '#10b981',
    eyebrow: 'CATEGORY BLUEPRINT // AWS SERVERLESS, EKS & UDACITY NANODEGREE 3-TIER',
    title: 'Event-Driven AWS Lambda, EKS Microservices & High-Availability CloudFormation',
    summary: 'End-to-end AWS cloud engineering combining AWS SAA architecture patterns, CircleCI/Jenkins pipelines, Ansible, and automated rollback hooks.',
    pillars: [
      { label: 'SERVERLESS PIPELINE', metric: '-40% Ops Cost', detail: 'S3 Event Trigger -> Least-Privilege AWS Lambda' },
      { label: '3-TIER AWS DELIVERY', metric: 'EKS + CircleCI', detail: 'MCIT EKS + Udacity UdaPeople w/ Rollback Hooks' },
      { label: 'HIGH-AVAILABILITY IAC', metric: 'CloudFormation', detail: 'Multi-AZ VPC · ALB · Security Groups · Auto Scaling' }
    ]
  }
};

export function RepoCategoryBanner({ activeFilter }: { activeFilter: RepoFilterTab }) {
  const info = CATEGORY_INFOGRAPHIC[activeFilter];

  return (
    <motion.div
      key={activeFilter}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28 }}
      className="carbon-panel no-card-hover mt-6 p-5 sm:p-6"
      style={{ borderColor: `${info.accent}44` }}
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-4 lg:flex-row lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: info.accent }}>
            <span className="h-2 w-2 animate-pulse rounded-full" style={{ backgroundColor: info.accent }} />
            <span>{info.eyebrow}</span>
          </div>
          <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">{info.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">{info.summary}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {info.pillars.map((pillar, i) => (
          <div key={pillar.label} className="relative overflow-hidden border border-slate-800/90 bg-[#05080d]/90 p-3.5">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-wider">
              <span className="text-slate-400">0{i + 1} // {pillar.label}</span>
              <span className="font-semibold" style={{ color: info.accent }}>
                {pillar.metric}
              </span>
            </div>
            <div className="mt-1.5 text-xs text-slate-200">{pillar.detail}</div>
            <div className="mt-2.5 h-[2px] w-full overflow-hidden bg-slate-800">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="h-full w-full"
                style={{ backgroundColor: info.accent, opacity: 0.65 }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
