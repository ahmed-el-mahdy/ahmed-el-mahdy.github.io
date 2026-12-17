// 100% Verified Engineering Data — Zero Dummy Data & Zero Secrets
export const SHOW_INCOMING_GERMANY_ROLE = true;

export const HYUNDAI_JOURNEY = {
  badge: 'NEW ENTERPRISE CHAPTER // DECEMBER 2026 · OFFICIAL ONBOARDING',
  headline: 'Hyundai AutoEver Europe GmbH — Germany',
  role: 'Platform / DevOps Engineer · DevOps Consultant',
  employmentType: 'Full-time · On-site',
  company: 'Hyundai AutoEver Europe GmbH',
  companyUrl: 'https://www.linkedin.com/company/hyundai-autoever-europe-gmbh/',
  location: 'Offenbach / Frankfurt, Germany · On-site',
  period: 'Dec 2026 – Present',
  image: '/assets/real/ahmed-hyundai-welcome.webp',
  platforms: ['Hyundai Platform', 'Genesis Platform'],
  stackHighlights: [
    'Adobe Experience Manager (AEM)',
    'Enterprise CDN',
    'Hybrid Cloud',
    'CI/CD & DevSecOps',
    'Hyundai Motor Group IT',
    'Germany · On-site'
  ],
  summary:
    'Joined Hyundai AutoEver Europe GmbH in Germany as a Platform / DevOps Engineer (DevOps Consultant) operating and scaling enterprise automotive digital platforms for Hyundai and Genesis — spanning Adobe Experience Manager (AEM), enterprise CDN edge delivery, Hybrid Cloud infrastructure, and CI/CD pipelines with embedded DevSecOps across the Hyundai Motor Group ecosystem.',
  welcomePost: {
    author: 'Hyundai AutoEver Europe GmbH',
    quote:
      'A warm welcome to our new colleague, Ahmed! 🎉 We’re happy to have you on board and wish you all the best in your new role!',
    hashtags: ['#welcometotheteam', '#HAEE', '#hyundai', '#onboarding', '#newcolleagues', '#growingteam'],
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7539294675271208961/',
    announcementUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7539304592526852096/'
  }
};

export const PROFILE = {
  name: 'Ahmed Elmahdy',
  brand: 'ELMAHDY // CLOUD',
  role: 'Platform & DevOps Engineer',
  subRole: 'Azure · AWS · Kubernetes · Terraform · DevSecOps · AI Automation',
  location: SHOW_INCOMING_GERMANY_ROLE ? 'Frankfurt / Offenbach, Germany' : 'Cairo, Egypt · Open to Europe / UAE / Remote',
  email: 'a.elmahdy.mail@gmail.com',
  githubUsername: 'ahmed-el-mahdy',
  githubUrl: 'https://github.com/ahmed-el-mahdy',
  linkedinUrl: 'https://www.linkedin.com/in/ahmed-el-mahdy-007/',
  credlyUrl: 'https://www.credly.com/users/ahmed-el-mahdy-mohammad/badges',
  cvUrl: '/Ahmed-Elmahdy-CV-DevOps.pdf',
  impactPdfUrl: '/Ahmed%20Elmahdy%20Work%20Impact.pdf',
  portraitUrl: '/assets/ahmed-at-work-v2.webp',
  characterSheetUrl: '/scenes/character-sheet.webp?v=2',
  headlineBio:
    'I stabilize inherited cloud platforms, execute zero-gap cross-subscription Azure migrations via Terraform IaC, enforce Zero-Trust security baselines, and build repeatable Kubernetes and AI-assisted delivery pipelines with measurable operational proof.'
};

export interface ScrollScene {
  id: string;
  index: string;
  stage: string;
  command: string;
  title: string;
  subtitle: string;
  metricBadge: string;
  image: string;
  codeSnippet: string;
  accent: 'teal' | 'cyan' | 'emerald' | 'amber';
}

export const SCROLL_SCENES: ScrollScene[] = [
  {
    id: 'init',
    index: '01',
    stage: 'git push',
    command: '$ git push origin feat/platform-hardening',
    title: 'Mission Control — Inherited Chaos to Controlled Delivery',
    subtitle:
      '5+ years turning undocumented, drift-prone cloud environments into auditable, automated Azure & AWS platforms.',
    metricBadge: 'ZERO-DOWNTIME DELIVERY',
    image: '/scenes/scene-01-init.webp?v=4',
    codeSnippet: 'commit 8c4a19f :: signed-off by Ahmed Elmahdy\nscope: mosadad-iac + k8s-manifests + actionai-accounts-ms',
    accent: 'teal'
  },
  {
    id: 'terraform',
    index: '02',
    stage: 'terraform plan',
    command: '$ terraform plan -var-file=staging.tfvars',
    title: 'Cross-Subscription Terraform Migration — 0 Drift & UAE Data Residency',
    subtitle:
      'Migrated all 4 Azure environments (DEV → QA → STAGING → PROD) across subscriptions under the same Entra tenant via Terraform IaC with embedded infra & security upgrades.',
    metricBadge: '4 ENVS MIGRATED · 0 DRIFT',
    image: '/scenes/scene-02-terraform.webp',
    codeSnippet: 'az account set --subscription target-prod-sub  # same Entra tenant\nPlan: 0 drift | DEV -> QA -> STAGING -> PROD live with 100% parity',
    accent: 'cyan'
  },
  {
    id: 'k8s',
    index: '03',
    stage: 'k8s rollout',
    command: '$ kubectl apply -k k8s-manifests/overlays/prod',
    title: 'Kubernetes at Scale — 4 AKS Clusters & 24 HPA Policies',
    subtitle:
      'Standardized k8s-manifests across 7 .NET 8 microservices, Cluster Autoscaler (2–8 Standard_D4as_v5), and tiered HPA guardrails.',
    metricBadge: '24 HPA POLICIES · 4 AKS',
    image: '/scenes/scene-03-k8s.webp',
    codeSnippet: 'hpa/claims-svc   CPU 42%/70%  MEM 58%/80%  MIN=2 MAX=4  READY\naks/nodepool     Standard_D4as_v5  autoscaler: 2..8 nodes',
    accent: 'cyan'
  },
  {
    id: 'cicd',
    index: '04',
    stage: 'ci/cd gate',
    command: '$ gh workflow run accounts-ms-deploy.yml --ref staging',
    title: 'DRY DevSecOps Pipelines — GitLab to GitHub Actions & GitOps',
    subtitle:
      'Built 10-stage DevSecOps workflows: Key Vault secrets, 80% unit-test gates, SonarQube, Docker/ACR, Trivy CVE scan, Argo CD Helm sync, and APIM auto-import.',
    metricBadge: '24 BRANCHES ALIGNED',
    image: '/scenes/scene-04-cicd.webp',
    codeSnippet: 'KeyVault -> Test(80%) -> SonarQube -> ACR -> Trivy -> Helm/ArgoCD -> APIM\nstatus: 10/10 jobs passed | 0 critical CVEs',
    accent: 'teal'
  },
  {
    id: 'security',
    index: '05',
    stage: 'sec-audit pass',
    command: '$ az monitor log-analytics query --audit-trail 30d',
    title: 'DevSecOps Shield — SOC 2 Roadmap, ISO 27001 & UAE PDPL',
    subtitle:
      'Executed Mosadad’s security compliance integration & remediation plan toward SOC 2 certification as the foundation for ISO 27001 accreditation — zero-downtime NSG/SCM hardening, 18-key Key Vault CSI, and 30-day VNet Flow Logs.',
    metricBadge: '35/31 AUDIT PTS · SC-300',
    image: '/scenes/scene-05-security.webp',
    codeSnippet: 'MEX-167 Staging Audit: 35/31 pts DONE | HTTP 200 zero-downtime\nMEX-196..205 Prod: VNet Flow Logs (30d) + Traffic Analytics ACTIVE',
    accent: 'emerald'
  },
  {
    id: 'ai',
    index: '06',
    stage: 'ai-agent trigger',
    command: '$ docker compose -f n8n-hermes.yml up -d',
    title: 'AI Orchestration — Self-Hosted Automation Workflows',
    subtitle:
      'Containerized n8n + Hermes agent infrastructure with automated Nginx/TLS routing, webhook continuity, and enterprise AI metering foundations.',
    metricBadge: 'N8N · HERMES · LLMS',
    image: '/scenes/scene-06-ai.webp',
    codeSnippet: 'workflow: n8n-ngrok-automation + hermes-ngrok-automation\nstatus: webhook-sync ACTIVE | self-hosted runtime HEALTHY',
    accent: 'amber'
  },
  {
    id: 'live',
    index: '07',
    stage: '200 OK LIVE',
    command: '$ curl -sI https://platform.prod/healthz -> HTTP/2 200',
    title: 'Production Stability — Verified Evidence, Not Claims',
    subtitle:
      'Scroll below to inspect live interactive architecture maps for Mosadad & ActionAI, verified GitHub blueprints, credentials, and my grounded AI Twin.',
    metricBadge: '99.9% UPTIME · 91,724 BLOBS',
    image: '/scenes/scene-07-live.webp',
    codeSnippet: 'GET /healthz -> 200 OK | 4 Alert Rules + 3 Availability Tests\nExplore verified case studies & architecture blueprints below ↓',
    accent: 'emerald'
  }
];

