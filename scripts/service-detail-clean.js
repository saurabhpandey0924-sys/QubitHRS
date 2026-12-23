/**
 * QUBITHRS SERVICE SPECIFICATION ENGINE
 * 5 Core Enterprise Divisions:
 * 01. Data Analytics & Business Intelligence (id: data-analytics)
 * 02. AI & Intelligent Automation (id: ai-automation)
 * 03. Software & Custom Web Development (id: software-web)
 * 04. Cloud & DevOps Engineering (id: cloud-devops)
 * 05. Cybersecurity & Digital Defense (id: cybersecurity-defense)
 *
 * 10-Section Master Architecture per Division:
 * 1. Hero - Large heading + description + dual CTAs
 * 2. Overview - Short introduction + 4 key delivery metrics
 * 3. What's Included - Exactly 10 comprehensive service cards
 * 4. Technologies - Technology logo & stack grid
 * 5. Capabilities - Technical feature grid
 * 6. Why Choose Us - Enterprise client benefits section
 * 7. Development Process - 7-step chronological timeline (Phase-based)
 * 8. Industries / Clients - Target client categories & verticals
 * 9. FAQs - Interactive accordion
 * 10. CTA - Final high-impact contact & project kickoff section
 *
 * Theme: QUBITHRS Monochromatic Obsidian Luxury (#000000, #FFFFFF, Slate #94A3B8)
 */

