// ─── Types ──────────────────────────────────────────────────────────────────

export interface Fact {
  value: string;
  label: string;
}

/** A project with its own case-study page. */
export interface Project {
  slug: string;
  name: string;
  period: string;
  summary: string;
  problem: string;
  description: string;
  facts: Fact[];
  highlights: string[];
  stack: string[];
  architecture: string;
  liveUrl: string | null;
  image: string | null;
  whatILearned: string;
}

/** A project described in full on the home page. */
export interface SmallProject {
  name: string;
  summary: string;
  result: string;
  stack: string[];
}

export interface PipelineRow {
  input: string;
  volume: string;
  unit: string;
  output: string;
  result: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  type: string;
  period: string;
  bullets: string[];
}

export interface TimelineEntry {
  label: string;
  dates: string;
  /** Inclusive first month and exclusive last month, as [year, month 1–12]. */
  start: [number, number];
  end: [number, number];
  kind: 'study' | 'work' | 'open';
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

// ─── Personal info ───────────────────────────────────────────────────────────

export const personalInfo = {
  name: 'Ahmed Seddik',
  title: 'Data Engineer',
  location: 'Alexandria, Egypt',
  email: 'hello@ahmedseddik.dev',
  phone: '+20 128 498 6274',
  whatsapp: 'https://wa.me/201284986274',
  website: 'https://ahmedseddik.dev',
  github: 'https://github.com/ahmed-hesham07',
  linkedin: 'https://www.linkedin.com/in/ahmedseddik1/',
  cv: '/ahmed-hesham-cv.pdf',
  cvFileName: 'Ahmed-Hesham-Seddik-CV.pdf',
  portrait: '/assets/ahmed-seddik.png',
  statement:
    'Data engineer. I turn scanned reports and raw logs into tables you can trust.',
  intro:
    'I build Python and PostgreSQL pipelines in Alexandria, Egypt, while finishing a computer engineering degree.',
  availability:
    'Open to data engineering internships and part-time roles now, and a full-time internship in summer 2027.',
  languages: 'Arabic (native) and English (fluent)',
};

// ─── What went in, what came out ─────────────────────────────────────────────

export const pipelineRows: PipelineRow[] = [
  {
    input: 'Scanned inspection reports',
    volume: '~3,500',
    unit: 'pages',
    output: 'Structured JSON and a 10-sheet relational Excel loader',
    result: 'All 40 pilot thickness tables reconciled, with zero gaps',
  },
  {
    input: 'Industrial log entries',
    volume: '1M+',
    unit: 'records',
    output: 'Scheduled batch pipelines from several source systems',
    result: 'Anomaly detection runs with about 20% less latency',
  },
  {
    input: 'Maintenance records',
    volume: '10,000+',
    unit: 'documents',
    output: 'Clusters and features extracted from free text',
    result: 'Scheduling predictions are about 25% more accurate',
  },
  {
    input: 'Satellite and weather data',
    volume: '500+',
    unit: 'cities',
    output: 'Daily PM2.5 air pollution predictions',
    result: 'Ranked 19th on Zindi, in roughly the top 3%',
  },
];

// ─── Projects ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: 'the-nucleus',
    name: 'The Nucleus',
    period: 'Sep 2026 to present',
    summary:
      'A live platform where oil and gas inspection companies record, review and report their work. I designed its data layer, so every company sees its own rows and nobody else’s.',
    problem:
      'Inspection companies run on paper and spreadsheets. The Nucleus replaces them with one auditable system, from field data capture to client delivery.',
    description:
      'A production inspection-management platform for industrial non-destructive testing (NDT) companies: teams running ultrasonic, radiographic and visual inspections on pressure vessels, pipelines and storage tanks. It covers the full inspection lifecycle across six role-specific portals, with a web app, a Windows desktop app and an Android tablet app, so inspectors can capture data in the field, online or offline, while everyone else works from a single source of truth.',
    facts: [
      { value: '54', label: 'database models' },
      { value: '85', label: 'Alembic migrations' },
      { value: '913', label: 'tests run on every push' },
    ],
    highlights: [
      'A PostgreSQL 16 schema of 54 models with row-level-security tenant isolation, proven in CI on every push',
      'Ingestion of instrument CSV and XLSX exports that maps columns by meaning and never assumes units',
      'Evidence files in S3-compatible storage with SHA-256 checksums, and an append-only, hash-chained audit log',
      'A Redis/ARQ job queue with self-healing workers for report generation, DOCX to PDF conversion and an hourly storage audit',
      'LLM report generation with output validation, retries and a log of prompts, tokens and cost for each generation',
      'Offline-first capture on desktop and Android, with encrypted local storage and automatic background sync',
      'Interactive 3D asset views with thickness and corrosion heatmaps',
    ],
    stack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Alembic',
      'Redis/ARQ',
      'S3',
      'Docker',
      'GitHub Actions',
      'React',
      'TypeScript',
      'Electron',
      'Expo',
      'Three.js',
    ],
    architecture:
      'A FastAPI and PostgreSQL backend serves the React portal, with Electron and Expo field apps syncing data captured offline. Background jobs run on Redis/ARQ. Deployed on Railway, Aiven PostgreSQL and Docker through GitHub Actions.',
    liveUrl: 'https://thenucleus.app',
    image: '/assets/thenucleus.png',
    whatILearned:
      'This was the first system I built where the happy path was the easy part. Most of the real engineering went into what happens when a tablet drops offline mid-inspection, two people edit the same record, or an AI-generated sentence risks contradicting the actual test data. Building for a regulated, safety-adjacent domain forced me to treat data integrity and failure handling as core features from day one, not edge cases bolted on later.',
  },
  {
    slug: 'inspection-digitizer',
    name: 'Inspection Digitizer',
    period: '2026',
    summary:
      'Reads scanned inspection reports of about 50 pages each and writes them into a relational Excel loader, for an oil and gas client’s data migration. A second model checks every extraction before it is accepted.',
    problem:
      'Typing a scanned inspection report into spreadsheets took hours. This pipeline does it in minutes, and checks its own work.',
    description:
      'A pipeline that converts scanned non-destructive testing (NDT) reports into structured JSON and a 10-sheet relational Excel loader covering thickness readings, defects, assessments and photos. It was built for an oil and gas client’s data migration, so every extraction is checked independently before anything is trusted.',
    facts: [
      { value: '~70', label: 'reports in the archive' },
      { value: '40/40', label: 'pilot thickness tables reconciled' },
      { value: '50%', label: 'lower cost with batch processing' },
    ],
    highlights: [
      'Rule-based SQLite reconciliation checks on every report',
      'Cross-verification by a second model. In the pilot, 40 of 40 thickness tables and 68 photos reconciled with zero gaps',
      'Batch processing across an archive of about 70 reports, or 3,500 pages, at half the cost',
      'Long files split into chunks, with checkpoints so an interrupted run never repeats finished work',
      'Automatic clean-up of extracted text, so the output always opens correctly in a spreadsheet',
    ],
    stack: ['Python', 'Claude API', 'SQLite', 'openpyxl'],
    architecture:
      'A command-line Python pipeline: PDF extraction, checkpointed intermediate storage, independent cross-verification, then Excel loader generation.',
    liveUrl: null,
    image: null,
    whatILearned:
      'Working with LLMs on messy real-world PDFs taught me that the model call is the easy part. Most of the engineering is defensive: catching truncated output, stripping invisible characters that silently corrupt a spreadsheet, and building a verification pass that doesn’t just trust the first answer it gets.',
  },
];