export const HERO_METRICS = [
  { value: '24', label: 'HPA Policies', sub: '6 services × 4 Azure envs' },
  { value: '0', label: 'Staging IaC Drift', sub: 'Full Terraform iac alignment' },
  { value: '91,724', label: 'Blobs Migrated', sub: 'Controlled Staging2 handoff' },
  { value: '18', label: 'Key Vault CSI Keys', sub: 'Verified secret contract' },
  { value: '4', label: 'AKS Clusters', sub: 'DEV · QA · STAGING · PROD' },
  { value: '7', label: '.NET 8 Microservices', sub: '+ 2 Angular 19 Portals' }
];

export interface ArchNode {
  id: string;
  label: string;
  category: string;
  summary: string;
  specs: string[];
  securityControls: string[];
  tier: 'ingress' | 'portal' | 'gateway' | 'compute' | 'data' | 'settlement';
}

export const MOSADAD_ARCH_NODES: ArchNode[] = [
  {
    id: 'traffic',
    label: 'UAE Traffic Authorities',
    category: 'Rafid & Saaed Feeds',
    summary: 'Real-time motor incident & fault reports integrated directly into recovery claims.',
    specs: ['Automated accident report ingestion', 'Vehicle, policy, and fault-party verification', 'Fed through IntHub microservice'],
    securityControls: ['TLS 1.2+ enforced transport', 'Isolated integration credentials in Key Vault'],
    tier: 'ingress'
  },
  {
    id: 'portals',
    label: 'Entity & Admin Portals',
    category: '2 Angular 19 App Services',
    summary: 'Dedicated portals for UAE Insurance Companies (Entity Portal) and CBUAE / RAK Regulators (Admin Portal).',
    specs: ['Entity Portal: raise, negotiate, upload docs, track SLAs', 'Admin Portal: live market-wide oversight & anomaly alerts', 'Deployed across Dev, QA, Staging, and Prod'],
    securityControls: ['MEX-191: SCM/Kudu locked to approved office IPs (Default: Deny)', 'HTTPS-only + Managed Identity enabled', 'Zero-downtime HTTP 200 verified'],
    tier: 'portal'
  },
  {
    id: 'gateway',
    label: 'APIM + AppGW (WAF_v2)',
    category: 'Edge & API Control Plane',
    summary: 'Azure API Management & Application Gateway routing traffic safely into AKS microservices.',
    specs: ['Automated Swagger/OpenAPI import from GitHub Actions', 'Rate limiting & path routing (/claims, /tenant, /inthub, /invoice, /quotation, /settlement)', 'WAF_v2 & Azure Firewall perimeter'],
    securityControls: ['MEX-190: NSG least-privilege hardening (AllowAll removed)', 'Public IP creation denied by Azure Policy', 'Orphaned public IPs audited & cleaned'],
    tier: 'gateway'
  },
  {
    id: 'aks',
    label: 'AKS Cluster Core (4 Envs)',
    category: '7 .NET 8 Microservices',
    summary: 'Core runtime hosting Claims, IntHub, Invoice, Quotation, Settlement, Tenant, and TriggerHub + separate Functions & VM payment paths.',
    specs: ['MEX-186: Cluster Autoscaler 2–8 nodes (Standard_D4as_v5)', 'MEX-187: 24 HPA policies (CPU 70% / Mem 80%, 2–4 replicas)', 'Claims tuned to 1 vCPU / 2Gi eliminating PDF crashes', 'Migrated kubernetes -> k8s-manifests (Kustomize overlays)'],
    securityControls: ['18-key Azure Key Vault CSI Secret Provider', 'Entra ID / Azure AD B2C + Redis token blacklist', 'Headlamp cluster visibility & RBAC'],
    tier: 'compute'
  },
  {
    id: 'data',
    label: 'Data, Config & Telemetry',
    category: 'MongoDB · Redis · Service Bus · Blob',
    summary: 'Resilient persistence, distributed caching, async messaging, and full compliance observability.',
    specs: ['MongoDB / DocumentDB vCore on private subnet (Bastion access)', 'Azure Cache for Redis + Azure Service Bus', '91,724 application blobs replicated across 3 containers', '4 Alert Rules + 3 Availability Tests (Grafana, Prometheus, App Insights)'],
    securityControls: ['MEX-192: Key Vault, Storage & Activity Logs -> Log Analytics', 'MEX-196..205: 30-day VNet Flow Logs + Traffic Analytics', 'TDE (PMK) verified + Key Vault Purge Protection governance'],
    tier: 'data'
  },
  {
    id: 'wallets',
    label: 'UAE Bank Settlement Rail',
    category: 'CBUAE Sandbox · Hub71',
    summary: 'Virtual pre-funded wallets connected to UAE banks for rapid inter-insurer recovery settlement.',
    specs: ['5-step workflow: Raise -> Review -> Negotiate -> Settle -> Reconcile', 'Settles motor recoveries in days instead of months', 'Supported by Hub71 & CBUAE Regulatory Sandbox'],
    securityControls: ['UAE North & UAE Central enforced data residency (Azure Policy)', 'UAE PDPL (Federal Decree-Law No. 45/2021) alignment', 'SOC 2 certification roadmap -> ISO 27001 readiness (with CyRAACS)'],
    tier: 'settlement'
  }
];

