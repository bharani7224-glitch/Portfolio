import { PORTFOLIO_DATA as LEGACY_PORTFOLIO_DATA } from '../portfolioData';
import type { ProjectEntry, SkillNode, TimelineEntry, ServiceEntry, SocialLink } from '../portfolioData';

export type { ProjectEntry, SkillNode, TimelineEntry, ServiceEntry, SocialLink };

export type FocusTarget = 'overview' | 'laptop' | 'tablet' | 'phone' | 'mug';

export interface EnterpriseBuild {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'frontend' | 'fullstack' | 'systems';
  tags: string[];
  features: string[];
  metrics?: string;
  demoUrl?: string;
  githubUrl?: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    ...LEGACY_PORTFOLIO_DATA.profile,
    fullName: 'Bharani Dharan',
    headline: 'Full-Stack .NET & React Engineer',
    experienceSummary: '10+ Months @ NavaNala Technologies',
  },
  skills: LEGACY_PORTFOLIO_DATA.skillsPyramid,
  education: LEGACY_PORTFOLIO_DATA.education,
  experience: LEGACY_PORTFOLIO_DATA.experience,
  services: LEGACY_PORTFOLIO_DATA.services,
  projects: [
    ...LEGACY_PORTFOLIO_DATA.projects.map((p) => ({
      ...p,
      subtitle: p.highlights,
    })),
    {
      id: 'biznexa-erp',
      title: 'BizNexa ERP',
      subtitle: 'Multi-Module Enterprise Suite',
      shortDesc:
        'Modular enterprise resource planning suite unifying procurement, inventory ledgers, multi-branch accounting, and role-based approval pipelines.',
      longDesc:
        'BizNexa ERP is a high-throughput enterprise resource planning platform built on Clean Architecture with ASP.NET Core Web API, PostgreSQL, and React. Supports multi-tenant organizations, granular RBAC permissions, automated ledger reconciliation, and real-time KPI dashboards.',
      category: 'fullstack' as const,
      categoryLabel: 'Enterprise ERP',
      tags: ['ASP.NET Core', 'C#', 'React', 'TypeScript', 'PostgreSQL', 'Clean Architecture'],
      features: [
        'Multi-tenant RBAC with JWT authentication & audit trails.',
        'Automated procurement-to-pay and order-to-cash lifecycles.',
        'Real-time inventory ledger & financial reporting engine.',
      ],
      highlights: 'Enterprise ERP Core',
      hasShine: true,
    },
    {
      id: 'traveldesk',
      title: 'TravelDesk',
      subtitle: 'Corporate Fleet & Dispatch Portal',
      shortDesc:
        'End-to-end corporate travel and fleet dispatch platform with itinerary approvals, expense settlement, and live vehicle utilization tracking.',
      longDesc:
        'TravelDesk streamlines corporate travel requests, fleet dispatch scheduling, driver shift allocation, and automated expense claims. Built with ASP.NET Core, Entity Framework Core, and a responsive React client.',
      category: 'fullstack' as const,
      categoryLabel: 'Fleet & Travel SaaS',
      tags: ['React.js', 'ASP.NET Web API', 'EF Core', 'PostgreSQL', 'Tailwind CSS'],
      features: [
        'Multi-tier travel & dispatch approval workflows.',
        'Fleet maintenance logs & fuel efficiency telemetry.',
        'Automated GST-compliant travel expense vouchers.',
      ],
      highlights: 'Fleet & Travel Automation',
      hasShine: true,
    },
    {
      id: 'tallybridge-ocr',
      title: 'TallyBridge OCR',
      subtitle: 'AI Invoice-to-TallyPrime Sync',
      shortDesc:
        'Automated OCR extraction pipeline that parses vendor PDFs/images and syncs structured accounting vouchers directly into TallyPrime.',
      longDesc:
        'TallyBridge OCR eliminates manual voucher entry by running asynchronous background OCR jobs on uploaded PDF/image invoices, validating GSTIN/line-items, and pushing XML/JSON vouchers directly into TallyPrime.',
      category: 'systems' as const,
      categoryLabel: 'OCR & TallyPrime Sync',
      tags: ['C#', '.NET 9', 'Background Services', 'OCR API', 'TallyPrime XML', 'PostgreSQL'],
      features: [
        'Concurrent background queue with retry & dead-letter recovery.',
        'Line-item, HSN/SAC, and tax slab extraction via OCR.',
        'One-click XML voucher push & reconciliation with TallyPrime.',
      ],
      highlights: 'TallyPrime Integration',
      hasShine: true,
    },
  ] as (ProjectEntry & { subtitle?: string })[],
};

export interface InvoiceSample {
  id: string;
  fileName: string;
  vendor: string;
  gstin: string;
  invoiceNo: string;
  date: string;
  subtotal: number;
  cgst: number;
  sgst: number;
  total: number;
  confidence: number;
  tallyLedger: string;
  lineItems: { desc: string; qty: number; rate: number; amount: number }[];
}

export const SAMPLE_INVOICES: InvoiceSample[] = [
  {
    id: 'inv-01',
    fileName: 'INV_2026_0842_ApexLogistics.pdf',
    vendor: 'Apex Freight & Logistics Pvt Ltd',
    gstin: '33AABCA8492K1Z5',
    invoiceNo: 'AFL/26-27/0842',
    date: '2026-11-18',
    subtotal: 42500,
    cgst: 3825,
    sgst: 3825,
    total: 50150,
    confidence: 98.4,
    tallyLedger: 'Freight & Forwarding Charges',
    lineItems: [
      { desc: 'Perundurai -> Chennai Linehaul (14T)', qty: 2, rate: 18500, amount: 37000 },
      { desc: 'Loading & Dock Handling', qty: 1, rate: 5500, amount: 5500 },
    ],
  },
  {
    id: 'inv-02',
    fileName: 'BILL_CloudInfra_Nov26.png',
    vendor: 'NavaCloud Hosting Services',
    gstin: '33AADCN4120P1Z9',
    invoiceNo: 'NCH-2026-1194',
    date: '2026-11-24',
    subtotal: 18000,
    cgst: 1620,
    sgst: 1620,
    total: 21240,
    confidence: 97.1,
    tallyLedger: 'Cloud Infrastructure & Hosting',
    lineItems: [
      { desc: 'Managed PostgreSQL Cluster (Prod)', qty: 1, rate: 12000, amount: 12000 },
      { desc: 'ASP.NET Core Worker Nodes x2', qty: 2, rate: 3000, amount: 6000 },
    ],
  },
  {
    id: 'inv-03',
    fileName: 'ERP_License_Renewal_Q4.pdf',
    vendor: 'TallyBridge Enterprise Systems',
    gstin: '33AAACT9012M1Z2',
    invoiceNo: 'TBES/26/0419',
    date: '2026-12-01',
    subtotal: 28000,
    cgst: 2520,
    sgst: 2520,
    total: 33040,
    confidence: 99.1,
    tallyLedger: 'Software Subscriptions & ERP',
    lineItems: [
      { desc: 'OCR Batch Worker Annual License', qty: 1, rate: 20000, amount: 20000 },
      { desc: 'TallyPrime XML Connector Add-on', qty: 2, rate: 4000, amount: 8000 },
    ],
  },
];
