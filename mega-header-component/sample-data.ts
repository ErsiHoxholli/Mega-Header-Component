import type { NavItem, SiteBrand, NavbarSettings } from "./types";

/**
 * Sample navigation data — use this as a starting point when you don't have a CMS.
 * Replace with your own data or wire up to any data source.
 */

export const sampleItems: NavItem[] = [
  {
    id: "products",
    label: "Products",
    href: "#",
    target: "_self",
    children: [
      {
        id: "products-platform",
        label: "Platform",
        href: "#",
        target: "_self",
        children: [
          { id: "products-platform-cloud", label: "Cloud Infrastructure", href: "#", target: "_self", children: [] },
          { id: "products-platform-edge", label: "Edge Computing", href: "#", target: "_self", children: [] },
          { id: "products-platform-serverless", label: "Serverless Functions", href: "#", target: "_self", children: [] },
          { id: "products-platform-containers", label: "Container Orchestration", href: "#", target: "_self", children: [] },
          { id: "products-platform-cdn", label: "Global CDN", href: "#", target: "_self", children: [] },
          { id: "products-platform-dns", label: "Managed DNS", href: "#", target: "_self", children: [] },
        ],
      },
      {
        id: "products-ai",
        label: "AI & Machine Learning",
        href: "#",
        target: "_self",
        children: [
          { id: "products-ai-studio", label: "AI Studio", href: "#", target: "_self", children: [] },
          { id: "products-ai-models", label: "Foundation Models", href: "#", target: "_self", children: [] },
          { id: "products-ai-training", label: "Model Training", href: "#", target: "_self", children: [] },
          { id: "products-ai-inference", label: "Real-Time Inference", href: "#", target: "_self", children: [] },
          { id: "products-ai-embeddings", label: "Vector Embeddings", href: "#", target: "_self", children: [] },
          { id: "products-ai-agents", label: "AI Agents", href: "#", target: "_self", children: [] },
        ],
      },
      {
        id: "products-data",
        label: "Data & Storage",
        href: "#",
        target: "_self",
        children: [
          { id: "products-data-postgres", label: "Managed Postgres", href: "#", target: "_self", children: [] },
          { id: "products-data-redis", label: "Redis Cache", href: "#", target: "_self", children: [] },
          { id: "products-data-object", label: "Object Storage", href: "#", target: "_self", children: [] },
          { id: "products-data-stream", label: "Event Streaming", href: "#", target: "_self", children: [] },
          { id: "products-data-warehouse", label: "Data Warehouse", href: "#", target: "_self", children: [] },
          { id: "products-data-backup", label: "Automated Backups", href: "#", target: "_self", children: [] },
        ],
      },
      {
        id: "products-devtools",
        label: "Developer Tools",
        href: "#",
        target: "_self",
        children: [
          { id: "products-devtools-ci", label: "CI/CD Pipelines", href: "#", target: "_self", children: [] },
          { id: "products-devtools-preview", label: "Preview Deployments", href: "#", target: "_self", children: [] },
          { id: "products-devtools-cli", label: "CLI & SDKs", href: "#", target: "_self", children: [] },
          { id: "products-devtools-monitoring", label: "Observability Suite", href: "#", target: "_self", children: [] },
          { id: "products-devtools-logs", label: "Log Management", href: "#", target: "_self", children: [] },
          { id: "products-devtools-testing", label: "Testing Framework", href: "#", target: "_self", children: [] },
        ],
      },
      {
        id: "products-security",
        label: "Security & Compliance",
        href: "#",
        target: "_self",
        children: [
          { id: "products-security-iam", label: "Identity & Access", href: "#", target: "_self", children: [] },
          { id: "products-security-encryption", label: "End-to-End Encryption", href: "#", target: "_self", children: [] },
          { id: "products-security-firewall", label: "Web Application Firewall", href: "#", target: "_self", children: [] },
          { id: "products-security-compliance", label: "SOC 2 & HIPAA", href: "#", target: "_self", children: [] },
          { id: "products-security-audit", label: "Audit Logging", href: "#", target: "_self", children: [] },
          { id: "products-security-secrets", label: "Secrets Management", href: "#", target: "_self", children: [] },
        ],
      },
      {
        id: "products-networking",
        label: "Networking",
        href: "#",
        target: "_self",
        children: [
          { id: "products-networking-lb", label: "Load Balancers", href: "#", target: "_self", children: [] },
          { id: "products-networking-vpc", label: "Virtual Private Cloud", href: "#", target: "_self", children: [] },
          { id: "products-networking-gateway", label: "API Gateway", href: "#", target: "_self", children: [] },
          { id: "products-networking-mesh", label: "Service Mesh", href: "#", target: "_self", children: [] },
          { id: "products-networking-ddos", label: "DDoS Protection", href: "#", target: "_self", children: [] },
          { id: "products-networking-ssl", label: "SSL Certificates", href: "#", target: "_self", children: [] },
        ],
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    href: "#",
    target: "_self",
    children: [
      {
        id: "solutions-startup",
        label: "Startups",
        href: "#",
        target: "_self",
        children: [
          { id: "solutions-startup-mvp", label: "MVP Development", href: "#", target: "_self", children: [] },
          { id: "solutions-startup-scale", label: "Scale-Up Programs", href: "#", target: "_self", children: [] },
          { id: "solutions-startup-credits", label: "Startup Credits", href: "#", target: "_self", children: [] },
          { id: "solutions-startup-mentorship", label: "Technical Mentorship", href: "#", target: "_self", children: [] },
          { id: "solutions-startup-accelerator", label: "Accelerator Partners", href: "#", target: "_self", children: [] },
        ],
      },
      {
        id: "solutions-enterprise",
        label: "Enterprise",
        href: "#",
        target: "_self",
        children: [
          { id: "solutions-enterprise-hybrid", label: "Hybrid Cloud", href: "#", target: "_self", children: [] },
          { id: "solutions-enterprise-migration", label: "Cloud Migration", href: "#", target: "_self", children: [] },
          { id: "solutions-enterprise-sla", label: "Dedicated SLA", href: "#", target: "_self", children: [] },
          { id: "solutions-enterprise-support", label: "Priority Support", href: "#", target: "_self", children: [] },
          { id: "solutions-enterprise-whitelabel", label: "White Label", href: "#", target: "_self", children: [] },
        ],
      },
      {
        id: "solutions-ecommerce",
        label: "E-Commerce",
        href: "#",
        target: "_self",
        children: [
          { id: "solutions-ecommerce-storefront", label: "Headless Storefront", href: "#", target: "_self", children: [] },
          { id: "solutions-ecommerce-payments", label: "Payment Processing", href: "#", target: "_self", children: [] },
          { id: "solutions-ecommerce-inventory", label: "Inventory Management", href: "#", target: "_self", children: [] },
          { id: "solutions-ecommerce-analytics", label: "Commerce Analytics", href: "#", target: "_self", children: [] },
          { id: "solutions-ecommerce-omni", label: "Omnichannel Retail", href: "#", target: "_self", children: [] },
        ],
      },
      {
        id: "solutions-fintech",
        label: "Fintech & Banking",
        href: "#",
        target: "_self",
        children: [
          { id: "solutions-fintech-compliance", label: "Regulatory Compliance", href: "#", target: "_self", children: [] },
          { id: "solutions-fintech-fraud", label: "Fraud Detection", href: "#", target: "_self", children: [] },
          { id: "solutions-fintech-ledger", label: "Transaction Ledger", href: "#", target: "_self", children: [] },
          { id: "solutions-fintech-kyc", label: "KYC & Identity", href: "#", target: "_self", children: [] },
          { id: "solutions-fintech-realtime", label: "Real-Time Payments", href: "#", target: "_self", children: [] },
        ],
      },
      {
        id: "solutions-healthcare",
        label: "Healthcare",
        href: "#",
        target: "_self",
        children: [
          { id: "solutions-healthcare-hipaa", label: "HIPAA Infrastructure", href: "#", target: "_self", children: [] },
          { id: "solutions-healthcare-ehr", label: "EHR Integrations", href: "#", target: "_self", children: [] },
          { id: "solutions-healthcare-telehealth", label: "Telehealth Platform", href: "#", target: "_self", children: [] },
          { id: "solutions-healthcare-imaging", label: "Medical Imaging AI", href: "#", target: "_self", children: [] },
          { id: "solutions-healthcare-research", label: "Clinical Research", href: "#", target: "_self", children: [] },
        ],
      },
      {
        id: "solutions-media",
        label: "Media & Entertainment",
        href: "#",
        target: "_self",
        children: [
          { id: "solutions-media-streaming", label: "Video Streaming", href: "#", target: "_self", children: [] },
          { id: "solutions-media-transcoding", label: "Media Transcoding", href: "#", target: "_self", children: [] },
          { id: "solutions-media-cms", label: "Content Management", href: "#", target: "_self", children: [] },
          { id: "solutions-media-ad", label: "Ad Tech Platform", href: "#", target: "_self", children: [] },
          { id: "solutions-media-gaming", label: "Game Backends", href: "#", target: "_self", children: [] },
        ],
      },
    ],
  },
  {
    id: "developers",
    label: "Developers",
    href: "#",
    target: "_self",
    children: [],
  },
  {
    id: "resources",
    label: "Resources",
    href: "#",
    target: "_self",
    children: [],
  },
  {
    id: "pricing",
    label: "Pricing",
    href: "#",
    target: "_self",
    children: [],
  },
];

export const sampleBrand: SiteBrand = {
  name: "MegaHeader",
  logo: null, // Set to { url: "/logo.png", alt: "MegaHeader Logo", width: 36, height: 36 } if you have a logo
};

export const sampleNavSettings: NavbarSettings = {
  downloadLabel: "Download App",
  downloadUrl: "#",
};