export const MOSADAD_BEFORE_AFTER = [
  {
    area: 'Cross-Subscription Migration (Same Tenant)',
    before: 'Workloads tied to legacy Azure subscriptions with undocumented manual setup and inconsistent baselines.',
    after: 'Re-provisioned DEV → QA → STAGING → PROD in target subscriptions via Terraform (iac) + k8s-manifests with 100% functional parity and upgraded workflows.'
  },
  {
    area: 'Infrastructure & Repositories',
    before: 'Inherited with zero documentation; legacy kubernetes & terraform folders with environment drift.',
    after: 'Standardized into k8s-manifests & iac repos; 0 staging IaC drift; full Confluence runbooks & handover packages.'
  },
  {
    area: 'Network & Perimeter Security',
    before: 'Over-permissive NSG AllowAll rules, open App Service SCM endpoints, and untracked public IPs.',
    after: 'MEX-190/191: NSGs hardened, SCM locked to approved IPs (Default Deny), Public IP creation blocked by Azure Policy — 0 downtime.'
  },
  {
    area: 'Autoscaling, Observability & Compliance',
    before: 'Static node pools, Claims PDF memory pressure, and SOC 2 / ISO 27001 / UAE PDPL compliance evidence gaps.',
    after: 'MEX-167 (35/31 pts) advancing Mosadad’s SOC 2 certification & ISO 27001 roadmap, MEX-181 (Cluster Autoscaler 2–8 Standard_D4as_v5 + 24 HPA + Claims 1 vCPU/2Gi), 30-day VNet Flow Logs & 4 alerts / 3 availability tests.'
  }
];

export interface MigrationPhase {
  env: string;
  stage: string;
  iacScope: string;
  k8sScope: string;
  upgrades: string[];
}

export const MOSADAD_MIGRATION_PHASES: MigrationPhase[] = [
  {
    env: 'DEV',
    stage: 'Phase 01 // Foundation & Blueprint Validation',
    iacScope: 'Provisioned clean target Azure subscription baseline (VNets, AKS, ACR, APIM, Key Vault, Redis, Service Bus, Storage) via standardized Terraform (iac).',
    k8sScope: 'Deployed all 7 .NET 8 microservices + ConfigMaps + CSI secret bindings using new k8s-manifests overlays.',
    upgrades: ['Standardized Terraform state & module layout', 'Validated GitHub Actions DRY deploy workflows']
  },
  {
    env: 'QA',
    stage: 'Phase 02 // Identity, Config Parity & Smoke Validation',
    iacScope: 'Re-provisioned QA subscription resources with Azure AD B2C tenant integration, APIM routes, and App Services.',
    k8sScope: 'Verified full API routing (/claims, /tenant, /inthub, /invoice, /quotation, /settlement) and automated Swagger import.',
    upgrades: ['Automated Azure App Configuration parity checks', 'Tiered HPA rollout (max=3 replicas)']
  },
  {
    env: 'STAGING',
    stage: 'Phase 03 // Controlled Staging2 Cutover & Data Replication',
    iacScope: 'Executed isolated staging2 migration retaining legacy staging as rollback boundary; achieved 0 staging IaC drift.',
    k8sScope: 'Replicated 91,724 application blobs across 3 containers, verified 18-key Key Vault CSI contract & 6 backend image digests + 2 portals.',
    upgrades: ['MEX-190..195 zero-downtime NSG & SCM hardening', 'Removed temporary migration access & orphaned resources']
  },
  {
    env: 'PROD',
    stage: 'Phase 04 // Production Parity, Autoscaling & Compliance Live',
    iacScope: 'Provisioned hardened Production subscription under UAE North/Central residency policies & 30-day VNet Flow Logs.',
    k8sScope: 'Cut over all production microservices & portals with Cluster Autoscaler (2–8 Standard_D4as_v5) + HPA (CPU 70% / Mem 80%).',
    upgrades: ['100% functional parity with legacy subscription', 'Grafana/Prometheus + App Insights (4 alert rules + 3 availability tests)']
  }
];

export interface PipelineStage {
  step: string;
  name: string;
  tool: string;
  summary: string;
  controls: string[];
}

export const ACTIONAI_PIPELINE_STAGES: PipelineStage[] = [
  {
    step: '01',
    name: 'Setup & Env Matrix',
    tool: 'GitHub Actions',
    summary: 'Resolves target branch to Dev, QA, or Staging with scoped ACR, AKS, and APIM variables.',
    controls: ['Branch-to-environment guardrails', 'Zero hardcoded environment endpoints']
  },
  {
    step: '02',
    name: 'Retrieve Secrets',
    tool: 'Azure Key Vault',
    summary: 'Authenticates via Service Principal (Key Vault Secrets User) to inject encrypted secrets with fallback.',
    controls: ['Automatic secret masking in CI logs', 'Centralized audit trail in Azure Key Vault']
  },
  {
    step: '03',
    name: 'Unit Tests & Coverage',
    tool: '.NET 8 Test',
    summary: 'Executes Accounts-MS automated test suite with configurable 80% coverage threshold.',
    controls: ['Fails fast on regressions', 'Publishes coverage summary to notifications']
  },
  {
    step: '04',
    name: 'Static Code Analysis',
    tool: 'SonarQube',
    summary: 'Inspects code quality, maintainability smells, and static security vulnerabilities.',
    controls: ['Graceful skip guard if scanner offline', 'Consistent quality gate across microservices']
  },
  {
    step: '05',
    name: 'Build & Push Image',
    tool: 'Docker -> Azure ACR',
    summary: 'Builds multi-stage .NET container image and pushes immutable commit-SHA tags to ACR.',
    controls: ['Immutable SHA tagging', 'Private NuGet package auth via Key Vault PAT']
  },
  {
    step: '06',
    name: 'Container CVE Scan',
    tool: 'Trivy',
    summary: 'Scans built container layers for CRITICAL, HIGH, and MEDIUM vulnerabilities.',
    controls: ['Uploads SARIF findings to GitHub Security tab', 'Transparent vulnerability tracking']
  },
  {
    step: '07',
    name: 'GitOps Helm Sync',
    tool: 'Helm + Argo CD',
    summary: 'Commits updated image tag to platform-helm repository, triggering Argo CD App-of-Apps reconciliation.',
    controls: ['Declarative GitOps state', 'ConfigMaps & environment values isolated per env']
  },
  {
    step: '08',
    name: 'APIM OpenAPI Import',
    tool: 'Azure APIM',
    summary: 'Extracts Swagger/OpenAPI spec from Accounts-MS and automatically publishes routes to Azure APIM.',
    controls: ['Eliminates manual portal endpoint drift', 'Validated across Dev, QA, and Staging']
  },
  {
    step: '09',
    name: 'Integration & Health',
    tool: 'AKS Rollout Checks',
    summary: 'Waits for Kubernetes rollout readiness and executes endpoint health checks against deployed pods.',
    controls: ['Verifies live service integration', 'Confirms inter-microservice reachability']
  },
  {
    step: '10',
    name: 'Engineering Telemetry',
    tool: 'MS Teams Webhook',
    summary: 'Dispatches structured status cards with job pass/fail breakdown and coverage metrics.',
    controls: ['Webhook URL retrieved securely from Key Vault', 'Instant stakeholder visibility']
  }
];

