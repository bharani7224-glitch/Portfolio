import 'dotenv/config';
import { setServers } from 'node:dns';
import { connectDB, disconnectDB } from '../config/db.js';
import { Project } from '../models/Project.js';

export interface SeedProjectInput {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  thumbnailUrl?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  category: string;
  featured: boolean;
  displayOrder: number;
  status: 'draft' | 'published';
}

export const PORTFOLIO_PROJECTS_SEED: SeedProjectInput[] = [
  {
    title: 'InvoiceFlow OCR – Intelligent Invoice Automation',
    slug: 'invoiceflow-ocr',
    shortDescription:
      'Intelligent invoice automation platform supporting multi-file upload, OCR/VLM extraction, background queues, validation, duplicate detection, and review workflows.',
    description:
      'An intelligent invoice automation system built with C#, ASP.NET Core Web API, React, and PostgreSQL. Supports invoice upload, OCR/VLM data extraction, batch processing, asynchronous background queues, invoice mapping, validation, duplicate detection, job tracking, retry and recovery mechanisms, and structured review/status workflows.',
    technologies: ['C#', 'ASP.NET Core Web API', 'React', 'PostgreSQL', 'OCR/VLM'],
    thumbnailUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'professional',
    featured: true,
    displayOrder: 1,
    status: 'published',
  },
  {
    title: 'Ledze Plus – Enterprise ERP System',
    slug: 'ledze-plus-erp',
    shortDescription:
      'Enterprise ERP platform streamlining sales and procurement lifecycles, requisitions, approvals, RFQs, purchase orders, goods receipts, and invoicing.',
    description:
      'An enterprise resource planning (ERP) system engineered with C#, ASP.NET Core Web API, React, PostgreSQL, and Entity Framework Core. Covers end-to-end sales and procurement workflows including purchase requisitions, multi-level approvals, Request for Quotation (RFQ), purchase orders, goods receipt, purchase invoice, and sales order processes.',
    technologies: ['C#', 'ASP.NET Core Web API', 'React', 'PostgreSQL', 'EF Core'],
    thumbnailUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'professional',
    featured: true,
    displayOrder: 2,
    status: 'published',
  },
  {
    title: 'TallyBridge – TallyPrime Integration',
    slug: 'tallybridge-tallyprime-integration',
    shortDescription:
      'Local desktop connector bridging web applications with TallyPrime via XML/TDL over HTTP for automated voucher creation and accounting data mapping.',
    description:
      'A local desktop connector built with React, C#, .NET, and Electron that integrates with TallyPrime using XML/TDL over HTTP. Enables automated voucher creation workflows, structured accounting data mapping, and Windows desktop packaging.',
    technologies: ['React', 'C#', '.NET', 'Electron', 'TallyPrime XML/TDL', 'HTTP'],
    thumbnailUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'professional',
    featured: true,
    displayOrder: 3,
    status: 'published',
  },
  {
    title: 'Enterprise ERP & GST Compliance Workflows',
    slug: 'enterprise-erp-gst-compliance',
    shortDescription:
      'Enterprise data modeling and compliance workflow engine for GST e-invoicing/IRN, E-Way Bill, RCM, ITC reconciliation, and GSTR reporting.',
    description:
      'Enterprise ERP and GST compliance workflow module built with C#, ASP.NET Core Web API, React, and PostgreSQL. Implements master, sales, purchase, and accounting data structures alongside GST e-invoicing/IRN, E-Way Bill generation, Reverse Charge Mechanism (RCM), Input Tax Credit (ITC) reconciliation, and GSTR-related workflow modelling.',
    technologies: ['C#', 'ASP.NET Core Web API', 'React', 'PostgreSQL'],
    thumbnailUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'professional',
    featured: false,
    displayOrder: 4,
    status: 'published',
  },
  {
    title: 'Personal Portfolio Website with CMS',
    slug: 'personal-portfolio-cms',
    shortDescription:
      'Full-stack developer portfolio with an authenticated Admin CMS, JWT-cookie login, project CRUD, draft/published states, and live card preview.',
    description:
      'Personal developer portfolio and content management system built with React, Vite, TypeScript, Node.js, Express, and MongoDB Atlas. Features an authenticated admin dashboard with JWT-cookie login, full project CRUD, draft/published status workflows, featured toggles, technology tags, GitHub/live link management, live card preview, and API-driven public project listing.',
    technologies: ['React', 'Vite', 'TypeScript', 'Node.js', 'Express', 'MongoDB Atlas'],
    thumbnailUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'personal',
    featured: true,
    displayOrder: 5,
    status: 'published',
  },
  {
    title: 'API Guardian – API Security & Governance Platform',
    slug: 'api-guardian-platform',
    shortDescription:
      'In Development — Domain-first API security and governance platform foundation with separated Clean Architecture layers and integration test scaffolding.',
    description:
      'In Development: API security and governance platform built on .NET 10 following Clean Architecture principles with EF Core and PostgreSQL. Establishes a domain-first architecture, an API contract/policy engine foundation, separated Domain, Application, Infrastructure, and Web layers, and an integration test foundation.',
    technologies: ['.NET 10', 'Clean Architecture', 'EF Core', 'PostgreSQL'],
    thumbnailUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'developer-tool',
    featured: true,
    displayOrder: 6,
    status: 'published',
  },
  {
    title: 'Netflix Clone',
    slug: 'netflix-clone',
    shortDescription:
      'Netflix-inspired streaming web application developed during a 45-day internship at Blackstone Infomatic, Coimbatore (March–April 2025).',
    description:
      'Netflix-inspired streaming web application developed during my 45-day internship at Blackstone Infomatic, Coimbatore, March–April 2025. Built using React.js, Node.js, Express.js, and MongoDB.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    thumbnailUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'internship',
    featured: false,
    displayOrder: 7,
    status: 'published',
  },
  {
    title: 'Jarvis – Desktop Voice Assistant',
    slug: 'jarvis-desktop-voice-assistant',
    shortDescription:
      'Conversational desktop voice assistant featuring wake-word detection, voice activity detection, LLM-powered responses, and neural text-to-speech.',
    description:
      'Desktop voice assistant built in Python integrating OpenWakeWord for wake-word detection, Voice Activity Detection (VAD), the Groq LLM API for conversational AI, and Edge TTS for speech synthesis.',
    technologies: ['Python', 'Groq LLM API', 'Edge TTS', 'VAD', 'OpenWakeWord'],
    thumbnailUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'personal',
    featured: false,
    displayOrder: 8,
    status: 'published',
  },
  {
    title: 'Mobile OCR Application',
    slug: 'mobile-ocr-application',
    shortDescription:
      'Cross-platform mobile application for invoice and document OCR workflows, buyer-vendor mapping, and cloud REST API integration.',
    description:
      'Mobile OCR application built with React Native and Expo, connected to a REST API hosted on Render. Supports mobile invoice and document capture workflows, buyer-vendor mapping, and API-driven status tracking.',
    technologies: ['React Native', 'Expo', 'REST API', 'Render'],
    thumbnailUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'mobile',
    featured: false,
    displayOrder: 9,
    status: 'published',
  },
  {
    title: 'Nexora – Technology Website',
    slug: 'nexora-technology-website',
    shortDescription:
      'Responsive technology company website featuring a galaxy-style background concept, custom color palette, animated UI, and interactive widgets.',
    description:
      'Responsive technology company website built with React, Vite, Tailwind CSS, and Framer Motion. Features a galaxy-style background concept, animated UI transitions, a custom color palette, and an interactive widget.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    thumbnailUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'personal',
    featured: false,
    displayOrder: 10,
    status: 'published',
  },
  {
    title: 'Interactive 3D Web & Spatial UI Prototypes',
    slug: 'interactive-3d-spatial-ui-prototypes',
    shortDescription:
      'Experimental 3D web interfaces and spatial UI prototypes exploring real-time 3D scene rendering and motion-driven interactions.',
    description:
      'Experimental 3D web and spatial UI prototypes built with React, Three.js, React Three Fiber, and Framer Motion. Explores interactive 3D interfaces, spatial UI concepts, smooth animations, and real-time 3D scene rendering.',
    technologies: ['React', 'Three.js', 'React Three Fiber', 'Framer Motion'],
    thumbnailUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'experimental',
    featured: false,
    displayOrder: 11,
    status: 'published',
  },
  {
    title: 'LAN Multiplayer Web Games',
    slug: 'lan-multiplayer-web-games',
    shortDescription:
      'Browser-based LAN multiplayer typing race game ("Office Racer / Fast-Finger Duel") enabling real-time local network interaction over WebSockets.',
    description:
      'LAN multiplayer web game prototype built with JavaScript, Node.js, Express, and WebSockets (ws). Delivers real-time browser multiplayer gameplay and local network interaction for local office/LAN sessions.',
    technologies: ['JavaScript', 'Node.js', 'Express', 'WebSockets (ws)', 'HTML5', 'CSS3'],
    thumbnailUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'experimental',
    featured: false,
    displayOrder: 12,
    status: 'published',
  },
];