export const smallProjects: SmallProject[] = [
  {
    name: 'Urban Air Pollution Challenge',
    summary:
      'Predicted daily PM2.5 for more than 500 cities by joining Sentinel-5P satellite data with weather data. Validation was grouped by city, so the model never saw the cities it was scored on.',
    result: 'Ranked 19th on Zindi',
    stack: ['Pandas', 'LightGBM', 'XGBoost'],
  },
  {
    name: 'Business Wise',
    summary:
      'Takes equipment telemetry and free-text work orders, then flags anomalies, scores failure risk and forecasts what comes next. Results arrive as Plotly dashboards and PDF reports with written summaries.',
    result: 'Telemetry to PDF report in one pipeline',
    stack: ['Python', 'XGBoost', 'Prophet', 'LangChain'],
  },
];

// ─── Experience ──────────────────────────────────────────────────────────────

export const experience: ExperienceItem[] = [
  {
    role: 'Data Engineer',
    company: 'Accur Digital',
    type: 'Freelance',
    period: '2026',
    bullets: [
      'Built the inspection digitizer, which turns scanned NDT reports of about 50 pages into structured JSON and a 10-sheet relational Excel loader.',
      'Enforced data quality with rule-based SQLite reconciliation and second-model cross-verification.',
      'Scaled it to an archive of about 3,500 pages with batch processing, chunking and checkpoints, and cut the cost by 50%.',
    ],
  },
  {
    role: 'Cloud Architect Intern',
    company: 'National Telecommunication Institute (NTI)',
    type: 'Remote',
    period: 'Aug to Sep 2025',
    bullets: [
      'Built high-availability, cost-optimised AWS environments with EC2, RDS, S3, Lambda, VPC and IAM.',
    ],
  },
  {
    role: 'Data Engineer Intern',
    company: 'Accur Digital',
    type: 'Remote',
    period: 'Jan to Jul 2025',
    bullets: [
      'Built Python ETL pipelines ingesting more than 1M industrial log entries from multiple source systems on a schedule.',
      'Designed a text-processing pipeline over more than 10,000 maintenance records, using TF-IDF, clustering and feature extraction.',
      'Put LightGBM and XGBoost failure-prediction models into production as scheduled batch-scoring jobs feeding a live dashboard.',
    ],
  },
];