export interface GitHubRepoItem {
  name: string;
  description: string;
  language: string;
  category: 'Platform Reference' | 'AI & Automation' | 'AWS & DevOps';
  url: string;
  stars: number;
  pinned?: boolean;
  highlights: string[];
}

export const CACHED_REPOS: GitHubRepoItem[] = [
  {
    name: 'azure-aks-platform',
    description: 'Production Terraform modules for AKS, APIM, Key Vault, ACR, and Hub-Spoke networking with explicit hardening boundaries.',
    language: 'HCL',
    category: 'Platform Reference',
    url: 'https://github.com/ahmed-el-mahdy/azure-aks-platform',
    stars: 0,
    pinned: true,
    highlights: ['5 Modular Terraform Blueprints', 'Hub-Spoke Networking', 'AKS + APIM + Key Vault']
  },
  {
    name: 'argocd-helm-deployments',
    description: 'GitOps microservice delivery with Helm umbrella charts, Argo CD App-of-Apps, ApplicationSets, and deliberate prod sync.',
    language: 'Go Template',
    category: 'Platform Reference',
    url: 'https://github.com/ahmed-el-mahdy/argocd-helm-deployments',
    stars: 0,
    pinned: true,
    highlights: ['Argo CD ApplicationSets', 'Auto Dev / Gated Prod Sync', 'Helm Values Overlays']
  },
  {
    name: 'kustomize-multi-env-k8s',
    description: 'Base + overlays pattern deploying microservices across 4 environments with Key Vault CSI references and HPA.',
    language: 'YAML',
    category: 'Platform Reference',
    url: 'https://github.com/ahmed-el-mahdy/kustomize-multi-env-k8s',
    stars: 0,
    pinned: true,
    highlights: ['4-Env Overlay Structure', 'CSI Secret References', 'API HPA Templates']
  },
  {
    name: 'github-actions-reusable-workflows',
    description: 'DRY callable CI/CD workflows: .NET build/test, Docker/ACR publishing, Trivy image gating, AKS rollouts, and APIM import.',
    language: 'YAML',
    category: 'Platform Reference',
    url: 'https://github.com/ahmed-el-mahdy/github-actions-reusable-workflows',
    stars: 0,
    pinned: true,
    highlights: ['Callable Workflow Templates', 'Trivy CVE Gate', 'Automated APIM Import']
  },
  {
    name: 'n8n-ngrok-automation',
    description: 'Containerized n8n workflow automation stack on Ubuntu Minimal Server with Docker Compose, Nginx SSL, and Ngrok URL sync.',
    language: 'Shell',
    category: 'AI & Automation',
    url: 'https://github.com/ahmed-el-mahdy/n8n-ngrok-automation',
    stars: 0,
    pinned: true,
    highlights: ['Docker Compose + Nginx', 'Webhook Continuity Sync', 'Zero-Data-Loss Auto-Update']
  },
  {
    name: 'hermes-ngrok-automation',
    description: 'Self-hosted AI agent & UI deployment with automated tunnel URL synchronization via Docker Compose and Ngrok.',
    language: 'Python',
    category: 'AI & Automation',
    url: 'https://github.com/ahmed-el-mahdy/hermes-ngrok-automation',
    stars: 0,
    highlights: ['Self-Hosted AI Agent Stack', 'Automated Tunnel Routing', 'Reproducible Ops Script']
  },
  {
    name: 'Serverless-Image-Processing-with-S3-and-Lambda',
    description: 'Event-driven AWS S3 + Lambda image-processing pipeline with IaC templates reducing operational overhead by 40%.',
    language: 'Shell',
    category: 'AWS & DevOps',
    url: 'https://github.com/ahmed-el-mahdy/Serverless-Image-Processing-with-S3-and-Lambda',
    stars: 0,
    pinned: true,
    highlights: ['40% Less Ops Overhead', 'Event-Driven S3 Trigger', 'AWS IAM Least Privilege']
  },
  {
    name: 'MCIT-DevOps-Project',
    description: 'Automated 3-tier Angular & .NET deployment on AWS EKS using Jenkins, Terraform, Ansible, Docker, and Prometheus.',
    language: 'C#',
    category: 'AWS & DevOps',
    url: 'https://github.com/ahmed-el-mahdy/MCIT-DevOps-Project',
    stars: 1,
    highlights: ['AWS EKS + Terraform', 'Jenkins CI/CD', 'Auto-Scaling 3-Tier App']
  },
  {
    name: 'udapeople-cicd',
    description: 'Udacity Cloud DevOps Nanodegree 3-tier AWS application deployed with CircleCI, CloudFormation, Ansible, Prometheus, smoke tests, and automated rollback hooks.',
    language: 'TypeScript',
    category: 'AWS & DevOps',
    url: 'https://github.com/ahmed-el-mahdy/udapeople-cicd',
    stars: 1,
    highlights: ['AWS 3-Tier Deployment', 'CircleCI + CloudFormation', 'Ansible + Rollback Hooks']
  },
  {
    name: 'CloudFormation-Project2',
    description: 'Highly available AWS web infrastructure provisioned via reusable CloudFormation VPC, subnet, security-group, ALB, and Auto Scaling templates (Udacity Nanodegree).',
    language: 'YAML',
    category: 'AWS & DevOps',
    url: 'https://github.com/ahmed-el-mahdy/CloudFormation-Project2',
    stars: 1,
    highlights: ['Reusable CloudFormation', 'High-Availability AWS VPC', 'Udacity Nanodegree']
  }
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  tags: string[];
  featured?: boolean;
  logos?: { src: string; alt: string; wide?: boolean; lightBg?: boolean }[];
}

