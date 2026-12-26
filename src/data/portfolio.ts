/**
 * Central portfolio data — customized from Subrata Sikdar's resume.
 * Every fact on the site comes from this file.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Subrata Sikdar',
  displayName: 'Subrata Sikdar',
  firstName: 'SUBRATA',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A SIKDAR ORIGINAL',
  role: 'AWS DevOps Engineer',
  tagline: ['AWS DevOps Engineer', 'Kubernetes & Terraform', 'CI/CD & GitOps'],
  intro:
    'I manage six AWS projects across 24 environments at Growth Loops. I’ve resolved Kubernetes pod crashes, out-of-memory errors, database connection exhaustion and high CPU and disk usage on EC2. At Navigator, I migrated 15+ microservices to EKS and saved $120,000 over 24 months. I’ve worked with clients in the US, UK, Canada and Barbados. Based in Kolkata (UTC+5:30), I’m open to remote roles worldwide.',
  location: 'Kolkata, India',
  email: 'subratasikdarcareer@gmail.com',
  phone: '+91-6290721443',
  links: {
    linkedin: 'https://linkedin.com/in/subrata-sikdar',
    github: 'https://github.com/subrata055',
  },
  resumePdf: '/assets/Subrata_Sikdar_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Subrata Sikdar',
  },
  interests: ['Kubernetes & GitOps', 'Cloud FinOps & Cost Governance', 'Monitoring & Reliability'],
};

export const education = [
  { school: 'CODE, IIT Madras & Intellipaat', place: 'India', degree: 'Advanced Certification in DevOps & Cloud Computing', period: 'Aug 2022 – Mar 2023', score: 'Digital Skills Academy' },
  { school: 'Jetking Learning Center', place: 'India', degree: 'Diploma in Network Administration (JK-DNA)', period: '2019 – 2021', score: 'Diploma' },
  { school: 'West Bengal State University', place: 'India', degree: 'Bachelor of Arts in English', period: '2017', score: 'Graduate' },
];

export const trainings = [
  {
    program: 'AWS Solutions Architect & Python',
    academy: 'Adroit Information Technology Academy',
  },
  {
    program: 'Azure DevOps Engineer Expert (AZ-400)',
    academy: 'Adroit Information Technology Academy',
  },
];

export const experience = [
  {
    "company": "Growth Loops Technology Pvt. Ltd.",
    "role": "DevOps Engineer",
    "place": "India",
    "period": "Aug 2026 – Present",
    "points": [
      "Manage AWS infrastructure across 24 environments covering development, staging, QA and production for six projects.",
      "Provision infrastructure with Terraform and automate builds and deployments using GitHub Actions.",
      "Run development and staging workloads on Amazon EC2 and deploy QA and production services to Amazon ECS and EKS.",
      "Own production incident response and after-hours support. Roll back failed releases and document root cause analysis (RCA) for unfamiliar issues.",
      "Migrated three PostgreSQL databases on Amazon RDS and 850,000 S3 objects (128 GB) between AWS accounts for a three-tier AI application. Scripted dumps, restores and table checks while keeping the application available.",
      "Use CloudWatch and Grafana Cloud to diagnose incidents. Manage RDS backups, EC2 AMIs, EBS snapshots, S3 versioning and lifecycle policies. Test database restores and disaster recovery procedures.",
      "Manage AWS IAM permissions, SSL/TLS certificates and application secrets.",
      "Deployed backend services on Render and Next.js applications on Vercel using GitHub Actions."
    ]
  },
  {
    "company": "Navigator Software Pvt. Ltd.",
    "role": "DevOps Engineer",
    "place": "India",
    "period": "Dec 2023 – Aug 2026",
    "points": [
      "Moved from an EC2 monolith to 15+ microservices on Amazon EKS without downtime. Maintained 99.95% production uptime over more than 18 months.",
      "Cut monthly AWS spending by 41.7% with Spot Instances, Reserved Instances and Savings Plans, saving $120,000 over 24 months.",
      "Replaced manual release steps with Jenkins, GitHub Actions and Argo CD pipelines for microservices, cutting deployment time by 35% and failures by 60%.",
      "Owned production incidents and after-hours support. Reduced MTTR by 40% using Prometheus, Grafana and CloudWatch. Documented RCA, maintained backup scripts and tested database recovery.",
      "Managed 50+ containers on EKS and AKS with Terraform and Helm. Configured Horizontal Pod Autoscaler (HPA), Vertical Pod Autoscaler (VPA), CPU and memory scaling, resource requests and limits through Helm charts.",
      "Integrated SonarQube, Trivy and OWASP ZAP into CI/CD pipelines to detect vulnerabilities before release.",
      "Led weekly client calls on infrastructure changes."
    ]
  },
  {
    "company": "Cogenerate Technologies Pvt. Ltd.",
    "role": "Cloud Engineer",
    "place": "India",
    "period": "May 2023 – Jul 2023",
    "points": [
      "Migrated legacy applications to AWS and automated provisioning with Terraform, reducing costs by 40%.",
      "Configured Auto Scaling and CloudWatch monitoring to match compute capacity to demand.",
      "Hardened IAM policies and VPC network controls and audited AWS configurations with ScoutSuite."
    ]
  },
  {
    "company": "Unified Infotech Pvt. Ltd.",
    "role": "Junior System Administrator (L2)",
    "place": "India",
    "period": "Oct 2021 – Feb 2023",
    "points": [
      "Administered 50+ Linux servers, managed SSL/TLS certificates and conducted security audits.",
      "Configured Amazon EC2, S3, RDS, IAM, Route 53, Auto Scaling and load balancers.",
      "Automated AWS and Azure provisioning with Terraform modules and database backups with Bash and Python, reducing manual effort by 40%.",
      "Built Jenkins CI/CD pipelines with Git and implemented blue-green and canary deployments.",
      "Containerized legacy applications with Docker, reducing environment setup time from days to hours."
    ]
  }
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  diagram?: string;
  github?: string;
  source?: { label: string; path: string };
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    "id": "eks-migration",
    "title": "Zero-Downtime EKS Migration",
    "year": "Navigator",
    "genre": "AWS • Kubernetes • Reliability",
    "logline": "From an EC2 monolith to 15+ microservices on EKS.",
    "stack": [
      "Amazon EKS",
      "Terraform",
      "Helm",
      "Prometheus",
      "Grafana",
      "CloudWatch"
    ],
    "build": [
      "The application originally ran as a monolith on Amazon EC2 with Auto Scaling. The challenge was to move it to Kubernetes while keeping it available to users.",
      "I migrated 15+ microservices to Amazon EKS without downtime. I used Terraform to manage infrastructure and Helm to deploy workloads.",
      "I configured the Horizontal Pod Autoscaler (HPA), Vertical Pod Autoscaler (VPA), CPU and memory scaling, and resource requests and limits through Helm charts.",
      "I maintained 99.95% production uptime over more than 18 months on the project. I used Prometheus, Grafana and CloudWatch to diagnose incidents and cut mean time to recovery by 40%.",
      "My proposed cutover design would keep EC2 and EKS running in parallel with backward-compatible database changes. I’d increase the Route 53 weighted DNS share for EKS from 5% to 25%, 50% and 100%, checking error rate, p95 latency and pod restarts at every step.",
      "I’d align ALB health checks with readiness probes, use startup probes for slow starts and liveness probes for stuck containers. I’d configure preStop hooks and connection draining to protect in-flight requests and availability.",
      "If a threshold was breached, I’d restore the old DNS weights and keep both environments available while cached records expired. For releases inside EKS, I’d use ALB target weights or Argo Rollouts for canary or blue-green delivery, then abort a failed rollout or revert the Helm release."
    ],
    "features": [
      "EC2 Auto Scaling",
      "Migration to Amazon EKS",
      "Production monitoring"
    ],
    "metrics": [
      {
        "value": "15+",
        "label": "microservices"
      },
      {
        "value": "0s",
        "label": "migration downtime"
      },
      {
        "value": "99.95%",
        "label": "uptime over 18+ months"
      }
    ],
    "palette": {
      "from": "#130826",
      "via": "#511b85",
      "to": "#090412",
      "accent": "#c084fc"
    },
    "motif": "flow",
    "diagram": "/assets/cases/eks-migration.svg"
  },
  {
    "id": "aws-account-migration",
    "title": "Cross-Account AWS Migration",
    "year": "Growth Loops",
    "genre": "AWS • Data Migration",
    "logline": "I moved PostgreSQL and S3 data while the AI app stayed available.",
    "stack": [
      "Amazon RDS",
      "PostgreSQL",
      "Amazon S3",
      "IAM"
    ],
    "build": [
      "At Growth Loops, I moved the data behind a three-tier AI application to a new AWS account. The application stayed available throughout the migration.",
      "I migrated three PostgreSQL databases on Amazon RDS. My script created database dumps, restored them in the destination account and compared the source and destination tables.",
      "I transferred 850,000 S3 objects totaling 128 GB between accounts using IAM credentials.",
      "For a repeat migration with live writes, I’d use continuous replication from a consistent snapshot, pause writes briefly and confirm zero replication lag. I’d validate table counts, row counts and checksums before switching the application endpoint, refreshing connections and testing the new database. I’d then resume writes. This design provides near-zero downtime for writes."
    ],
    "features": [
      "Scripted dump and restore",
      "PostgreSQL table checks",
      "Cross-account S3 transfer"
    ],
    "metrics": [
      {
        "value": "3",
        "label": "PostgreSQL databases"
      },
      {
        "value": "128 GB",
        "label": "S3 data"
      },
      {
        "value": "850K",
        "label": "S3 objects"
      }
    ],
    "palette": {
      "from": "#03150f",
      "via": "#0d5a40",
      "to": "#050a08",
      "accent": "#46e3a8"
    },
    "motif": "flow",
    "diagram": "/assets/cases/aws-account-migration.svg"
  },
  {
    "id": "aws-cost-optimization",
    "title": "AWS Cost Optimization",
    "year": "Navigator",
    "genre": "AWS • FinOps",
    "logline": "AWS spend fell from $12,000 to $7,000 per month.",
    "stack": [
      "Amazon EC2",
      "Spot Instances",
      "Reserved Instances",
      "Savings Plans"
    ],
    "build": [
      "At Navigator, I used Spot Instances for 50% of non-production nodes and Savings Plans for the remaining compute usage. I used EC2 Reserved Instances for Jenkins, SQL Server and Elasticsearch.",
      "I split nodes across T3, M5 and C-series instance groups. When Spot interruptions affected about 10–20% of nodes, the remaining groups kept services available.",
      "Against the previous $12,000 monthly baseline, the new $7,000 monthly spend saved $5,000 per month (41.7%). Over 24 months, that totaled $120,000."
    ],
    "features": [
      "Non-production node mix",
      "Savings Plans coverage",
      "EC2 reservations"
    ],
    "metrics": [
      {
        "value": "$120K",
        "label": "saved over 24 months"
      },
      {
        "value": "$5K",
        "label": "monthly savings"
      },
      {
        "value": "41.7%",
        "label": "lower monthly spend"
      }
    ],
    "palette": {
      "from": "#1a0d02",
      "via": "#8a4a07",
      "to": "#0a0806",
      "accent": "#ffb547"
    },
    "motif": "tenants",
    "diagram": "/assets/cases/aws-cost-optimization.svg"
  },
  {
    "id": "eks-gitops-platform",
    "title": "GitOps for Kubernetes Microservices",
    "year": "GitHub demo",
    "genre": "Kubernetes • GitOps",
    "logline": "Automated builds, Trivy scans and GitOps manifests for Google’s Online Boutique demo.",
    "stack": [
      "Docker",
      "Kubernetes",
      "Argo CD",
      "Helm",
      "GitHub Actions"
    ],
    "build": [
      "The workflow builds microservice images and scans them with Trivy.",
      "Helm and Argo CD define how the application is deployed.",
      "Argo CD reads the versioned Helm chart in my repository. Review the image tags and sync manually after the security gate passes."
    ],
    "features": [
      "Image builds",
      "Trivy scans",
      "Helm charts",
      "Argo CD manifests"
    ],
    "metrics": [
      {
        "value": "CI",
        "label": "GitHub Actions"
      },
      {
        "value": "CD",
        "label": "Argo CD"
      },
      {
        "value": "GHCR",
        "label": "container registry"
      }
    ],
    "github": "https://github.com/subrata055/Production-Grade_GitOps-Driven_Microservices",
    "source": {
      "label": "GitHub Actions workflow",
      "path": "main/.github/workflows/microservice-ci.yaml"
    },
    "palette": {
      "from": "#04121f",
      "via": "#0f4c6e",
      "to": "#05080d",
      "accent": "#4cc9ff"
    },
    "motif": "flow"
  },
  {
    "id": "3tier-devsecops-pipeline",
    "title": "Three-Tier DevSecOps Pipeline",
    "year": "GitHub demo",
    "genre": "Jenkins • Docker • Kubernetes",
    "logline": "A Jenkins pipeline demo using an upstream React, Node.js and MySQL sample application.",
    "stack": [
      "Jenkins",
      "SonarQube",
      "Trivy",
      "Docker",
      "Kubernetes"
    ],
    "build": [
      "Jenkins checks out my maintained repository and requires Gitleaks and SonarQube checks to pass.",
      "Trivy checks the filesystem and both commit-tagged images before publication to GHCR.",
      "A reviewer approves the sandbox deployment. The pipeline waits for rollouts and checks the frontend and database health endpoint."
    ],
    "features": [
      "Quality gates",
      "Image publishing",
      "Manual approval",
      "Deployment checks"
    ],
    "metrics": [
      {
        "value": "3",
        "label": "application tiers"
      },
      {
        "value": "2",
        "label": "image builds"
      },
      {
        "value": "CI/CD",
        "label": "Jenkins"
      }
    ],
    "github": "https://github.com/subrata055/3-Tier-DevSecOps-Mega-Project",
    "source": {
      "label": "Jenkins pipeline",
      "path": "main/Jenkinsfile_CICD"
    },
    "palette": {
      "from": "#2a0610",
      "via": "#7a0f24",
      "to": "#0b0710",
      "accent": "#ff3d5a"
    },
    "motif": "shield"
  },
  {
    "id": "eks-terraform-infra",
    "title": "Amazon EKS with Terraform",
    "year": "GitHub demo",
    "genre": "AWS • Infrastructure as Code",
    "logline": "Terraform configuration for an EKS cluster, VPC, IAM roles and a Kubernetes workload.",
    "stack": [
      "AWS",
      "Terraform",
      "EKS",
      "IAM",
      "VPC"
    ],
    "build": [
      "Define public and private subnets in a dedicated VPC.",
      "Configure separate IAM roles for the cluster and its worker nodes.",
      "Validate private EKS clusters and managed node groups with mocked plans for dev and production."
    ],
    "features": [
      "VPC subnets",
      "IAM roles",
      "Managed nodes",
      "Kubernetes deployment"
    ],
    "metrics": [
      {
        "value": "EKS",
        "label": "orchestration"
      },
      {
        "value": "VPC",
        "label": "network isolation"
      },
      {
        "value": "IaC",
        "label": "Terraform"
      }
    ],
    "github": "https://github.com/subrata055/eks-terraform",
    "source": {
      "label": "EKS configuration",
      "path": "main/modules/eks/main.tf"
    },
    "palette": {
      "from": "#1a0d02",
      "via": "#8a4a07",
      "to": "#0a0806",
      "accent": "#ffb547"
    },
    "motif": "tenants"
  }
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
  certId?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'cloud-savings',
    title: '$120K Saved Over 24 Months',
    org: 'AWS Cost Optimization & FinOps',
    detail: 'Saved $120,000 over 24 months on AWS with Spot Instances, Reserved Instances and Savings Plans.',
    laurel: 'FinOps Leader',
  },
  {
    id: 'aws-solutions-architect',
    title: 'AWS Certified Solutions Architect – Associate',
    org: 'Amazon Web Services',
    detail: 'Certified in designing secure, resilient, high-performing, and cost-optimized architectures on AWS. Verification ID: FMRFZTPLK1V4119V.',
    laurel: 'AWS Architect',
    link: 'https://aws.amazon.com/verification',
    certId: 'aws-saa',
  },
  {
    id: 'uptime-record',
    title: '99.95% High Availability',
    org: 'Amazon EKS Migration',
    detail: 'Moved from an EC2 monolith to 15+ microservices on Amazon EKS without downtime. Maintained 99.95% production uptime over more than 18 months.',
    laurel: 'High Availability',
  },
  {
    id: 'zero-security-incidents',
    title: '40% Lower Recovery Time',
    org: 'DevSecOps & SRE',
    detail: 'Used Prometheus, Grafana and CloudWatch to diagnose production incidents and reduce mean time to recovery by 40%.',
    laurel: 'Observability',
  },
  {
    id: 'cka-credential',
    title: 'Certified Kubernetes Administrator (CKA) — expired Nov 2026',
    org: 'The Linux Foundation & CNCF',
    detail: 'Demonstrated mastery of production Kubernetes administration, cluster architecture, workload networking, and troubleshooting. Verification ID: LF-njy40vtj44.',
    laurel: 'CKA · Expired',
    link: 'https://training.linuxfoundation.org/certification/verify',
    certId: 'cka',
  },
];

export type Certification = {
  id: string;
  issuer: string;
  issuerBadge: string;
  name: string;
  credentialId?: string;
  date: string;
  validity?: string;
  link?: string;
  image: string;
  description: string;
  skills: string[];
  status: 'Active' | 'Expired' | 'Completed';
  hasOnlineVerification: boolean;
};

export const certifications: Certification[] = [
  {
    id: 'aws-saa',
    issuer: 'Amazon Web Services',
    issuerBadge: 'AWS Certified',
    name: 'AWS Certified Solutions Architect – Associate',
    credentialId: 'FMRFZTPLK1V4119V',
    date: 'June 21, 2025',
    validity: 'Valid through June 21, 2028',
    link: 'https://aws.amazon.com/verification',
    image: '/assets/certificates/cert-aws.webp',
    description:
      'Comprehensive validation by Amazon Web Services demonstrating expertise in designing resilient, high-performing, secure, and cost-optimized cloud architectures on AWS.',
    skills: ['AWS Architecture', 'EKS & ECS', 'VPC & Networking', 'IAM Security', 'S3 & RDS', 'FinOps & Cost Optimization'],
    status: 'Active',
    hasOnlineVerification: true,
  },
  {
    id: 'iit-madras-devops',
    issuer: 'CODE, IIT Madras & Intellipaat',
    issuerBadge: 'IIT Madras (CODE)',
    name: 'Advanced Certification in DevOps & Cloud Computing',
    credentialId: 'DSA05356048',
    date: 'August 2022 – March 2023',
    image: '/assets/certificates/cert-iit-madras.webp',
    description:
      'Academic & industry certification conducted by Centre for Outreach and Digital Education (CODE), IIT Madras - Digital Skills Academy covering enterprise multi-cloud systems, CI/CD, and IaC.',
    skills: ['Cloud Computing', 'CI/CD Pipelines', 'Docker & Kubernetes', 'Terraform IaC', 'Linux Systems'],
    status: 'Completed',
    hasOnlineVerification: false,
  },
  {
    id: 'google-it-automation',
    issuer: 'Google & Coursera',
    issuerBadge: 'Google Professional',
    name: 'Google IT Automation with Python Specialization',
    credentialId: '3ZSW6VTJMTN7',
    date: 'April 27, 2022',
    link: 'https://coursera.org/verify/professional-cert/3ZSW6VTJMTN7',
    image: '/assets/certificates/cert-google-python.webp',
    description:
      '6-course professional certificate developed by Google covering Python scripting, OS interaction, Git & GitHub version control, debugging techniques, configuration management, and cloud automation at scale.',
    skills: ['Python Automation', 'Git & GitHub', 'System Administration', 'Configuration Management', 'Debugging'],
    status: 'Completed',
    hasOnlineVerification: true,
  },
  {
    id: 'google-ai-agents',
    issuer: 'Google & Kaggle',
    issuerBadge: 'Google · Kaggle',
    name: '5-Day AI Agents Intensive Course with Google',
    date: 'December 18, 2025',
    image: '/assets/certificates/cert-kaggle-ai-agents.webp',
    description:
      'Specialized course completion badge from Google and Kaggle verifying hands-on competence in building, evaluating, and deploying autonomous AI Agents, tool calling, and multi-agent workflows.',
    skills: ['AI Agents', 'Autonomous Workflows', 'Google AI', 'Tool Calling', 'Agentic Systems'],
    status: 'Completed',
    hasOnlineVerification: false,
  },
  {
    id: 'cka',
    issuer: 'Cloud Native Computing Foundation (CNCF)',
    issuerBadge: 'CNCF · Linux Foundation',
    name: 'Certified Kubernetes Administrator (CKA) — expired Nov 2026',
    credentialId: 'LF-njy40vtj44',
    date: 'November 07, 2023',
    validity: 'Expired November 2026',
    link: 'https://training.linuxfoundation.org/certification/verify',
    image: '/assets/certificates/cert-cka.webp',
    description:
      'Official certification by Cloud Native Computing Foundation (CNCF) and The Linux Foundation demonstrating production competence in Kubernetes architecture, installation, networking, ingress, and troubleshooting.',
    skills: ['Kubernetes', 'Cluster Architecture', 'Networking & Ingress', 'RBAC & Security', 'Troubleshooting', 'Helm'],
    status: 'Expired',
    hasOnlineVerification: true,
  },
];

export type Skill = { name: string; mono: string; icon: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'cloud',
    title: 'Cloud Platforms',
    subtitle: 'AWS & Azure Architecture',
    skills: [
      { name: 'AWS', mono: 'Aw', icon: '/assets/skills/aws.svg', note: 'Primary' },
      { name: 'Azure VM & VNet', mono: 'Az', icon: '/assets/skills/azure.svg', note: 'Multi-Cloud' },
      { name: 'AWS EKS', mono: 'Ek', icon: '/assets/skills/aws-eks.svg', note: 'Managed K8s' },
      { name: 'AWS ECS', mono: 'Ec', icon: '/assets/skills/aws-ecs.svg', note: 'Containers' },
      { name: 'AWS EC2', mono: 'E2', icon: '/assets/skills/aws-ec2.svg', note: 'Compute Deploy' },
      { name: 'Amazon Route 53', mono: 'Cf', icon: '/assets/skills/aws-cloudfront.svg', note: 'DNS' },
      { name: 'AWS S3 & RDS', mono: 'S3', icon: '/assets/skills/aws-s3-rds.svg', note: 'Storage & DB' },
      { name: 'AWS IAM & VPC', mono: 'Vp', icon: '/assets/skills/aws-iam-vpc.png', note: 'Security & Net' },
      { name: 'Azure AKS', mono: 'Ak', icon: '/assets/skills/azure-aks.svg', note: 'Managed K8s' },
      { name: 'Azure DevOps', mono: 'Ad', icon: '/assets/skills/azure-devops.svg', note: 'Pipelines & Repos' },
    ],
  },
  {
    id: 'containers',
    title: 'Containers & Orchestration',
    subtitle: 'Microservices & Clustering',
    skills: [
      { name: 'Kubernetes', mono: 'K8', icon: '/assets/skills/kubernetes.svg', note: 'EKS & AKS' },
      { name: 'Docker', mono: 'Dk', icon: '/assets/skills/docker.svg' },
      { name: 'Helm', mono: 'Hm', icon: '/assets/skills/helm.svg' },
      { name: 'Docker Compose', mono: 'Dc', icon: '/assets/skills/docker-compose.svg' },
      { name: 'Container Security', mono: 'Cs', icon: '/assets/skills/container-security.svg' },
    ],
  },
  {
    id: 'cicd',
    title: 'CI/CD & GitOps',
    subtitle: 'Automated Delivery',
    skills: [
      { name: 'Argo CD', mono: 'Ar', icon: '/assets/skills/argocd.svg', note: 'GitOps' },
      { name: 'Jenkins', mono: 'Jk', icon: '/assets/skills/jenkins.svg' },
      { name: 'GitHub Actions', mono: 'Ga', icon: '/assets/skills/github-actions.svg' },
      { name: 'GitLab CI', mono: 'Gl', icon: '/assets/skills/gitlab.svg' },
      { name: 'Git', mono: 'Gt', icon: '/assets/skills/git.svg' },
    ],
  },
  {
    id: 'iac',
    title: 'Infrastructure as Code',
    subtitle: 'Terraform Provisioning',
    skills: [
      { name: 'Terraform', mono: 'Tf', icon: '/assets/skills/terraform.svg', note: 'Reusable modules' },
      { name: 'CloudFormation', mono: 'Cf', icon: '/assets/skills/cloudformation.png' },
    ],
  },
  {
    id: 'observability',
    title: 'Monitoring & SRE',
    subtitle: 'Telemetry & Alerting',
    skills: [
      { name: 'Prometheus', mono: 'Pr', icon: '/assets/skills/prometheus.svg' },
      { name: 'Grafana & Grafana Cloud', mono: 'Gf', icon: '/assets/skills/grafana.svg' },
      { name: 'CloudWatch', mono: 'Cw', icon: '/assets/skills/cloudwatch.svg' },
      { name: 'Datadog', mono: 'Dd', icon: '/assets/skills/datadog.svg' },
    ],
  },
  {
    id: 'security',
    title: 'Security & Compliance',
    subtitle: 'DevSecOps & Audits',
    skills: [
      { name: 'SSL/TLS', mono: 'TLS', icon: '', note: 'Certificates' },
      { name: 'Secrets management', mono: 'SM', icon: '', note: 'Application access' },
      { name: 'Trivy', mono: 'Tv', icon: '/assets/skills/trivy.svg' },
      { name: 'SonarQube', mono: 'Sq', icon: '/assets/skills/sonarqube.svg' },
      { name: 'OWASP ZAP', mono: 'Ow', icon: '/assets/skills/owasp.svg' },
      { name: 'ScoutSuite', mono: 'Ly', icon: '/assets/skills/lynis-scoutsuite.svg' },
    ],
  },
  {
    id: 'ai-vibe-coding',
    title: 'Deployment & Migration',
    subtitle: 'Application delivery',
    skills: [
      { name: 'Render', mono: 'Re', icon: '', note: 'Backend services' },
      { name: 'Vercel', mono: 'Ve', icon: '', note: 'Next.js' },
      { name: 'Blue-green & canary', mono: 'BG', icon: '', note: 'Release strategies' },
      { name: 'AWS account migration', mono: 'S3', icon: '/assets/skills/aws-s3-rds.svg', note: 'Databases & S3' },
    ],
  },
  {
    id: 'scripting',
    title: 'Scripting & Automation',
    subtitle: 'Languages & Systems',
    skills: [
      { name: 'Python', mono: 'Py', icon: '/assets/skills/python.svg' },
      { name: 'Bash', mono: 'Sh', icon: '/assets/skills/bash.svg' },
      { name: 'YAML', mono: 'Ym', icon: '/assets/skills/yaml.svg' },
      { name: 'Groovy', mono: 'Gv', icon: '/assets/skills/groovy.svg' },
      { name: 'Nginx', mono: 'Nx', icon: '', note: 'Web server' },
      { name: 'Linux (CentOS/Ubuntu)', mono: 'Lx', icon: '/assets/skills/linux.svg' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Storage',
    subtitle: 'Migration & Backups',
    skills: [
      { name: 'PostgreSQL', mono: 'Pg', icon: '/assets/skills/postgresql.svg' },
      { name: 'MySQL', mono: 'My', icon: '/assets/skills/mysql.svg' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  "AWS": [
    "Six projects across 24 environments at Growth Loops",
    "$120,000 in AWS savings over 24 months at Navigator"
  ],
  "AWS EKS": [
    "15+ microservices migrated without downtime"
  ],
  "AWS ECS": [
    "QA and production deployments"
  ],
  "AWS EC2": [
    "Development and staging workloads"
  ],
  "AWS IAM & VPC": [
    "IAM policies and VPC network controls at Cogenerate"
  ],
  "Kubernetes": [
    "Amazon EKS and Azure AKS",
    "50+ containers managed with Terraform and Helm"
  ],
  "Terraform": [
    "AWS provisioning at Growth Loops",
    "Reusable modules for AWS and Azure at Unified Infotech"
  ],
  "GitHub Actions": [
    "Build and deployment automation across six projects"
  ],
  "Jenkins": [
    "Blue-green and canary deployments at Unified Infotech"
  ],
  "Argo CD": [
    "CI/CD pipelines cut deployment time by 35% and failures by 60%"
  ],
  "Docker": [
    "Reduced environment setup from days to hours"
  ],
  "Grafana & Grafana Cloud": [
    "Production incident diagnosis at Navigator",
    "Application monitoring at Growth Loops"
  ],
  "Prometheus": [
    "40% shorter mean time to recovery at Navigator"
  ],
  "CloudWatch": [
    "Monitoring and Auto Scaling at Cogenerate"
  ],
  "Python": [
    "Database backup automation"
  ],
  "Bash": [
    "Database backup scripts"
  ],
  "Linux (CentOS/Ubuntu)": [
    "Administered 50+ Linux servers"
  ],
  "AWS account migration": [
    "Kept a three-tier AI app available during its PostgreSQL and S3 migration"
  ],
  "Trivy": [
    "CI/CD vulnerability scans"
  ],
  "SonarQube": [
    "Code checks before release"
  ],
  "OWASP ZAP": [
    "Application security checks in CI/CD"
  ]
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    "number": 1,
    "title": "Linux & Release Automation",
    "period": "Oct 2021 – Feb 2023",
    "synopsis": "Junior System Administrator (L2) · Unified Infotech",
    "episodes": [
      {
        "code": "S01 E01",
        "title": "Linux Operations",
        "description": "Administered 50+ Linux servers, managed SSL/TLS certificates and conducted security audits.",
        "tags": [
          "Linux",
          "SSL/TLS",
          "50+ Servers"
        ],
        "runtime": "Oct 2021 – Feb 2023",
        "palette": amber
      },
      {
        "code": "S01 E02",
        "title": "Release Automation",
        "description": "Built Jenkins CI/CD pipelines with Git and implemented blue-green and canary deployments.",
        "tags": [
          "Jenkins",
          "Git",
          "Canary"
        ],
        "runtime": "Unified Infotech",
        "palette": ocean
      }
    ]
  },
  {
    "number": 2,
    "title": "Moving Applications to AWS",
    "period": "May 2023 – Jul 2023",
    "synopsis": "Cloud Engineer · Cogenerate Technologies",
    "episodes": [
      {
        "code": "S02 E01",
        "title": "Cloud Migration",
        "description": "Migrated legacy applications to AWS and automated provisioning with Terraform, reducing costs by 40%.",
        "tags": [
          "AWS",
          "Terraform"
        ],
        "runtime": "May 2023 – Jul 2023",
        "palette": violet
      },
      {
        "code": "S02 E02",
        "title": "Capacity Planning",
        "description": "Configured Auto Scaling and CloudWatch monitoring to match compute capacity to demand.",
        "tags": [
          "Auto Scaling",
          "CloudWatch"
        ],
        "runtime": "Cogenerate Technologies",
        "palette": crimson
      },
      {
        "code": "S02 E03",
        "title": "Cloud Security",
        "description": "Hardened IAM policies and VPC network controls and audited AWS configurations with ScoutSuite.",
        "tags": [
          "IAM",
          "VPC",
          "ScoutSuite"
        ],
        "runtime": "Cogenerate Technologies",
        "palette": jade
      }
    ]
  },
  {
    "number": 3,
    "title": "Kubernetes & GitOps",
    "period": "Dec 2023 – Aug 2026",
    "synopsis": "DevOps Engineer · Navigator Software",
    "episodes": [
      {
        "code": "S03 E01",
        "title": "The EKS Migration",
        "description": "Moved from an EC2 monolith to 15+ microservices on Amazon EKS without downtime. Maintained 99.95% production uptime over more than 18 months.",
        "tags": [
          "EKS",
          "99.95% Uptime"
        ],
        "runtime": "Dec 2023 – Aug 2026",
        "palette": ocean
      },
      {
        "code": "S03 E02",
        "title": "CI/CD for Microservices",
        "description": "Replaced manual release steps with Jenkins, GitHub Actions and Argo CD pipelines for microservices, cutting deployment time by 35% and failures by 60%.",
        "tags": [
          "Argo CD",
          "Jenkins",
          "GitHub Actions"
        ],
        "runtime": "Navigator Software",
        "palette": violet
      },
      {
        "code": "S03 E03",
        "title": "Cloud Cost Savings",
        "description": "Saved $120,000 over 24 months on AWS with Spot Instances, Reserved Instances and Savings Plans.",
        "tags": [
          "Spot Instances",
          "Savings Plans"
        ],
        "runtime": "Navigator Software",
        "palette": jade
      }
    ]
  },
  {
    "number": 4,
    "title": "Six Projects on AWS",
    "period": "Aug 2026 – Present",
    "synopsis": "Sole DevOps Engineer · Growth Loops Technology",
    "episodes": [
      {
        "code": "S04 E01",
        "title": "24 Environments",
        "description": "Run development and staging workloads on Amazon EC2 and deploy QA and production services to Amazon ECS and EKS.",
        "tags": [
          "EC2",
          "ECS",
          "EKS"
        ],
        "runtime": "Aug 2026 – Present",
        "palette": amber
      },
      {
        "code": "S04 E02",
        "title": "Automated Releases",
        "description": "Provision infrastructure with Terraform and automate builds and deployments using GitHub Actions.",
        "tags": [
          "Terraform",
          "GitHub Actions"
        ],
        "runtime": "Growth Loops Technology",
        "palette": crimson
      },
      {
        "code": "S04 E03",
        "title": "Cross-Account Migration",
        "description": "Migrated three PostgreSQL databases on Amazon RDS and 850,000 S3 objects (128 GB) between AWS accounts for a three-tier AI application. Scripted dumps, restores and table checks while keeping the application available.",
        "tags": [
          "Amazon S3",
          "PostgreSQL",
          "Amazon RDS"
        ],
        "runtime": "Growth Loops Technology",
        "palette": ocean
      }
    ]
  },
  {
    "number": 5,
    "title": "International Remote Work",
    "period": "UTC+5:30",
    "synopsis": "AWS DevOps Engineer · Kolkata, India",
    "episodes": [
      {
        "code": "S05 E01",
        "title": "Working Across Teams",
        "description": "I’ve worked with clients in the US, UK, Canada and Barbados. At Navigator, I led weekly calls to explain infrastructure changes.",
        "tags": [
          "English",
          "Bengali",
          "Hindi"
        ],
        "runtime": "UTC+5:30",
        "palette": violet
      }
    ]
  }
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Cloud credential', title: 'AWS Architect', detail: 'AWS Certified Solutions Architect – Associate', palette: amber },
  { label: 'Growth Loops', title: '24 Environments', detail: 'Six projects across development, staging, QA and production', palette: ocean },
  { label: 'FinOps champion', title: '$120K Saved', detail: 'Monthly AWS spend fell from $12K to $7K over a 24-month savings period', palette: crimson },
  { label: 'High availability', title: '99.95% Uptime', detail: 'Measured over more than 18 months at Navigator', palette: jade },
  { label: 'GitOps speed', title: '35% Faster', detail: 'Release cycles accelerated via ArgoCD & GitHub Actions', palette: violet },
  { label: 'Pipeline stability', title: '60% Fewer Failures', detail: 'Deployment failures cut with declarative CI/CD', palette: amber },
  { label: 'Observability', title: '40% Lower MTTR', detail: 'Built telemetry stack with Prometheus, Grafana & CloudWatch', palette: ocean },
  { label: 'DevSecOps', title: 'CI/CD Security', detail: 'SonarQube, Trivy and OWASP ZAP checks before release', palette: crimson },
  { label: 'IaC governance', title: 'Terraform', detail: 'Automated AWS and Azure provisioning with reusable modules', palette: jade },
  { label: 'Education', title: 'IIT Madras', detail: 'Advanced Certification in DevOps & Cloud Computing', palette: violet },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    "kicker": "Overview",
    "title": "AWS DevOps Engineer",
    "lines": [
      "Nearly five years in cloud infrastructure and automation",
      "Open to international remote roles from Kolkata, India"
    ],
    "chips": [
      "AWS",
      "Kubernetes",
      "Terraform",
      "GitOps"
    ]
  },
  {
    "kicker": "Growth Loops Technology",
    "title": "Six Projects, 24 Environments",
    "lines": [
      "Sole DevOps engineer across development, staging, QA and production",
      "EC2 for development and staging, ECS and EKS for QA and production"
    ],
    "chips": [
      "Terraform",
      "GitHub Actions",
      "Grafana Cloud"
    ]
  },
  {
    "kicker": "Navigator Software",
    "title": "AWS Cost & Reliability",
    "lines": [
      "Saved $120,000 over 24 months with Spot Instances, Reserved Instances and Savings Plans",
      "Migrated 15+ microservices to EKS without downtime",
      "Maintained 99.95% production uptime"
    ],
    "chips": [
      "Amazon EKS",
      "Helm",
      "Terraform"
    ]
  },
  {
    "kicker": "Delivery",
    "title": "CI/CD & GitOps",
    "lines": [
      "Replaced manual releases with Jenkins, GitHub Actions and Argo CD",
      "Cut deployment failures by 60% and deployment time by 35%"
    ],
    "chips": [
      "Argo CD",
      "Jenkins",
      "GitHub Actions"
    ]
  },
  {
    "kicker": "DevSecOps",
    "title": "Security & Observability",
    "lines": [
      "Added SonarQube, Trivy and OWASP ZAP checks before release",
      "Cut mean time to recovery by 40% using Prometheus, Grafana and CloudWatch"
    ],
    "chips": [
      "Prometheus",
      "Grafana",
      "CloudWatch"
    ]
  },
  {
    "kicker": "Collaboration",
    "title": "International Clients",
    "lines": [
      "Worked with clients in the US, UK, Canada and Barbados",
      "Led weekly client calls on infrastructure changes"
    ],
    "chips": [
      "English",
      "Bengali",
      "Hindi"
    ]
  },
  {
    "kicker": "Growth Loops Technology",
    "title": "Cross-Account Migration",
    "lines": [
      "Kept the AI application available during its cross-account data migration"
    ],
    "chips": [
      "AWS",
      "Amazon S3",
      "Data Migration"
    ]
  }
];

export type ProfileId = 'subrata' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'subrata',
    name: 'Subrata',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Engineer / SRE',
    blurb: 'Architecture, GitOps & stack first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Leadership',
    blurb: 'The story arc & milestones first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Experience & credentials', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'Cloud Projects', meta: `${projects.length} Cloud Projects • Nearly 5 Years`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'Key Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
