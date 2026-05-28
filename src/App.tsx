import { useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertTriangle,
  BarChart3,
  Building2,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  ClipboardList,
  CloudCog,
  DatabaseZap,
  Droplets,
  Factory,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Gauge,
  Handshake,
  HeartHandshake,
  Layers3,
  Leaf,
  LineChart,
  Mail,
  Network,
  PanelsTopLeft,
  Recycle,
  ShieldAlert,
  ShieldCheck,
  Target,
  Truck,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { Navbar } from './components/layout/Navbar';
import { ProgressIndicator } from './components/layout/ProgressIndicator';
import { SectionContainer } from './components/layout/SectionContainer';
import { GlobeScene } from './components/three/GlobeScene';
import { CTAButton } from './components/ui/CTAButton';
import { GlassCard } from './components/ui/GlassCard';
import { InfoDrawer } from './components/ui/InfoDrawer';
import { MetricCard } from './components/ui/MetricCard';
import { Modal } from './components/ui/Modal';
import { ModuleTile } from './components/ui/ModuleTile';
import { TileGrid } from './components/ui/TileGrid';
import { impactCards } from './data/impactCards';
import { navItems } from './data/navItems';

type Section = {
  id: string;
  label: string;
};

type DrawerSection = {
  label: string;
  body: string;
};

type DrawerDetail = {
  title: string;
  eyebrow: string;
  sections: DrawerSection[];
};

type ModalDetail = {
  title: string;
  icon: LucideIcon;
  sections: DrawerSection[];
};

type TimelineItem = {
  title: string;
  detail: string;
  pain: string;
};

type DataSource = {
  name: string;
  owner: string;
  frequency: string;
  evidence: string;
  module: string;
  output: string;
};

type FlywheelStep = {
  title: string;
  happens: string;
  users: string;
  output: string;
};

type DashboardTab = {
  title: string;
  image?: string;
  shows: string;
  users: string;
  decision: string;
  feeds: string;
};

type PlantNode = {
  name: string;
  submitted: string;
  pending: string;
  risks: string;
  performance: string;
  readiness: string;
  x: string;
  y: string;
};

type EcosystemNode = {
  title: string;
  role: string;
  x: string;
  y: string;
};

const sections: Section[] = [...navItems];
const assetPath = (fileName: string) => `${import.meta.env.BASE_URL}assets/${fileName}`;

const pressureTiles: Array<DrawerDetail & { icon: LucideIcon }> = [
  {
    title: 'Regulatory Pressure',
    eyebrow: 'ESG pressure lens',
    icon: FileCheck2,
    sections: [
      {
        label: 'What is changing',
        body: 'ESG disclosure expectations are becoming more structured through frameworks such as BRSR and BRSR Core.',
      },
      {
        label: 'Why it matters to manufacturers',
        body: 'Manufacturers need consistent, evidence-backed ESG data.',
      },
      {
        label: 'What data is required',
        body: 'Energy, emissions, water, waste, safety, workforce, governance, suppliers.',
      },
      {
        label: 'How Df-OS helps',
        body: 'Converts reporting requirements into plant-level data workflows and dashboards.',
      },
    ],
  },
  {
    title: 'Customer & OEM Pressure',
    eyebrow: 'ESG pressure lens',
    icon: Truck,
    sections: [
      {
        label: 'What is changing',
        body: 'Customers increasingly request ESG, emissions, supplier, safety, and sustainability data.',
      },
      {
        label: 'Why it matters to manufacturers',
        body: 'ESG data readiness can influence supplier qualification and customer confidence.',
      },
      {
        label: 'What data is required',
        body: 'Supplier records, product/process data, safety, emissions, waste, water, audit data.',
      },
      {
        label: 'How Df-OS helps',
        body: 'Creates structured reporting packs and stakeholder dashboards.',
      },
    ],
  },
  {
    title: 'Investor & Lender Pressure',
    eyebrow: 'ESG pressure lens',
    icon: LineChart,
    sections: [
      {
        label: 'What is changing',
        body: 'ESG performance and disclosures influence risk perception and governance confidence.',
      },
      {
        label: 'Why it matters to manufacturers',
        body: 'Leadership needs reliable ESG visibility, not last-minute annual data.',
      },
      {
        label: 'What data is required',
        body: 'Environmental, social, governance, risk, and business performance indicators.',
      },
      {
        label: 'How Df-OS helps',
        body: 'Creates enterprise ESG dashboards and reporting-readiness views.',
      },
    ],
  },
  {
    title: 'Export & Carbon Pressure',
    eyebrow: 'ESG pressure lens',
    icon: Leaf,
    sections: [
      {
        label: 'What is changing',
        body: 'Export-linked manufacturers face growing expectations around emissions and product/process carbon evidence.',
      },
      {
        label: 'Why it matters to manufacturers',
        body: 'Carbon data needs to be linked to operations, not estimated only at year-end.',
      },
      {
        label: 'What data is required',
        body: 'Fuel, electricity, production, suppliers, logistics, process emissions.',
      },
      {
        label: 'How Df-OS helps',
        body: 'Enables plant-level energy and emissions tracking.',
      },
    ],
  },
  {
    title: 'Board Oversight',
    eyebrow: 'ESG pressure lens',
    icon: Building2,
    sections: [
      {
        label: 'What is changing',
        body: 'ESG has become a board-level governance and risk topic.',
      },
      {
        label: 'Why it matters to manufacturers',
        body: 'Boards need visibility into performance, gaps, risks, and readiness.',
      },
      {
        label: 'What data is required',
        body: 'Enterprise KPIs, plant comparisons, completion status, risks, reports.',
      },
      {
        label: 'How Df-OS helps',
        body: 'Provides an enterprise ESG command center.',
      },
    ],
  },
];

const brsrLayers = [
  'Final ESG / BRSR Report',
  'BRSR Core Indicators',
  'Management & Process Disclosures',
  'Principle-wise ESG Performance Data',
  'Evidence, Controls, Approvals',
  'Plant-Level Source Data',
];

const brsrTiles: ModalDetail[] = [
  {
    title: 'General Disclosures',
    icon: ClipboardList,
    sections: [
      { label: 'What it means', body: 'Enterprise profile, operations, locations, products, workforce, and governance baseline.' },
      { label: 'Why it is difficult', body: 'The basics often sit across departments and are updated at different frequencies.' },
      { label: 'How Df-OS supports it', body: 'Df-OS creates a governed disclosure repository with owners, updates, and review status.' },
    ],
  },
  {
    title: 'Management & Process Disclosures',
    icon: Workflow,
    sections: [
      { label: 'What it means', body: 'Policies, processes, risk systems, stakeholder engagement, and ESG governance practices.' },
      { label: 'Why it is difficult', body: 'Narratives are hard to validate when process evidence is scattered.' },
      { label: 'How Df-OS supports it', body: 'Df-OS links process disclosures to evidence, approvals, and accountable owners.' },
    ],
  },
  {
    title: 'Environmental Metrics',
    icon: Leaf,
    sections: [
      { label: 'What it means', body: 'Energy, emissions, water, waste, resource efficiency, and environmental impact data.' },
      { label: 'Why it is difficult', body: 'Plant utilities and production context are rarely normalized in one place.' },
      { label: 'How Df-OS supports it', body: 'Df-OS connects plant data capture with calculated environmental KPIs.' },
    ],
  },
  {
    title: 'Social Metrics',
    icon: Users,
    sections: [
      { label: 'What it means', body: 'Workforce, health and safety, diversity, training, human rights, and community indicators.' },
      { label: 'Why it is difficult', body: 'HR, safety, and plant records follow different formats and ownership routines.' },
      { label: 'How Df-OS supports it', body: 'Df-OS standardizes site-level inputs and keeps social metrics review-ready.' },
    ],
  },
  {
    title: 'Governance Metrics',
    icon: ShieldCheck,
    sections: [
      { label: 'What it means', body: 'Ethics, compliance, board oversight, risk, grievance, and responsible business controls.' },
      { label: 'Why it is difficult', body: 'Governance data needs defensible status, controls, and escalation visibility.' },
      { label: 'How Df-OS supports it', body: 'Df-OS creates dashboards for completion, risk, controls, and governance evidence.' },
    ],
  },
  {
    title: 'BRSR Core',
    icon: Target,
    sections: [
      { label: 'What it means', body: 'A focused set of ESG indicators designed for higher confidence and assessment readiness.' },
      { label: 'Why it is difficult', body: 'Core indicators require traceability, consistency, and stronger internal validation.' },
      { label: 'How Df-OS supports it', body: 'Df-OS provides workflows, source evidence, and indicator-level readiness views.' },
    ],
  },
  {
    title: 'Value-Chain ESG',
    icon: Network,
    sections: [
      { label: 'What it means', body: 'Supplier, customer, and value-chain data linked to ESG performance and risk.' },
      { label: 'Why it is difficult', body: 'External-party data is uneven, incomplete, and hard to compare.' },
      { label: 'How Df-OS supports it', body: 'Df-OS structures supplier ESG requests, records, and stakeholder reporting packs.' },
    ],
  },
  {
    title: 'Assurance / Assessment',
    icon: ShieldAlert,
    sections: [
      { label: 'What it means', body: 'Readiness for internal review, external assessment, and evidence-based assurance queries.' },
      { label: 'Why it is difficult', body: 'Late-stage assurance creates rework when evidence and approvals are missing.' },
      { label: 'How Df-OS supports it', body: 'Df-OS keeps audit trails, evidence, comments, and approvals attached to metrics.' },
    ],
  },
];

const reportingTimeline: TimelineItem[] = [
  {
    title: 'ESG consultant identifies required data',
    detail: 'Disclosure requirements are mapped into data requests.',
    pain: 'The request list is clear, but operational ownership is still distributed across plants and functions.',
  },
  {
    title: 'Corporate ESG team sends requests to plants',
    detail: 'Central teams translate requirements into emails and templates.',
    pain: 'Every site interprets the request slightly differently, creating inconsistency before data arrives.',
  },
  {
    title: 'Plant teams collect Excel sheets, bills, logs, PDFs, and registers',
    detail: 'Local teams gather records from multiple physical and digital sources.',
    pain: 'Evidence is available, but it is not structured, standardized, or linked to final metrics.',
  },
  {
    title: 'Multiple follow-ups happen over email and calls',
    detail: 'Missing fields, unclear owners, and revised files trigger repeated coordination.',
    pain: 'Follow-up effort consumes time that could have gone into analysis and improvement planning.',
  },
  {
    title: 'Data inconsistencies and missing evidence appear',
    detail: 'Numbers need reconciliation across units, periods, sources, and assumptions.',
    pain: 'Leadership confidence drops when teams spend review time explaining data gaps.',
  },
  {
    title: 'Consultants clean, reconcile, and structure the data',
    detail: 'Manual effort turns raw inputs into reportable outputs.',
    pain: 'The report improves, but the enterprise does not retain a repeatable operating system.',
  },
  {
    title: 'Report preparation begins',
    detail: 'Narratives, charts, and tables are assembled from the reconciled dataset.',
    pain: 'Dashboards and decisions arrive late because reporting comes before ongoing management.',
  },
  {
    title: 'Assurance queries create more rework',
    detail: 'Evidence and explanations are requested after the reporting cycle is already compressed.',
    pain: 'Teams return to source files, emails, and registers instead of opening a governed evidence trail.',
  },
];

const floatingObjects = [
  { label: 'Excel file', icon: FileSpreadsheet, left: '8%', top: '18%', duration: '15s' },
  { label: 'Email', icon: Mail, left: '78%', top: '16%', duration: '17s' },
  { label: 'PDF', icon: FileText, left: '66%', top: '70%', duration: '16s' },
  { label: 'Meter log', icon: Gauge, left: '16%', top: '68%', duration: '19s' },
  { label: 'Waste record', icon: ClipboardList, left: '42%', top: '12%', duration: '18s' },
  { label: 'HR sheet', icon: Users, left: '46%', top: '78%', duration: '20s' },
  { label: 'Safety register', icon: ShieldAlert, left: '28%', top: '38%', duration: '14s' },
  { label: 'Supplier document', icon: Truck, left: '86%', top: '46%', duration: '21s' },
];

const dataSources: DataSource[] = [
  ['Energy meters', 'Maintenance / Utilities', 'Monthly', 'Meter reading, calibration record, consumption log', 'Energy & GHG', 'Energy consumption dashboard'],
  ['Electricity bills', 'Finance / Utilities', 'Monthly', 'Electricity bill, tariff sheet, payment record', 'Energy & GHG', 'Energy cost and emissions report'],
  ['Fuel logs', 'Operations / Stores', 'Monthly', 'Fuel register, purchase invoice, equipment log', 'Energy & GHG', 'Scope 1 fuel dashboard'],
  ['Water meters', 'Utilities / EHS', 'Monthly', 'Meter reading, source register, water balance', 'Water Management', 'Water withdrawal dashboard'],
  ['STP / ETP records', 'EHS / Plant Engineering', 'Monthly', 'Treatment log, discharge test, compliance record', 'Water Management', 'Treatment and discharge report'],
  ['Waste manifests', 'EHS / Waste Vendor', 'Monthly', 'Manifest, vendor receipt, disposal certificate', 'Waste Management', 'Waste recovery dashboard'],
  ['EHS systems', 'EHS', 'Monthly', 'Audit logs, closure records, compliance evidence', 'Safety Management', 'EHS performance dashboard'],
  ['Incident logs', 'Safety / Plant HR', 'Monthly', 'Incident report, root cause, corrective action', 'Safety Management', 'Incident and LTIFR report'],
  ['HRMS', 'Human Resources', 'Monthly', 'Employee master, diversity records, employment type', 'Human Capital Development', 'Workforce dashboard'],
  ['Payroll', 'Human Resources / Finance', 'Monthly', 'Payroll extract, wage records, benefits data', 'Human Capital Development', 'Wage and benefits report'],
  ['Training records', 'HR / EHS', 'Monthly', 'Attendance, training calendar, assessment records', 'Human Capital Development', 'Training coverage dashboard'],
  ['ERP', 'Operations / Finance', 'Monthly', 'Production output, revenue, material movement', 'Economic Performance', 'Intensity and performance dashboard'],
  ['Procurement data', 'Procurement', 'Monthly', 'Supplier spend, category records, supplier master', 'Supplier ESG', 'Supplier readiness dashboard'],
  ['Supplier documents', 'Procurement / Suppliers', 'Quarterly', 'Assessment forms, certificates, declarations', 'Supplier ESG', 'Supplier ESG report'],
  ['Customer audits', 'Quality / Sales', 'Event-based', 'Audit report, rating, corrective actions', 'Customer Stakeholder', 'Customer audit dashboard'],
  ['CSR initiatives', 'CSR / HR', 'Monthly', 'Project records, beneficiaries, spend evidence', 'CSR', 'CSR impact report'],
  ['Finance records', 'Finance', 'Quarterly', 'Ratios, budgets, actuals, business indicators', 'Economic Performance', 'Financial resilience dashboard'],
  ['Business risk trackers', 'Risk Owners / CXO Office', 'Monthly', 'Risk register, action plan, closure status', 'Business Risk Management', 'Risk action tracker'],
].map(([name, owner, frequency, evidence, module, output]) => ({
  name,
  owner,
  frequency,
  evidence,
  module,
  output,
}));

const capabilities: DrawerDetail[] = [
  {
    title: 'Capture',
    eyebrow: 'Df-OS ESG capability',
    sections: [{ label: 'Description', body: 'Collect ESG data from plant users, systems, logs, and operational records.' }],
  },
  {
    title: 'Structure',
    eyebrow: 'Df-OS ESG capability',
    sections: [{ label: 'Description', body: 'Convert ESG requirements into sections, questions, forms, and reporting frequencies.' }],
  },
  {
    title: 'Validate',
    eyebrow: 'Df-OS ESG capability',
    sections: [{ label: 'Description', body: 'Track source information, remarks, missing data reasons, and completion status.' }],
  },
  {
    title: 'Visualize',
    eyebrow: 'Df-OS ESG capability',
    sections: [{ label: 'Description', body: 'Convert data into plant-level dashboards and KPI views.' }],
  },
  {
    title: 'Aggregate',
    eyebrow: 'Df-OS ESG capability',
    sections: [{ label: 'Description', body: 'Roll up plant-level data into enterprise ESG dashboards.' }],
  },
  {
    title: 'Report',
    eyebrow: 'Df-OS ESG capability',
    sections: [{ label: 'Description', body: 'Generate structured ESG reports and reporting packs for review.' }],
  },
];

const flywheelSteps: FlywheelStep[] = [
  ['Framework Mapping', 'ESG and BRSR requirements are translated into digital sections, forms, and KPIs.', 'ESG owners and consultants', 'Mapped disclosure library'],
  ['Data Owner Assignment', 'Each data point receives a plant owner, reviewer, frequency, and escalation route.', 'Corporate ESG and plant leadership', 'Accountability matrix'],
  ['Plant-Level Data Collection', 'Plant teams enter monthly, bi-yearly, and yearly ESG inputs with context.', 'Plant users and functional owners', 'Source-level ESG dataset'],
  ['Validation & Source Tracking', 'Remarks, evidence, missing-data reasons, and completion status are captured.', 'Reviewers and ESG PMO', 'Validated evidence trail'],
  ['Dashboards & KPI Monitoring', 'Inputs convert into operating KPIs, trends, readiness views, and exceptions.', 'Plant heads and leadership teams', 'Plant and module dashboards'],
  ['Report Generation', 'Structured module reports and reporting packs are generated for review.', 'ESG consultants and reporting teams', 'Report-ready outputs'],
  ['Enterprise Aggregation', 'Plant-level data rolls up into enterprise views across sites and themes.', 'CXOs and enterprise ESG teams', 'Enterprise ESG intelligence'],
  ['Consultant Review', 'Consultants review data quality, narratives, evidence, and disclosures.', 'ESG consultants and partners', 'Review comments and closure status'],
  ['Assurance Readiness', 'Evidence and approvals stay connected to indicators for assessment queries.', 'Assurance teams and reviewers', 'Assessment-ready data pack'],
  ['Continuous Improvement', 'Gaps, risks, and targets feed back into plant action planning.', 'Plant, ESG, and leadership teams', 'Improvement roadmap'],
].map(([title, happens, users, output]) => ({ title, happens, users, output }));

const workflowSteps = [
  'Plant user logs in',
  'Selects month / period',
  'Chooses ESG module',
  'Enters data',
  'Adds source / reason / remarks',
  'Submits for review',
  'Dashboard and report update',
];

const productModules: ModalDetail[] = [
  {
    title: 'Energy & GHG',
    icon: Zap,
    sections: [
      { label: 'Module purpose', body: 'Track energy consumption, fuel use, emissions, renewable/non-renewable energy, and energy-saving projects.' },
      { label: 'Data captured', body: 'Electricity, fuels, Scope 1 and Scope 2 inputs, renewable energy, output, revenue, energy-saving projects.' },
      { label: 'Dashboard output', body: 'Energy consumption, emissions, energy intensity, emissions intensity, renewable vs non-renewable trends.' },
      { label: 'Report output', body: 'Monthly and bi-yearly energy and GHG reports.' },
      { label: 'ESG/BRSR relevance', body: 'Supports carbon accounting, resource efficiency, and emissions reporting.' },
    ],
  },
  {
    title: 'Water Management',
    icon: Droplets,
    sections: [
      { label: 'Module purpose', body: 'Track water withdrawal, discharge, consumption, treatment, and water intensity.' },
      { label: 'Data captured', body: 'Groundwater, surface water, third-party water, sea water, discharge, treatment, water-stress data.' },
      { label: 'Dashboard output', body: 'Water withdrawal, consumption, discharge, intensity, source bifurcation, treatment status.' },
      { label: 'Report output', body: 'Monthly and bi-yearly water reports.' },
      { label: 'ESG/BRSR relevance', body: 'Supports water stewardship and environmental disclosures.' },
    ],
  },
  {
    title: 'Waste Management',
    icon: Recycle,
    sections: [
      { label: 'Module purpose', body: 'Track waste generation, recovery, recycling, reuse, disposal, and waste reduction.' },
      { label: 'Data captured', body: 'Hazardous waste, non-hazardous waste, e-waste, plastic, biomedical, batteries, landfill, incineration, recycling, reuse.' },
      { label: 'Dashboard output', body: 'Total waste, recycled waste, reused waste, disposal status, waste intensity.' },
      { label: 'Report output', body: 'Monthly and bi-yearly waste reports.' },
      { label: 'ESG/BRSR relevance', body: 'Supports circularity, zero-waste, and environmental compliance.' },
    ],
  },
  {
    title: 'Safety Management',
    icon: ShieldAlert,
    sections: [
      { label: 'Module purpose', body: 'Track incidents, near misses, unsafe acts, audits, conformance, and safety performance.' },
      { label: 'Data captured', body: 'Fatalities, injuries, near misses, unsafe acts, unsafe conditions, audits, HIRA, training, conformance.' },
      { label: 'Dashboard output', body: 'Incident trends, LTIFR, TCIR, audit closure, safety performance.' },
      { label: 'Report output', body: 'Monthly and bi-yearly safety reports.' },
      { label: 'ESG/BRSR relevance', body: 'Supports occupational health and safety disclosures.' },
    ],
  },
  {
    title: 'Human Capital Development',
    icon: Users,
    sections: [
      { label: 'Module purpose', body: 'Track workforce, diversity, training, wellbeing, benefits, wages, and human rights indicators.' },
      { label: 'Data captured', body: 'Employees, workers, gender diversity, training, POSH, benefits, grievances, wages, wellbeing, human rights.' },
      { label: 'Dashboard output', body: 'Workforce mix, training coverage, female workforce, training categories, employment type.' },
      { label: 'Report output', body: 'Monthly and yearly HCD reports.' },
      { label: 'ESG/BRSR relevance', body: 'Supports social and human capital disclosures.' },
    ],
  },
  {
    title: 'Supplier ESG',
    icon: Truck,
    sections: [
      { label: 'Module purpose', body: 'Track supplier assessment, ESG training, supplier tiers, and value-chain readiness.' },
      { label: 'Data captured', body: 'L1-L4 suppliers, assessment targets, actual assessments, ESG training.' },
      { label: 'Dashboard output', body: 'Supplier assessment completion, planned vs actual, compliance status.' },
      { label: 'Report output', body: 'Supplier ESG reports and combined enterprise supplier reports.' },
      { label: 'ESG/BRSR relevance', body: 'Supports value-chain ESG and supplier transparency.' },
    ],
  },
  {
    title: 'Customer Stakeholder',
    icon: Handshake,
    sections: [
      { label: 'Module purpose', body: 'Track customer ratings, rankings, audits, and performance improvement.' },
      { label: 'Data captured', body: 'Customer name, target rating, actual rating, ranking, audit date, audit status.' },
      { label: 'Dashboard output', body: 'Customer-wise ratings, rankings, audit status, performance improvement.' },
      { label: 'Report output', body: 'Customer stakeholder reports.' },
      { label: 'ESG/BRSR relevance', body: 'Supports stakeholder responsiveness and customer ESG expectations.' },
    ],
  },
  {
    title: 'CSR',
    icon: HeartHandshake,
    sections: [
      { label: 'Module purpose', body: 'Track CSR initiatives, beneficiaries, implementation partners, and CSR spend.' },
      { label: 'Data captured', body: 'Initiative details, location, partner, beneficiaries, vulnerable group impact, amount spent.' },
      { label: 'Dashboard output', body: 'Lives touched, initiatives, CSR spend.' },
      { label: 'Report output', body: 'CSR monthly reports.' },
      { label: 'ESG/BRSR relevance', body: 'Supports social impact and community disclosures.' },
    ],
  },
  {
    title: 'Economic Performance',
    icon: CircleDollarSign,
    sections: [
      { label: 'Module purpose', body: 'Track financial health and business-performance indicators relevant to governance and resilience.' },
      { label: 'Data captured', body: 'Debt/equity, DSCR, current ratio, budget, actuals, business performance indicators.' },
      { label: 'Dashboard output', body: 'Financial health KPIs, budget vs actual, weighted performance.' },
      { label: 'Report output', body: 'Economic performance reports.' },
      { label: 'ESG/BRSR relevance', body: 'Supports governance and business sustainability indicators.' },
    ],
  },
  {
    title: 'Business Risk Management',
    icon: AlertTriangle,
    sections: [
      { label: 'Module purpose', body: 'Track business risks, department ownership, action plans, and mitigation progress.' },
      { label: 'Data captured', body: 'Risk scope, department, owner, monthly plan, monthly actual, progress status.' },
      { label: 'Dashboard output', body: 'Risk progress, department-wise status, action-plan completion.' },
      { label: 'Report output', body: 'Business risk management reports.' },
      { label: 'ESG/BRSR relevance', body: 'Supports governance, risk management, and operational resilience.' },
    ],
  },
];

const dashboardTabs: DashboardTab[] = [
  {
    title: 'Plant Dashboards',
    image: assetPath('plant_dashboards.jpg'),
    shows: 'Module-level plant KPIs, trends, completion status, and performance exceptions.',
    users: 'Plant heads, EHS, HR, utilities, procurement, and ESG coordinators.',
    decision: 'Which site-level issue needs action before the reporting cycle closes.',
    feeds: 'Monthly plant forms, source records, meters, logs, and review status.',
  },
  {
    title: 'Plant Reports',
    image: assetPath('plant_reports.jpg'),
    shows: 'Structured plant-level reports by ESG module and reporting period.',
    users: 'Plant teams, corporate ESG teams, and consultants.',
    decision: 'Whether the plant data pack is ready for review and consolidation.',
    feeds: 'Submitted plant data, source evidence, remarks, and approval workflow.',
  },
  {
    title: 'Enterprise Dashboards',
    image: assetPath('enterprise_dashboards.jpg'),
    shows: 'Cross-plant performance, readiness, trends, and module-level comparison.',
    users: 'CXOs, ESG leaders, operations leaders, and board reviewers.',
    decision: 'Where leadership should focus interventions, governance, and investments.',
    feeds: 'Aggregated plant dashboards, calculated KPIs, and completion trackers.',
  },
  {
    title: 'Enterprise Reports',
    image: assetPath('enterprise_reports.jpg'),
    shows: 'Enterprise reporting packs for ESG, BRSR, module reports, and leadership review.',
    users: 'ESG reporting teams, consultants, assurance teams, and leadership.',
    decision: 'Whether the enterprise ESG report is ready for review and assessment.',
    feeds: 'Validated plant submissions, BRSR mapping, evidence, and enterprise consolidation.',
  },
  {
    title: 'Completion Tracker',
    shows: 'Plant-wise completion status across ESG modules with pending actions and gaps.',
    users: 'ESG PMO, plant coordinators, reviewers, and reporting owners.',
    decision: 'Which plant and module need follow-up before reporting deadlines.',
    feeds: 'Workflow status, data submissions, evidence checks, and reviewer comments.',
  },
];

const kpis = [
  { label: 'Plants Connected', value: 14, suffix: '', detail: 'Illustrative demo value' },
  { label: 'Report Readiness', value: 82, suffix: '%', detail: 'Illustrative demo value' },
  { label: 'Pending Data Points', value: 126, suffix: '', detail: 'Illustrative demo value' },
  { label: 'Evidence Completion', value: 74, suffix: '%', detail: 'Illustrative demo value' },
];

const enterprisePlants: PlantNode[] = [
  {
    name: 'Plant 1',
    submitted: 'Energy, water, waste, safety, and workforce data submitted for the current period.',
    pending: 'Supplier ESG and CSR updates are pending review.',
    risks: 'Water intensity and waste evidence gaps require attention.',
    performance: 'On track across five of seven active ESG modules.',
    readiness: '78% report ready',
    x: '12%',
    y: '20%',
  },
  {
    name: 'Plant 2',
    submitted: 'Energy, GHG, training, incident, and procurement inputs submitted.',
    pending: 'Waste manifests and supplier assessments are awaiting source checks.',
    risks: 'High fuel use and overdue safety closure actions.',
    performance: 'Improving on energy intensity and training completion.',
    readiness: '84% report ready',
    x: '18%',
    y: '70%',
  },
  {
    name: 'Plant 3',
    submitted: 'Monthly environmental metrics, HR data, and business risk updates submitted.',
    pending: 'Water treatment evidence and customer audit data are in review.',
    risks: 'Data gaps in discharge records and supplier documentation.',
    performance: 'Stable completion with moderate environmental exceptions.',
    readiness: '71% report ready',
    x: '44%',
    y: '14%',
  },
  {
    name: 'Plant 4',
    submitted: 'Safety, waste, electricity, finance, and CSR initiative data submitted.',
    pending: 'Human capital questionnaire and emissions factors need approval.',
    risks: 'Inconsistent monthly remarks and late HR updates.',
    performance: 'Strong safety completion with social data lag.',
    readiness: '67% report ready',
    x: '76%',
    y: '26%',
  },
  {
    name: 'Plant 5',
    submitted: 'Water, waste, supplier, safety, and carbon inputs submitted.',
    pending: 'Finance records and assurance evidence are pending.',
    risks: 'Supplier assessment backlog and missing source attachments.',
    performance: 'Balanced performance with targeted evidence follow-up.',
    readiness: '73% report ready',
    x: '74%',
    y: '74%',
  },
];

const enterpriseOutputs: Array<{ title: string; detail: string; icon: LucideIcon }> = [
  {
    title: 'CXO Dashboard',
    detail: 'Enterprise KPIs, readiness, trends, and priority exceptions for leadership review.',
    icon: LineChart,
  },
  {
    title: 'Consultant Workspace',
    detail: 'Structured data packs, source notes, and review status for ESG reporting teams.',
    icon: ClipboardCheck,
  },
  {
    title: 'Board Pack',
    detail: 'Concise governance views for risk, readiness, plant comparison, and progress.',
    icon: PanelsTopLeft,
  },
  {
    title: 'ESG Report',
    detail: 'Report-ready ESG and BRSR data with traceable source context.',
    icon: FileText,
  },
  {
    title: 'Plant Comparison',
    detail: 'Module-wise performance comparison across sites using consistent indicators.',
    icon: BarChart3,
  },
  {
    title: 'Gap Tracker',
    detail: 'Open data gaps, pending evidence, reviewer comments, and closure status.',
    icon: ShieldAlert,
  },
];

const partnerModelA = [
  'Manufacturer',
  "Client's Existing ESG Consultant",
  'Df-OS ESG Data Collection Layer',
  'Plant-Level Data Compilation',
  'Dashboards + Reports',
  'Final ESG / BRSR Report',
];

const partnerModelB = [
  'Manufacturer',
  'Df-OS ESG Partner / Consultant',
  'Operations Study + Framework Mapping',
  'Df-OS Configuration',
  'Data Collection + Review',
  'Final ESG / BRSR Report',
];

const ecosystemNodes: EcosystemNode[] = [
  {
    title: 'Manufacturing Plants',
    role: 'Submit ESG data, source evidence, remarks, periodic updates, and closure actions.',
    x: '8%',
    y: '20%',
  },
  {
    title: 'Corporate ESG Team',
    role: 'Coordinates reporting cycles, monitors completion, reviews plant submissions, and prepares leadership views.',
    x: '31%',
    y: '8%',
  },
  {
    title: 'ESG Consultants',
    role: 'Define reporting requirements, review structured data, identify gaps, and prepare ESG/BRSR outputs.',
    x: '68%',
    y: '10%',
  },
  {
    title: 'ESG Partner Network',
    role: 'Supports framework mapping, configuration, data-readiness studies, and rollout enablement.',
    x: '78%',
    y: '40%',
  },
  {
    title: 'Assurance Providers',
    role: 'Use organized source records, evidence trails, and reporting packs for assessment readiness.',
    x: '62%',
    y: '76%',
  },
  {
    title: 'Suppliers',
    role: 'Provide assessment inputs, value-chain information, ESG training status, and supplier documentation.',
    x: '31%',
    y: '82%',
  },
  {
    title: 'CXOs / Board',
    role: 'Use enterprise intelligence to oversee performance, risks, gaps, investments, and reporting confidence.',
    x: '6%',
    y: '58%',
  },
];

const impacts = [...impactCards];

function getSectionFromViewport(activationLine = 260) {
  return sections.reduce((active, section) => {
    const element = document.getElementById(section.id);
    if (!element) return active;
    return element.getBoundingClientRect().top <= activationLine ? section.id : active;
  }, sections[0].id);
}

function CountUpCard({ label, value, suffix, detail }: (typeof kpis)[number]) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 1100;

    const animate = (time: number) => {
      const progress = Math.min(1, (time - start) / duration);
      setCurrent(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <GlassCard className="dashboard-float p-5">
      <p className="text-3xl font-semibold text-white">
        {current}
        {suffix}
      </p>
      <p className="mt-2 text-sm font-semibold text-cyan">{label}</p>
      <p className="mt-2 text-xs text-steel">{detail}</p>
    </GlassCard>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activePressure, setActivePressure] = useState<DrawerDetail | null>(null);
  const [activeSource, setActiveSource] = useState<DataSource | null>(null);
  const [activeCapability, setActiveCapability] = useState<DrawerDetail | null>(null);
  const [activeBrsr, setActiveBrsr] = useState<ModalDetail | null>(null);
  const [activeTimeline, setActiveTimeline] = useState(0);
  const [activeFlywheel, setActiveFlywheel] = useState(0);
  const [activeModule, setActiveModule] = useState<ModalDetail | null>(null);
  const [activeDashboard, setActiveDashboard] = useState(0);
  const [dashboardModal, setDashboardModal] = useState<DashboardTab | null>(null);
  const [activePlant, setActivePlant] = useState<PlantNode | null>(null);
  const [activeEcosystem, setActiveEcosystem] = useState<EcosystemNode | null>(null);
  const [enterpriseStep, setEnterpriseStep] = useState(0);

  const activeIndex = useMemo(
    () => Math.max(0, sections.findIndex((section) => section.id === activeSection)),
    [activeSection],
  );

  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;

      window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ block: 'start' });
          setActiveSection(id);
        }
      });
    };

    const timer = window.setTimeout(scrollToHash, 60);
    window.addEventListener('hashchange', scrollToHash);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      () => {
        setActiveSection(getSectionFromViewport());
      },
      { rootMargin: '-30% 0px -58% 0px', threshold: [0.12, 0.28, 0.52] },
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(maxScroll <= 0 ? 0 : Math.min(1, window.scrollY / maxScroll));
        document.documentElement.style.setProperty('--scroll-y', String(window.scrollY));
        setActiveSection(getSectionFromViewport());

        const cycle = document.getElementById('automation-cycle');
        if (cycle) {
          const rect = cycle.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.72 && rect.bottom > window.innerHeight * 0.22) {
            const progress = Math.min(0.999, Math.max(0, (window.innerHeight * 0.58 - rect.top) / rect.height));
            setActiveFlywheel(Math.floor(progress * flywheelSteps.length));
          }
        }

        const commandCenter = document.getElementById('enterprise-command-center');
        if (commandCenter) {
          const rect = commandCenter.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.18) {
            const progress = Math.min(0.999, Math.max(0, (window.innerHeight * 0.62 - rect.top) / rect.height));
            setEnterpriseStep(Math.floor(progress * (enterprisePlants.length + 1)));
          }
        }
      });
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.from('.gsap-pressure-tile', {
        scrollTrigger: { trigger: '#esg-pressure', start: 'top 68%' },
        opacity: 0,
        y: 26,
        duration: 0.72,
        stagger: 0.11,
        ease: 'power3.out',
      });

      gsap.from('.brsr-layer', {
        scrollTrigger: { trigger: '#brsr-challenge', start: 'top 66%' },
        opacity: 0,
        y: 34,
        duration: 0.7,
        stagger: { each: 0.11, from: 'end' },
        ease: 'power3.out',
      });

      gsap.from('.radial-node', {
        scrollTrigger: { trigger: '#fragmented-data', start: 'top 62%' },
        scale: 0.72,
        x: () => gsap.utils.random(-180, 180),
        y: () => gsap.utils.random(-140, 140),
        duration: 0.9,
        stagger: 0.025,
        ease: 'power3.out',
      });

      gsap.from('.capability-tile', {
        scrollTrigger: { trigger: '#dfos-solution', start: 'top 64%' },
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.from('.module-entry', {
        scrollTrigger: { trigger: '#module-explorer', start: 'top 64%' },
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.06,
        ease: 'power3.out',
      });

      gsap.from('.enterprise-output-card', {
        scrollTrigger: { trigger: '#enterprise-command-center', start: 'top 64%' },
        y: 24,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.from('.partner-flow-card', {
        scrollTrigger: { trigger: '#partner-model', start: 'top 64%' },
        y: 24,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.from('.ecosystem-node', {
        scrollTrigger: { trigger: '#partner-model', start: 'top 48%' },
        scale: 0.88,
        duration: 0.68,
        stagger: 0.07,
        ease: 'power3.out',
      });

      gsap.from('.impact-card', {
        scrollTrigger: { trigger: '#business-impact', start: 'top 64%' },
        y: 24,
        duration: 0.7,
        stagger: 0.06,
        ease: 'power3.out',
      });
    });

    return () => context.revert();
  }, []);

  const sourceDrawer: DrawerDetail | null = activeSource
    ? {
        title: activeSource.name,
        eyebrow: 'Plant data source',
        sections: [
          { label: 'Data owner', body: activeSource.owner },
          { label: 'Frequency', body: activeSource.frequency },
          { label: 'Evidence required', body: activeSource.evidence },
          { label: 'ESG module', body: activeSource.module },
          { label: 'Output dashboard/report', body: activeSource.output },
        ],
      }
    : null;

  const plantDrawer: DrawerDetail | null = activePlant
    ? {
        title: activePlant.name,
        eyebrow: 'Enterprise plant node',
        sections: [
          { label: 'Data submitted', body: activePlant.submitted },
          { label: 'Pending modules', body: activePlant.pending },
          { label: 'Top ESG risks', body: activePlant.risks },
          { label: 'Current performance', body: activePlant.performance },
          { label: 'Report readiness', body: activePlant.readiness },
        ],
      }
    : null;

  const ecosystemDrawer: DrawerDetail | null = activeEcosystem
    ? {
        title: activeEcosystem.title,
        eyebrow: 'Operating ecosystem role',
        sections: [{ label: 'Role in the workflow', body: activeEcosystem.role }],
      }
    : null;

  const activeDrawer = activePressure ?? sourceDrawer ?? activeCapability ?? plantDrawer ?? ecosystemDrawer;

  const closeDrawer = () => {
    setActivePressure(null);
    setActiveSource(null);
    setActiveCapability(null);
    setActivePlant(null);
    setActiveEcosystem(null);
  };

  const activeDashboardTab = dashboardTabs[activeDashboard];

  return (
    <div className="parallax-bg min-h-screen bg-radialgrid text-white">
      <Navbar sections={sections} activeSection={activeSection} activeIndex={activeIndex} />
      <ProgressIndicator sections={sections} activeSection={activeSection} scrollProgress={scrollProgress} />

      <main>
        <section id="hero" className="relative min-h-screen overflow-hidden px-5 pt-44 sm:px-8">
          <div className="hero-particles absolute inset-0 opacity-70" />
          <div className="relative mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-8 py-10 md:grid-cols-[0.92fr_0.88fr] xl:grid-cols-[0.92fr_1.08fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.36em] text-esg">
                Executive manufacturing ESG operating system
              </p>
              <h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-[1.04] text-white sm:text-4xl lg:text-5xl xl:text-7xl">
                Operationalizing ESG for Manufacturing Enterprises
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-cyan xl:text-xl xl:leading-9">
                From fragmented plant-level ESG data to enterprise-level reporting intelligence.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-steel xl:text-lg xl:leading-8">
                Df-OS ESG helps manufacturers digitize ESG data collection, automate reporting
                workflows, generate dashboards and reports, and create structured ESG intelligence
                across plants.
              </p>
              <div className="mt-7 flex flex-wrap gap-2 xl:gap-3">
                <CTAButton href="#esg-pressure">Explore the ESG Challenge</CTAButton>
                <CTAButton href="#dfos-solution" variant="secondary">
                  See the Df-OS Solution
                </CTAButton>
                <CTAButton href="#module-explorer" variant="secondary">
                  View Product Modules
                </CTAButton>
              </div>
              <div className="mt-12 grid gap-3 sm:grid-cols-3">
                <MetricCard value="01" label="Plant data core" detail="Source-level evidence and owner controls." />
                <MetricCard value="360" label="Enterprise lens" detail="Performance, risk, readiness, and reporting." />
                <MetricCard value="Board" label="Decision layer" detail="Concise views for strategic ESG oversight." />
              </div>
            </div>

            <GlobeScene />
          </div>
        </section>

        <SectionContainer
          id="esg-pressure"
          eyebrow="Why ESG has become a board-level priority"
          title="ESG is moving from annual disclosure to operational accountability"
          intro="Manufacturing companies now face ESG expectations from regulators, investors, customers, lenders, export markets, and supply-chain partners."
          className="bg-ink/20"
        >
          <div className="grid gap-8 xl:grid-cols-[0.98fr_1.02fr]">
            <div>
              <TileGrid columns="two">
                {pressureTiles.map((tile) => {
                  const Icon = tile.icon;
                  return (
                    <button
                      key={tile.title}
                      type="button"
                      onClick={() => setActivePressure(tile)}
                      className="gsap-pressure-tile group rounded-lg border border-white/10 bg-white/[0.06] p-6 text-left shadow-2xl shadow-black/20 backdrop-blur-xl transition hover:border-cyan/60 hover:bg-cyan/10"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="grid h-12 w-12 place-items-center rounded-md border border-cyan/25 bg-cyan/10 text-cyan group-hover:text-esg">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <ChevronRight className="h-5 w-5 text-steel group-hover:text-cyan" aria-hidden="true" />
                      </div>
                      <h3 className="mt-6 text-xl font-semibold text-white">{tile.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-steel">{tile.sections[1].body}</p>
                    </button>
                  );
                })}
              </TileGrid>
            </div>

            <GlassCard className="overflow-hidden p-6">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-esg">ESG Pressure Map</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">Manufacturer at the center</h3>
                </div>
                <Factory className="h-8 w-8 text-cyan" aria-hidden="true" />
              </div>
              <div className="pressure-map relative hidden h-[520px] rounded-lg border border-white/10 bg-graphite/60 lg:block">
                <div className="absolute left-1/2 top-1/2 z-10 grid h-36 w-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cyan/50 bg-cyan/12 text-center shadow-glow">
                  <div>
                    <Factory className="mx-auto h-8 w-8 text-cyan" aria-hidden="true" />
                    <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-white">Manufacturer</p>
                  </div>
                </div>
                {pressureTiles.map((tile, index) => {
                  const positions = [
                    'left-[8%] top-[12%]',
                    'right-[4%] top-[18%]',
                    'left-[4%] bottom-[16%]',
                    'right-[8%] bottom-[12%]',
                    'left-1/2 top-[2%] -translate-x-1/2',
                  ];
                  return (
                    <button
                      key={tile.title}
                      type="button"
                      onClick={() => setActivePressure(tile)}
                      className={`absolute ${positions[index]} max-w-[190px] rounded-lg border border-white/10 bg-white/[0.075] p-4 text-left backdrop-blur-xl transition hover:border-esg/70 hover:bg-esg/10`}
                    >
                      <p className="text-sm font-semibold text-white">{tile.title}</p>
                      <p className="mt-2 text-xs leading-5 text-steel">Click for board lens</p>
                    </button>
                  );
                })}
                <div className="absolute left-1/2 top-1/2 h-px w-[78%] -translate-x-1/2 rotate-[18deg] bg-cyan/20" />
                <div className="absolute left-1/2 top-1/2 h-px w-[74%] -translate-x-1/2 -rotate-[22deg] bg-esg/20" />
                <div className="absolute left-1/2 top-1/2 h-px w-[66%] -translate-x-1/2 rotate-90 bg-blueedge/25" />
              </div>
              <div className="grid gap-3 lg:hidden">
                {pressureTiles.map((tile) => (
                  <button
                    key={tile.title}
                    type="button"
                    onClick={() => setActivePressure(tile)}
                    className="rounded-lg border border-white/10 bg-white/[0.06] p-4 text-left"
                  >
                    <p className="font-semibold text-white">{tile.title}</p>
                    <p className="mt-1 text-sm text-steel">Connected to manufacturing ESG readiness</p>
                  </button>
                ))}
              </div>
            </GlassCard>
            </div>
        </SectionContainer>

        <SectionContainer
          id="brsr-challenge"
          eyebrow="BRSR challenge"
          title="BRSR requires structured, consistent, evidence-backed ESG data"
          intro="BRSR reporting is not only about preparing a report. It requires consistent data, clear ownership, source evidence, and repeatable reporting processes across environmental, social, and governance disclosures."
          className="bg-navy/30"
        >
          <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
            <GlassCard className="p-6">
              <div className="mb-7">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan">
                  BRSR Compliance Stack
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-white">From source data to final report</h3>
              </div>
              <div className="space-y-3">
                {brsrLayers.map((layer, index) => (
                  <div
                    key={layer}
                    className="brsr-layer rounded-lg border border-white/10 bg-white/[0.06] p-4"
                    style={{ marginLeft: `${index * 12}px` }}
                  >
                    <div className="flex items-center gap-4">
                      <span className="grid h-9 w-9 place-items-center rounded-md border border-cyan/25 text-cyan">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="font-semibold text-white">{layer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <TileGrid columns="two">
              {brsrTiles.map((tile) => {
                const Icon = tile.icon;
                return (
                  <button
                    key={tile.title}
                    type="button"
                    onClick={() => setActiveBrsr(tile)}
                    className="group rounded-lg border border-white/10 bg-white/[0.055] p-5 text-left transition hover:border-cyan/60 hover:bg-cyan/10"
                  >
                    <Icon className="h-6 w-6 text-esg" aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-semibold text-white">{tile.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-steel">{tile.sections[0].body}</p>
                  </button>
                );
              })}
            </TileGrid>
          </div>
        </SectionContainer>

        <SectionContainer
          id="current-process"
          eyebrow="How ESG reporting works today"
          title="Consultants know what to report. Plants struggle to provide the data."
          intro="Manufacturers often hire ESG consultants to prepare annual ESG reports. Consultants identify the required disclosures and data points, but the data must still be collected from multiple plants, departments, systems, and manual records."
          className="relative overflow-hidden bg-ink/30"
        >
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            {floatingObjects.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="fragment-object absolute flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.065] px-3 py-2 text-xs font-semibold text-steel backdrop-blur-md"
                  style={{
                    left: item.left,
                    top: item.top,
                    animationDelay: `${index * 0.4}s`,
                    animationDuration: item.duration,
                  }}
                >
                  <Icon className="h-4 w-4 text-cyan" aria-hidden="true" />
                  {item.label}
                </div>
              );
            })}
          </div>

          <GlassCard className="relative overflow-hidden p-5">
            <div className="deck-scrollbar overflow-x-auto pb-5">
              <div className="grid min-w-[1180px] grid-cols-8 gap-3">
                {reportingTimeline.map((step, index) => (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => setActiveTimeline(index)}
                    className={`rounded-lg border p-4 text-left transition ${
                      activeTimeline === index
                        ? 'border-cyan/70 bg-cyan/12 shadow-glow'
                        : 'border-white/10 bg-graphite/70 hover:border-esg/60'
                    }`}
                  >
                    <span className="text-xs font-semibold text-esg">{String(index + 1).padStart(2, '0')}</span>
                    <h3 className="mt-3 text-sm font-semibold leading-6 text-white">{step.title}</h3>
                    <p className="mt-3 text-xs leading-5 text-steel">{step.detail}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-esg/25 bg-esg/8 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-esg">Pain point</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">{reportingTimeline[activeTimeline].title}</h3>
              <p className="mt-4 max-w-4xl text-base leading-8 text-steel">{reportingTimeline[activeTimeline].pain}</p>
            </div>
          </GlassCard>
        </SectionContainer>

        <SectionContainer
          id="fragmented-data"
          eyebrow="The real problem: fragmented plant-level data"
          title="ESG data is created at the plant, but reported at the enterprise level"
          intro="The core ESG reporting challenge is fragmented operational data. Data sits across utilities, EHS, HR, procurement, finance, suppliers, production, waste vendors, and plant records."
          className="bg-navy/25"
        >
          <GlassCard className="overflow-hidden p-5 lg:p-8">
            <div className="relative min-h-[620px] rounded-lg border border-white/10 bg-graphite/55 p-4">
              <div className="absolute left-1/2 top-1/2 z-20 grid h-40 w-40 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-esg/70 bg-esg/14 text-center shadow-green">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-esg">Df-OS ESG Layer</p>
                  <p className="mt-3 text-lg font-semibold text-white">ESG / BRSR Report</p>
                </div>
              </div>
              <div className="absolute left-1/2 top-1/2 z-10 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/20" />
              <div className="absolute left-1/2 top-1/2 z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-esg/12" />
              {dataSources.map((source, index) => {
                const angle = (index / dataSources.length) * Math.PI * 2 - Math.PI / 2;
                const radius = index % 2 === 0 ? 250 : 190;
                const left = `calc(50% + ${Math.cos(angle) * radius}px)`;
                const top = `calc(50% + ${Math.sin(angle) * radius}px)`;
                return (
                  <button
                    key={source.name}
                    type="button"
                    onClick={() => setActiveSource(source)}
                    className="radial-node absolute z-30 max-w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-md border border-white/10 bg-ink/85 px-3 py-2 text-xs font-semibold text-steel shadow-2xl shadow-black/25 backdrop-blur-xl transition hover:border-cyan/70 hover:text-cyan"
                    style={{ left, top }}
                  >
                    {source.name}
                  </button>
                );
              })}
            </div>
          </GlassCard>
        </SectionContainer>

        <SectionContainer
          id="dfos-solution"
          eyebrow="Introducing Df-OS ESG"
          title="Df-OS becomes the operating layer for ESG reporting"
          intro="Df-OS ESG digitizes plant-level ESG data collection, structures it into workflows, generates dashboards and reports, and aggregates multi-plant data into enterprise-level ESG intelligence."
          className="bg-graphite/20"
        >
          <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
            <GlassCard className="relative overflow-hidden p-6">
              <div className="flow-line absolute left-1/2 top-10 hidden h-[calc(100%-5rem)] w-px -translate-x-1/2 bg-cyan/20 lg:block" />
              {[
                {
                  label: 'Plant Data Sources',
                  detail: 'Energy | Water | Waste | Safety | HR | Suppliers | Finance | CSR | Risk',
                },
                {
                  label: 'Df-OS ESG Platform',
                  detail: 'Forms | Workflows | Dashboards | Reports | Source Tracking | Aggregation',
                },
                {
                  label: 'Stakeholders',
                  detail: 'Plant Teams | ESG Consultants | ESG Partners | CXOs | Assurance Teams',
                },
                {
                  label: 'Output Layer',
                  detail: 'BRSR-ready data | ESG dashboards | Carbon metrics | Enterprise reports',
                },
              ].map((layer, index) => (
                <div key={layer.label} className="relative z-10 mb-5 rounded-lg border border-white/10 bg-white/[0.06] p-5">
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-cyan/30 bg-cyan/10 text-cyan">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{layer.label}</h3>
                      <p className="mt-3 text-sm leading-7 text-steel">{layer.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </GlassCard>

            <TileGrid columns="two">
              {capabilities.map((capability) => (
                <button
                  key={capability.title}
                  type="button"
                  onClick={() => setActiveCapability(capability)}
                  className="capability-tile rounded-lg border border-white/10 bg-white/[0.055] p-5 text-left transition hover:-translate-y-1 hover:border-esg/70 hover:bg-esg/10 hover:shadow-green"
                >
                  <CloudCog className="h-6 w-6 text-cyan" aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-semibold text-white">{capability.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-steel">{capability.sections[0].body}</p>
                </button>
              ))}
            </TileGrid>
          </div>
        </SectionContainer>

        <SectionContainer
          id="automation-cycle"
          eyebrow="End-to-end ESG automation cycle"
          title="From ESG requirement to report-ready data"
          intro="Df-OS turns ESG reporting from an annual manual exercise into a repeatable digital operating cycle."
          className="bg-ink/25"
        >
          <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
            <GlassCard className="p-6">
              <div className="flywheel relative mx-auto h-[620px] max-w-[620px] rounded-full border border-cyan/15 bg-graphite/45">
                <div className="absolute left-1/2 top-1/2 grid h-40 w-40 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-esg/50 bg-esg/12 text-center shadow-green">
                  <p className="px-5 text-lg font-semibold text-white">Repeatable ESG operating cycle</p>
                </div>
                {flywheelSteps.map((step, index) => {
                  const angle = (index / flywheelSteps.length) * Math.PI * 2 - Math.PI / 2;
                  const radius = 250;
                  const left = `calc(50% + ${Math.cos(angle) * radius}px)`;
                  const top = `calc(50% + ${Math.sin(angle) * radius}px)`;
                  return (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => setActiveFlywheel(index)}
                      className={`absolute max-w-[140px] -translate-x-1/2 -translate-y-1/2 rounded-md border px-3 py-2 text-xs font-semibold transition ${
                        activeFlywheel === index
                          ? 'border-cyan/80 bg-cyan/16 text-cyan shadow-glow'
                          : 'border-white/10 bg-ink/82 text-steel hover:border-esg/70 hover:text-esg'
                      }`}
                      style={{ left, top }}
                    >
                      {index + 1}. {step.title}
                    </button>
                  );
                })}
              </div>
            </GlassCard>

            <GlassCard className="p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-esg">
                Active step {String(activeFlywheel + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-4 text-3xl font-semibold text-white">{flywheelSteps[activeFlywheel].title}</h3>
              <div className="mt-7 space-y-4">
                {[
                  ['What happens', flywheelSteps[activeFlywheel].happens],
                  ['Who uses it', flywheelSteps[activeFlywheel].users],
                  ['What output is generated', flywheelSteps[activeFlywheel].output],
                ].map(([label, body]) => (
                  <div key={label} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan">{label}</p>
                    <p className="mt-3 text-sm leading-7 text-steel">{body}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </SectionContainer>

        <SectionContainer
          id="plant-digitization"
          eyebrow="Plant-level ESG digitization"
          title="The ESG cycle starts where the data is generated: the plant"
          intro="Df-OS provides plant teams with structured data collection workflows for monthly, bi-yearly, and yearly ESG inputs."
          className="bg-navy/20"
        >
          <div className="grid gap-7 xl:grid-cols-[1fr_0.95fr]">
            <GlassCard className="overflow-hidden">
              <img src={assetPath('plant_data_input.jpg')} alt="Plant ESG data input screen" className="h-72 w-full object-cover opacity-85" />
              <p className="border-t border-white/10 px-6 py-3 text-xs text-steel">
                Representative product view. Data shown for demonstration purposes.
              </p>
              <div className="grid gap-3 p-6 sm:grid-cols-3">
                {[
                  ['Monthly Data Collection', 'Monthly operating data such as energy, water, waste, safety, production, and source evidence.'],
                  ['Bi-Yearly Questionnaires', 'Periodic ESG questionnaires for structured disclosures, practices, and progress updates.'],
                  ['Yearly ESG Inputs', 'Annual inputs for governance, policies, CSR, risk, and consolidated ESG narratives.'],
                ].map(([title, detail]) => (
                  <div key={title} className="rounded-lg border border-white/10 bg-white/[0.045] p-4">
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-steel">{detail}</p>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="space-y-3">
                {workflowSteps.map((step, index) => (
                  <div key={step} className="form-fill-row flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.05] p-4">
                    <span className="grid h-9 w-9 place-items-center rounded-md border border-cyan/30 text-cyan">
                      {index + 1}
                    </span>
                    <p className="font-semibold text-white">{step}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {['Energy KPI', 'Evidence status', 'Report ready'].map((item) => (
                  <div key={item} className="form-dashboard-card rounded-lg border border-esg/25 bg-esg/10 p-4">
                    <p className="text-xs text-steel">{item}</p>
                    <p className="mt-2 text-xl font-semibold text-white">Updated</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </SectionContainer>

        <SectionContainer
          id="module-explorer"
          eyebrow="Product module explorer"
          title="One platform. Multiple ESG data domains."
          intro="Df-OS ESG covers the plant-level ESG domains required for structured reporting, operational monitoring, and enterprise-level ESG intelligence."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {productModules.map((module) => (
              <div key={module.title} className="module-entry">
                <ModuleTile
                  title={module.title}
                  description={module.sections[0].body}
                  icon={module.icon}
                  active={activeModule?.title === module.title}
                  onClick={() => setActiveModule(module)}
                />
              </div>
            ))}
          </div>
        </SectionContainer>

        <SectionContainer
          id="dashboard-showcase"
          eyebrow="Dashboard and report showcase"
          title="Dashboards for action. Reports for compliance."
          intro="Df-OS converts plant-level ESG inputs into dashboards, module-wise reports, and enterprise-ready reporting outputs."
          className="bg-graphite/20"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kpis.map((kpi) => (
              <CountUpCard key={kpi.label} {...kpi} />
            ))}
          </div>

          <GlassCard className="mt-8 overflow-hidden p-5">
            <div className="deck-scrollbar flex gap-2 overflow-x-auto pb-3">
              {dashboardTabs.map((tab, index) => (
                <button
                  key={tab.title}
                  type="button"
                  onClick={() => setActiveDashboard(index)}
                  className={`shrink-0 rounded-md border px-4 py-3 text-sm font-semibold transition ${
                    activeDashboard === index
                      ? 'border-cyan/70 bg-cyan/14 text-cyan shadow-glow'
                      : 'border-white/10 bg-white/[0.04] text-steel hover:border-esg/60 hover:text-esg'
                  }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-[1.18fr_0.82fr]">
              <button
                type="button"
                onClick={() => setDashboardModal(activeDashboardTab)}
                className="group overflow-hidden rounded-lg border border-white/10 bg-ink/60 text-left transition hover:border-cyan/70"
              >
                {activeDashboardTab.image ? (
                  <img
                    src={activeDashboardTab.image}
                    alt={`${activeDashboardTab.title} preview`}
                    className="aspect-video w-full object-cover opacity-90 transition group-hover:scale-[1.015]"
                  />
                ) : (
                  <div className="overflow-x-auto p-4">
                    <table className="w-full min-w-[720px] border-separate border-spacing-2 text-left text-xs">
                      <thead>
                        <tr>
                          {['Plant', 'Energy', 'Water', 'Waste', 'Safety', 'HCD', 'Supplier'].map((head) => (
                            <th key={head} className="rounded-md bg-white/8 px-3 py-2 text-cyan">
                              {head}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {['Plant A', 'Plant B', 'Plant C', 'Plant D'].map((plant, row) => (
                          <tr key={plant}>
                            <td className="rounded-md bg-white/8 px-3 py-2 font-semibold text-white">{plant}</td>
                            {['Complete', 'Pending', 'In Review', 'Data Gap', 'Complete', 'Pending'].map((status, col) => (
                              <td
                                key={`${plant}-${status}-${col}`}
                                className={`rounded-md px-3 py-2 font-semibold ${
                                  (row + col) % 4 === 0
                                    ? 'bg-esg/15 text-esg'
                                    : (row + col) % 4 === 1
                                      ? 'bg-yellow-400/12 text-yellow-200'
                                      : (row + col) % 4 === 2
                                        ? 'bg-cyan/12 text-cyan'
                                        : 'bg-red-400/12 text-red-200'
                                }`}
                              >
                                {status}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                <p className="border-t border-white/10 px-4 py-3 text-xs text-steel">
                  Representative product view. Data shown for demonstration purposes.
                </p>
              </button>

              <div className="space-y-4">
                {[
                  ['What this screen shows', activeDashboardTab.shows],
                  ['Who uses it', activeDashboardTab.users],
                  ['What decision it supports', activeDashboardTab.decision],
                  ['What data feeds it', activeDashboardTab.feeds],
                ].map(([label, body]) => (
                  <GlassCard key={label} className="dashboard-float p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan">{label}</p>
                    <p className="mt-3 text-sm leading-6 text-steel">{body}</p>
                  </GlassCard>
                ))}
              </div>
            </div>
          </GlassCard>
        </SectionContainer>

        <SectionContainer
          id="enterprise-command-center"
          eyebrow="Enterprise ESG command center"
          title="Once plants are onboarded, ESG becomes enterprise intelligence"
          intro="Plant-level ESG data rolls up into an enterprise command center, enabling leadership to compare plants, track completion, identify gaps, and monitor ESG performance."
          className="bg-navy/25"
        >
          <div className="grid gap-8 xl:grid-cols-[1.14fr_0.86fr]">
            <GlassCard className="overflow-hidden p-5">
              <div className="command-stage relative hidden min-h-[620px] overflow-hidden rounded-lg border border-white/10 bg-graphite/65 lg:block">
                <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="enterpriseLine" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#43dfff" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#46e884" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>
                  {enterprisePlants.map((plant, index) => (
                    <line
                      key={`${plant.name}-line`}
                      x1={plant.x}
                      y1={plant.y}
                      x2="50%"
                      y2="50%"
                      className={`enterprise-connector ${index < enterpriseStep ? 'enterprise-connector-active' : ''}`}
                      stroke="url(#enterpriseLine)"
                      strokeWidth="2"
                      strokeDasharray="8 10"
                    />
                  ))}
                </svg>

                <div className="absolute left-1/2 top-1/2 z-20 grid h-44 w-44 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cyan/60 bg-cyan/14 p-5 text-center shadow-glow backdrop-blur-xl">
                  <Network className="mx-auto h-8 w-8 text-cyan" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-white">
                    Enterprise ESG Command Center
                  </p>
                </div>

                {enterprisePlants.map((plant, index) => {
                  const active = index < enterpriseStep;
                  const x = Number.parseFloat(plant.x);
                  const y = Number.parseFloat(plant.y);
                  return (
                    <div key={plant.name}>
                      <span
                        className={`data-particle ${active ? 'data-particle-active' : ''}`}
                        style={{
                          left: `${x + (50 - x) * 0.48}%`,
                          top: `${y + (50 - y) * 0.48}%`,
                          animationDelay: `${index * 0.28}s`,
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setActivePlant(plant)}
                        className={`enterprise-plant-node absolute z-30 -translate-x-1/2 -translate-y-1/2 rounded-lg border p-4 text-left shadow-2xl shadow-black/30 backdrop-blur-xl transition hover:-translate-y-[54%] hover:border-cyan hover:bg-cyan/12 ${
                          active
                            ? 'border-esg/70 bg-esg/12 text-white shadow-green'
                            : 'border-white/12 bg-ink/82 text-steel'
                        }`}
                        style={{ left: plant.x, top: plant.y }}
                      >
                        <Factory className="h-6 w-6 text-cyan" aria-hidden="true" />
                        <p className="mt-3 text-base font-semibold text-white">{plant.name}</p>
                        <p className="mt-1 text-xs text-steel">{plant.readiness}</p>
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="grid gap-3 lg:hidden">
                {enterprisePlants.map((plant) => (
                  <button
                    key={`${plant.name}-mobile`}
                    type="button"
                    onClick={() => setActivePlant(plant)}
                    className="rounded-lg border border-white/10 bg-ink/82 p-4 text-left transition hover:border-cyan/70 hover:bg-cyan/10"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-white">{plant.name}</p>
                        <p className="mt-1 text-sm text-steel">{plant.readiness}</p>
                      </div>
                      <Factory className="h-5 w-5 text-cyan" aria-hidden="true" />
                    </div>
                  </button>
                ))}
                <div className="rounded-lg border border-cyan/25 bg-cyan/10 p-4 text-center">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan">
                    Enterprise ESG Command Center
                  </p>
                </div>
              </div>
            </GlassCard>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              {enterpriseOutputs.map((output) => {
                const OutputIcon = output.icon;
                return (
                  <button
                    key={output.title}
                    type="button"
                    className="enterprise-output-card group rounded-lg border border-white/10 bg-white/[0.055] p-5 text-left transition hover:-translate-y-1 hover:border-cyan/70 hover:bg-cyan/10 hover:shadow-glow"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <OutputIcon className="h-6 w-6 text-esg" aria-hidden="true" />
                      <ChevronRight className="h-4 w-4 text-steel transition group-hover:text-cyan" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-white">{output.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-steel">{output.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </SectionContainer>

        <SectionContainer
          id="partner-model"
          eyebrow="Consultant and partner operating model"
          title="Df-OS strengthens ESG consultants instead of replacing them"
          intro="Consultants identify what needs to be reported. Df-OS makes the required data digitally available, structured, traceable, and easier to review."
        >
          <div className="grid gap-6 xl:grid-cols-2">
            {[
              ['Model A', "Client's Existing ESG Consultant + Df-OS", partnerModelA],
              ['Model B', 'Df-OS + ESG Partner Network', partnerModelB],
            ].map(([eyebrow, title, flow]) => (
              <GlassCard key={title as string} className="partner-flow-card p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-esg">{eyebrow as string}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{title as string}</h3>
                <div className="mt-6 grid gap-3">
                  {(flow as string[]).map((step, index) => (
                    <div key={step} className="flex items-center gap-3">
                      <div className="flex min-h-14 flex-1 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.055] px-4 py-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-cyan/25 text-xs font-semibold text-cyan">
                          {index + 1}
                        </span>
                        <p className="text-sm font-semibold leading-6 text-white">{step}</p>
                      </div>
                      {index < (flow as string[]).length - 1 && (
                        <ChevronRight className="hidden h-5 w-5 shrink-0 text-cyan sm:block" aria-hidden="true" />
                      )}
                    </div>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>

          <GlassCard className="mt-8 overflow-hidden p-5">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan">
                  ESG Operating Ecosystem
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-white">One platform connecting every ESG role</h3>
              </div>
              <Handshake className="hidden h-8 w-8 text-esg sm:block" aria-hidden="true" />
            </div>
            <div className="ecosystem-stage relative hidden min-h-[620px] overflow-hidden rounded-lg border border-white/10 bg-graphite/60 lg:block">
              <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
                {ecosystemNodes.map((node) => (
                  <line
                    key={`${node.title}-link`}
                    x1={node.x}
                    y1={node.y}
                    x2="50%"
                    y2="50%"
                    stroke="rgba(67, 223, 255, 0.24)"
                    strokeWidth="1.5"
                    strokeDasharray="4 9"
                  />
                ))}
              </svg>
              <div className="absolute left-1/2 top-1/2 z-20 grid h-40 w-40 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-esg/60 bg-esg/14 p-5 text-center shadow-green">
                <DatabaseZap className="mx-auto h-8 w-8 text-esg" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-white">Df-OS ESG Platform</p>
              </div>
              {ecosystemNodes.map((node) => (
                <button
                  key={node.title}
                  type="button"
                  onClick={() => setActiveEcosystem(node)}
                  className="ecosystem-node absolute z-30 max-w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-white/10 bg-ink/84 px-4 py-3 text-left text-sm font-semibold leading-5 text-white backdrop-blur-xl transition hover:-translate-y-[56%] hover:border-esg/70 hover:bg-esg/10 hover:text-esg"
                  style={{ left: node.x, top: node.y }}
                >
                  {node.title}
                </button>
              ))}
            </div>
            <div className="grid gap-3 lg:hidden">
              <div className="rounded-lg border border-esg/30 bg-esg/10 p-4 text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-esg">Df-OS ESG Platform</p>
              </div>
              {ecosystemNodes.map((node) => (
                <button
                  key={`${node.title}-mobile`}
                  type="button"
                  onClick={() => setActiveEcosystem(node)}
                  className="rounded-lg border border-white/10 bg-ink/82 p-4 text-left font-semibold text-white transition hover:border-esg/70 hover:bg-esg/10 hover:text-esg"
                >
                  {node.title}
                </button>
              ))}
            </div>
          </GlassCard>
        </SectionContainer>

        <SectionContainer
          id="business-impact"
          eyebrow="Impact"
          title="Make ESG reporting faster, traceable, and repeatable"
          className="bg-ink/40"
        >
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {impacts.map((impact, index) => (
              <GlassCard key={impact.title} className="impact-card p-6 transition hover:-translate-y-1 hover:border-esg/60 hover:shadow-green">
                <div className="flex items-center justify-between gap-4">
                  <CheckCircle2 className="h-7 w-7 text-esg" aria-hidden="true" />
                  <span className="text-xs font-semibold text-cyan">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{impact.title}</h3>
                <p className="mt-3 text-sm leading-7 text-steel">{impact.detail}</p>
              </GlassCard>
            ))}
          </div>

          <GlassCard className="mt-10 overflow-hidden p-6 lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="flex flex-col justify-center">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan">Final CTA</p>
                <h3 className="mt-4 text-3xl font-semibold leading-tight text-white lg:text-5xl">
                  Turn ESG reporting pressure into a continuous ESG operating system.
                </h3>
                <div className="mt-7 flex flex-wrap gap-3">
                  <CTAButton href="#partner-model">Request ESG Data Assessment</CTAButton>
                  <CTAButton href="#dashboard-showcase" variant="secondary">
                    View Product Demo
                  </CTAButton>
                  <CTAButton href="#plant-digitization" variant="secondary">
                    Explore Plant-Level Digitization
                  </CTAButton>
                  <CTAButton href="#enterprise-command-center" variant="secondary">
                    Discuss Enterprise ESG Rollout
                  </CTAButton>
                </div>
              </div>
              <GlobeScene />
            </div>
          </GlassCard>
        </SectionContainer>
      </main>

      <InfoDrawer
        open={Boolean(activeDrawer)}
        title={activeDrawer?.title ?? ''}
        eyebrow={activeDrawer?.eyebrow}
        onClose={closeDrawer}
      >
        {activeDrawer?.sections.map((section) => (
          <div key={`${activeDrawer.title}-${section.label}`} className="mb-6 rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan">{section.label}</p>
            <p className="mt-3">{section.body}</p>
          </div>
        ))}
      </InfoDrawer>

      <Modal open={Boolean(activeBrsr)} title={activeBrsr?.title ?? ''} onClose={() => setActiveBrsr(null)}>
        {activeBrsr && (
          <div className="grid gap-4 sm:grid-cols-3">
            {activeBrsr.sections.map((section) => (
              <div key={section.label} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
                <Layers3 className="h-6 w-6 text-esg" aria-hidden="true" />
                <h4 className="mt-4 font-semibold text-white">{section.label}</h4>
                <p className="mt-3 text-sm leading-6 text-steel">{section.body}</p>
              </div>
            ))}
          </div>
        )}
      </Modal>

      <Modal open={Boolean(activeModule)} title={activeModule?.title ?? ''} onClose={() => setActiveModule(null)}>
        {activeModule && (
          <div className="grid gap-4 sm:grid-cols-2">
            {activeModule.sections.map((section) => (
              <div key={section.label} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
                <activeModule.icon className="h-6 w-6 text-esg" aria-hidden="true" />
                <h4 className="mt-4 font-semibold text-white">{section.label}</h4>
                <p className="mt-3 text-sm leading-6 text-steel">{section.body}</p>
              </div>
            ))}
          </div>
        )}
      </Modal>

      <Modal open={Boolean(dashboardModal)} title={dashboardModal?.title ?? ''} onClose={() => setDashboardModal(null)}>
        {dashboardModal && (
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['What this screen shows', dashboardModal.shows],
              ['Who uses it', dashboardModal.users],
              ['What decision it supports', dashboardModal.decision],
              ['What data feeds it', dashboardModal.feeds],
            ].map(([label, body]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
                <PanelsTopLeft className="h-6 w-6 text-esg" aria-hidden="true" />
                <h4 className="mt-4 font-semibold text-white">{label}</h4>
                <p className="mt-3 text-sm leading-6 text-steel">{body}</p>
              </div>
            ))}
          </div>
        )}
      </Modal>

    </div>
  );
}

export default App;