export const EXPERIENCE: ExperienceItem[] = [
  ...(SHOW_INCOMING_GERMANY_ROLE
    ? [
        {
    role: 'Platform & DevOps Engineer (Level 2)',
    company: 'Hyundai AutoEver Europe GmbH',
    period: 'Dec 2026 – Present',
    location: 'Offenbach / Frankfurt, Germany',
    summary:
      'Joined Hyundai AutoEver Europe GmbH in Germany to deliver enterprise cloud platform operations, Kubernetes reliability, and infrastructure automation at global automotive-tech scale.',
    bullets: [
      'New enterprise engineering journey in Offenbach/Frankfurt, Germany focused on cloud platform reliability, Kubernetes operations, DevSecOps governance, and scalable IaC delivery.'
    ],
    tags: ['Hyundai AutoEver Europe', 'Germany', 'Platform Engineering', 'Kubernetes', 'Azure', 'AWS', 'Terraform'],
    featured: true,
    logos: [{ src: '/assets/companies/hyundai-autoever.svg', alt: 'Hyundai AutoEver Europe logo', wide: true }]
        }
      ]
    : []),
  {
    role: 'Senior Platform / DevOps Engineer',
    company: 'Julfar Consultancy Services (Mosadad & ActionAI Delivery)',
    period: 'Dec 2025 – Dec 2026',
    location: 'Cairo, Egypt · UAE Client Platforms',
    summary:
      'Primary platform owner for Mosadad Recovery Claims (inherited with zero documentation) plus focused Mar–May 2026 microservice onboarding on ActionAI.',
    bullets: [
      'Led full Azure subscription-to-subscription migration under the same Entra tenant — re-provisioning DEV, QA, STAGING, and PROD via Terraform (iac) and k8s-manifests to 100% functional parity with embedded infra, security, and CI/CD upgrades.',
      'Stabilized inherited Azure/Terraform platforms across 4 environments; standardized repos into k8s-manifests & iac achieving 0 staging IaC drift.',
      'Delivered Mosadad Production Autoscaling (Cluster Autoscaler 2–8 Standard_D4as_v5 + 24 HPA policies) and controlled Staging2 cutover (91,724 blobs replicated, 18-key Key Vault CSI contract).',
      'Drove Mosadad’s security compliance integration & remediation plan toward SOC 2 certification and ISO 27001 readiness (MEX-167 35/31 pts, MEX-190..205): zero-downtime NSG & SCM hardening, 30-day VNet Flow Logs, UAE data residency policies, and CyRAACS audit alignment.',
      'ActionAI (Mar–May 2026): Onboarded Accounts-MS end-to-end from scratch (repo, 10-stage DevSecOps GitHub Actions pipeline with Key Vault/Trivy/SonarQube/APIM auto-import, Argo CD/Helm across Dev, QA & Staging).'
    ],
    tags: ['Azure AKS', 'Terraform IaC', 'k8s-manifests', 'GitHub Actions', 'Argo CD', 'Helm', 'APIM', 'Key Vault', 'SOC 2', 'ISO 27001'],
    featured: true,
    logos: [
      { src: '/assets/companies/mosadad-logo-mark-white.svg', alt: 'Mosadad official logo' },
      { src: '/assets/companies/actionai.svg', alt: 'ActionAI official logo' },
      { src: '/assets/companies/julfar-official.jpg', alt: 'Julfar Consultancy Services official LinkedIn logo', lightBg: true }
    ]
  },
  {
    role: 'Cloud & Systems Administrator',
    company: 'Julfar Consultancy Services',
    period: 'Oct 2021 – Dec 2025',
    location: 'Cairo, Egypt (4+ Years)',
    summary: 'Administered hybrid Linux, Windows, VDI, and AWS CloudFormation infrastructure while pioneering DevOps automation.',
    bullets: [
      'Sustained 99.9% service uptime through proactive monitoring, network troubleshooting, and security compliance controls.',
      'Automated recurring maintenance, backups, and provisioning with Bash and Python — reducing manual configuration errors by 20%.',
      'Supported CI/CD pipeline environments and AWS EC2, IAM, and VPC management.'
    ],
    tags: ['AWS', 'CloudFormation', 'Linux', 'Windows Server', 'Bash', 'Python', 'VDI'],
    logos: [{ src: '/assets/companies/julfar-official.jpg', alt: 'Julfar Consultancy Services official LinkedIn logo', lightBg: true }]
  },
  {
    role: 'DevOps Engineer Intern & Cloud DevOps Trainee',
    company: 'DEPI – MCIT & Udacity Nanodegree',
    period: '2022 – Jan 2025',
    location: 'Cairo, Egypt',
    summary: 'Intensive hands-on AWS, Kubernetes, Terraform, Jenkins, CircleCI, Ansible, and Prometheus delivery programs.',
    bullets: [
      'Delivered automated 3-tier AWS EKS & CloudFormation production-style applications with full CI/CD, observability, and rollback hooks.'
    ],
    tags: ['AWS EKS', 'Terraform', 'Jenkins', 'CircleCI', 'Ansible', 'Prometheus'],
    logos: [{ src: '/assets/credentials/udacity.svg', alt: 'Udacity official logo' }]
  },
  {
    role: 'Infrastructure & Systems Engineer',
    company: 'Shatta Company',
    period: 'Mar 2019 – Feb 2020',
    location: 'Cairo, Egypt',
    summary: 'Transitioned directly from the ITI System Administration Diploma into owning on-prem Proxmox virtualization, VLAN segmentation, Sophos firewalls, MPLS VPN, and Active Directory.',
    bullets: [
      'Maintained 99.9% uptime across multi-OS infrastructure, DNS/DHCP, VPN connectivity, and vulnerability remediation.'
    ],
    tags: ['Proxmox', 'VLANs', 'Firewalls', 'MPLS VPN', 'Active Directory'],
    logos: [{ src: '/assets/companies/shatta.png', alt: 'Shatta official logo', wide: true }]
  },
  {
    role: 'University Graduation & Intensive System Administration Diploma (4 Months)',
    company: 'Information Technology Institute (ITI) — Egypt',
    period: '2018',
    location: 'Egypt',
    summary: 'Graduated in 2018 and completed the intensive 4-month ITI System Administration Diploma, building a rigorous hands-on foundation in Linux/Windows Server administration, networking, virtualization, and enterprise IT security before joining Shatta Company.',
    bullets: [
      'Completed intensive hands-on labs in Red Hat / Linux & Windows Server administration, TCP/IP routing & switching, Active Directory, virtualization, and scripting.',
      'Directly bridged academic foundations into production infrastructure ownership at Shatta Company.'
    ],
    tags: ['Graduated 2018', 'ITI 4-Month Diploma', 'System Administration', 'Linux & Windows', 'Networking'],
    logos: [{ src: '/assets/companies/iti.png', alt: 'ITI official logo', wide: true }]
  }
];

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
  type: 'Certified' | 'Program' | 'Exam-Ready';
  badge?: string;
  verifyUrl?: string;
}

export const CREDENTIALS: CredentialItem[] = [
  {
    title: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    date: 'Sep 2025 – Sep 2028',
    type: 'Certified',
    badge: '/assets/credentials/aws-solutions-architect-associate.png',
    verifyUrl: 'https://www.credly.com/badges/c48f8ab8-45b8-47fe-851a-d89cd6ea1273'
  },
  {
    title: 'Microsoft Identity & Access Administrator (SC-300)',
    issuer: 'Microsoft',
    date: 'Nov 2025',
    type: 'Certified',
    badge: '/assets/credentials/microsoft-certified-associate.svg',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/ahmedelmahdymohammadahmed-3778/achievements/377gx7vh'
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Mar 2025 – Mar 2028',
    type: 'Certified',
    badge: '/assets/credentials/aws-cloud-practitioner.png',
    verifyUrl: 'https://www.credly.com/badges/7fa16ae1-f85c-47fc-b0d7-e55c7ad2d6e0'
  },
  {
    title: 'McKinsey.org Forward Program',
    issuer: 'McKinsey & Company',
    date: 'Jul 2025',
    type: 'Program',
    badge: '/assets/credentials/mckinsey-forward.png',
    verifyUrl: 'https://www.credly.com/badges/c4d167bf-0677-4b79-b6ea-2abab5fc1105'
  },
  {
    title: 'Advanced Cloud DevOps Nanodegree',
    issuer: 'Udacity & MCIT',
    date: 'Mar 2023',
    type: 'Program',
    badge: '/assets/credentials/udacity.svg',
    verifyUrl: 'https://www.udacity.com/certificate/DMGJHNAP'
  },
  {
    title: 'CKA Course & Kubernetes Crash Course',
    issuer: 'KodeKloud',
    date: 'Mar 2025 · Apr 2026',
    type: 'Exam-Ready',
    badge: '/assets/icons/kubernetes.svg',
    verifyUrl: 'https://learn.kodekloud.com/certificate/ada61eb0-7615-4692-929d-fcddeec7e27f'
  },
  {
    title: 'Azure Administrator Associate (AZ-104) Track',
    issuer: 'Manara (Mock Scores: 80% & 95%)',
    date: 'Nov 2025',
    type: 'Exam-Ready',
    badge: '/assets/icons/azure.svg',
    verifyUrl: 'https://www.linkedin.com/in/ahmed-el-mahdy-007/details/certifications/'
  }
];