export interface SeedProjectsSummary {
  added: string[];
  skipped: string[];
}

export async function seedProjects(): Promise<SeedProjectsSummary> {
  try {
    setServers(['8.8.8.8', '8.8.4.4']);
  } catch {
    // Ignore if setServers fails in constrained environments
  }

  await connectDB();

  const added: string[] = [];
  const skipped: string[] = [];

  try {
    for (const item of PORTFOLIO_PROJECTS_SEED) {
      const existing = await Project.findOne({
        $or: [
          { slug: item.slug.toLowerCase() },
          { title: item.title },
        ],
      }).lean();

      if (existing) {
        skipped.push(item.title);
        continue;
      }

      await Project.create(item);
      added.push(item.title);
    }

    console.log(`Seed complete. Added: ${added.length}, Already present (skipped): ${skipped.length}`);
    if (added.length > 0) console.log('Added:', added);
    if (skipped.length > 0) console.log('Skipped:', skipped);

    return { added, skipped };
  } finally {
    await disconnectDB();
  }
}

const isDirectCliRun =
  process.argv[1] &&
  (process.argv[1].endsWith('seedProjects.ts') || process.argv[1].endsWith('seedProjects.js'));

if (isDirectCliRun) {
  seedProjects()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Failed to seed projects:', err);
      process.exit(1);
    });
}