(function () {
  'use strict';

  // Master Service Specification Data Dictionary (All 5 Divisions)
  const SERVICES_SPEC_DATA = {
    'data-analytics': {
      id: 'data-analytics',
      divisionNumber: '01',
      badge: 'DIVISION 01 • DATA ANALYTICS & BI',
      title: 'Data Analytics & Business Intelligence',
      heroImage: 'assets/images/division-01-analytics-hero.jpg',
      subtitle: 'Unified cloud data setup, automated ETL pipelines, and clean executive dashboards built to turn scattered business data into clear reporting.',
      overview: 'Our Data Analytics & BI division builds clean data warehouses, automated ETL pipelines, and interactive dashboards tailored to your KPIs. We connect your scattered databases, CRMs, and payment platforms into one reliable reporting layer so teams make decisions using consistent numbers.',
      metrics: [
        { label: 'Delivery Model', value: 'Milestone-Based' },
        { label: 'Architecture', value: 'Unified Data Setup' },
        { label: 'Pipeline Flow', value: 'Automated ETL Sync' },
        { label: 'Support Window', value: '30 Days' }
      ],
      whatsIncluded: [
        {
          num: '01',
          title: 'Executive KPI & Interactive Business Dashboards',
          desc: 'Custom reporting dashboards tracking revenue, customer acquisition, operational velocity, and profit margins clearly.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>'
        },
        {
          num: '02',
          title: 'Automated ETL & Data Pipeline Engineering',
          desc: 'Reliable ingestion pipelines connecting payment processors, CRMs, ERPs, and analytics platforms with validation checks and retry handling.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'
        },
        {
          num: '03',
          title: 'Cloud Data Warehouse Modeling & Optimization',
          desc: 'Clean schema modeling in Snowflake, Google BigQuery, and PostgreSQL with proper indexing and query optimization.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>'
        },
        {
          num: '04',
          title: 'Event Streaming & Operational Telemetry',
          desc: 'ClickHouse, Kafka, and Redis pipelines built to stream user events, orders, and operational logs smoothly.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
        },
        {
          num: '05',
          title: 'Customer Cohort & Retention Analytics',
          desc: 'Practical behavioral segmentation, retention cohort tables, lifetime value (LTV) tracking, and churn trend signals.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
        },
        {
          num: '06',
          title: 'Cash Flow & Demand Forecasting Models',
          desc: 'Regression and time-series forecasting workflows helping teams estimate monthly revenue, inventory demand, and sales trends.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>'
        },
        {
          num: '07',
          title: 'Multi-Source Data Cleaning & Harmonization',
          desc: 'Automated deduplication, format normalization, schema mapping, and validation rules turning messy exports into clean datasets.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>'
        },
        {
          num: '08',
          title: 'Scheduled Executive KPI Briefings',
          desc: 'Automated delivery of clean PDF summaries, Slack/Teams digests, and scheduled email snapshots for decision-makers.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>'
        },
        {
          num: '09',
          title: 'Embedded Analytics for SaaS & Client Portals',
          desc: 'Clean customer-facing charts integrated inside your web application with role-scoped tenant data isolation.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>'
        },
        {
          num: '10',
          title: 'Data Access Hygiene & Retention Controls',
          desc: 'Role-based table permissions, encrypted sensitive fields, structured data retention rules, and change logging.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
        }
      ],
      technologies: [
        { name: 'Python', category: 'Data Core', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2c4 0 4 2 4 4v2h-4v1h6c2 0 4 2 4 4s-2 4-4 4h-2v-2h-4v-1h4V8H6C4 8 2 6 2 4s2-2 4-2h6z"/></svg>' },
        { name: 'SQL & dbt', category: 'Transformation', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="18" x="3" y="3" rx="3"/><path d="M7 10h10M7 14h6"/></svg>' },
        { name: 'PostgreSQL', category: 'Relational DB', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>' },
        { name: 'Snowflake', category: 'Warehouse', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' },
        { name: 'Google BigQuery', category: 'Analytics Cloud', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polygon points="12 12 2 17 12 22 22 17 12 12"/></svg>' },
        { name: 'ClickHouse', category: 'Analytics DB', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="6" y1="20" x2="6" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="18" y1="20" x2="18" y2="14"/></svg>' },
        { name: 'Apache Airflow', category: 'Orchestration', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 19 8 19 16 12 22 5 16 5 8 12 2"/></svg>' },
        { name: 'Redis', category: 'In-Memory Cache', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'Apache Kafka', category: 'Event Bus', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/></svg>' },
        { name: 'Next.js & D3', category: 'Visual UI', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M9 16.5V7.5l7 9V7.5"/></svg>' },
        { name: 'PowerBI / Metabase', category: 'BI Platform', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>' },
        { name: 'Docker', category: 'Deployment', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="4" height="3" x="4" y="9"/><rect width="4" height="3" x="10" y="9"/><path d="M2 13h20c0 4-4 7-10 7S2 17 2 13z"/></svg>' }
      ],
      capabilities: [
        {
          title: 'Fast Query Indexing & Summary Tables',
          desc: 'Warehouse partitioning, clean indexing, and pre-aggregated summary tables so analytical dashboards load smoothly.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>'
        },
        {
          title: 'Idempotent ETL Validation & Retries',
          desc: 'Repeatable ingestion pipelines with automated error queues and rollback controls so sync failures do not corrupt reporting tables.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
        },
        {
          title: 'Continuous Sync & Event Ingestion',
          desc: 'Scheduled and event-driven processors syncing orders, customer updates, and operational logs into reporting tables reliably.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
        },
        {
          title: 'Role-Based Row & Column Access Rules',
          desc: 'Structured permissions ensuring sensitive financial metrics and PII fields stay restricted by team role.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
        },
        {
          title: 'Automated KPI Threshold Alerts',
          desc: 'Scheduled checks that flag unexpected drops in revenue, payment failures, or operational bottlenecks early.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'
        },
        {
          title: 'Clean Dashboard UX & Visual Clarity',
          desc: 'Minimalist dark dashboards designed with responsive charts, clear date filters, and zero visual clutter.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>'
        }
      ],
      whyChooseUs: [
        {
          title: '100% Full IP & Warehouse Ownership',
          desc: 'You own every SQL query, pipeline script, database schema, and dashboard repository with zero vendor lock-in.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Consistent Single Source of Truth',
          desc: 'We align conflicting metrics across sales, finance, and marketing using clear, tested transformation models.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: '30-Day Post-Launch Support Window',
          desc: 'Includes 30 days of scoped handover support covering pipeline schedules, schema adjustments, and dashboard tuning.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Direct Senior Data Engineers',
          desc: 'Collaborate directly with engineers building your schemas and ETL code without layers of account managers.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Clear Milestone Progress Walkthroughs',
          desc: 'Loom screen recordings demonstrating data reconciliation checks, pipeline runs, and dashboard views at each milestone.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Transparent Milestone Pricing',
          desc: 'Scope-defined, milestone-based engagements with no hidden billable hours or unexpected surprises.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        }
      ],
      processSteps: [
        {
          step: '01',
          title: 'Data Audit & Schema Discovery',
          duration: 'Phase 1',
          desc: 'Reviewing existing databases, APIs, CRM tools, and defining your core business KPI requirements.'
        },
        {
          step: '02',
          title: 'Warehouse Architecture Blueprint',
          duration: 'Phase 2',
          desc: 'Designing clean data models, pipeline schedules, transformation rules, and access permissions.'
        },
        {
          step: '03',
          title: 'Automated Ingestion Pipeline Build',
          duration: 'Phase 3',
          desc: 'Building custom ETL connectors, Airflow/dbt workflows, deduplication routines, and schema migrations.'
        },
        {
          step: '04',
          title: 'Interactive Dashboard & Chart UI Engineering',
          duration: 'Phase 4',
          desc: 'Building clean dashboards with responsive filters, drill-downs, CSV/PDF exports, and scheduled alerts.'
        },
        {
          step: '05',
          title: 'Data Reconciliation & QA Testing',
          duration: 'Phase 5',
          desc: 'Cross-checking dashboard numbers against raw source records and testing query speed on realistic dataset sizes.'
        },
        {
          step: '06',
          title: 'Production Deployment & Team Onboarding',
          duration: 'Phase 6',
          desc: 'Deploying to your cloud warehouse, validating scheduled sync jobs, and walking your team through the reports.'
        },
        {
          step: '07',
          title: 'Full IP Transfer & 30-Day Support Window',
          duration: 'Phase 7',
          desc: 'Transferring all query repositories, credentials, runbooks, and 30 days of scoped handover support.'
        }
      ],
      industries: [
        { title: 'FinTech & Digital Payments', desc: 'Transaction volume tracking, anomaly flags, payout reconciliation, and revenue reporting.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/></svg>' },
        { title: 'E-Commerce & Omnichannel Retail', desc: 'Multi-channel sales summaries, inventory turnover metrics, return rates, and customer LTV views.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14z"/></svg>' },
        { title: 'B2B SaaS & Digital Platforms', desc: 'MRR/ARR growth tracking, cohort churn tables, feature usage reports, and net retention metrics.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { title: 'Logistics & Supply Chain', desc: 'Fleet transit reporting, warehouse fulfillment bottlenecks, route cost tracking, and carrier logs.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="13" x="1" y="6" rx="2"/></svg>' },
        { title: 'Healthcare & Clinical Portals', desc: 'Patient census summaries, clinic capacity utilization, wait-time tracking, and structured reporting.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3z"/></svg>' },
        { title: 'Manufacturing & Industrial IoT', desc: 'Production output monitoring, machine downtime logs, defect rate tracking, and supply forecasting.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { title: 'Real Estate & Property Portfolios', desc: 'Occupancy rate dashboards, rent collection tracking, maintenance expense breakdowns, and ROI summaries.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5z"/></svg>' },
        { title: 'Professional Services & Consulting', desc: 'Billable utilization metrics, project margin reports, resource allocation, and cash collection tracking.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' }
      ],
      faqs: [
        { q: 'How do you verify warehouse reporting consistency?', a: 'We run reconciliation checks comparing aggregated warehouse metrics against raw source tables so mismatches between systems are spotted and fixed early.' },
        { q: 'Can we integrate data from multiple different platforms (e.g. Stripe, Shopify, ERP)?', a: 'Yes. We build unified ETL pipelines that pull from REST APIs, SQL databases, and webhooks into one organized warehouse schema.' },
        { q: 'Do we own the data warehouse and dashboard source code?', a: 'Yes, 100%. All SQL queries, dbt models, Airflow pipelines, and frontend dashboard repositories belong completely to your company.' },
        { q: 'How is project pricing and development structured?', a: 'We work on transparent, milestone-based sprints tied to clear deliverables (e.g. Data Audit, Pipeline Setup, Dashboard Build) agreed upon before starting.' },
        { q: 'Can the dashboards be embedded directly inside our existing web application?', a: 'Yes. We can build standalone executive portals or embed authenticated, role-scoped analytics views directly inside your SaaS or internal portal.' },
        { q: 'What post-launch support is included after deployment?', a: 'Projects include a 30-day scoped handover window covering pipeline health, schema tweaks, and query adjustments.' }
      ]
    },

    'ai-automation': {
      id: 'ai-automation',
      divisionNumber: '02',
      badge: 'DIVISION 02 • AI & AUTOMATION',
      title: 'AI & Intelligent Automation',
      subtitle: 'Practical AI copilots, private RAG document search, and automated business workflows built to reduce repetitive manual work.',
      overview: 'Our AI & Intelligent Automation division builds custom AI assistants, structured document extraction pipelines, and automated multi-step workflows integrated with your business tools. We connect language models securely with your company knowledge base so teams save time on repetitive tasks without unreliable hype.',
      metrics: [
        { label: 'Delivery Model', value: 'Milestone-Based' },
        { label: 'Architecture', value: 'Private RAG Setup' },
        { label: 'Output Control', value: 'Schema-Validated' },
        { label: 'Support Window', value: '30 Days' }
      ],
      whatsIncluded: [
        { num: '01', title: 'Custom AI Copilots & Task Assistants', desc: 'Guided AI assistants built around your internal SOPs, approvals, and external business tool APIs.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { num: '02', title: 'Private RAG & Internal Knowledge Bots', desc: 'Semantic search over your internal documents, PDFs, manuals, and databases with clear source citations.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/></svg>' },
        { num: '03', title: 'Document, PDF & Invoice Parsing', desc: 'Automated document OCR, structured field extraction, and validation-checked accounting or CRM sync.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/></svg>' },
        { num: '04', title: 'WhatsApp, Telegram & Web Chat Assistants', desc: 'Automated customer service assistants that answer common FAQs, qualify leads, and route bookings cleanly.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' },
        { num: '05', title: 'Automated Lead Enrichment & CRM Sync', desc: 'Organizing incoming website inquiries, categorizing buyer intent, and syncing updates cleanly into HubSpot or Salesforce.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/></svg>' },
        { num: '06', title: 'Streaming Conversational Web Interfaces', desc: 'Server-Sent Events (SSE) and WebSocket streaming chat UIs built for responsive answers and clean formatting.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>' },
        { num: '07', title: 'System Prompt Design & Output Validation', desc: 'Structured system prompts, prompt-injection guardrails, and Zod JSON schema checks for consistent outputs.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { num: '08', title: 'Multi-Tool Webhooks & Workflow Sync', desc: 'Connecting AI workflows directly to Gmail, Slack, Stripe, Google Sheets, internal databases, and REST APIs.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/></svg>' },
        { num: '09', title: 'Voice Transcription & Guided Voice Flows', desc: 'Speech-to-text transcription (Whisper) and text-to-speech voice workflows integrated into support or intake apps.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/></svg>' },
        { num: '10', title: 'Token Logging, Fallbacks & Usage Limits', desc: 'Token usage tracking, rate-limit protection, backup model routing, and practical content safety filtering.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/></svg>' }
      ],
      technologies: [
        { name: 'Python', category: 'AI Core', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2c4 0 4 2 4 4v2h-4v1h6c2 0 4 2 4 4s-2 4-4 4h-2v-2h-4v-1h4V8H6C4 8 2 6 2 4s2-2 4-2h6z"/></svg>' },
        { name: 'LangChain', category: 'Agent Framework', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><line x1="6" x2="18" y1="9" y2="15"/></svg>' },
        { name: 'OpenAI / Claude', category: 'Foundation LLM', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' },
        { name: 'Pinecone / PgVector', category: 'Vector DB', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>' },
        { name: 'FastAPI', category: 'API Backend', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>' },
        { name: 'Next.js 15', category: 'Chat UI', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M9 16.5V7.5l7 9V7.5"/></svg>' },
        { name: 'Redis', category: 'Memory Cache', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'Docker', category: 'Deployment', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="4" height="3" x="4" y="9"/><rect width="4" height="3" x="10" y="9"/><path d="M2 13h20c0 4-4 7-10 7S2 17 2 13z"/></svg>' },
        { name: 'TypeScript', category: 'Validation', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="18" x="3" y="3" rx="3"/></svg>' },
        { name: 'Celery', category: 'Async Tasks', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'PostgreSQL', category: 'Relational Store', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/></svg>' },
        { name: 'WebSockets', category: 'Streaming', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/></svg>' }
      ],
      capabilities: [
        { title: 'Private API Routing & Data Hygiene', desc: 'Using enterprise API settings configured so your internal documents are kept separate from public training datasets.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { title: 'Hybrid RAG (Vector + Keyword Search)', desc: 'Combining vector similarity with keyword matching and rank fusion for more reliable document citations.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/></svg>' },
        { title: 'Runtime Schema Guardrails (Zod)', desc: 'Runtime JSON Schema validation and automated format checks keeping structured AI responses predictable.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>' },
        { title: 'Sliding-Window Conversational Memory', desc: 'Rolling conversation compaction that keeps active context focused without overflowing token budgets.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' },
        { title: 'Controlled SSE Response Streaming', desc: 'Server-Sent Events streaming with clean error handling and cancelable requests in the browser UI.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>' },
        { title: 'Scoped Tool-Call Permissions', desc: 'Human-in-the-loop confirmations and explicit permission boundaries around sensitive CRM or database actions.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/></svg>' }
      ],
      whyChooseUs: [
        { title: '100% IP & Custom Code Ownership', desc: 'All prompt pipelines, workflow code, and vector setups belong directly to your organization.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Privacy-First API Configuration', desc: 'Configured with private vector stores, scoped API keys, and clear data retention controls.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: '30-Day Post-Launch Support Window', desc: 'Includes 30 days of scoped handover support covering prompt adjustments, webhook checks, and workflow tuning.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Cost-Aware Token & Model Routing', desc: 'Designed with response caching and right-sized model selection to keep your ongoing LLM API usage economical.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Clear Milestone Progress Walkthroughs', desc: 'Loom walkthroughs demonstrating live prompt tests, RAG retrieval quality, and integration progress.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Fixed Milestone Pricing', desc: 'Clear deliverables and milestone fees so you can deploy practical AI workflows without open-ended hourly billing.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' }
      ],
      processSteps: [
        { step: '01', title: 'Workflow Review & Feasibility Audit', duration: 'Phase 1', desc: 'Reviewing your internal workflows, document formats, and identifying practical automation opportunities.' },
        { step: '02', title: 'Architecture & Model Selection', duration: 'Phase 2', desc: 'Selecting suitable foundation models, vector store schemas, RAG retrieval logic, and safety boundaries.' },
        { step: '03', title: 'Prompt Engineering & Sample Testing', duration: 'Phase 3', desc: 'Designing structured prompts, output schemas, and evaluating responses on your real sample documents.' },
        { step: '04', title: 'Tool Connectors & Interface Integration', duration: 'Phase 4', desc: 'Integrating CRM webhooks, databases, chat channels, and streaming frontend interfaces cleanly.' },
        { step: '05', title: 'Guardrail Checks & Edge-Case Review', duration: 'Phase 5', desc: 'Testing edge cases, prompt-injection boundaries, fallback paths, and citation formatting before launch.' },
        { step: '06', title: 'Production Rollout & Usage Monitoring', duration: 'Phase 6', desc: 'Deploying services with token logging, error fallbacks, and clean usage notifications.' },
        { step: '07', title: 'Handover & 30-Day Support Window', duration: 'Phase 7', desc: 'Transferring code and prompt repositories along with team documentation and 30 days of handover support.' }
      ],
      industries: [
        { title: 'Customer Support & Helpdesks', desc: 'Answering routine support FAQs clearly using verified help-center citations and escalation paths.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14z"/></svg>' },
        { title: 'Legal & Compliance Teams', desc: 'Contract clause extraction, summary drafting, NDA review checklists, and document search.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { title: 'Real Estate & Brokerages', desc: 'Automated WhatsApp lead qualification, listing search matching, and viewing scheduling workflows.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5z"/></svg>' },
        { title: 'Finance & Accounting Teams', desc: 'Invoice field parsing, receipt OCR, structured export generation, and human-reviewed summaries.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/></svg>' },
        { title: 'Healthcare & Clinical Admin', desc: 'Intake form structuring, internal document sorting, and automated appointment confirmation flows.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3z"/></svg>' },
        { title: 'E-Commerce & Retail Brands', desc: 'Guided product finder assistants, FAQ helpers, and structured customer feedback summaries.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14z"/></svg>' },
        { title: 'Sales & Business Development', desc: 'Inbound lead summaries, CRM field updates, and draft follow-up workflows reviewed by reps.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/></svg>' },
        { title: 'Logistics & Dispatch Centers', desc: 'Dispatch status updates, document parsing for bills of lading, and structured alert notifications.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="13" x="1" y="6" rx="2"/></svg>' }
      ],
      faqs: [
        { q: 'Will our proprietary company data be used to train public AI models?', a: 'No. We configure commercial enterprise API tiers and private vector storage so your documents remain separated from public training datasets.' },
        { q: 'How do you reduce AI hallucinations in answers?', a: 'We use Retrieval-Augmented Generation (RAG) with source citations, tight system instructions, schema validation, and clear fallback responses when data is missing.' },
        { q: 'Can the AI workflow trigger actions in our CRM or database?', a: 'Yes. Through structured function calls and webhooks, workflows can create CRM entries or send notifications with confirmation safeguards where needed.' },
        { q: 'How is the AI workflow project structured?', a: 'We work in milestone phases (Review, Design, Prompt Testing, Integration, Rollout) with clear review checkpoints before moving to the next phase.' },
        { q: 'What recurring costs are involved after deployment?', a: 'You pay your own direct LLM API usage (OpenAI/Anthropic tokens) and hosting costs. We design prompts and caching to keep token spend sensible.' },
        { q: 'What support is included after launch?', a: 'Every build includes a 30-day scoped handover window covering prompt refinements and workflow checks, with optional ongoing retainers if needed.' }
      ]
    },

    'software-web': {
      id: 'software-web',
      divisionNumber: '03',
      badge: 'DIVISION 03 • ENTERPRISE ENGINEERING',
      title: 'Software & Custom Web Development',
      subtitle: 'We engineer high-performance web applications, enterprise portals, ERP systems, CRM solutions, and modern digital platforms tailored to your exact business operations.',
      overview: 'Our software engineering division builds production-grade web applications, corporate portals, and custom business platforms with low-latency performance, clean modular architecture, hardened security, and scalable cloud infrastructure.',
      metrics: [
        { label: 'Delivery Model', value: 'Milestone-Based' },
        { label: 'Code Ownership', value: 'Full IP Transfer' },
        { label: 'Performance', value: 'Fast Web Vitals' },
        { label: 'Support Window', value: '30 Days' }
      ],
      whatsIncluded: [
        {
          num: '01',
          title: 'Custom Web Applications & Client Portals',
          desc: 'Bespoke full-stack web platforms tailored to complex workflows, high-traffic operations, and fast, dependable interfaces.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>'
        },
        {
          num: '02',
          title: 'Enterprise ERP & Resource Planning',
          desc: 'Centralized institutional management software with departmental modules, inventory tracking, role-based workflows, and reporting.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
        },
        {
          num: '03',
          title: 'Custom CRM & Automated Sales Pipelines',
          desc: 'Complete lead capture systems, customer interaction history, automated sales follow-up pipelines, and deal forecasting.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
        },
        {
          num: '04',
          title: 'Headless E-Commerce Storefronts',
          desc: 'Fast storefronts with responsive catalog search, streamlined checkouts, multi-currency support, and inventory sync across warehouses.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'
        },
        {
          num: '05',
          title: 'Cross-Platform Mobile Apps (iOS & Android)',
          desc: 'Native-performing mobile applications built with React Native and Flutter, featuring offline sync, push alerts, and biometrics.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>'
        },
        {
          num: '06',
          title: 'Billing, Invoicing & Automated Payments',
          desc: 'Multi-currency Stripe, Razorpay, and PayPal gateways, automated recurring invoices, tax calculations, and payment receipts.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>'
        },
        {
          num: '07',
          title: 'Role-Based Access Control (RBAC) & SSO',
          desc: 'Granular permissions, OAuth2 / SAML Single Sign-On, multi-tenant security isolation, and enterprise audit logging.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
        },
        {
          num: '08',
          title: 'Interactive Dashboards & Live Analytics',
          desc: 'High-speed business data visualizations, custom KPI metrics, real-time activity feeds, and exportable PDF/Excel reports.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>'
        },
        {
          num: '09',
          title: 'Custom REST & GraphQL API Integration',
          desc: 'Secure, high-throughput backend APIs connecting your web application to third-party services, ERPs, and external platforms.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" x2="6" y1="9" y2="21"/></svg>'
        },
        {
          num: '10',
          title: 'Website Maintenance & Cloud Support',
          desc: 'Routine security patches, database optimizations, server health monitoring, automated daily backups, and ongoing maintenance.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
        }
      ],
      technologies: [
        { name: 'React 19', category: 'Frontend', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>' },
        { name: 'Next.js 15', category: 'Full-Stack', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M9 16.5V7.5l7 9V7.5"/></svg>' },
        { name: 'TypeScript', category: 'Language', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="18" x="3" y="3" rx="3"/></svg>' },
        { name: 'Node.js', category: 'Runtime', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 2 9 5v10l-9 5-9-5V7z"/></svg>' },
        { name: 'Tailwind CSS', category: 'Styling', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 12c.5-2.5 2.5-4 5.5-4 4 0 5 3 7.5 3 2 0 3-1 3.5-2.5z"/></svg>' },
        { name: 'PostgreSQL', category: 'Database', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>' },
        { name: 'Redis', category: 'Caching', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'Docker', category: 'DevOps', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="4" height="3" x="4" y="9"/><rect width="4" height="3" x="10" y="9"/><path d="M2 13h20c0 4-4 7-10 7S2 17 2 13z"/></svg>' },
        { name: 'AWS Cloud', category: 'Infrastructure', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { name: 'GraphQL', category: 'API Protocol', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/></svg>' },
        { name: 'Python', category: 'Backend/AI', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2c4 0 4 2 4 4v2h-4v1h6c2 0 4 2 4 4s-2 4-4 4h-2v-2h-4v-1h4V8H6C4 8 2 6 2 4s2-2 4-2h6z"/></svg>' },
        { name: 'Prisma ORM', category: 'Data Modeling', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="4 20 12 4 20 20 4 20"/></svg>' }
      ],
      capabilities: [
        {
          title: 'Low-Latency Edge Performance & Core Web Vitals',
          desc: 'Bundle tree-shaking, Server-Side Rendering (SSR), and global CDN distribution engineered for fast page loads and Core Web Vitals.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>'
        },
        {
          title: 'Clean, Modular Software Architecture',
          desc: 'Strictly typed TypeScript codebases with clean component boundaries built for long-term maintainability.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
        },
        {
          title: 'Zero-Trust Application Security (OWASP Top 10)',
          desc: 'Parameterized queries, CSRF/XSS protection, strict Content Security Policies (CSP), and secure HttpOnly cookie session management.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
        },
        {
          title: 'Scalable Containerized Backends',
          desc: 'Containerized Docker services structured to handle growing concurrent user traffic smoothly without bottlenecks.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>'
        },
        {
          title: 'Real-Time Data Sync & WebSockets',
          desc: 'Instant bi-directional communication for live notifications, collaborative edits, order tracking, and live chat engines.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
        },
        {
          title: 'Clean, Responsive Interface Engineering',
          desc: 'Precision minimalist design, responsive mobile layouts, tactile micro-interactions, and pristine typography.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
        }
      ],
      whyChooseUs: [
        {
          title: 'Full IP & Source Code Ownership',
          desc: 'All source code, database architectures, repositories, and design assets are transferred entirely to your organization upon final sign-off. Zero vendor lock-in.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Direct Senior Systems Engineers',
          desc: 'You collaborate directly with senior full-stack architects who write production code daily. No junior intermediaries or outsourced account managers.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: '30-Day Post-Launch Support Window',
          desc: 'Every project includes 30 days of scoped handover support covering bug fixes, edge-case adjustments, and deployment stability.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Performance & Core Web Vitals Focus',
          desc: 'Engineered from line one for clean search engine indexability, fast mobile render speeds, and clear user conversion flows.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Clear Milestone Progress Walkthroughs',
          desc: 'Receive Loom video demos and Git commit summaries at each milestone, giving full visibility into engineering progress.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Transparent Milestone Pricing',
          desc: 'Fixed-scope, milestone-based contracts with clearly defined acceptance criteria. No hidden billable hours or unexpected scope creep.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        }
      ],
      processSteps: [
        {
          step: '01',
          title: 'Discovery & Strategic Scoping',
          duration: 'Phase 1',
          desc: 'Technical requirements intake, stakeholder alignment, user flow mapping, and architectural scoping.'
        },
        {
          step: '02',
          title: 'Architecture Blueprint & Database Design',
          duration: 'Phase 2',
          desc: 'Relational database schema modeling, API contract definitions, cloud infrastructure topology, and security plan.'
        },
        {
          step: '03',
          title: 'High-Fidelity UI/UX & Design System',
          duration: 'Phase 3',
          desc: 'Interactive Figma design systems, component wireframes, responsive mobile layouts, and design sign-off.'
        },
        {
          step: '04',
          title: 'Agile Full-Stack Engineering',
          duration: 'Phase 4',
          desc: 'Sprint implementation of frontend views, backend APIs, database migrations, and structured Git commits.'
        },
        {
          step: '05',
          title: 'QA, Security & Performance Audit',
          duration: 'Phase 5',
          desc: 'Automated end-to-end testing, OWASP security checks, cross-browser validation, and speed tuning.'
        },
        {
          step: '06',
          title: 'Automated CI/CD & Production Launch',
          duration: 'Phase 6',
          desc: 'Production cloud setup, automated CI/CD workflow configuration, SSL verification, and domain mapping.'
        },
        {
          step: '07',
          title: 'Handover, Full IP Transfer & 30-Day Support',
          duration: 'Phase 7',
          desc: 'Repository transfer, admin walkthrough session, clear documentation, and 30 days of scoped handover support.'
        }
      ],
      industries: [
        { title: 'FinTech & Banking', desc: 'Secure payment portals, automated invoice workflows, ledger synchronizations, and compliance audit logging.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/></svg>' },
        { title: 'HealthTech & MedTech', desc: 'Encryption-ready patient portals, doctor appointment scheduling, telemedicine video engines, and medical record sync.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3z"/></svg>' },
        { title: 'E-Commerce & Omnichannel', desc: 'High-volume storefronts, multi-warehouse inventory management, 1-click checkout, and shipping carrier integrations.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14z"/></svg>' },
        { title: 'B2B SaaS & Tech Startups', desc: 'Multi-tenant cloud applications, automated recurring billing, organization workspaces, and developer API portals.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { title: 'Logistics & Supply Chain', desc: 'Real-time fleet tracking, automated warehouse dispatch dashboards, driver apps, and freight invoice management.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="13" x="1" y="6" rx="2"/></svg>' },
        { title: 'Real Estate & PropTech', desc: 'Interactive property catalogs, map-based search filters, virtual tour embeds, and CRM lead capture.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5z"/></svg>' },
        { title: 'Education & EdTech', desc: 'Scalable learning management systems (LMS), student portals, quiz engines, video streaming, and verifiable certificates.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/></svg>' },
        { title: 'Professional Services & Legal', desc: 'Encrypted document vaults, e-signature integrations, client collaboration portals, and automated retainer billing.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' }
      ],
      faqs: [
        { q: 'How is the development timeline determined for custom web software?', a: 'Timelines are determined based on the specific architectural scope and features agreed upon during Discovery. We structure delivery into milestone sprints with concrete review deliverables.' },
        { q: 'Do we receive full ownership of the source code and intellectual property?', a: 'Yes. Upon final sign-off and milestone completion, all custom-authored source code, database schemas, design systems, and repositories are transferred to your company with zero vendor lock-in.' },
        { q: 'What modern technologies and frameworks do you use?', a: 'We engineer using modern, enterprise-proven stacks including React 19, Next.js 15, TypeScript, Node.js, Python, PostgreSQL, Redis, and Tailwind CSS, hosted on AWS, Cloudflare, or Vercel with clean modular architecture.' },
        { q: 'How is payment and project contracting structured?', a: 'We work on transparent, milestone-based terms tied to completed sprint deliverables. Formal contracts, NDAs, and international invoices are provided for every project.' },
        { q: 'Can you integrate with our existing database, ERP, or legacy backend?', a: 'Yes. Our engineering team reviews and integrates with existing SQL/NoSQL databases, ERPs (SAP, Odoo, custom), internal APIs, and third-party services carefully through staging first.' },
        { q: 'What post-launch support and maintenance is provided?', a: 'Every project includes a 30-day scoped handover window covering bug fixes and setup adjustments, plus optional ongoing maintenance packages for continuous updates and server care.' }
      ]
    },

    'cloud-devops': {
      id: 'cloud-devops',
      divisionNumber: '04',
      badge: 'DIVISION 04 • SCALABLE CLOUD & DEVOPS',
      title: 'Cloud & DevOps Engineering',
      subtitle: 'Scalable cloud setup, automated CI/CD pipelines, container orchestration, and dependable server reliability built for real-world production.',
      overview: 'Our Cloud & DevOps division delivers scalable cloud setup, automated CI/CD workflows, and server reliability tailored to your software systems. We replace error-prone manual deployments with repeatable pipelines, keep hosting spend practical, and configure clean health monitoring and automated backups.',
      metrics: [
        { label: 'Delivery Model', value: 'Milestone-Based' },
        { label: 'Architecture', value: 'Scalable Cloud Setup' },
        { label: 'Release Flow', value: 'Automated CI/CD' },
        { label: 'Core Standard', value: 'Server Reliability' }
      ],
      whatsIncluded: [
        { num: '01', title: 'Scalable Cloud Setup (AWS, GCP, Azure)', desc: 'Clean VPC networking, multi-zone setups, auto-scaling server groups, and properly isolated cloud environments.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { num: '02', title: 'Automated CI/CD Pipelines (GitHub Actions & GitLab)', desc: 'Automated test checks, Docker image builds, and smooth rolling deployments on every release.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' },
        { num: '03', title: 'Containerization & Orchestration (Docker & Kubernetes)', desc: 'Packaging applications cleanly into Docker containers managed via Kubernetes, AWS ECS, or compose stacks.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="4" height="3" x="4" y="9"/><rect width="4" height="3" x="10" y="9"/><path d="M2 13h20c0 4-4 7-10 7S2 17 2 13z"/></svg>' },
        { num: '04', title: 'Infrastructure as Code (IaC via Terraform)', desc: 'Reproducible, version-controlled server and network definitions allowing consistent staging and production setups.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { num: '05', title: 'Database Replication, Pooling & Stability', desc: 'Managed PostgreSQL/MySQL setups with read replicas, health checks, PgBouncer pooling, and clean failover paths.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>' },
        { num: '06', title: 'Cloud Cost Audit & Resource Rightsizing', desc: 'Reviewing oversized servers, unused storage volumes, and idle resources so hosting stays aligned with real usage.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>' },
        { num: '07', title: 'Caching & Edge CDN Setup (Cloudflare & Redis)', desc: 'Edge caching, HTTPS/TLS certificates, asset optimization, and fast Redis caching for responsive web loads.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>' },
        { num: '08', title: 'Server Health Monitoring, Logs & Alerts', desc: 'Configuring Grafana, Prometheus, Datadog, or Sentry dashboards with automated Slack and email server health alerts.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>' },
        { num: '09', title: 'Automated Daily Backups & Recovery Docs', desc: 'Scheduled encrypted backups, snapshot verification, and clear step-by-step restoration playbooks.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' },
        { num: '10', title: 'IAM Access Hygiene & Secrets Management', desc: 'Least-privilege cloud IAM permissions, environment secrets vaults, private subnets, and clean firewall controls.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' }
      ],
      technologies: [
        { name: 'AWS Cloud', category: 'Cloud Host', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { name: 'Google Cloud (GCP)', category: 'Cloud Host', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/></svg>' },
        { name: 'Docker', category: 'Containers', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="4" height="3" x="4" y="9"/><rect width="4" height="3" x="10" y="9"/><path d="M2 13h20c0 4-4 7-10 7S2 17 2 13z"/></svg>' },
        { name: 'Kubernetes', category: 'Orchestration', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/></svg>' },
        { name: 'Terraform', category: 'IaC Engine', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'GitHub Actions', category: 'CI/CD Pipeline', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' },
        { name: 'Linux / Debian', category: 'Server OS', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/></svg>' },
        { name: 'Nginx', category: 'Reverse Proxy', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'Cloudflare', category: 'Edge CDN & WAF', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { name: 'Prometheus / Grafana', category: 'Monitoring', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3v18h18"/></svg>' },
        { name: 'Redis', category: 'Caching', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'PostgreSQL', category: 'Database Cluster', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/></svg>' }
      ],
      capabilities: [
        { title: 'Elastic Horizontal Cloud Scaling', desc: 'Auto-scaling compute rules that add capacity when traffic rises and scale down smoothly during quieter periods.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { title: 'Reliable Staged CI/CD Rollouts', desc: 'Automated test and health checks ensuring new containers pass verification before serving live traffic.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' },
        { title: 'Multi-Zone Server Reliability', desc: 'Redundant compute instances, load balancers, and database replicas configured to keep applications dependable.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { title: 'Reproducible Infrastructure via Terraform', desc: 'Servers, networks, DNS records, and firewall rules maintained cleanly in code, preventing configuration drift.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { title: 'Clear Server Telemetry & Health Alerts', desc: 'CPU, memory, disk usage, and HTTP 5xx tracking wired to Slack or email so issues are spotted early.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>' },
        { title: 'Clean Secrets & Environment Management', desc: 'Database credentials, private keys, and API tokens stored securely in environment managers rather than hardcoded in repos.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/></svg>' }
      ],
      whyChooseUs: [
        { title: 'Full Infrastructure & Script Ownership', desc: 'All Terraform configs, Dockerfiles, and CI/CD pipelines stay directly in your company cloud account and Git repositories.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Built for Everyday Server Reliability', desc: 'Configured with health checks, automatic container restarts, and scheduled backups for predictable stability.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: '30-Day Post-Launch Support Window', desc: 'Includes 30 days of scoped handover support covering CI/CD pipeline tweaks, monitoring tuning, and deployment guidance.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Practical Cost-Conscious Sizing', desc: 'We size instances and cloud storage sensibly from day one and clean up idle services to avoid unnecessary monthly bills.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Clear Milestone Progress Walkthroughs', desc: 'Screen walkthroughs and structured updates demonstrating server setups, pipeline runs, and backup verification.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Fixed Milestone-Based Sprints', desc: 'Transparent deliverable scopes with clearly defined milestones and zero unexpected hourly bills.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' }
      ],
      processSteps: [
        { step: '01', title: 'Infrastructure & Hosting Review', duration: 'Phase 1', desc: 'Reviewing existing server architecture, security rules, unnecessary cloud spend, and scaling bottlenecks.' },
        { step: '02', title: 'Cloud Setup & IaC Blueprint', duration: 'Phase 2', desc: 'Designing VPC layout, container workflow, database backup plan, and clean Terraform configuration.' },
        { step: '03', title: 'Dockerization & Staging Environment Build', duration: 'Phase 3', desc: 'Standardizing Docker builds and setting up an isolated staging environment that mirrors production.' },
        { step: '04', title: 'Automated CI/CD Pipeline Implementation', duration: 'Phase 4', desc: 'Building GitHub Actions or GitLab CI workflows for automated tests, container builds, and deploys.' },
        { step: '05', title: 'Reliability & Backup Verification', duration: 'Phase 5', desc: 'Testing container restarts, scaling rules, and database restore steps before transitioning live traffic.' },
        { step: '06', title: 'Production Cutover & Health Monitoring', duration: 'Phase 6', desc: 'Completing DNS transition, enabling server health dashboards and alert notifications, and verifying live metrics.' },
        { step: '07', title: 'Handover, Runbooks & 30-Day Support (Scoped)', duration: 'Phase 7', desc: 'Delivering clear deployment runbooks, team walkthrough, full repository transfer, and 30-day handover support.' }
      ],
      industries: [
        { title: 'High-Scale B2B SaaS Platforms', desc: 'Scalable multi-tenant cloud environments, automated deployments, and dependable API hosting.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { title: 'FinTech & Financial Portals', desc: 'Private cloud networking, controlled access boundaries, and reliable encrypted database backups.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/></svg>' },
        { title: 'E-Commerce & Growing Stores', desc: 'Auto-scaling compute setups designed to handle seasonal promotions and growing customer traffic smoothly.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14z"/></svg>' },
        { title: 'HealthTech & Telemedicine Portals', desc: 'Encrypted cloud storage configurations, structured audit logging, and automated daily backups.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3z"/></svg>' },
        { title: 'Media Streaming & EdTech Video', desc: 'Cloudflare/CloudFront edge caching, smooth video segment delivery, and Redis concurrency caching.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>' },
        { title: 'Logistics & Tracking Systems', desc: 'Reliable backend server hosting and worker queues built for steady fleet updates and tracking feeds.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="13" x="1" y="6" rx="2"/></svg>' },
        { title: 'Enterprise Internal Tooling', desc: 'Private access gateways, controlled VPN/bastion access, and organized internal developer platforms.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { title: 'Mobile App API Backends', desc: 'Scalable API hosting for web and mobile apps with edge TLS termination and Redis caching.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="20" x="5" y="2" rx="2"/></svg>' }
      ],
      faqs: [
        { q: 'Will setting up modern cloud infrastructure or containers cause downtime?', a: 'We prepare a separate staging setup first and transition DNS carefully once checks look clean, keeping disruption to a minimum.' },
        { q: 'Can you help reduce unnecessary AWS or Google Cloud hosting costs?', a: 'Yes. We audit existing instances, database sizing, and unused storage volumes to clean up waste and keep your monthly cloud bill aligned with real usage.' },
        { q: 'Do you configure automated CI/CD deployment pipelines?', a: 'Yes. We build clean workflows via GitHub Actions or GitLab CI so pushing updates runs automated checks and deploys smoothly.' },
        { q: 'Do we own all the Terraform code and cloud accounts?', a: 'Yes. Everything is set up inside your organization’s own AWS or GCP cloud account, and all Terraform configs and Dockerfiles belong to you.' },
        { q: 'How is the cloud engineering engagement structured?', a: 'We work on clear, fixed milestone phases (Review, Cloud Blueprint, CI/CD Setup, Rollout, 30-Day Support) with no open-ended hourly billing.' },
        { q: 'What post-launch support is provided after setup?', a: 'We include 30 days of scoped handover support covering deployment adjustments, server monitoring tweaks, and backup verification.' }
      ]
    },

    'cybersecurity-defense': {
      id: 'cybersecurity-defense',
      divisionNumber: '05',
      badge: 'DIVISION 05 • ZERO-TRUST SECURITY',
      title: 'Cybersecurity & Digital Defense',
      subtitle: 'Harden your web applications, APIs, and cloud servers with Zero-Trust access controls, OWASP security audits, and edge firewall protection.',
      overview: 'Our Cybersecurity & Digital Defense division helps protect web apps, APIs, and server setups against common exploits, misconfigurations, and unauthorized access. We review source code, patch OWASP Top 10 vulnerabilities, configure Cloudflare WAF rules, and enforce clean Zero-Trust permissions.',
      metrics: [
        { label: 'Delivery Model', value: 'Milestone-Based' },
        { label: 'Security Scope', value: 'OWASP Top 10' },
        { label: 'Architecture', value: 'Zero-Trust Access' },
        { label: 'Support Window', value: '30 Days' }
      ],
      whatsIncluded: [
        { num: '01', title: 'Web Application & API Vulnerability Audits', desc: 'Source code inspection and targeted testing against common OWASP Top 10 security flaws.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { num: '02', title: 'Auth, RBAC & Logic Review', desc: 'Testing login flows, session handling, privilege boundaries, and API endpoints with actionable fix notes.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' },
        { num: '03', title: 'SQL Injection & XSS Code Hardening', desc: 'Enforcing parameterized database queries, safe HTML escaping, CSP headers, and input validation schemas.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>' },
        { num: '04', title: 'Cloud Server & Firewall Hardening', desc: 'Locking down AWS, GCP, and Linux servers by closing unused ports, tightening SSH keys, and firewall rules.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { num: '05', title: 'HTTPS/TLS 1.3 & Transport Security', desc: 'Configuring modern TLS 1.3 certificates, HSTS headers, secure cookies, and encrypted data transport.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' },
        { num: '06', title: 'Cloudflare WAF & API Rate Limiting', desc: 'Setting up Web Application Firewall (WAF) rules, bot filtering, and per-route request rate limiters.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { num: '07', title: 'Identity & Access Hygiene (IAM & MFA)', desc: 'Implementing multi-factor checks, token rotation, and least-privilege admin permissions across accounts.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/></svg>' },
        { num: '08', title: 'Secrets Cleanup & Environment Vaults', desc: 'Removing exposed keys from repositories and moving sensitive credentials into managed secrets vaults.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { num: '09', title: 'Compliance Technical Controls Prep', desc: 'Configuring audit logs, privacy deletion workflows, access policies, and technical checklists for compliance prep.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/></svg>' },
        { num: '10', title: 'Encrypted Backups & Restore Playbooks', desc: 'Scheduled database snapshots, off-site encrypted backup copies, and tested restoration steps.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/></svg>' }
      ],
      technologies: [
        { name: 'Cloudflare WAF', category: 'Edge Defense', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { name: 'Linux / Debian', category: 'OS Hardening', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/></svg>' },
        { name: 'OWASP ZAP', category: 'Scanner', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>' },
        { name: 'Burp Suite', category: 'Security Testing', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { name: 'AWS IAM / Security', category: 'Cloud Access', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { name: 'OpenSSL & TLS 1.3', category: 'Cryptography', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="11" x="3" y="11" rx="2"/></svg>' },
        { name: 'HashiCorp Vault', category: 'Secrets', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { name: 'Docker Security', category: 'Containers', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="4" height="3" x="4" y="9"/></svg>' },
        { name: 'Nginx Headers', category: 'Reverse Proxy', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/></svg>' },
        { name: 'PostgreSQL Security', category: 'Data Hygiene', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/></svg>' },
        { name: 'Fail2ban', category: 'Host Defense', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { name: 'Sentry', category: 'Error Monitoring', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/></svg>' }
      ],
      capabilities: [
        { title: 'Zero-Trust Access Boundaries', desc: 'Sensitive endpoints require authenticated, authorized, role-checked requests rather than implicit network trust.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { title: 'OWASP Top 10 Input & Auth Hardening', desc: 'Targeted defenses against SQL injection, Cross-Site Scripting (XSS), Broken Access Control, and SSRF.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>' },
        { title: 'Edge WAF & Traffic Rate Limiting', desc: 'Layer-7 firewall rules and per-IP rate limiters shielding login, signup, and public API routes from abuse.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>' },
        { title: 'Structured Security Audit Logging', desc: 'Append-only logs capturing admin actions, sign-in attempts, and role permission changes cleanly.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/></svg>' },
        { title: 'Encryption at Rest & TLS 1.3 in Transit', desc: 'Encrypted database storage configurations and modern TLS 1.3 security headers across web endpoints.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/></svg>' },
        { title: 'Scheduled Backup & Restore Verification', desc: 'Routine backup checks and documented restoration steps so application data can be recovered reliably.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/></svg>' }
      ],
      whyChooseUs: [
        { title: 'Actionable Developer Fix Reports', desc: 'Clear, prioritized findings lists with practical code-level fixes rather than noisy raw scanner dumps.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Non-Disruptive Audit Workflow', desc: 'Scans are scheduled carefully and security patches are validated in staging before going to production.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: '30-Day Post-Patch Support Window', desc: 'Includes 30 days of scoped handover support with follow-up checks on every issue patched by our team.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Proactive Risk Reduction', desc: 'Fixing weak auth checks, exposed secrets, and missing headers early is far simpler and safer than incident cleanup.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Clear Security Fix Walkthroughs', desc: 'Confidential Loom video debriefs explaining found issues clearly and showing how applied fixes work.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Fixed-Scope Milestone Pricing', desc: 'Transparent audit and remediation scopes with clear deliverables and zero surprise hourly fees.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' }
      ],
      processSteps: [
        { step: '01', title: 'Scope & Attack Surface Mapping', duration: 'Phase 1', desc: 'Defining review boundaries, listing subdomains, open ports, third-party integrations, and API endpoints.' },
        { step: '02', title: 'Automated Security & Dependency Scanning', duration: 'Phase 2', desc: 'Running static code checks, dependency audits, and OWASP security scans across application layers.' },
        { step: '03', title: 'Manual Auth & Access Review', duration: 'Phase 3', desc: 'Reviewing authentication flows, role permissions, injection risks, and sensitive API routes manually.' },
        { step: '04', title: 'Prioritized Findings & Fix Plan', duration: 'Phase 4', desc: 'Delivering a concise summary and developer checklist ranked clearly by real risk severity.' },
        { step: '05', title: 'Code Patching & Server Hardening', duration: 'Phase 5', desc: 'Applying code patches, CSP/security headers, WAF rules, and stricter IAM access controls.' },
        { step: '06', title: 'Follow-Up Verification Re-Checks', duration: 'Phase 6', desc: 'Re-testing patched endpoints and payloads in staging and production to confirm issues are mitigated cleanly.' },
        { step: '07', title: 'Handover Docs & 30-Day Support (Scoped)', duration: 'Phase 7', desc: 'Delivering final remediation summary, security hygiene checklist, and 30 days of scoped handover support.' }
      ],
      industries: [
        { title: 'FinTech & Payment Portals', desc: 'Checkout flow hardening, API permission checks, and OWASP security testing for financial web apps.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/></svg>' },
        { title: 'Healthcare & Clinic Portals', desc: 'Access control reviews, encrypted storage setups, and patient portal security hardening.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3z"/></svg>' },
        { title: 'B2B SaaS & Enterprise Platforms', desc: 'Multi-tenant organization isolation audits, SSO review, and technical security prep checklists.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { title: 'E-Commerce & Online Stores', desc: 'Session protection, admin panel hardening, checkout security headers, and anti-bot rate limiting.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14z"/></svg>' },
        { title: 'Legal & Document Portals', desc: 'Private client document portals, scoped download links, and encrypted access workflows.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { title: 'EdTech & Student Platforms', desc: 'Student data protection controls, exam portal anti-tamper checks, and Cloudflare bot protection.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/></svg>' },
        { title: 'Internal Operations Dashboards', desc: 'Private network access restrictions, admin MFA hardening, and audit logging setup.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>' },
        { title: 'Supply Chain & B2B Portals', desc: 'Partner portal authentication hardening, webhook signature verification, and backup checks.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="13" x="1" y="6" rx="2"/></svg>' }
      ],
      faqs: [
        { q: 'Will a security audit disrupt our live business operations?', a: 'No. We coordinate scan windows with your team and test code patches in a staging environment first to keep live disruption minimal.' },
        { q: 'How is the security review and hardening structured?', a: 'We work in clear milestone phases (Scope, Scanning, Manual Review, Findings Report, Patching, Re-Check) and flag critical risks promptly when found.' },
        { q: 'What deliverables do we receive after the security review?', a: 'You receive a clear summary report of findings, developer fix instructions, applied code/server patches, and verification notes for each resolved item.' },
        { q: 'Do you also fix the vulnerabilities you find?', a: 'Yes. Rather than just handing over an automated checklist, our engineers help implement the code fixes, security headers, and server firewall rules directly.' },
        { q: 'Can this work help prepare our technical stack for compliance reviews?', a: 'Yes. We configure technical foundations like access controls, TLS encryption, audit logging, and backup documentation commonly reviewed in SOC2 or GDPR assessments.' },
        { q: 'What post-patch support is included after completion?', a: 'Every engagement includes a 30-day scoped handover window covering follow-up checks on patched routes and guidance on configuration changes.' }
      ]
    }
  };

  // 5 Master Division Keys in Exact Desired Order
  const DIVISION_KEYS = [
    'data-analytics',
    'ai-automation',
    'software-web',
    'cloud-devops',
    'cybersecurity-defense'
  ];

  const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

  function initCleanSpecification() {
    const container = document.getElementById('service-detail-container');
    if (!container) return;

    const lockedDivision = container.getAttribute('data-division');
    if (lockedDivision && hasOwn(SERVICES_SPEC_DATA, lockedDivision)) {
      renderCleanService(lockedDivision, false);
      return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    let serviceId = urlParams.get('id') || 'data-analytics';

    // Backwards compatibility mappings for older links
    const legacyRedirects = {
      'saas-cloud': 'cloud-devops',
      'mobile-apps': 'software-web',
      'api-integration': 'software-web'
    };
    if (hasOwn(legacyRedirects, serviceId)) {
      serviceId = legacyRedirects[serviceId];
    }

    if (!hasOwn(SERVICES_SPEC_DATA, serviceId)) {
      serviceId = 'data-analytics';
    }

    renderCleanService(serviceId, false);

    window.addEventListener('popstate', () => {
      const params = new URLSearchParams(window.location.search);
      let navId = params.get('id') || 'data-analytics';
      if (hasOwn(legacyRedirects, navId)) navId = legacyRedirects[navId];
      if (!hasOwn(SERVICES_SPEC_DATA, navId)) navId = 'data-analytics';
      renderCleanService(navId, false);
    });
  }

  let carouselCleanup = null;
  let capabilitiesCleanup = null;
  let whySpotlightCleanup = null;

  const TECH_BRAND_LOGOS = {
    'Python': `<svg viewBox="0 0 100 100" fill="none"><g clip-path="url(#qh-py-clip)"><path fill="url(#qh-py-a)" d="M49.866 0c-4.08.02-7.973.367-11.4.974C28.368 2.757 26.537 6.49 26.537 13.376v9.092h23.856v3.03h-32.81c-6.934 0-13.005 4.168-14.904 12.098-2.191 9.086-2.288 14.758 0 24.246 1.695 7.063 5.745 12.095 12.68 12.095h8.203v-10.9c0-7.875 6.812-14.82 14.903-14.82h23.83c6.633 0 11.928-5.463 11.928-12.123V13.377c0-6.466-5.455-11.323-11.928-12.402-4.1-.682-8.352-.993-12.43-.974M36.964 7.314c2.464 0 4.477 2.046 4.477 4.562 0 2.505-2.013 4.53-4.477 4.53-2.473 0-4.476-2.025-4.476-4.53-.001-2.516 2.003-4.562 4.476-4.562"/><path fill="url(#qh-py-b)" d="M77.198 25.498v10.594c0 8.212-6.964 15.125-14.903 15.125h-23.83c-6.527 0-11.928 5.587-11.928 12.124V86.06c0 6.464 5.621 10.268 11.928 12.122 7.551 2.219 14.793 2.621 23.83 0 6.005-1.74 11.927-5.24 11.927-12.122v-9.094H50.394v-3.031h35.758c6.933 0 9.519-4.836 11.93-12.095 2.491-7.473 2.383-14.66 0-24.246-1.714-6.903-4.986-12.097-11.93-12.097zm-13.403 57.53c2.474 0 4.477 2.026 4.477 4.533 0 2.514-2.004 4.56-4.477 4.56-2.464 0-4.476-2.046-4.476-4.56 0-2.507 2.012-4.533 4.476-4.533"/></g><defs><linearGradient id="qh-py-a" x1="-1.392" x2="53.633" y1="2.844" y2="49.769" gradientUnits="userSpaceOnUse"><stop stop-color="#5a9fd4"/><stop offset="1" stop-color="#306998"/></linearGradient><linearGradient id="qh-py-b" x1="74.335" x2="54.603" y1="78.937" y2="51.265" gradientUnits="userSpaceOnUse"><stop stop-color="#ffd43b"/><stop offset="1" stop-color="#ffe873"/></linearGradient><clipPath id="qh-py-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`,
    'SQL & dbt': `<svg viewBox="0 0 24 24" fill="none"><path fill="#FF694B" d="M22.2 6.8 18.8 3.4l-4.5 4.5V1.5H9.7v6.4L5.2 3.4 1.8 6.8l4.5 4.5H.2v4.4h6.1l-4.5 4.5 3.4 3.4 4.5-4.5v6.4h4.6v-6.4l4.5 4.5 3.4-3.4-4.5-4.5h6.1v-4.4h-6.1l4.5-4.5Z"/><circle cx="12" cy="12" r="2.6" fill="#0B0D14"/></svg>`,
    'PostgreSQL': `<svg viewBox="0 0 100 100" fill="none"><path fill="#336791" d="M91.994 60.903c-11.264 2.33-12.038-1.494-12.038-1.494C91.848 41.713 96.82 19.251 92.53 13.753 80.825-1.243 60.564 5.85 60.226 6.033l-.109.02c-2.225-.463-4.716-.74-7.515-.785-5.096-.084-8.963 1.34-11.896 3.57 0 0-36.145-14.93-34.463 18.78.357 7.17 10.25 54.262 22.05 40.039 4.313-5.202 8.48-9.6 8.48-9.6 2.07 1.38 4.547 2.082 7.145 1.83l.202-.172c-.063.646-.034 1.277.08 2.025-3.04 3.406-2.146 4.004-8.223 5.258-6.149 1.271-2.537 3.533-.178 4.125 2.859.717 9.474 1.732 13.943-4.542l-.178.716c1.19.957 2.027 6.222 1.887 10.996-.14 4.773-.234 8.05.704 10.61.94 2.56 1.874 8.32 9.863 6.604 6.674-1.435 10.134-5.152 10.615-11.353.341-4.407 1.114-3.756 1.163-7.697l.62-1.865c.715-5.976.113-7.904 4.225-7.007l1 .088c3.027.138 6.988-.488 9.313-1.572 5.007-2.33 7.976-6.22 3.04-5.198"/><path fill="#fff" d="M42.821 30.825c-1.015-.142-1.934-.011-2.4.342a.88.88 0 0 0-.364.587c-.058.42.235.884.415 1.123.51.678 1.255 1.143 1.992 1.246q.16.022.319.022c1.229 0 2.347-.96 2.445-1.668.123-.887-1.161-1.479-2.407-1.652m33.627.028c-.097-.696-1.33-.894-2.502-.73-1.17.162-2.303.692-2.209 1.389.076.542 1.052 1.467 2.207 1.467q.146 0 .296-.02c.77-.108 1.337-.599 1.605-.882.41-.431.647-.912.603-1.224"/><path fill="#fff" d="M95.743 60.639c-.43-1.303-1.812-1.721-4.109-1.246-6.82 1.411-9.262.434-10.063-.158 5.3-8.098 9.66-17.886 12.013-27.018 1.114-4.326 1.73-8.343 1.78-11.618.056-3.594-.555-6.235-1.814-7.848-5.076-6.505-12.526-9.993-21.544-10.09-6.2-.069-11.437 1.522-12.453 1.97a31 31 0 0 0-7.008-.903c-4.654-.076-8.677 1.042-12.007 3.32a53.5 53.5 0 0 0-9.759-2.566c-7.905-1.277-14.187-.31-18.67 2.875-5.35 3.8-7.819 10.593-7.34 20.19.16 3.229 1.995 13.161 4.89 22.673 3.811 12.52 7.954 19.607 12.313 21.065.51.17 1.098.29 1.747.29 1.59 0 3.54-.719 5.568-3.164a201 201 0 0 1 7.674-8.707 12.34 12.34 0 0 0 5.52 1.489l.014.151q-.497.594-.973 1.206c-1.334 1.698-1.612 2.052-5.906 2.938-1.221.253-4.465.923-4.513 3.204-.052 2.491 3.835 3.538 4.277 3.648 1.543.388 3.03.579 4.448.579 3.447 0 6.482-1.136 8.906-3.335-.074 8.882.295 17.634 1.359 20.3.87 2.183 2.999 7.519 9.72 7.518.986 0 2.072-.115 3.266-.372 7.015-1.508 10.061-4.617 11.24-11.47.63-3.664 1.712-12.411 2.221-17.103 1.074.336 2.457.49 3.952.49 3.118 0 6.715-.665 8.972-1.715 2.534-1.18 7.108-4.077 6.279-6.593"/></svg>`,
    'Snowflake': `<svg viewBox="0 0 100 100" fill="none"><g stroke="#29B5E8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><line x1="50" y1="8" x2="50" y2="92"/><line x1="13.6" y1="29" x2="86.4" y2="71"/><line x1="86.4" y1="29" x2="13.6" y2="71"/><polyline points="38 18 50 30 62 18"/><polyline points="38 82 50 70 62 82"/><polyline points="17 44 33 40 29 24"/><polyline points="83 56 67 60 71 76"/><polyline points="71 24 67 40 83 44"/><polyline points="29 76 33 60 17 56"/></g><circle cx="50" cy="50" r="8" fill="#0B0D14" stroke="#29B5E8" stroke-width="5"/></svg>`,
    'Google BigQuery': `<svg viewBox="0 0 100 100" fill="none"><circle cx="43" cy="43" r="29" fill="#4285F4"/><rect x="31" y="42" width="6" height="14" rx="1.5" fill="#fff"/><rect x="40" y="31" width="6" height="25" rx="1.5" fill="#fff"/><rect x="49" y="38" width="6" height="18" rx="1.5" fill="#fff"/><path d="M62 62L86 86" stroke="#669DF6" stroke-width="11" stroke-linecap="round"/></svg>`,
    'ClickHouse': `<svg viewBox="0 0 100 100" fill="none"><rect x="10" y="14" width="11" height="16" rx="2" fill="#FF0000"/><rect x="10" y="30" width="11" height="56" rx="2" fill="#FFCC00"/><rect x="28" y="14" width="11" height="72" rx="2" fill="#FFCC00"/><rect x="46" y="14" width="11" height="72" rx="2" fill="#FFCC00"/><rect x="64" y="14" width="11" height="72" rx="2" fill="#FFCC00"/><rect x="82" y="38" width="11" height="24" rx="2" fill="#FFCC00"/></svg>`,
    'Apache Airflow': `<svg viewBox="0 0 100 100" fill="none"><path fill="#017CEE" d="M50 50C50 28 32 10 14 14c10 18 22 28 36 36Z"/><path fill="#00ADEE" d="M50 50c22 0 40-18 36-36-18 10-28 22-36 36Z"/><path fill="#10B981" d="M50 50c0 22 18 40 36 36-10-18-22-28-36-36Z"/><path fill="#E43921" d="M50 50C28 50 10 68 14 86c18-10 28-22 36-36Z"/><circle cx="50" cy="50" r="8" fill="#fff"/></svg>`,
    'Redis': `<svg viewBox="0 0 100 100" fill="none"><path fill="#912626" d="M96.082 72.765C90.745 75.547 63.1 86.913 57.215 89.982c-5.886 3.069-9.156 3.039-13.805.816-4.65-2.222-34.07-14.106-39.37-16.64C1.393 72.894 0 71.825 0 70.816V60.707s38.3-8.338 44.484-10.556c6.183-2.218 8.328-2.298 13.59-.371S94.8 57.385 100 59.29l-.002 9.964c0 1-1.2 2.096-3.916 3.511"/><path fill="#c6302b" d="M96.08 62.717c-5.336 2.78-32.98 14.148-38.866 17.216-5.885 3.07-9.155 3.039-13.804.816-4.65-2.22-34.068-14.106-39.367-16.638-5.3-2.533-5.41-4.277-.205-6.315S38.3 44.28 44.484 42.06c6.183-2.217 8.328-2.298 13.59-.37s32.742 12.865 37.941 14.77c5.202 1.906 5.401 3.476.065 6.257"/><path fill="#912626" d="M96.082 56.41C90.745 59.192 63.1 70.56 57.215 73.628c-5.886 3.068-9.156 3.038-13.805.815-4.65-2.221-34.07-14.106-39.37-16.64C1.393 56.539 0 55.472 0 54.462v-10.11s38.3-8.337 44.484-10.555c6.183-2.219 8.328-2.3 13.59-.372S94.8 41.03 100 42.934l-.002 9.966c0 .998-1.2 2.095-3.916 3.51"/><path fill="#c6302b" d="M96.08 46.362C90.744 49.143 63.1 60.51 57.214 63.58c-5.885 3.068-9.155 3.038-13.804.815-4.65-2.22-34.068-14.106-39.367-16.638-5.3-2.532-5.41-4.276-.205-6.315S38.3 27.923 44.484 25.705s8.328-2.298 13.59-.37 32.742 12.864 37.941 14.77c5.202 1.906 5.401 3.476.065 6.257"/><path fill="#912626" d="M96.082 39.449c-5.337 2.78-32.982 14.148-38.867 17.218-5.886 3.068-9.156 3.038-13.805.815C38.76 55.26 9.34 43.375 4.04 40.843 1.393 39.576 0 38.51 0 37.5V27.39s38.3-8.336 44.484-10.554c6.183-2.219 8.328-2.299 13.59-.371S94.8 24.068 100 25.973l-.002 9.965c0 .999-1.2 2.095-3.916 3.51"/><path fill="#c6302b" d="M96.08 29.4c-5.336 2.782-32.98 14.15-38.866 17.217-5.885 3.068-9.155 3.038-13.804.817-4.65-2.223-34.068-14.107-39.367-16.64-5.3-2.532-5.41-4.276-.205-6.315C9.043 22.441 38.3 10.963 44.484 8.745s8.328-2.299 13.59-.37c5.262 1.927 32.742 12.864 37.941 14.77 5.202 1.904 5.401 3.474.065 6.256"/><path fill="#fff" d="m62.22 19.567-8.598.893-1.924 4.631-3.109-5.168-9.928-.892 7.408-2.671-2.223-4.101 6.936 2.712 6.538-2.14-1.767 4.24zM51.184 42.035 35.14 35.38l22.992-3.53zM28.938 22.142c6.787 0 12.29 2.132 12.29 4.763s-5.503 4.764-12.29 4.764-12.289-2.133-12.289-4.764c0-2.63 5.502-4.763 12.29-4.763"/></svg>`,
    'Apache Kafka': `<svg viewBox="0 0 100 100" fill="none"><g stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round"><line x1="36" y1="22" x2="36" y2="78"/><line x1="45" y1="45" x2="67" y2="33"/><line x1="45" y1="55" x2="67" y2="67"/><circle cx="36" cy="50" r="10" fill="#0B0D14"/><circle cx="36" cy="18" r="8" fill="#0B0D14"/><circle cx="36" cy="82" r="8" fill="#0B0D14"/><circle cx="72" cy="29" r="8" fill="#0B0D14"/><circle cx="72" cy="71" r="8" fill="#0B0D14"/></g></svg>`,
    'Next.js': `<svg viewBox="0 0 100 100" fill="none"><g clip-path="url(#qh-next-clip)"><path fill="#fff" d="M50 99.999c27.614 0 50-22.386 50-50s-22.386-50-50-50-50 22.386-50 50 22.386 50 50 50"/><path fill="url(#qh-next-a)" d="M83.06 87.51 38.412 30H30v39.983h6.73V38.545L77.777 91.58a50 50 0 0 0 5.283-4.07"/><path fill="url(#qh-next-b)" d="M70.556 29.999h-6.667v40h6.667z"/></g><defs><linearGradient id="qh-next-a" x1="60.556" x2="80.278" y1="64.721" y2="89.166" gradientUnits="userSpaceOnUse"><stop/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="qh-next-b" x1="67.222" x2="67.111" y1="29.999" y2="59.374" gradientUnits="userSpaceOnUse"><stop/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="qh-next-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`,
    'PowerBI / Metabase': `<svg viewBox="0 0 100 100" fill="none"><rect x="16" y="48" width="16" height="40" rx="4" fill="#E6AD10"/><rect x="42" y="30" width="16" height="58" rx="4" fill="#F2C811"/><rect x="68" y="12" width="16" height="76" rx="4" fill="#FCD34D"/></svg>`,
    'Docker': `<svg viewBox="0 0 100 100" fill="none"><g fill="#2496ed" clip-path="url(#qh-docker-clip)"><path d="M99.014 41.088c-.271-.215-2.803-2.127-8.142-2.127-1.41.006-2.817.127-4.207.362-1.034-7.083-6.89-10.537-7.153-10.692l-1.433-.827-.943 1.361a19.2 19.2 0 0 0-2.55 5.96c-.955 4.043-.374 7.84 1.68 11.087-2.48 1.382-6.459 1.723-7.264 1.753H3.131a3.13 3.13 0 0 0-3.127 3.113A47.4 47.4 0 0 0 2.89 68.004c2.27 5.951 5.645 10.334 10.037 13.017 4.922 3.014 12.918 4.736 21.982 4.736a65.6 65.6 0 0 0 12.207-1.106 51 51 0 0 0 15.932-5.787 43.8 43.8 0 0 0 10.872-8.9c5.22-5.908 8.328-12.488 10.64-18.335h.922c5.714 0 9.227-2.286 11.165-4.203a12.2 12.2 0 0 0 2.945-4.361l.409-1.197z"/><path d="M9.236 46.036h8.827a.77.77 0 0 0 .771-.771v-7.863a.77.77 0 0 0-.766-.775H9.236a.77.77 0 0 0-.77.771v7.867c0 .426.345.77.77.77m12.164.001h8.828a.77.77 0 0 0 .77-.771v-7.863a.77.77 0 0 0-.766-.775H21.4a.775.775 0 0 0-.775.775v7.863c.003.426.349.77.775.77m12.35.001h8.827a.77.77 0 0 0 .77-.771v-7.863a.77.77 0 0 0-.766-.775h-8.832a.77.77 0 0 0-.77.771v7.867c0 .426.345.77.77.77m12.204.001h8.827a.775.775 0 0 0 .775-.771v-7.863a.775.775 0 0 0-.775-.775h-8.827a.77.77 0 0 0-.771.771v7.867c0 .426.345.77.77.77M21.4 34.724h8.828a.775.775 0 0 0 .77-.775v-7.862a.77.77 0 0 0-.77-.771H21.4a.775.775 0 0 0-.776.77v7.863a.78.78 0 0 0 .776.775m12.35 0h8.827a.775.775 0 0 0 .77-.775v-7.862a.77.77 0 0 0-.77-.771H33.75a.77.77 0 0 0-.771.77v7.863c0 .426.344.773.77.775m12.204 0h8.827a.78.78 0 0 0 .775-.775v-7.862a.775.775 0 0 0-.775-.771h-8.827a.77.77 0 0 0-.771.77v7.863c0 .426.344.773.77.775m.001-11.316h8.827a.775.775 0 0 0 .775-.77V14.77a.775.775 0 0 0-.775-.77h-8.827a.77.77 0 0 0-.771.77v7.868c0 .425.345.77.77.77m12.311 22.628h8.827a.775.775 0 0 0 .775-.771v-7.863a.775.775 0 0 0-.775-.775h-8.827a.77.77 0 0 0-.77.771v7.867c0 .426.345.77.77.77"/></g><defs><clipPath id="qh-docker-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`,
    'LangChain': `<svg viewBox="0 0 100 100" fill="none"><rect x="14" y="34" width="38" height="24" rx="12" transform="rotate(-24 33 46)" stroke="#10B981" stroke-width="9"/><rect x="48" y="42" width="38" height="24" rx="12" transform="rotate(-24 67 54)" stroke="#34D399" stroke-width="9"/></svg>`,
    'OpenAI / Claude': `<svg viewBox="0 0 24 24" fill="#FFFFFF"><path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.597 3.855-5.843-3.369L15.114 7.21a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.402-.677zm2.01-3.023-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365 2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z"/></svg>`,
    'Pinecone / PgVector': `<svg viewBox="0 0 100 100" fill="none"><polygon points="50 8 86 30 86 70 50 92 14 70 14 30" stroke="#38BDF8" stroke-width="5.5"/><polygon points="50 22 73 36 73 64 50 78 27 64 27 36" fill="#0EA5E9" fill-opacity="0.28" stroke="#7DD3FC" stroke-width="4"/><circle cx="50" cy="50" r="9" fill="#38BDF8"/></svg>`,
    'FastAPI': `<svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="44" fill="#009688"/><path fill="#fff" d="M55 18 28 56h19l-5 26 27-38H50z"/></svg>`,
    'TypeScript': `<svg viewBox="0 0 100 100" fill="none"><g clip-path="url(#qh-ts-clip)"><path fill="#017acb" d="M0 0h100v100H0z"/><path fill="#fff" d="M48.016 37.031h4.797v8.282h-12.97v36.843l-.343.094c-.469.125-6.64.125-7.969-.016l-1.062-.093V45.312H17.5v-8.28l4.11-.048c2.25-.03 8.03-.03 12.843 0 4.813.032 10.906.047 13.563.047m36.61 41.219c-1.907 2.016-3.954 3.14-7.36 4.063-1.485.406-1.735.421-5.078.406-3.344-.016-3.61-.016-5.235-.438-4.203-1.078-7.594-3.187-9.906-6.172-.656-.843-1.734-2.593-1.734-2.812 0-.063.156-.203.359-.297s.625-.36.969-.562c.343-.204.968-.579 1.39-.797.422-.22 1.64-.938 2.703-1.579 1.063-.64 2.032-1.156 2.141-1.156.11 0 .313.219.469.485.937 1.578 3.125 3.593 4.672 4.28.953.407 3.062.86 4.078.86.937 0 2.656-.406 3.578-.828.984-.453 1.484-.906 2.078-1.812.406-.641.453-.813.438-2.032 0-1.125-.063-1.437-.375-1.953-.875-1.437-2.063-2.187-6.875-4.312-4.97-2.203-7.204-3.516-9.016-5.282-1.344-1.312-1.61-1.67-2.453-3.312-1.094-2.11-1.235-2.797-1.25-5.937-.016-2.204.031-2.922.265-3.672.329-1.125 1.391-3.297 1.875-3.844 1-1.172 1.36-1.531 2.063-2.11 2.125-1.75 5.438-2.906 8.61-3.015.359 0 1.546.062 2.656.14 3.187.266 5.359 1.047 7.453 2.72 1.578 1.25 3.968 4.187 3.734 4.577-.156.235-6.39 4.391-6.797 4.516-.25.078-.422-.016-.765-.422-2.125-2.547-2.985-3.094-5.047-3.219-1.469-.093-2.25.078-3.235.735-1.03.687-1.53 1.734-1.53 3.187.015 2.125.827 3.125 3.827 4.61 1.938.953 3.594 1.734 3.719 1.734.188 0 4.203 2 5.25 2.625 4.875 2.86 6.86 5.797 7.375 10.86.375 3.812-.703 7.296-3.047 9.765"/></g><defs><clipPath id="qh-ts-clip"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>`,
    'Celery': `<svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="44" fill="#37814A"/><path fill="#A9CC54" d="M38 78V44c0-10 8-18 18-18h6v12h-6c-3 0-6 3-6 6v34H38Z"/><path fill="#D9F99D" d="M56 78V52c0-7 6-13 13-13h4v10h-4c-2 0-3 1-3 3v26H56Z"/></svg>`,
    'WebSockets': `<svg viewBox="0 0 100 100" fill="none"><polygon points="50 8 88 29 88 71 50 92 12 71 12 29" stroke="#38BDF8" stroke-width="5.5"/><path stroke="#A78BFA" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" d="M30 42h38l-10-10M70 58H32l10 10"/></svg>`,
    'React': `<svg viewBox="0 0 100 100" fill="none"><path fill="#61dafb" d="M50.307 58.816a8.816 8.816 0 1 0 0-17.632 8.816 8.816 0 0 0 0 17.632"/><path stroke="#61dafb" stroke-width="5" d="M50.307 68.063c26.126 0 47.306-8.087 47.306-18.063s-21.18-18.062-47.306-18.062C24.18 31.938 3 40.024 3 50s21.18 18.063 47.307 18.063Z"/><path stroke="#61dafb" stroke-width="5" d="M34.664 59.031C47.727 81.658 65.321 95.957 73.96 90.97c8.64-4.988 5.053-27.374-8.01-50C52.885 18.342 35.291 4.043 26.652 9.03s-5.052 27.374 8.011 50Z"/><path stroke="#61dafb" stroke-width="5" d="M34.664 40.969c-13.063 22.626-16.65 45.012-8.01 50 8.638 4.988 26.232-9.311 39.295-31.938s16.65-45.012 8.01-50c-8.638-4.988-26.232 9.311-39.295 31.938Z"/></svg>`,
    'Node.js': `<svg viewBox="0 0 100 100" fill="none"><path fill="url(#qh-node-a)" d="M52.311.644a4.74 4.74 0 0 0-4.715 0L8.674 23.249c-1.48.838-2.312 2.418-2.312 4.094v45.303c0 1.674.924 3.256 2.31 4.094l38.923 22.605a4.74 4.74 0 0 0 4.715 0l38.922-22.606c1.48-.837 2.311-2.419 2.311-4.094V27.343c0-1.675-.924-3.255-2.31-4.094z"/><path fill="url(#qh-node-b)" d="M91.326 23.25 52.219.643a6.3 6.3 0 0 0-1.202-.465L7.195 75.623c.363.445.801.823 1.295 1.117l39.107 22.605c1.109.65 2.403.837 3.605.464l41.14-75.722a2.9 2.9 0 0 0-1.016-.838"/><path fill="url(#qh-node-c)" d="M91.327 76.739c1.109-.651 1.941-1.768 2.31-2.977L50.834.085c-1.11-.186-2.312-.093-3.328.558L8.675 23.156l41.88 76.84a6.5 6.5 0 0 0 1.758-.56z"/><defs><linearGradient id="qh-node-a" x1="65.804" x2="30.258" y1="17.478" y2="89.541" gradientUnits="userSpaceOnUse"><stop stop-color="#3f873f"/><stop offset=".33" stop-color="#3f8b3d"/><stop offset=".637" stop-color="#3e9638"/><stop offset=".934" stop-color="#3da92e"/><stop offset="1" stop-color="#3dae2b"/></linearGradient><linearGradient id="qh-node-b" x1="44.039" x2="143.216" y1="55.285" y2="-17.541" gradientUnits="userSpaceOnUse"><stop offset=".138" stop-color="#3f873f"/><stop offset=".402" stop-color="#52a044"/><stop offset=".713" stop-color="#64b749"/><stop offset=".908" stop-color="#6abf4b"/></linearGradient><linearGradient id="qh-node-c" x1="4.937" x2="95" y1="49.98" y2="49.98" gradientUnits="userSpaceOnUse"><stop offset=".092" stop-color="#6abf4b"/><stop offset=".287" stop-color="#64b749"/><stop offset=".598" stop-color="#52a044"/><stop offset=".862" stop-color="#3f873f"/></linearGradient></defs></svg>`,
    'Tailwind CSS': `<svg viewBox="0 0 100 100" fill="none"><path fill="#06b6d4" d="M50 20q-20 0-25 19.994 7.5-9.997 17.5-7.498c3.804.95 6.522 3.71 9.532 6.764 4.902 4.974 10.576 10.731 22.969 10.731q20 0 24.999-19.995-7.5 9.997-17.5 7.5c-3.803-.951-6.521-3.71-9.531-6.765C68.067 25.758 62.392 20 50 20M25 49.991q-20 0-25 19.995 7.5-9.998 17.5-7.498c3.803.952 6.522 3.71 9.532 6.763C31.933 74.225 37.608 79.984 50 79.984q20 0 25-19.995-7.5 9.997-17.5 7.498c-3.803-.95-6.522-3.71-9.532-6.763C43.066 55.75 37.393 49.991 25 49.991"/></svg>`,
    'AWS': `<svg viewBox="0 0 100 100" fill="none"><path fill="#fff" d="M28.181 41.718c0 1.23.133 2.228.366 2.96.266.732.599 1.53 1.064 2.395.167.266.233.532.233.765 0 .332-.2.665-.632.998l-2.095 1.396c-.3.2-.599.3-.865.3-.332 0-.665-.166-.997-.466a10.3 10.3 0 0 1-1.198-1.563 26 26 0 0 1-1.03-1.962q-3.893 4.59-9.779 4.59c-2.794 0-5.022-.799-6.652-2.395S4.135 45.01 4.135 42.35c0-2.827.998-5.122 3.027-6.851s4.722-2.595 8.148-2.595c1.13 0 2.295.1 3.525.267 1.231.166 2.495.432 3.825.731v-2.428c0-2.527-.532-4.29-1.563-5.321-1.064-1.031-2.86-1.53-5.421-1.53-1.164 0-2.361.133-3.592.432-1.23.3-2.428.666-3.592 1.131a10 10 0 0 1-1.164.433c-.233.066-.4.1-.532.1-.466 0-.699-.333-.699-1.032v-1.63c0-.531.067-.93.233-1.163s.466-.466.931-.699q1.746-.898 4.191-1.497c1.63-.432 3.36-.631 5.188-.631 3.958 0 6.852.898 8.714 2.694 1.83 1.796 2.76 4.523 2.76 8.181v10.776zm-13.503 5.055c1.098 0 2.229-.2 3.426-.598 1.197-.4 2.261-1.131 3.16-2.129.532-.632.93-1.33 1.13-2.128s.333-1.763.333-2.894v-1.397a28 28 0 0 0-3.06-.565 25 25 0 0 0-3.126-.2c-2.229 0-3.858.433-4.956 1.33-1.098.899-1.63 2.163-1.63 3.825 0 1.564.4 2.728 1.23 3.526.8.831 1.963 1.23 3.493 1.23m26.707 3.592c-.599 0-.998-.1-1.264-.332-.266-.2-.499-.665-.698-1.297l-7.816-25.71c-.2-.665-.3-1.097-.3-1.33 0-.532.267-.831.799-.831h3.26c.631 0 1.063.1 1.296.332.266.2.466.666.666 1.297l5.587 22.018 5.188-22.018c.167-.665.366-1.097.632-1.297s.732-.332 1.33-.332h2.661c.632 0 1.065.1 1.33.332.267.2.5.666.633 1.297l5.255 22.284 5.753-22.284c.2-.665.433-1.097.665-1.297.267-.2.699-.332 1.298-.332h3.093c.532 0 .831.266.831.831 0 .166-.033.333-.066.532-.034.2-.1.466-.233.832L63.27 48.769q-.3.998-.699 1.297c-.266.2-.698.333-1.264.333h-2.86c-.632 0-1.064-.1-1.33-.333-.267-.233-.5-.665-.632-1.33L51.33 27.284l-5.122 21.419c-.167.665-.366 1.097-.632 1.33s-.732.332-1.33.332zm42.738.898c-1.73 0-3.46-.2-5.122-.598-1.663-.4-2.96-.832-3.825-1.33-.532-.3-.898-.633-1.03-.932-.134-.3-.2-.632-.2-.931v-1.696c0-.699.266-1.031.765-1.031q.3 0 .598.1c.2.066.5.199.832.332a18 18 0 0 0 3.658 1.164c1.33.266 2.628.4 3.958.4 2.095 0 3.725-.367 4.856-1.098s1.73-1.796 1.73-3.16c0-.931-.3-1.696-.899-2.328-.598-.632-1.73-1.197-3.359-1.73l-4.822-1.496c-2.428-.765-4.224-1.896-5.322-3.393-1.097-1.463-1.663-3.093-1.663-4.822q0-2.096.898-3.692a8.55 8.55 0 0 1 2.395-2.727c.998-.765 2.128-1.33 3.459-1.73S83.757 20 85.22 20c.732 0 1.497.033 2.229.133.765.1 1.463.233 2.162.366.665.166 1.297.332 1.895.532q.899.3 1.397.599c.466.266.798.532.998.831q.3.399.3 1.098v1.563c0 .698-.267 1.064-.766 1.064-.266 0-.698-.133-1.264-.399q-2.843-1.297-6.385-1.297c-1.896 0-3.393.3-4.424.931-1.03.632-1.563 1.597-1.563 2.96 0 .931.333 1.73.998 2.362s1.896 1.264 3.658 1.829l4.723 1.497c2.395.764 4.124 1.829 5.155 3.192s1.53 2.927 1.53 4.657c0 1.43-.3 2.727-.864 3.858-.6 1.13-1.397 2.128-2.428 2.926-1.031.832-2.262 1.43-3.692 1.863-1.497.466-3.06.698-4.756.698"/><path fill="#f90" fill-rule="evenodd" d="M90.409 67.427C79.466 75.51 63.569 79.8 49.899 79.8c-19.157 0-36.418-7.085-49.456-18.858-1.03-.932-.1-2.195 1.131-1.464 14.102 8.182 31.496 13.138 49.49 13.138 12.139 0 25.476-2.528 37.748-7.716 1.83-.832 3.393 1.197 1.597 2.527" clip-rule="evenodd"/><path fill="#f90" fill-rule="evenodd" d="M94.965 62.239c-1.397-1.796-9.246-.865-12.804-.433-1.065.134-1.231-.798-.267-1.496 6.253-4.39 16.53-3.127 17.727-1.663 1.198 1.497-.332 11.774-6.186 16.696-.898.765-1.762.366-1.363-.632 1.33-3.293 4.29-10.71 2.893-12.472" clip-rule="evenodd"/></svg>`,
    'GraphQL': `<svg viewBox="0 0 100 100" fill="none"><path fill="#e535ab" fill-rule="evenodd" d="m58.973 11.444 20.534 11.857a9 9 0 0 1 2.02-1.599c4.259-2.448 9.69-.994 12.165 3.265 2.448 4.259.994 9.69-3.265 12.164a9 9 0 0 1-2.371.944v23.722c.822.2 1.612.516 2.346.938 4.284 2.474 5.738 7.906 3.264 12.165-2.448 4.258-7.906 5.712-12.165 3.264a8.8 8.8 0 0 1-2.2-1.787L58.89 88.161a9 9 0 0 1 .45 2.805c0 4.896-3.979 8.9-8.9 8.9a8.89 8.89 0 0 1-8.901-8.9c0-.875.126-1.72.36-2.518L21.37 76.595a9 9 0 0 1-1.991 1.57c-4.285 2.447-9.717.993-12.165-3.265-2.448-4.26-.994-9.691 3.264-12.165a9 9 0 0 1 2.346-.938V38.075a9 9 0 0 1-2.371-.944c-4.26-2.448-5.713-7.905-3.264-12.164 2.448-4.26 7.905-5.713 12.164-3.265.743.43 1.42.966 2.01 1.589l20.54-11.86a9 9 0 0 1-.363-2.53C41.54 3.978 45.518 0 50.44 0s8.9 3.978 8.9 8.9c0 .885-.128 1.739-.368 2.544m-2.14 3.653 20.584 11.885a8.9 8.9 0 0 0 .846 6.885 8.85 8.85 0 0 0 5.56 4.188v23.75q-.174.044-.345.092L56.594 15.335q.122-.117.24-.238m-12.541.244L17.408 61.9a9 9 0 0 0-.35-.093V38.054a8.85 8.85 0 0 0 5.56-4.187 8.9 8.9 0 0 0 .842-6.898l20.578-11.881q.124.129.254.253m8.635 2.109L79.804 64a8.9 8.9 0 0 0-2.505 4.345H23.582a9 9 0 0 0-.94-2.346 9 9 0 0 0-1.564-1.987l26.883-46.56c.806.232 1.64.35 2.48.348.862 0 1.697-.122 2.486-.35m4.095 67.52 20.45-11.807a9 9 0 0 1-.164-.584H23.57q-.043.174-.092.344l20.55 11.865a8.87 8.87 0 0 1 6.412-2.722 8.88 8.88 0 0 1 6.582 2.904" clip-rule="evenodd"/></svg>`,
    'Prisma ORM': `<svg viewBox="0 0 24 24" fill="none"><path fill="#FFFFFF" d="M21.807 18.285 13.553.756a1.32 1.32 0 0 0-2.354-.048L2.047 15.862a1.31 1.31 0 0 0 .02 1.384l4.027 6.135a1.32 1.32 0 0 0 1.501.531l13.28-4.017a1.315 1.315 0 0 0 .932-1.61Zm-2.163-.425L9.192 21.02l3.314-15.96 7.138 12.8Z"/></svg>`,
    'Google Cloud (GCP)': `<svg viewBox="0 0 100 100" fill="none"><path fill="#EA4335" d="M62.5 34.8 73.1 24.2l1.8-4.3C64.4 10.7 48.2 9.4 36.2 17c-9.8 6.2-15.5 17-14.9 28.6l3.7-.7L46 41.4l1.6-1.6c4.2-4.7 10.3-6.6 14.9-5Z"/><path fill="#4285F4" d="M84.4 45.2c-1.8-9.5-7.1-18-14.5-24.2l-10.6 10.6c4.5 3.6 7.4 8.9 7.8 14.7v2c5.5 0 10 4.5 10 10s-4.5 10-10 10H47.6l-2 2v12.8l2 2h19.5c13.8 0 25.1-11.2 25.1-25 0-8.6-4.4-16.5-7.8-14.9Z"/><path fill="#34A853" d="M28.1 85.1h19.5V68.3H28.1c-1.4 0-2.8-.3-4.1-.9l-3.7 1.1-10.7 10.7-1.4 3.6c4.9 1.5 12.8 2.3 19.9 2.3Z"/><path fill="#FBBC05" d="M28.1 35.1C14.3 35.1 3 46.3 3 60.1c0 8.9 4.7 17.2 12.4 21.8l12.7-12.7c-5.3-2.4-7.6-8.7-5.2-14s8.7-7.6 14-5.2c2.3 1 4.2 2.9 5.2 5.2L54.8 42.5C48.7 37.7 41.1 35.1 28.1 35.1Z"/></svg>`,
    'Kubernetes': `<svg viewBox="0 0 128 128"><g fill="#326CE5"><path d="M56.484 55.098c.37.27.82.43 1.31.43 1.2 0 2.18-.95 2.23-2.13l.05-.03.75-13.26c-.9.11-1.8.26-2.7.46-4.93 1.12-9.2 3.55-12.54 6.83l10.87 7.71.03-.01zM55.034 74.528a2.218 2.218 0 00-2.58-1.69l-.02-.03-13.05 2.21a26.15 26.15 0 0010.51 13.15l5.06-12.22-.04-.05c.17-.42.23-.89.12-1.37zM50.694 65.118c.44-.12.85-.38 1.16-.76.75-.94.62-2.29-.28-3.07l.01-.05-9.93-8.88a26.07 26.07 0 00-3.7 16.48l12.73-3.67.01-.05zM60.334 69.018l3.66 1.76 3.66-1.75.9-3.95-2.53-3.16h-4.06l-2.54 3.16zM67.934 53.348c.02.46.18.91.49 1.29.75.94 2.1 1.11 3.06.41l.04.02 10.8-7.66c-4.08-3.99-9.4-6.6-15.15-7.3l.75 13.24h.01zM75.514 72.778c-.17-.03-.34-.05-.51-.04-.29.01-.58.09-.85.22a2.23 2.23 0 00-1.08 2.89l-.02.02 5.11 12.34c4.93-3.14 8.61-7.83 10.54-13.24l-13.16-2.23-.03.04zM65.954 79.318a2.246 2.246 0 00-2.04-1.17c-.77.03-1.5.46-1.89 1.18h-.01l-6.42 11.6a26.16 26.16 0 0014.27.73c.88-.2 1.74-.44 2.57-.72l-6.43-11.63h-.05z"/><path d="M124.544 76.788l-10.44-45.33a8.012 8.012 0 00-4.37-5.43l-42.24-20.18a8.157 8.157 0 00-3.92-.78 8.15 8.15 0 00-3.1.78l-42.24 20.18a8.055 8.055 0 00-4.37 5.43l-10.41 45.34a7.92 7.92 0 001.1 6.14c.14.22.3.43.46.64l29.24 36.35a8.087 8.087 0 006.32 3.01l46.89-.01c2.46 0 4.78-1.11 6.32-3.01l29.23-36.36a7.981 7.981 0 001.53-6.77zm-16.07-.55c-.31 1.35-1.76 2.17-3.26 1.85-.01 0-.03 0-.04-.01-.02 0-.03-.01-.05-.02-.21-.05-.47-.09-.65-.14-.86-.23-1.49-.58-2.27-.88-1.67-.6-3.06-1.1-4.41-1.3-.69-.05-1.04.27-1.42.52-.18-.04-.75-.14-1.08-.19-2.42 7.61-7.58 14.21-14.57 18.33.12.29.33.91.42 1.02-.16.43-.4.83-.19 1.49.49 1.27 1.28 2.52 2.24 4.01.46.69.94 1.22 1.36 2.02.1.19.23.48.33.68.65 1.39.17 2.99-1.08 3.59-1.26.61-2.82-.03-3.5-1.43-.1-.2-.23-.46-.31-.65-.36-.82-.48-1.52-.73-2.32-.57-1.68-1.05-3.07-1.73-4.25-.39-.57-.86-.64-1.29-.78-.08-.14-.38-.69-.54-.97-1.4.53-2.84.97-4.34 1.31-6.56 1.49-13.13.89-18.99-1.37l-.57 1.04c-.43.11-.84.23-1.09.53-.92 1.1-1.29 2.86-1.96 4.54-.25.79-.37 1.5-.73 2.32-.08.19-.22.45-.31.64v.01l-.01.01c-.67 1.39-2.23 2.03-3.49 1.43-1.25-.6-1.72-2.2-1.08-3.59.1-.2.22-.49.32-.68.42-.79.89-1.33 1.36-2.02.96-1.5 1.8-2.84 2.29-4.11.12-.42-.06-1-.22-1.43l.46-1.1c-6.73-3.99-12.04-10.34-14.58-18.21l-1.1.19c-.3-.17-.89-.56-1.45-.51-1.35.2-2.74.7-4.41 1.3-.78.3-1.4.64-2.27.87-.18.05-.44.1-.65.15-.02 0-.03.01-.05.02-.01 0-.03 0-.04.01-1.5.32-2.95-.5-3.26-1.85-.31-1.35.65-2.72 2.14-3.08.01 0 .03-.01.04-.01.01 0 .01 0 .02-.01.21-.05.48-.12.68-.16.88-.17 1.6-.13 2.43-.19 1.77-.19 3.23-.34 4.53-.75.41-.17.81-.74 1.09-1.1l1.06-.31c-1.19-8.22.82-16.28 5.16-22.81l-.81-.72c-.05-.32-.12-1.04-.51-1.46-.99-.93-2.25-1.71-3.76-2.64-.72-.42-1.38-.69-2.1-1.23-.15-.11-.36-.29-.52-.42-.01-.01-.03-.02-.04-.03-1.21-.97-1.49-2.64-.62-3.73.49-.61 1.24-.92 2.01-.89.6.02 1.23.24 1.76.66.17.14.41.32.56.45.68.58 1.09 1.16 1.66 1.77 1.25 1.27 2.28 2.32 3.41 3.08.59.35 1.05.21 1.5.15.15.11.63.46.91.65 4.3-4.57 9.96-7.95 16.52-9.44 1.53-.35 3.05-.58 4.57-.7l.06-1.07c.34-.33.71-.79.82-1.31.11-1.36-.07-2.82-.28-4.59-.12-.82-.31-1.51-.35-2.4-.01-.18 0-.44.01-.65 0-.02-.01-.05-.01-.07 0-1.55 1.13-2.81 2.53-2.81s2.53 1.26 2.53 2.81c0 .22.01.52.01.72-.03.89-.23 1.58-.35 2.4-.21 1.76-.4 3.23-.29 4.59.1.68.5.95.83 1.26.01.18.04.79.06 1.13 8.04.71 15.5 4.39 20.99 10.14l.96-.69c.33.02 1.04.12 1.53-.17 1.13-.76 2.16-1.82 3.41-3.08.57-.61.99-1.18 1.67-1.77.15-.13.39-.31.56-.45 1.21-.97 2.9-.86 3.77.23s.59 2.76-.62 3.73c-.17.14-.39.33-.56.45-.72.53-1.38.8-2.1 1.23-1.51.93-2.77 1.71-3.76 2.64-.47.5-.43.98-.48 1.43-.14.13-.63.57-.9.8a32.75 32.75 0 014.74 10.95c.92 3.99 1.06 7.97.53 11.8l1.02.3c.18.26.56.89 1.09 1.1 1.3.41 2.76.56 4.53.75.83.07 1.55.03 2.43.19.21.04.52.12.73.17 1.5.37 2.45 1.74 2.14 3.09z"/><path d="M86.274 52.358l-9.88 8.84.01.03c-.34.3-.6.7-.71 1.18-.27 1.17.44 2.33 1.58 2.65l.01.05 12.79 3.68c.27-2.76.11-5.62-.55-8.48-.66-2.89-1.77-5.56-3.25-7.95z"/></g></svg>`,
    'Terraform': `<svg viewBox="0 0 100 100" fill="none"><polygon points="36 10 62 25 62 55 36 40" fill="#7B42BC"/><polygon points="68 25 94 10 94 40 68 55" fill="#5C4EE5"/><polygon points="36 48 62 63 62 93 36 78" fill="#7B42BC"/><polygon points="6 14 32 29 32 59 6 44" fill="#844FBA"/></svg>`,
    'GitHub Actions': `<svg viewBox="0 0 128 128" fill="#FFFFFF"><path fill-rule="evenodd" clip-rule="evenodd" d="M64 5.103c-33.347 0-60.388 27.035-60.388 60.388 0 26.682 17.303 49.317 41.297 57.303 3.017.56 4.125-1.31 4.125-2.905 0-1.44-.056-6.197-.082-11.243-16.8 3.653-20.345-7.125-20.345-7.125-2.747-6.98-6.705-8.836-6.705-8.836-5.48-3.748.413-3.67.413-3.67 6.063.425 9.257 6.223 9.257 6.223 5.386 9.23 14.127 6.562 17.573 5.02.542-3.903 2.107-6.568 3.834-8.076-13.413-1.525-27.514-6.704-27.514-29.843 0-6.593 2.36-11.98 6.223-16.21-.628-1.52-2.695-7.662.584-15.98 0 0 5.07-1.623 16.61 6.19C53.7 35 58.867 34.327 64 34.304c5.13.023 10.3.694 15.127 2.033 11.526-7.813 16.59-6.19 16.59-6.19 3.287 8.317 1.22 14.46.593 15.98 3.872 4.23 6.215 9.617 6.215 16.21 0 23.194-14.127 28.3-27.574 29.796 2.167 1.874 4.097 5.55 4.097 11.183 0 8.08-.07 14.583-.07 16.572 0 1.607 1.088 3.49 4.148 2.897 23.98-7.994 41.263-30.622 41.263-57.294C124.388 32.14 97.35 5.104 64 5.104z"/></svg>`,
    'Linux / Debian': `<svg viewBox="0 0 24 24" fill="#D70A53"><path d="M12.7 13.7c-1.1 0-1.5.7-1.5 1.3 0 1.1 1 2 2.4 2 1.8 0 3.3-1.4 3.3-3.4 0-2.6-2.2-4.6-5-4.6-3.3 0-6 2.5-6 6 0 3.9 3.1 6.8 7 7 4.4.2 8-3.4 8-8C20.9 7.6 16.8 3 11.8 3 6.1 3 1.5 7.5 1.5 13.4c0 5.4 3.7 8.9 7.8 9.6l.4-1.3c-3.5-.7-6.6-3.6-6.6-8.3 0-5 3.9-8.9 8.7-8.9 4.2 0 7.6 3.7 7.6 8.3 0 3.7-2.9 6.6-6.5 6.4-3.1-.2-5.6-2.4-5.6-5.4 0-2.6 2-4.5 4.4-4.5 2 0 3.5 1.4 3.5 3.1 0 1.2-.8 2-1.8 2-.6 0-1.1-.3-1.1-.9 0-.4.2-.7.4-.9Z"/></svg>`,
    'Nginx': `<svg viewBox="0 0 100 100" fill="none"><polygon points="50 4 90 27 90 73 50 96 10 73 10 27" fill="#009639"/><path fill="#fff" d="M32 72V28h10l18 28V28h10v44H60L42 44v28H32Z"/></svg>`,
    'Cloudflare': `<svg viewBox="0 0 100 100" fill="none"><path fill="#F38020" d="M76.5 55.6c-.9-13-11.8-23.3-25-23.3-11.2 0-20.7 7.3-23.9 17.5a15.3 15.3 0 0 0-5.4-1c-8.4 0-15.2 6.8-15.2 15.2 0 .5 0 1 .1 1.5h74.2c1.1-5-2.6-9.8-4.8-9.9Z"/><path fill="#FAAE40" d="M79.2 46.8h-2c-.7 0-1.2.4-1.4 1.1l-1.9 6.8c-.6 2.1.4 4.1 2.4 4.6l6.7.8c3.6 0 6.5-2.9 6.5-6.5 0-3.7-3.1-6.8-10.3-6.8Z"/></svg>`,
    'Prometheus / Grafana': `<svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="54" r="32" stroke="#F46800" stroke-width="8"/><circle cx="50" cy="54" r="14" fill="#FCD34D"/><path stroke="#F46800" stroke-width="7" stroke-linecap="round" d="M50 10v10M24 20l7 7M76 20l-7 7M14 54h10M76 54h10"/></svg>`,
    'OWASP ZAP': `<svg viewBox="0 0 100 100" fill="none"><path fill="#00549E" d="M50 8 14 23v27c0 22.8 15.4 41.2 36 46 20.6-4.8 36-23.2 36-46V23L50 8Z"/><path fill="#FACC15" d="M56 20 34 54h16l-6 26 24-34H52l4-26Z"/></svg>`,
    'Burp Suite': `<svg viewBox="0 0 100 100" fill="none"><polygon points="50 6 94 50 50 94 6 50" fill="#FF6633"/><path fill="#fff" d="M47 22v16L33 48h14v12l-14 10v8h20V60l14-10H53V38l14-10v-6H47Z"/></svg>`,
    'OpenSSL & TLS 1.3': `<svg viewBox="0 0 100 100" fill="none"><path d="M32 44V32a18 18 0 0 1 36 0v12" stroke="#10B981" stroke-width="9" stroke-linecap="round"/><rect x="20" y="44" width="60" height="44" rx="10" fill="#10B981"/><circle cx="50" cy="64" r="7" fill="#0B0D14"/><rect x="47" y="68" width="6" height="10" rx="2" fill="#0B0D14"/></svg>`,
    'HashiCorp Vault': `<svg viewBox="0 0 100 100" fill="none"><path fill="#FFD814" d="M10 14h22l18 46L68 14h22L58 90H42L10 14Z"/><circle cx="50" cy="30" r="6" fill="#FFFFFF"/><circle cx="50" cy="48" r="6" fill="#FFFFFF"/></svg>`,
    'Fail2ban': `<svg viewBox="0 0 100 100" fill="none"><polygon points="31 10 69 10 90 31 90 69 69 90 31 90 10 69 10 31" fill="#EF4444"/><rect x="28" y="45" width="44" height="10" rx="5" fill="#fff"/></svg>`,
    'Sentry': `<svg viewBox="0 0 100 100" fill="none"><path fill="#FB4226" d="M55.6 15.8c-2.5-4.3-8.7-4.3-11.2 0L12.6 70.9c-2.5 4.3.6 9.7 5.6 9.7h11.3v-10H23.1L50 24.4l15 26a28 28 0 0 1 13.7 30.2h9.1c5 0 8.1-5.4 5.6-9.7L55.6 15.8Z"/><path fill="#fff" d="M50 47.4c10.7 2.8 18.6 12.6 18.6 24.2v9H58v-9c0-5.8-3.8-10.7-9-12.5v-11.7h1Z"/></svg>`
  };

  function getTechBrandLogo(name, fallbackIcon, copySuffix) {
    let svg = fallbackIcon;
    if (TECH_BRAND_LOGOS[name]) {
      svg = TECH_BRAND_LOGOS[name];
    } else if (name.includes('Next.js')) {
      svg = TECH_BRAND_LOGOS['Next.js'];
    } else if (name.includes('React')) {
      svg = TECH_BRAND_LOGOS['React'];
    } else if (name.includes('Docker')) {
      svg = TECH_BRAND_LOGOS['Docker'];
    } else if (name.includes('AWS')) {
      svg = TECH_BRAND_LOGOS['AWS'];
    } else if (name.includes('Cloudflare')) {
      svg = TECH_BRAND_LOGOS['Cloudflare'];
    } else if (name.includes('Nginx')) {
      svg = TECH_BRAND_LOGOS['Nginx'];
    } else if (name.includes('PostgreSQL')) {
      svg = TECH_BRAND_LOGOS['PostgreSQL'];
    }
    if (!copySuffix) return svg;
    return svg
      .replace(/\bid="([^"]+)"/g, (_, id) => `id="${id}-${copySuffix}"`)
      .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${id}-${copySuffix})`);
  }

  function renderCleanService(serviceId, pushState = true) {
    const container = document.getElementById('service-detail-container');
    if (!container) return;

    const isStandalone = Boolean(container.getAttribute('data-division'));

    if (!hasOwn(SERVICES_SPEC_DATA, serviceId)) {
      serviceId = 'data-analytics';
    }

    const s = SERVICES_SPEC_DATA[serviceId];
    const currIdx = DIVISION_KEYS.indexOf(serviceId);
    const prevIdx = (currIdx - 1 + DIVISION_KEYS.length) % DIVISION_KEYS.length;
    const nextIdx = (currIdx + 1) % DIVISION_KEYS.length;
    const prevKey = DIVISION_KEYS[prevIdx];
    const nextKey = DIVISION_KEYS[nextIdx];
    const prevSpec = SERVICES_SPEC_DATA[prevKey];
    const nextSpec = SERVICES_SPEC_DATA[nextKey];

    if (!isStandalone && pushState && window.location.search !== `?id=${serviceId}`) {
      window.history.pushState({ id: serviceId }, '', `service-detail.html?id=${serviceId}`);
    }

    document.title = `${s.title} | QUBITHRS Technology Solutions`;

    const renderTechLogos = copySuffix => s.technologies.map(t => `
      <div class="clean-tech-logo" title="${t.name}" aria-label="${t.name} (${t.category})">
        ${getTechBrandLogo(t.name, t.icon, copySuffix)}
      </div>
    `).join('');

    // Construct Division Specification Architecture
    container.innerHTML = `
      <div class="clean-spec-wrapper">
        <!-- Top Back Nav & Division Controls -->
        <div class="clean-top-nav">
          <a href="index.html#division-${s.divisionNumber}" class="btn-back-services" aria-label="Back to services showcase">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
            <span>Back to divisions</span>
          </a>

          ${isStandalone ? '' : `
          <div class="clean-pager-controls">
            <span class="clean-pager-indicator">${currIdx + 1} of ${DIVISION_KEYS.length}</span>
            <button type="button" class="clean-pager-btn" data-service-id="${prevKey}" title="Previous: ${prevSpec.title}" aria-label="Previous service">
              &larr; Prev
            </button>
            <button type="button" class="clean-pager-btn" data-service-id="${nextKey}" title="Next: ${nextSpec.title}" aria-label="Next service">
              Next &rarr;
            </button>
          </div>
          `}
        </div>

        <!-- ========================================================
             SECTION 1: HERO (Large heading + description + CTA)
             ======================================================== -->
        <section class="clean-hero-card${s.heroImage ? ' has-hero-image' : ''}" id="service-hero">
          ${s.heroImage ? `
          <div class="clean-hero-media" aria-hidden="true">
            <img src="${s.heroImage}" alt="" class="clean-hero-img" loading="eager" decoding="async">
          </div>
          ` : ''}
          <div class="clean-hero-content">
            <h1 class="clean-hero-title">${s.title}</h1>
            <p class="clean-hero-subtitle">${s.subtitle}</p>
            <div class="clean-hero-actions">
              <a href="scope.html" class="btn-clean-primary">
                <span>Scope your project</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
              <a href="#service-whats-included" class="btn-clean-ghost">
                <span>Explore specifications</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="m6 9 6 6 6-6"/></svg>
              </a>
            </div>
          </div>
        </section>

        <!-- ========================================================
             SECTION 2: WHAT'S INCLUDED (Horizontal 3D Scroll Deck)
             ======================================================== -->
        <section class="clean-block" id="service-whats-included">
          <div class="clean-block-header">
            <h2 class="clean-block-title">What's Included in This Division</h2>
            <p class="clean-block-desc">A complete breakdown of the 10 core service modules engineered under this division.</p>
          </div>

          <div class="clean-3d-viewport" id="clean-3d-viewport" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Division service modules">
            <div class="clean-3d-track" id="clean-3d-track">
              ${s.whatsIncluded.map((item, idx) => `
                <div class="clean-feature-card${idx === 0 ? ' is-active' : ''}" data-card-index="${idx}">
                  <h3 class="clean-feature-title">${item.title}</h3>
                  <p class="clean-feature-desc">${item.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="clean-3d-footer">
            <div class="clean-3d-dots" id="clean-3d-dots" role="tablist" aria-label="Select module">
              ${s.whatsIncluded.map((item, idx) => `
                <button type="button" class="clean-3d-dot${idx === 0 ? ' active' : ''}" data-dot-index="${idx}" aria-label="Module ${item.num}" aria-selected="${idx === 0 ? 'true' : 'false'}"></button>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- ========================================================
             SECTION 3: TECHNOLOGIES (Transparent Brand Logo Marquee)
             ======================================================== -->
        <section class="clean-block" id="service-technologies">
          <div class="clean-block-header">
            <h2 class="clean-block-title">Technologies & Frameworks</h2>
            <p class="clean-block-desc">Engineered exclusively with modern, battle-tested languages, databases, and cloud infrastructures.</p>
          </div>
          <div class="clean-tech-marquee-wrapper">
            <div class="clean-tech-marquee-track">
              <div class="clean-tech-set">${renderTechLogos('')}</div>
              <div class="clean-tech-set" aria-hidden="true">${renderTechLogos('c2')}</div>
            </div>
          </div>
        </section>

        <!-- ========================================================
             SECTION 4: CAPABILITIES (Velocity-Skew Horizontal Rail)
             ======================================================== -->
        <section class="clean-block" id="service-capabilities">
          <div class="clean-block-header">
            <h2 class="clean-block-title">Engineering Capabilities</h2>
            <p class="clean-block-desc">Built according to enterprise standards for high concurrency, zero-trust security, and horizontal scalability.</p>
          </div>
          <div class="clean-cap-viewport" id="clean-cap-viewport" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Engineering capabilities">
            <div class="clean-cap-track" id="clean-cap-track">
              ${s.capabilities.map((cap, idx) => `
                <div class="clean-cap-card" data-cap-index="${idx}">
                  <div class="clean-cap-icon-box">${cap.icon}</div>
                  <h3 class="clean-cap-title">${cap.title}</h3>
                  <p class="clean-cap-desc">${cap.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="clean-3d-footer">
            <div class="clean-3d-dots" id="clean-cap-dots" role="tablist" aria-label="Select capability">
              ${s.capabilities.map((_, idx) => `
                <button type="button" class="clean-3d-dot${idx === 0 ? ' active' : ''}" data-cap-dot="${idx}" aria-label="Capability ${idx + 1}" aria-selected="${idx === 0 ? 'true' : 'false'}"></button>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- ========================================================
             SECTION 6: WHY CHOOSE US (Benefits Section)
             ======================================================== -->
        <section class="clean-block" id="service-why-choose-us">
          <div class="clean-block-header">
            <h2 class="clean-block-title">Why Choose QUBITHRS</h2>
            <p class="clean-block-desc">We eliminate agency bloat and deliver structured engineering quality with documented terms.</p>
          </div>
          <div class="clean-why-grid">
            ${s.whyChooseUs.map(benefit => `
              <div class="clean-why-card">
                <div class="clean-why-badge">
                  <span class="clean-why-icon">${benefit.icon}</span>
                </div>
                <h3 class="clean-why-title">${benefit.title}</h3>
                <p class="clean-why-desc">${benefit.desc}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- ========================================================
             SECTION 7: DEVELOPMENT PROCESS (7-Step Timeline)
             ======================================================== -->
        <section class="clean-block" id="service-process">
          <div class="clean-block-header">
            <h2 class="clean-block-title">7-Step Development Process</h2>
            <p class="clean-block-desc">A structured, transparent engineering methodology from kickoff to production handover.</p>
          </div>
          <div class="clean-timeline-track">
            ${s.processSteps.map((step, idx) => `
              <div class="clean-timeline-step">
                <div class="clean-step-indicator">
                  <span class="clean-step-num">${step.step}</span>
                  ${idx < s.processSteps.length - 1 ? '<span class="clean-step-line"></span>' : ''}
                </div>
                <div class="clean-step-content">
                  <div class="clean-step-meta">
                    <span class="clean-step-tag">Step ${step.step}</span>
                    <span class="clean-step-duration">${step.duration}</span>
                  </div>
                  <h3 class="clean-step-title">${step.title}</h3>
                  <p class="clean-step-desc">${step.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- ========================================================
             SECTION 8: INDUSTRIES / CLIENTS (Client Categories)
             ======================================================== -->
        <section class="clean-block" id="service-industries">
          <div class="clean-block-header">
            <h2 class="clean-block-title">Industries & Client Verticals</h2>
            <p class="clean-block-desc">Bespoke technical solutions tailored to the compliance and operational demands of distinct industries.</p>
          </div>
          <div class="clean-industries-grid">
            ${s.industries.map(ind => `
              <div class="clean-industry-card">
                <div class="clean-ind-icon-wrap">${ind.icon}</div>
                <h3 class="clean-ind-title">${ind.title}</h3>
                <p class="clean-ind-desc">${ind.desc}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- ========================================================
             SECTION 9: FAQS (Interactive Accordion)
             ======================================================== -->
        <section class="clean-block" id="service-faqs">
          <div class="clean-block-header">
            <h2 class="clean-block-title">Frequently Asked Questions</h2>
            <p class="clean-block-desc">Direct answers regarding timelines, intellectual property, pricing, and post-launch support.</p>
          </div>
          <div class="clean-faq-list">
            ${s.faqs.map((faq, i) => `
              <div class="clean-faq-item ${i === 0 ? 'open' : ''}">
                <button type="button" class="clean-faq-header" aria-expanded="${i === 0 ? 'true' : 'false'}">
                  <span class="clean-faq-question">${faq.q}</span>
                  <span class="clean-faq-toggle-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  </span>
                </button>
                <div class="clean-faq-body">
                  <p class="clean-faq-answer">${faq.a}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- ========================================================
             SECTION 10: CTA (Final Contact & Project Kickoff)
             ======================================================== -->
        <section class="clean-cta-box" id="service-cta">
          <div class="clean-cta-badge">Project Kickoff</div>
          <h2 class="clean-cta-title">Ready to engineer your solution?</h2>
          <p class="clean-cta-subtitle">
            Share your requirements with our engineering leads for a clear architectural outline, milestone plan, and scoped proposal within 1 business day.
          </p>
          <div class="clean-cta-actions">
            <a href="scope.html" class="btn-clean-primary">
              <span>Scope your project</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
            <a href="mailto:qubithrs@gmail.com" class="clean-cta-email-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <span>qubithrs@gmail.com</span>
            </a>
          </div>
          <div class="clean-cta-trust-row">
            <span class="clean-trust-pill">&bull; 1 business day response</span>
            <span class="clean-trust-pill">&bull; Full IP ownership transfer</span>
            <span class="clean-trust-pill">&bull; Milestone-based scope</span>
            <span class="clean-trust-pill">&bull; 30-day handover support</span>
          </div>
        </section>
      </div>
    `;

    // Division pager click handler
    const buttons = container.querySelectorAll('.clean-pager-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-service-id');
        if (targetId && targetId !== serviceId) {
          renderCleanService(targetId, true);
        }
      });
    });

    // FAQs Accordion Interactive Toggle Handler
    const faqItems = container.querySelectorAll('.clean-faq-item');
    faqItems.forEach(item => {
      const header = item.querySelector('.clean-faq-header');
      if (header) {
        header.addEventListener('click', () => {
          const isOpen = item.classList.contains('open');
          faqItems.forEach(other => {
            other.classList.remove('open');
            const otherBtn = other.querySelector('.clean-faq-header');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          });
          if (!isOpen) {
            item.classList.add('open');
            header.setAttribute('aria-expanded', 'true');
          }
        });
      }
    });

    // Horizontal 3D Scrolling Carousel for What's Included section
    initWhatsIncluded3DCarousel(container);

    // Velocity-Skew Horizontal Momentum Rail for Engineering Capabilities
    initCapabilitiesVelocitySkew(container);

    // Cursor Spotlight Border Trace for Why Choose QUBITHRS Bento Grid
    initWhyChooseSpotlight(container);

    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initWhatsIncluded3DCarousel(container) {
    if (carouselCleanup) {
      carouselCleanup();
      carouselCleanup = null;
    }

    const section = container.querySelector('#service-whats-included');
    const viewport = container.querySelector('#clean-3d-viewport');
    const track = container.querySelector('#clean-3d-track');
    const dots = Array.from(container.querySelectorAll('#clean-3d-dots .clean-3d-dot'));
    const cards = Array.from(container.querySelectorAll('#clean-3d-track .clean-feature-card'));

    if (!section || !viewport || !track || !cards.length) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = cards.length;
    let offsets = [];
    let step = 380;
    let activeIdx = 0;
    let rafId = 0;
    let scrubRafId = 0;
    let manualOverride = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let dragMoved = 0;
    let scrubTarget = 0;

    function measureCards() {
      const firstLeft = cards[0].offsetLeft;
      offsets = cards.map(c => c.offsetLeft - firstLeft);
      step = offsets.length > 1 ? Math.max(1, offsets[1] - offsets[0]) : Math.max(1, cards[0].offsetWidth);
    }

    function updateTransforms() {
      rafId = 0;
      const sl = track.scrollLeft;
      let closestIdx = 0;
      let closestDist = Infinity;

      for (let i = 0; i < cards.length; i++) {
        const d = (offsets[i] - sl) / step;
        const absD = Math.abs(d);
        if (absD < closestDist) {
          closestDist = absD;
          closestIdx = i;
        }

        const card = cards[i];
        const isActive = absD < 0.42;
        card.classList.toggle('is-active', isActive);

        if (prefersReducedMotion) {
          card.style.transform = '';
          card.style.opacity = '';
          card.style.zIndex = '';
          continue;
        }

        const c = Math.max(-2.5, Math.min(2.5, d));
        const absC = Math.abs(c);
        const rotY = Math.max(-32, Math.min(32, -c * 18));
        const scale = Math.max(0.78, 1.02 - absC * 0.105);
        const z = 24 - absC * 72;
        const shiftX = -c * absC * 12;
        const opacity = Math.max(0.28, 1 - absC * 0.25);

        card.style.transform = `perspective(1100px) translate3d(${shiftX.toFixed(1)}px, 0px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round(20 - absC * 5));
      }

      if (closestIdx !== activeIdx) {
        activeIdx = closestIdx;
      }

      for (let i = 0; i < dots.length; i++) {
        const on = i === activeIdx;
        dots[i].classList.toggle('active', on);
        dots[i].setAttribute('aria-selected', on ? 'true' : 'false');
      }
    }

    function requestUpdate() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateTransforms);
      }
    }

    function scrollToCard(idx) {
      const target = (idx + total) % total;
      manualOverride = true;
      track.classList.remove('is-scrubbing');
      if (scrubRafId) {
        window.cancelAnimationFrame(scrubRafId);
        scrubRafId = 0;
      }
      track.scrollTo({ left: offsets[target] || 0, behavior: 'smooth' });
    }

    function stepScrub() {
      scrubRafId = 0;
      if (manualOverride || isDragging || prefersReducedMotion) {
        track.classList.remove('is-scrubbing');
        return;
      }
      const diff = scrubTarget - track.scrollLeft;
      if (Math.abs(diff) < 0.75) {
        track.scrollLeft = scrubTarget;
        track.classList.remove('is-scrubbing');
        requestUpdate();
        return;
      }
      track.classList.add('is-scrubbing');
      track.scrollLeft += diff * 0.14;
      requestUpdate();
      scrubRafId = window.requestAnimationFrame(stepScrub);
    }

    function onWindowScroll() {
      if (manualOverride || isDragging || prefersReducedMotion) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startTop = vh * 0.78;
      const endTop = -rect.height * 0.25;
      if (rect.top > startTop) {
        scrubTarget = 0;
      } else if (rect.top < endTop) {
        scrubTarget = step * Math.min(3, total - 1);
      } else {
        const p = Math.max(0, Math.min(1, (startTop - rect.top) / Math.max(1, startTop - endTop)));
        scrubTarget = p * step * Math.min(3, total - 1);
      }
      if (!scrubRafId && Math.abs(scrubTarget - track.scrollLeft) > 1) {
        scrubRafId = window.requestAnimationFrame(stepScrub);
      }
    }

    function onTrackScroll() {
      requestUpdate();
    }

    function onWheel(e) {
      if (Math.abs(e.deltaX) > 2) {
        manualOverride = true;
      } else if (e.shiftKey && Math.abs(e.deltaY) > 0) {
        e.preventDefault();
        manualOverride = true;
        track.scrollLeft += e.deltaY;
      }
    }

    function onPointerDown(e) {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      isDragging = true;
      manualOverride = true;
      dragMoved = 0;
      dragStartX = e.clientX;
      dragStartScroll = track.scrollLeft;
      track.classList.remove('is-scrubbing');
      track.classList.add('is-dragging');
    }

    function onWindowPointerMove(e) {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      dragMoved = Math.max(dragMoved, Math.abs(dx));
      track.scrollLeft = dragStartScroll - dx * 1.15;
    }

    function onWindowPointerUp() {
      if (!isDragging) return;
      isDragging = false;
      track.classList.remove('is-dragging');
      if (dragMoved > 6) {
        const nearest = Math.max(0, Math.min(total - 1, Math.round(track.scrollLeft / step)));
        track.scrollTo({ left: offsets[nearest] || 0, behavior: 'smooth' });
      }
    }

    function onTouchStart() {
      manualOverride = true;
      track.classList.remove('is-scrubbing');
    }

    function onKeyDown(e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollToCard(activeIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollToCard(activeIdx - 1);
      }
    }

    function onResize() {
      measureCards();
      requestUpdate();
    }

    cards.forEach((card, idx) => {
      card.addEventListener('click', () => {
        if (dragMoved > 6) {
          dragMoved = 0;
          return;
        }
        if (idx !== activeIdx) {
          scrollToCard(idx);
        }
      });
    });

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => scrollToCard(idx));
    });

    track.addEventListener('scroll', onTrackScroll, { passive: true });
    track.addEventListener('wheel', onWheel, { passive: false });
    track.addEventListener('pointerdown', onPointerDown);
    track.addEventListener('touchstart', onTouchStart, { passive: true });
    viewport.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointermove', onWindowPointerMove);
    window.addEventListener('pointerup', onWindowPointerUp);
    window.addEventListener('pointercancel', onWindowPointerUp);
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let resizeObserver = null;
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(track);
    }

    measureCards();
    updateTransforms();

    carouselCleanup = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrubRafId) window.cancelAnimationFrame(scrubRafId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', onWindowPointerUp);
      window.removeEventListener('pointercancel', onWindowPointerUp);
      window.removeEventListener('scroll', onWindowScroll);
      window.removeEventListener('resize', onResize);
    };
  }

  function initCapabilitiesVelocitySkew(container) {
    if (capabilitiesCleanup) {
      capabilitiesCleanup();
      capabilitiesCleanup = null;
    }

    const section = container.querySelector('#service-capabilities');
    const viewport = container.querySelector('#clean-cap-viewport');
    const track = container.querySelector('#clean-cap-track');
    const dots = Array.from(container.querySelectorAll('#clean-cap-dots .clean-3d-dot'));
    const cards = Array.from(container.querySelectorAll('#clean-cap-track .clean-cap-card'));

    if (!section || !viewport || !track || !cards.length) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = cards.length;
    let lastSL = track.scrollLeft;
    let skewVal = 0;
    let skewRafId = 0;
    let momentumRafId = 0;
    let scrubRafId = 0;
    let scrubTarget = 0;
    let manualOverride = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let lastPointerX = 0;
    let velocityX = 0;

    function syncDots() {
      if (!dots.length || total <= 1) return;
      const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
      const ratio = Math.max(0, Math.min(1, track.scrollLeft / maxScroll));
      const activeIdx = Math.round(ratio * (total - 1));
      dots.forEach((dot, i) => {
        const on = i === activeIdx;
        dot.classList.toggle('active', on);
        dot.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }

    function applySkewFrame() {
      skewRafId = 0;
      skewVal *= 0.85;
      if (Math.abs(skewVal) < 0.06) skewVal = 0;

      if (!prefersReducedMotion) {
        const transform = skewVal
          ? `perspective(900px) skewX(${skewVal.toFixed(2)}deg) scaleY(${(1 - Math.abs(skewVal) * 0.004).toFixed(3)})`
          : '';
        for (let i = 0; i < cards.length; i++) {
          cards[i].style.transform = transform;
        }
      }

      if (skewVal !== 0) {
        skewRafId = window.requestAnimationFrame(applySkewFrame);
      }
    }

    function stepMomentum() {
      momentumRafId = 0;
      if (isDragging || Math.abs(velocityX) < 0.35) {
        velocityX = 0;
        return;
      }
      const prev = track.scrollLeft;
      track.scrollLeft += velocityX;
      velocityX *= 0.92;
      if (track.scrollLeft === prev) {
        velocityX = 0;
        return;
      }
      momentumRafId = window.requestAnimationFrame(stepMomentum);
    }

    function stepScrub() {
      scrubRafId = 0;
      if (manualOverride || isDragging || prefersReducedMotion) return;
      const diff = scrubTarget - track.scrollLeft;
      if (Math.abs(diff) < 0.75) {
        track.scrollLeft = scrubTarget;
        syncDots();
        return;
      }
      track.scrollLeft += diff * 0.14;
      syncDots();
      scrubRafId = window.requestAnimationFrame(stepScrub);
    }

    function onWindowScroll() {
      if (manualOverride || isDragging || prefersReducedMotion) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startTop = vh * 0.78;
      const endTop = -rect.height * 0.25;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const maxScrub = Math.min(maxScroll, maxScroll * 0.48);

      if (rect.top > startTop) {
        scrubTarget = 0;
      } else if (rect.top < endTop) {
        scrubTarget = maxScrub;
      } else {
        const p = Math.max(0, Math.min(1, (startTop - rect.top) / Math.max(1, startTop - endTop)));
        scrubTarget = p * maxScrub;
      }

      if (!scrubRafId && Math.abs(scrubTarget - track.scrollLeft) > 1) {
        scrubRafId = window.requestAnimationFrame(stepScrub);
      }
    }

    function onTrackScroll() {
      const delta = track.scrollLeft - lastSL;
      lastSL = track.scrollLeft;
      if (!prefersReducedMotion && Math.abs(delta) > 0.2) {
        const nextSkew = Math.max(-13, Math.min(13, -delta * 0.32));
        skewVal = Math.abs(nextSkew) > Math.abs(skewVal) ? nextSkew : skewVal * 0.5 + nextSkew * 0.5;
        if (!skewRafId) {
          skewRafId = window.requestAnimationFrame(applySkewFrame);
        }
      }
      syncDots();
    }

    function onWheel(e) {
      if (Math.abs(e.deltaX) > 2) {
        manualOverride = true;
      } else if (e.shiftKey && Math.abs(e.deltaY) > 0) {
        e.preventDefault();
        manualOverride = true;
        track.scrollLeft += e.deltaY;
      }
    }

    function onPointerDown(e) {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      isDragging = true;
      manualOverride = true;
      velocityX = 0;
      if (momentumRafId) {
        window.cancelAnimationFrame(momentumRafId);
        momentumRafId = 0;
      }
      dragStartX = e.clientX;
      lastPointerX = e.clientX;
      dragStartScroll = track.scrollLeft;
      track.classList.add('is-dragging');
    }

    function onWindowPointerMove(e) {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      velocityX = (lastPointerX - e.clientX) * 1.1;
      lastPointerX = e.clientX;
      track.scrollLeft = dragStartScroll - dx * 1.1;
    }

    function onWindowPointerUp() {
      if (!isDragging) return;
      isDragging = false;
      track.classList.remove('is-dragging');
      if (Math.abs(velocityX) > 1.2 && !prefersReducedMotion) {
        momentumRafId = window.requestAnimationFrame(stepMomentum);
      }
    }

    function onTouchStart() {
      manualOverride = true;
      velocityX = 0;
    }

    function scrollToCapDot(idx) {
      manualOverride = true;
      velocityX = 0;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const target = total > 1 ? (idx / (total - 1)) * maxScroll : 0;
      track.scrollTo({ left: target, behavior: 'smooth' });
    }

    function onKeyDown(e) {
      const step = Math.max(260, (cards[0].offsetWidth || 320) + 16);
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        manualOverride = true;
        track.scrollBy({ left: step, behavior: 'smooth' });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        manualOverride = true;
        track.scrollBy({ left: -step, behavior: 'smooth' });
      }
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => scrollToCapDot(idx));
    });

    track.addEventListener('scroll', onTrackScroll, { passive: true });
    track.addEventListener('wheel', onWheel, { passive: false });
    track.addEventListener('pointerdown', onPointerDown);
    track.addEventListener('touchstart', onTouchStart, { passive: true });
    viewport.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointermove', onWindowPointerMove);
    window.addEventListener('pointerup', onWindowPointerUp);
    window.addEventListener('pointercancel', onWindowPointerUp);
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('resize', syncDots, { passive: true });

    syncDots();

    capabilitiesCleanup = () => {
      if (skewRafId) window.cancelAnimationFrame(skewRafId);
      if (momentumRafId) window.cancelAnimationFrame(momentumRafId);
      if (scrubRafId) window.cancelAnimationFrame(scrubRafId);
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', onWindowPointerUp);
      window.removeEventListener('pointercancel', onWindowPointerUp);
      window.removeEventListener('scroll', onWindowScroll);
      window.removeEventListener('resize', syncDots);
    };
  }

  function initWhyChooseSpotlight(container) {
    if (whySpotlightCleanup) {
      whySpotlightCleanup();
      whySpotlightCleanup = null;
    }

    const grid = container.querySelector('#service-why-choose-us .clean-why-grid');
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.clean-why-card'));
    if (!cards.length) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let clientX = -999;
    let clientY = -999;

    function updateSpotlight() {
      rafId = 0;
      const rects = cards.map(card => card.getBoundingClientRect());
      for (let i = 0; i < cards.length; i++) {
        const rect = rects[i];
        cards[i].style.setProperty('--mx', `${(clientX - rect.left).toFixed(1)}px`);
        cards[i].style.setProperty('--my', `${(clientY - rect.top).toFixed(1)}px`);
      }
    }

    function onPointerMove(e) {
      clientX = e.clientX;
      clientY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateSpotlight);
      }
    }

    function onPointerLeave() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      clientX = -999;
      clientY = -999;
      for (let i = 0; i < cards.length; i++) {
        cards[i].style.setProperty('--mx', '-999px');
        cards[i].style.setProperty('--my', '-999px');
      }
    }

    grid.addEventListener('pointermove', onPointerMove, { passive: true });
    grid.addEventListener('pointerleave', onPointerLeave, { passive: true });

    whySpotlightCleanup = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      grid.removeEventListener('pointermove', onPointerMove);
      grid.removeEventListener('pointerleave', onPointerLeave);
    };
  }

  // Auto-init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCleanSpecification);
  } else {
    initCleanSpecification();
  }

  window.initCleanSpecification = initCleanSpecification;
  window.renderCleanService = renderCleanService;
})();