export const STACK_GROUPS = [
  {
    title: 'Hybrid Cloud, Edge & IaC',
    items: [
      { name: 'Microsoft Azure', icon: '/assets/icons/azure.svg' },
      { name: 'AWS (SAA)', icon: '/assets/icons/aws.svg' },
      { name: 'Terraform (IaC)', icon: '/assets/icons/terraform.svg' },
      { name: 'CloudFormation', icon: '/assets/icons/cloudformation.svg' },
      { name: 'Azure APIM', icon: '/assets/icons/azure-api-management.svg' },
      { name: 'Azure ACR', icon: '/assets/icons/azure-container-registry.svg' },
      { name: 'Adobe AEM', icon: '/assets/icons/adobe-aem.svg' },
      { name: 'Enterprise CDN', icon: '/assets/icons/cdn.svg' }
    ]
  },
  {
    title: 'Kubernetes & GitOps',
    items: [
      { name: 'Azure AKS', icon: '/assets/icons/aks.svg' },
      { name: 'Kubernetes', icon: '/assets/icons/kubernetes.svg' },
      { name: 'Helm', icon: '/assets/icons/helm.svg' },
      { name: 'Argo CD', icon: '/assets/icons/argocd.svg' }
    ]
  },
  {
    title: 'CI/CD, Scripting & AI Automation',
    items: [
      { name: 'Ansible', icon: '/assets/icons/ansible.svg' },
      { name: 'Jenkins', icon: '/assets/icons/jenkins.svg' },
      { name: 'CircleCI', icon: '/assets/icons/circleci.svg' },
      { name: 'Bash / Shell', icon: '/assets/icons/bash.svg' },
      { name: 'Python', icon: '/assets/icons/python.svg' },
      { name: 'YAML / Pipelines', icon: '/assets/icons/yaml.svg' }
    ]
  },
  {
    title: 'Security, Data & Observability',
    items: [
      { name: 'Key Vault', icon: '/assets/icons/key-vault.svg' },
      { name: 'WAF / Firewall', icon: '/assets/icons/waf.svg' },
      { name: 'Entra / RBAC', icon: '/assets/icons/rbac.svg' },
      { name: 'Azure AD B2C', icon: '/assets/icons/b2c.svg' },
      { name: 'Prometheus', icon: '/assets/icons/prometheus.svg' },
      { name: 'Grafana', icon: '/assets/icons/grafana.svg' },
      { name: 'Azure Monitor', icon: '/assets/icons/azure-monitor.svg' },
      { name: 'App Insights', icon: '/assets/icons/application-insights.svg' },
      { name: 'MongoDB', icon: '/assets/icons/mongodb.svg' },
      { name: 'Redis', icon: '/assets/icons/redis.svg' },
      { name: 'Linux', icon: '/assets/icons/linux.svg' }
    ]
  }
];

export interface JiraStoryNode {
  key: string;
  title: string;
  owner: string;
  status: string;
  subtasks: string[];
  teamEnablement: string;
}

export interface JiraEpicBlueprint {
  key: string;
  title: string;
  businessVision: string;
  pointsBadge: string;
  meetingForum: string;
  stories: JiraStoryNode[];
}

export const AGILE_CADENCES = [
  {
    id: 'daily',
    badge: 'DAILY // 15-MIN STANDUP',
    title: 'Daily Engineering Standups & Unblocking',
    image: '/scenes/agile-daily-standup.webp',
    participants: 'DevOps · Backend (.NET) · Frontend (Angular) · QA · Solution Architect',
    summary:
      'Sync daily on active sprint stories, coordinate zero-disruption release windows around client demos, and immediately unblock CI/CD, config parity, or database connectivity issues.',
    outputs: [
      'Unblocked staging/QA deployments & PR pipeline fixes within minutes',
      'Fed backend & QA engineers exact Swagger/APIM routes and App Config parity guides',
      'Protected live business demo windows with planned maintenance gates'
    ]
  },
  {
    id: 'weekly',
    badge: 'WEEKLY // UAE LEADERSHIP & PO REVIEW',
    title: 'Weekly Management & Emirati Client Alignment',
    image: '/scenes/agile-weekly-alignment.webp?v=2',
    participants: 'UAE Executive Management · Product Owners · Cloud Architects · Engineering Leads',
    summary:
      'Translate business vision, CBUAE/SOC 2 regulatory priorities, and budget constraints into clear architectural trade-offs, cost-impact briefs, and prioritized Jira Epics.',
    outputs: [
      'Presented transparent Defender for Cloud (Plan 1 vs. Plan 2) & AKS node-sizing cost analyses',
      'Aligned compliance milestones (UAE PDPL & SOC 2) with zero-downtime delivery timelines',
      'Delivered executive Confluence audit packages & SharePoint remediation trackers'
    ]
  }
];