export const education = {
  degree: 'B.Eng. Computer Engineering',
  school:
    'Arab Academy for Science, Technology and Maritime Transport (AASTMT), Alexandria',
  period: 'Sep 2023 to Feb 2028 (expected)',
};

export const timelineRange: { start: [number, number]; end: [number, number] } =
  { start: [2023, 9], end: [2028, 3] };

export const timeline: TimelineEntry[] = [
  {
    label: 'Computer engineering degree',
    dates: 'Sep 2023 to Feb 2028',
    start: [2023, 9],
    end: [2028, 3],
    kind: 'study',
  },
  {
    label: 'Data engineer intern',
    dates: 'Jan to Jul 2025',
    start: [2025, 1],
    end: [2025, 8],
    kind: 'work',
  },
  {
    label: 'Cloud architect intern',
    dates: 'Aug to Sep 2025',
    start: [2025, 8],
    end: [2025, 10],
    kind: 'work',
  },
  {
    label: 'Freelance data engineer',
    dates: '2026',
    start: [2026, 1],
    end: [2027, 1],
    kind: 'work',
  },
  {
    label: 'Your full-time internship',
    dates: 'Open for summer 2027',
    start: [2027, 6],
    end: [2027, 9],
    kind: 'open',
  },
];

// ─── Skills ──────────────────────────────────────────────────────────────────

export const skillGroups: SkillGroup[] = [
  {
    category: 'Data engineering',
    skills: [
      'ETL and ELT pipelines',
      'batch processing',
      'data modelling and schema design',
      'migrations with Alembic',
      'validation and reconciliation',
      'job queues with ARQ',
      'CSV, XLSX and PDF ingestion',
    ],
  },
  {
    category: 'Languages and libraries',
    skills: [
      'Python',
      'SQL',
      'Pandas',
      'NumPy',
      'SQLAlchemy',
      'FastAPI',
      'C++',
      'Java',
    ],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL with row-level security', 'SQLite', 'Redis'],
  },
  {
    category: 'Cloud and DevOps',
    skills: [
      'AWS (EC2, S3, RDS, Lambda, VPC, IAM)',
      'Railway',
      'Aiven',
      'Docker and Compose',
      'GitHub Actions',
      'Linux',
      'Git',
    ],
  },
  {
    category: 'Machine learning and AI',
    skills: [
      'scikit-learn',
      'XGBoost',
      'LightGBM',
      'TensorFlow',
      'LLM APIs (Claude, Llama, OpenAI)',
    ],
  },
];

export const achievements = [
  { year: '2025', title: 'AWS Cloud Architecture (SAA track), NTI' },
  { year: '2024', title: 'Machine Learning Specialization, NTI' },
  { year: '2024', title: 'Egyptian Collegiate Programming Contest (ECPC)' },
  { year: '2019', title: 'National Champion, RoboCup Junior Egypt' },
];