export const JIRA_EPICS_TREE: JiraEpicBlueprint[] = [
  {
    key: 'MEX-167 / 190–195',
    title: 'Azure Staging Security Assessment & Remediation Program',
    businessVision:
      'Meet CBUAE Regulatory Sandbox, SOC 2 certification roadmap, and ISO 27001 readiness milestones without breaking active staging demos or developer velocity.',
    pointsBadge: '35 / 31 STORY POINTS DELIVERED',
    meetingForum: 'Weekly PO & Architecture Review → Daily Standup Execution',
    stories: [
      {
        key: 'MEX-190',
        title: 'Network Exposure Risk Reduction',
        owner: 'Platform / DevOps (Lead) + Architecture Sign-off',
        status: 'DONE · 0 DOWNTIME',
        subtasks: [
          'Audit & capture before-state NSG rules and public IP inventory',
          'Remove AllowAll rules; restrict SSH/MongoDB strictly to approved office IPs',
          'Clean up orphaned Public IPs & smoke-test HTTP 200 across both staging apps'
        ],
        teamEnablement: 'Published before/after Confluence evidence ZIP + updated SharePoint Audit Sheet for leadership.'
      },
      {
        key: 'MEX-191',
        title: 'App Service Administrative Access Control',
        owner: 'Platform / DevOps + Backend/Release Verification',
        status: 'DONE · VERIFIED',
        subtasks: [
          'Lock SCM/Kudu endpoints on Entity & Admin Portals to approved office IPs (Default Deny)',
          'Verify HTTPS-only, TLS 1.2+, and Managed Identity bindings',
          'Confirm GitHub Actions deployment pipelines remain 100% unaffected'
        ],
        teamEnablement: 'Notified dev & QA teams in standup with zero workflow interruption confirmed.'
      },
      {
        key: 'MEX-192 / 195',
        title: 'Monitoring Readiness, Policies & Ownership Governance',
        owner: 'Platform / DevOps + Cloud Security Stakeholders',
        status: 'DONE · AUDITED',
        subtasks: [
          'Route Key Vault, App Services, Storage (Read/Write/Delete) & Activity Logs to Log Analytics',
          'Roll out Azure Policy Allowed Locations (UAE North/Central) safely in Audit mode first',
          'Enforce Public IP Creation Deny policy & mandatory resource owner/cost-center tags'
        ],
        teamEnablement: 'Delivered Microsoft Defender Plan 1 vs. Plan 2 cost matrix (~$85/mo vs ~$173/mo) for executive sign-off.'
      }
    ]
  },
  {
    key: 'MEX-181 / 185–187',
    title: 'Production Autoscaling & Cross-Subscription Readiness',
    businessVision:
      'Guarantee production stability under load spikes and achieve 100% functional parity across migrated Azure subscriptions while optimizing cloud spend.',
    pointsBadge: '24 HPA POLICIES · 4 ENVS LIVE',
    meetingForum: 'Weekly Management Capacity Review → Sprint Task Ownership',
    stories: [
      {
        key: 'MEX-185',
        title: 'Workload Resource Right-Sizing Across All 8 Prod Pods',
        owner: 'Platform / DevOps + Backend Performance Input',
        status: 'DONE · TUNED',
        subtasks: [
          'Profile real CPU & RAM utilization across all production microservices',
          'Tune Claims service to 1 vCPU / 2Gi eliminating heavy PDF processing OOM crashes',
          'Standardize requests/limits in k8s-manifests overlays across Dev, QA, Staging & Prod'
        ],
        teamEnablement: 'Shared live Grafana/Prometheus baselines with backend leads so developers see real pod headroom.'
      },
      {
        key: 'MEX-186 / 187',
        title: 'AKS Cluster Autoscaler & Horizontal Pod Autoscalers',
        owner: 'Platform / DevOps (End-to-End Owner)',
        status: 'DONE · IN PROD',
        subtasks: [
          'Enable Cluster Autoscaler (min=2, max=8 Standard_D4as_v5 nodes)',
          'Deploy 24 HPA policies (CPU 70%, Memory 80%, tiered max replicas per env)',
          'Sync Terraform iac definitions + publish Production Autoscaling chapter in Confluence'
        ],
        teamEnablement: 'Updated repository READMEs & Confluence handover docs so any engineer can operate scaling safely.'
      },
      {
        key: 'CROSS-SUB',
        title: 'Azure Subscription-to-Subscription Migration (Same Tenant)',
        owner: 'Platform / DevOps + QA / Architecture Validation',
        status: 'DONE · 100% PARITY',
        subtasks: [
          'Re-provision DEV → QA → STAGING → PROD infrastructure cleanly via Terraform (iac)',
          'Deploy k8s-manifests, replicate 91,724 blobs & validate 18-key Key Vault CSI contract',
          'Coordinate UAT sign-off with Product Owners & decommission temporary migration access'
        ],
        teamEnablement: 'Fed QA & Product teams clean environment URLs, Swagger docs, and rollback boundary reports.'
      }
    ]
  }
];

export interface EndorsementItem {
  name: string;
  role: string;
  relationship: string;
  date: string;
  quote: string;
  linkedinUrl: string;
  highlightTag: string;
  avatar?: string;
}

export const PEER_ENDORSEMENTS: EndorsementItem[] = [
  {
    name: 'Miriam Haart',
    role: 'CEO @ Stealth | TED Speaker | Writer | My Unorthodox Life on Netflix',
    relationship: 'Worked together on the same team',
    date: 'April 21, 2026',
    highlightTag: 'CEO ENDORSEMENT · ACTIONAI',
    linkedinUrl: 'https://www.linkedin.com/in/miriam-haart/',
    avatar: '/assets/recommenders/miriam.webp',
    quote:
      'Ahmed is a strong Cloud & DevOps Engineer who contributed with professionalism, ownership, and a very positive attitude during a challenging period for the company. He supported Azure/Terraform infrastructure work, CI/CD improvements, microservice onboarding, and technical documentation with reliability and maturity.'
  },
  {
    name: 'Osama A. Shawky',
    role: 'Tech Lead / Solution Architect at Mosadad',
    relationship: 'Mosadad Architecture Partner',
    date: 'October 21, 2026',
    highlightTag: 'SOLUTION ARCHITECT · MOSADAD',
    linkedinUrl: 'https://www.linkedin.com/in/osos85/',
    avatar: '/assets/recommenders/osama.webp',
    quote:
      'He has strong technical expertise in cloud infrastructure, CI/CD pipelines, deployment automation, and system reliability. He demonstrates a high level of ownership, a proactive approach to problem-solving, and collaborates effectively with developers and stakeholders to ensure smooth delivery.'
  },
  {
    name: 'Chetan Argekar',
    role: 'Certified Multi-Cloud & Enterprise Architect | DevOps',
    relationship: 'Directly managed Ahmed on the Azure platform team',
    date: 'June 25, 2026',
    highlightTag: 'DIRECT MANAGER · AZURE PLATFORM',
    linkedinUrl: 'https://www.linkedin.com/in/chetan-argekar-88bb2514/',
    avatar: '/assets/recommenders/chetan.webp',
    quote:
      'He consistently demonstrates strong expertise in Azure Cloud, GitHub, GitHub Actions, and AKS while contributing to CI/CD automation and platform operations. He takes ownership of his work, learns quickly, and collaborates effectively across teams.'
  },
  {
    name: 'Ayman Mahmoud',
    role: 'Cloud Solutions Architect & Trainer (ITI)',
    relationship: 'Instructor during 2018 ITI System Administration Diploma',
    date: 'December 28, 2018',
    highlightTag: 'CLOUD ARCHITECT · ITI TRAINER',
    linkedinUrl: 'https://www.linkedin.com/in/ayman-mahmoud/',
    avatar: '/assets/recommenders/ayman.webp',
    quote:
      'Ahmed is hardworking and ambitious person, he attended a training with me and proved a very good experience in networking and system administration. I am sure he has an excellent career ahead.'
  },
  {
    name: 'Michael Haleem',
    role: 'Software Engineer | .NET Full Stack Developer',
    relationship: 'Cross-Functional Engineering Teammate',
    date: 'June 5, 2025',
    highlightTag: 'ENGINEERING TEAMMATE',
    linkedinUrl: 'https://www.linkedin.com/in/michael-haleem/',
    avatar: '/assets/recommenders/michael.webp',
    quote:
      'Ahmed delivers results with impressive clarity and accessibility. He naturally guides collaboration toward shared goals while ensuring all voices are heard. Dedicated to continuous improvement, I highly recommend him for any DevOps or systems role.'
  }
];

export interface TwinQA {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  evidenceRef: string;
}

export const AI_TWIN_KB: TwinQA[] = [
  {
    id: 'migration',
    question: 'How did Ahmed execute the Azure cross-subscription migration?',
    keywords: ['subscription', 'tenant', 'migrate', 'migration', 'terraform', 'iac', 'parity', 're-provision'],
    answer:
      'On Mosadad, Ahmed led a full Azure subscription-to-subscription migration under the same Entra ID tenant across all 4 environments (DEV → QA → STAGING → PROD). He re-provisioned the entire cloud foundation cleanly using Terraform (iac), deployed all Kubernetes workloads and configurations via standardized k8s-manifests, replicated 91,724 blobs with a verified 18-key Key Vault CSI contract, and brought every environment live with 100% functional parity while embedding infrastructure, security, and GitHub Actions workflow upgrades.',
    evidenceRef: 'Verified from Mosadad Cross-Subscription Migration, Terraform iac & k8s-manifests delivery'
  },
  {
    id: 'mosadad',
    question: 'What did Ahmed actually deliver on the Mosadad platform?',
    keywords: ['mosadad', 'insurance', 'aks', 'hpa', 'drift', 'migration', 'microservices', 'blobs'],
    answer:
      'Ahmed inherited Mosadad (UAE national motor-recovery InsurTech platform supported by Hub71 & CBUAE Sandbox) with zero documentation and stabilized 4 Azure environments (DEV/QA/STAGING/PROD) running 7 .NET 8 microservices and 2 Angular 19 portals. Verified outcomes: migrated repos from kubernetes/terraform to standardized k8s-manifests & iac with 0 staging IaC drift, implemented 24 HPA policies + Cluster Autoscaler (2–8 Standard_D4as_v5 nodes), tuned Claims to 1 vCPU/2Gi, executed the controlled Staging2 migration (91,724 blobs replicated, 18-key Key Vault CSI contract), and completed Staging & Prod security audits (35/31 story points, zero-downtime NSG/SCM hardening, 30-day VNet Flow Logs).',
    evidenceRef: 'Verified from Mosadad IaC/K8s manifests, Security Audits (MEX-167/181/190..205) & Oct 2026 delivery log'
  },
  {
    id: 'actionai',
    question: 'What was Ahmed’s exact scope on ActionAI?',
    keywords: ['actionai', 'action ai', 'accounts', 'argocd', 'helm', 'trivy', 'sonarqube', 'apim'],
    answer:
      'To be 100% transparent: Ahmed joined ActionAI for a focused 2–3 month engagement (Mar–May 2026). Rather than claiming full platform creation, he analyzed the existing Azure AKS/Helm/Argo CD/Terraform architecture, improved documentation and CI workflows, and took full end-to-end ownership of onboarding one new microservice from scratch (Accounts-MS) — creating its repo, building a 10-stage DevSecOps GitHub Actions pipeline (Azure Key Vault secrets, 80% unit-test gate, SonarQube, Docker/ACR, Trivy CVE scan, GitOps Helm values commit for Argo CD, automated OpenAPI import to Azure APIM, health checks, and Teams alerts), and validating it across Dev, QA, and Staging.',
    evidenceRef: 'Verified from ActionAI Accounts-MS pipeline, platform-helm & LinkedIn project record (Mar–May 2026)'
  },
  {
    id: 'security',
    question: 'How does Ahmed handle cloud security, secrets, and compliance?',
    keywords: ['security', 'soc2', 'soc 2', 'iso', 'iso 27001', 'pdpl', 'key vault', 'nsg', 'sc-300', 'rbac', 'policy', 'defender'],
    answer:
      'Ahmed holds Microsoft SC-300 (Identity & Access Administrator) and AWS SAA. On Mosadad, he was directly involved in the security compliance integration and remediation roadmap preparing the platform for SOC 2 certification as the stepping stone toward ISO 27001 accreditation (alongside CyRAACS assessors). Across Azure production environments, he enforces Azure Policy guardrails (UAE North/Central data residency rolled out safely in Audit before Deny, plus Public IP creation Deny), locks App Service SCM endpoints to approved IPs with zero downtime, eliminates NSG AllowAll rules, migrates secrets into Azure Key Vault with CSI drivers and hashed/masked CI retrieval, and enables 30-day VNet Flow Logs + Traffic Analytics + Log Analytics diagnostics.',
    evidenceRef: 'Verified from SC-300 certification & Staging/Prod Security Remediation Audits'
  },
  {
    id: 'ai-automation',
    question: 'Does Ahmed build AI workflow & self-hosted agent infrastructure?',
    keywords: ['ai', 'n8n', 'hermes', 'llm', 'agent', 'automation', 'ngrok'],
    answer:
      'Yes. Beyond enterprise Azure/AWS platform engineering, Ahmed builds reproducible self-hosted automation and AI agent stacks — including containerized n8n (n8n-ngrok-automation) and self-hosted AI agent runtimes (hermes-ngrok-automation) with Docker Compose, Nginx reverse proxy/SSL, webhook continuity automation, and zero-data-loss upgrade scripts.',
    evidenceRef: 'Verified from public GitHub repositories at github.com/ahmed-el-mahdy'
  },
  {
    id: 'agile',
    question: 'How does Ahmed work with management, product owners, and Agile teams?',
    keywords: ['agile', 'jira', 'epic', 'story', 'subtask', 'meeting', 'standup', 'weekly', 'management', 'product owner', 'ownership', 'team', 'leadership'],
    answer:
      'Ahmed operates as a bridge between business leadership and engineering execution. He participates in weekly management and Product Owner reviews to analyze business vision, compliance priorities, and cloud cost trade-offs (e.g., Defender for Cloud & AKS sizing briefs), then decomposes decisions on Jira from Epics (such as MEX-167 with 35/31 story points completed and MEX-181) into scoped Stories and actionable Sub-tasks with explicit team ownership. In daily standups, he actively unblocks backend, frontend, QA, and architecture teammates by feeding them exact configs, Swagger/APIM contracts, and Confluence runbooks.',
    evidenceRef: 'Verified from Mosadad Daily Standups, Jira Epics (MEX-167/181/190..205) & Confluence Delivery Logs'
  },
  {
    id: 'certs-hire',
    question: 'What is Ahmed’s current role, certifications, and experience level?',
    keywords: ['hyundai', 'genesis', 'aem', 'adobe', 'cdn', 'hybrid', 'autoever', 'germany', 'frankfurt', 'cert', 'aws', 'cka', 'az-104', 'hire', 'contact', 'experience', 'years', 'cv'],
    answer:
      'Ahmed joined Hyundai AutoEver Europe GmbH in Germany (Offenbach/Frankfurt, On-site) in December 2026 as a Platform / DevOps Engineer (DevOps Consultant), contributing to the Hyundai and Genesis enterprise digital platforms across Adobe Experience Manager (AEM), enterprise CDN, Hybrid Cloud, and CI/CD with DevSecOps — officially welcomed on LinkedIn by Hyundai AutoEver Europe GmbH. He brings 5+ years of Cloud/DevOps experience (7+ years total IT), backed by AWS Certified Solutions Architect – Associate (valid to Sep 2028), AWS Certified Cloud Practitioner, Microsoft SC-300, McKinsey Forward, Udacity Advanced Cloud DevOps Nanodegree, and completed CKA & AZ-104 exam tracks (80% & 95% mock scores). Reach him at a.elmahdy.mail@gmail.com or linkedin.com/in/ahmed-el-mahdy-007.',
    evidenceRef: 'Verified via Hyundai AutoEver Europe GmbH LinkedIn Welcome Post, Credly, Microsoft Learn & LinkedIn'
  }
];
