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
      badge: 'SERVICE 01 • DATA ANALYTICS & BI',
      title: 'Data Analytics & Business Intelligence',
      subtitle: 'Unified cloud data setup, automated ETL pipelines, and clean executive dashboards built to turn scattered business data into clear reporting.',
      overview: 'Our Data Analytics & BI service builds clean data warehouses, automated ETL pipelines, and interactive dashboards tailored to your KPIs. We connect your scattered databases, CRMs, and payment platforms into one reliable reporting layer so teams make decisions using consistent numbers.',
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
      badge: 'SERVICE 02 • AI & AUTOMATION',
      title: 'AI & Intelligent Automation',
      subtitle: 'Practical AI copilots, private RAG document search, and automated business workflows built to reduce repetitive manual work.',
      overview: 'Our AI & Intelligent Automation service builds custom AI assistants, structured document extraction pipelines, and automated multi-step workflows integrated with your business tools. We connect language models securely with your company knowledge base so teams save time on repetitive tasks without unreliable hype.',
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
      badge: 'SERVICE 03 • ENTERPRISE ENGINEERING',
      title: 'Software & Custom Web Development',
      subtitle: 'We engineer high-performance web applications, enterprise portals, ERP systems, CRM solutions, and modern digital platforms tailored to your exact business operations.',
      overview: 'Our software engineering service builds production-grade web applications, corporate portals, and custom business platforms with low-latency performance, clean modular architecture, hardened security, and scalable cloud infrastructure.',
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
      badge: 'SERVICE 04 • SCALABLE CLOUD & DEVOPS',
      title: 'Cloud & DevOps Engineering',
      subtitle: 'Scalable cloud setup, automated CI/CD pipelines, container orchestration, and dependable server reliability built for real-world production.',
      overview: 'Our Cloud & DevOps service delivers scalable cloud setup, automated CI/CD workflows, and server reliability tailored to your software systems. We replace error-prone manual deployments with repeatable pipelines, keep hosting spend practical, and configure clean health monitoring and automated backups.',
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
      badge: 'SERVICE 05 • ZERO-TRUST SECURITY',
      title: 'Cybersecurity & Digital Defense',
      subtitle: 'Harden your web applications, APIs, and cloud servers with Zero-Trust access controls, OWASP security audits, and edge firewall protection.',
      overview: 'Our Cybersecurity & Digital Defense service helps protect web apps, APIs, and server setups against common exploits, misconfigurations, and unauthorized access. We review source code, patch OWASP Top 10 vulnerabilities, configure Cloudflare WAF rules, and enforce clean Zero-Trust permissions.',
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
  let whyStepperCleanup = null;
  let faqAccordionCleanup = null;
  let processTimelineCleanup = null;
  let hero3dCleanup = null;
  let ctaVideoCleanup = null;

  const PROCESS_MEDIA_MAP = {
    'data-analytics': {
      video: 'assets/videos/division-05-api-integration.mp4',
      poster: 'assets/images/division-01-analytics-hero.jpg',
    },
    'ai-automation': {
      video: 'assets/videos/division-03-ai-automation.mp4',
      poster: 'assets/images/project-ai.jpg',
    },
    'software-web': {
      video: 'assets/videos/division-01-web-dev.mp4',
      poster: 'assets/images/project-fintech.jpg',
    },
    'cloud-devops': {
      video: 'assets/videos/division-02-saas-cloud.mp4',
      poster: 'assets/images/project-api.jpg',
    },
    'cybersecurity-defense': {
      video: 'assets/videos/division-06-cybersecurity.mp4',
      poster: 'assets/images/project-cybersecurity.jpg',
    },
  };

  function buildTimelineWords(text) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    return words
      .map((word, idx) => `<span class="htl-w-mask"><span class="htl-w-in">${escapeHtml(word)}${idx < words.length - 1 ? ' ' : ''}</span></span>`)
      .join('');
  }

  function renderTimelineStepCard(step, idx, isTop) {
    return `
      <div class="htl-item ${isTop ? 'htl-item-top' : 'htl-item-bottom'}" data-htl-step="${idx}">
        <div class="htl-stem ${isTop ? 'htl-stem-top' : 'htl-stem-bottom'}" aria-hidden="true">
          ${isTop ? '<span class="htl-dot"></span><span class="htl-bar"></span>' : '<span class="htl-bar"></span><span class="htl-dot"></span>'}
        </div>
        <div class="htl-copy">
          <div class="htl-eyebrow">
            <span>Step ${escapeHtml(step.step)}</span>
            <span class="htl-phase-pill">${escapeHtml(step.duration)}</span>
          </div>
          <h3 class="htl-step-heading">${buildTimelineWords(step.title)}</h3>
          <p class="htl-step-copy">${buildTimelineWords(step.desc)}</p>
        </div>
      </div>
    `;
  }

  /*
   * Technical line-art vectors for Why Choose QUBITHRS interactive ProcessStepper.
   * Ported from floo.design / Marquee portfolio by Andrii Boichuk.
   * © 2026 Andrii Boichuk · https://aboichuk.com · Code: MIT License
   * (https://aboichuk.com/privacy/#license) · ref ab-fbf82ebd
   */
  const PS_ART = [{ "p": [["z", 0, "M308 251.1l-284 0M308 251.1l284 0"], ["d", 1, "M24 251.1l54.8-88.9M24 251.1l54.8 89M592 251.1l-54.8-85.1M592 251.1l-54.8 85.2M275.9 160.4l148.4 12.3M393.3 151.3l143.9 14.7M393.3 351l143.9-14.7M275.9 341.9l148.4-12.3"], ["w", 2, "M430.2 172.4l100.1-6l2.8 .5l2.4 1.8l1.7 4.5l0 154.9l-.5 3.3l-.7 1.4l-2.2 2.2l-2.7 .9l-101.5-6.1l-2.3-1l-1.9-2.2l-1.1-4.5l0-142.6l.7-3l.8-1.3l.9-1.2l2.2-1.4z"], ["l", 2, "M430.2 172.4l100.1-6l2.8 .5l2.4 1.8l1.7 4.5l0 154.9l-.5 3.3l-.7 1.4l-2.2 2.2l-2.7 .9l-4.4-.2l-93.3-5.6l-5-.6l-3-2.9l-1.1-4.5l0-142.6l.7-3l1.7-2.5l2.2-1.4l1.3-.2"], ["l", 3, "M454.6 251.1l.7 8l1 4.6l2.8 7.3l3.9 6.4l6.1 6.4l5.9 3.8l5.2 1.9l5.4 .9l6.8-.4l6.6-2.1l5-2.9l4.5-3.8l4.8-6l3-5.6l2.6-7.7l1.2-8.3l-.3-8.3l-1.3-6.5l-2.2-6.2l-4.8-8.1l-5.2-5.5l-6-4l-5.2-2.1l-6.8-1.1l-5.4 .4l-6.6 1.9l-6.1 3.5l-5.3 4.9l-4.4 6.1l-3.2 7l-2 7.6l-.7 7.9M460.8 251.1l.5 6.4l1.1 4.7l2.4 5.8l3.3 5l3 3.3l4.7 3.4l5.1 2.2l5.4 .8l5.4-.4l4-1.3l5-2.8l3.4-2.9l3.8-4.8l2.3-4.1l1.7-4.6l1.5-8.2l0-5l-1.5-8.1l-2.4-6l-3.4-5.3l-4.2-4.3l-4.9-3.1l-3.9-1.5l-5.5-.8l-4.1 .3l-6.5 2.1l-4.8 3.1l-4.1 4.2l-3.3 5.1l-1.9 4.3l-1.6 6.1l-.5 6.4"], ["h", 3, "M454.6 251.1l.7 8l1 4.6l2.8 7.3l3.9 6.4l6.1 6.4l5.9 3.8l5.2 1.9l5.4 .9l6.8-.4l6.6-2.1l5-2.9l4.5-3.8l4.8-6l3-5.6l2.6-7.7l1.2-8.3l-.3-8.3l-1.3-6.5l-2.2-6.2l-4.8-8.1l-5.2-5.5l-6-4l-5.2-2.1l-6.8-1.1l-5.4 .4l-6.6 1.9l-6.1 3.5l-5.3 4.9l-4.4 6.1l-3.2 7l-2 7.6l-.6 6.3zM460.8 251.1l.5 6.4l1.1 4.7l2.4 5.8l3.3 5l3 3.3l4.7 3.4l5.1 2.2l5.4 .8l5.4-.4l4-1.3l5-2.8l3.4-2.9l3.8-4.8l2.3-4.1l1.7-4.6l1.5-8.2l0-5l-1.5-8.1l-1.7-4.6l-3.2-5.5l-2.9-3.5l-4.6-3.7l-6.4-2.9l-4.1-.7l-4.1 0l-5.4 1.2l-5 2.5l-4.4 3.7l-2.9 3.4l-3.7 6.7l-1.9 6.1l-.8 6.3z"], ["l", 4, "M467 251.1l.7 6.4l1.4 4.5l4 6.5l5.6 4.5l3.9 1.5l4 .6l2.7-.2l4-1.1l4.9-2.9l2.1-2.1l2.8-3.7l1.4-2.8l1.6-4.6l.7-4.9l-.7-8.2l-2.3-6.1l-2.5-3.9l-3.1-3.2l-2.4-1.7l-3.8-1.7l-4-.8l-4.1 .3l-3.9 1.2l-3.7 2.1l-3.2 3l-2.6 3.7l-1.9 4.2l-1.5 6.2l-.1 3.2M473.2 251.1l1.1 6.3l2.9 5.3l4.5 3.5l3.9 1.1l2.7 0l2.6-.7l2.5-1.3l2.2-1.9l1.9-2.4l1.4-2.8l1.2-4.6l-.3-6.5l-.9-3.1l-1.4-2.7l-4.1-4.3l-5.1-2l-2.7 0l-2.6 .6l-4.8 2.9l-3.4 4.9l-1 3l-.6 4.7M479.5 251.1l.5 3.2l1.5 2.7l2.2 1.9l2.6 .8l2.6-.5l2.4-1.6l1.7-2.5l.7-3.1l-.2-3.3l-1.3-2.9l-2-2.1l-1.3-.7l-2.6-.4l-2.6 .8l-2.2 1.9l-1.5 2.7l-.5 3.1"], ["h", 4, "M473.2 251.1l1.1 6.3l2.9 5.3l4.5 3.5l3.9 1.1l2.7 0l2.6-.7l2.5-1.3l2.2-1.9l1.9-2.4l1.4-2.8l1.2-4.6l-.3-6.5l-.9-3.1l-1.4-2.7l-4.1-4.3l-5.1-2l-2.7 0l-2.6 .6l-4.8 2.9l-3.4 4.9l-1.5 6.1zM479.5 251.1l.5 3.2l1.5 2.7l2.2 1.9l2.6 .8l3.9-1.1l2-2.2l1.3-2.8l.2-3.3l-.7-3.1l-1.7-2.5l-2.4-1.7l-4-.2l-2.4 1.4l-1.9 2.3l-.9 3z"], ["o", 4, "M484.5 251.1l.4 1.5l1 1l1.4 0l1-1l.4-1.5l-.4-1.5l-1-.9l-1.4 0l-1 .9z"], ["w", 5, "M361.5 166.6l102.4-6.9l2.9 .5l1.3 .8l2 2.6l.9 3.4l0 167.2l-.5 3.5l-.8 1.6l-1 1.3l-2.5 1.7l-1.5 .3l-103.8-7l-2.4-1.2l-1.9-2.3l-1.1-4.8l0-153l1.5-4.7l.9-1.2l2.3-1.5z"], ["l", 5, "M361.5 166.6l102.4-6.9l2.9 .5l1.3 .8l2 2.6l.9 3.4l0 167.2l-.5 3.5l-.8 1.6l-2.2 2.3l-2.8 1l-103.8-7l-2.4-1.2l-1.9-2.3l-1.1-4.8l0-153l.8-3.3l1.6-2.6l1.1-.9l2.5-.9"], ["l", 6, "M403.4 211.2l43.6-1.4l1.3 .8l.7 1.6l0 79.3l-.4 1.7l-1.2 1l-42.3-1.2l-2.7-.4l-.9-1.2l-.3-76.5l.1-1.7l.8-1.5l1.3-.5M417 206.1l15.4-.5l1.2 .7l.3 1.6l-.2 5.3l-1.3 .8l-15.3 .4l-1.2-.6l-.3-1.7l.2-5.1l1.2-.9"], ["h", 6, "M417 206.1l15.4-.5l1.2 .7l.3 1.6l-.2 5.3l-1.3 .8l-15.3 .4l-1.2-.6l-.3-1.7l.2-5.1z"], ["l", 6, "M407.6 226.5l4.1 .1l.3 5l-.8 1.3l-4-.2l-.3-5l.7-1.2M415.6 229.6l26.6-.5M407.6 229.3l1.8 2.2l4-6M407.6 239.3l4.1 .1l.3 5.1l-.8 1.2l-4-.2l-.3-5l.7-1.2M415.6 242.4l18.3-.1M407.6 242l1.8 2.3l4-6M407.6 252l4.1 .2l.3 5.1l-.8 1.1l-4-.2l-.3-5l.7-1.2M415.6 255.3l26.6 0M407.6 254.8l1.8 2.3l4-6M407.6 264.8l4.1 .2l.3 5.1l-.8 1.1l-4-.2l-.3-5l.7-1.2M415.6 268.1l18.3 .2M407.6 277.6l4.1 .2l.3 5.1l-.8 1.1l-4-.2l-.3-5.1l.7-1.1M415.6 280.9l26.6 .6"], ["w", 7, "M281.9 159.9l104.1-8.1l1.6 .1l2.8 1.4l2 2.8l.9 3.7l0 181.6l-.5 3.8l-.7 1.7l-2.3 2.5l-1.4 .8l-6.1 0l-100.9-7.9l-2.5-1.3l-1.9-2.6l-1.1-5.2l0-164.9l.7-3.6l.8-1.5l.9-1.3l2.3-1.7z"], ["l", 7, "M281.9 159.9l104.1-8.1l1.6 .1l2.8 1.4l2 2.8l.9 3.7l0 181.6l-.5 3.8l-.7 1.7l-2.3 2.5l-1.4 .8l-6.1 0l-100.9-7.9l-2.5-1.3l-1.9-2.6l-1.1-5.2l0-164.9l.7-3.6l1.7-2.8l2.3-1.7l1.3-.3"], ["l", 8, "M306.4 225l30.1-.6l1.3 .7l1 1.2l.7 3.6l0 22.7l-1.2 3.3l-1.2 .9l-1.4 .3l-20.7-.1l-1.2 .5l-5.7 7.8l.4-8.2l-2.5-.2l-1.3-.6l-1-1.2l-.8-3.4l0-22l1.1-3.3l1.1-1l1.3-.4M308.5 234.6l24.4-.3M308.5 241.4l20.8-.1M308.5 248.2l14.2 0M329.3 262l28.5 .2l2.7 1l1.6 3.2l.1 19.4l-1.2 3.4l-1.2 1l-2.9 .3l-.7 .7l1.3 7.3l-6.5-7.9l-22.6-1.1l-1.3-.9l-1.4-3.1l-.1-18.8l1.1-3.4l1.2-1l1.4-.3"], ["w", 9, "M83.7 161.7l169.1-15.5l2.9 .2l2.5 1.9l1.7 3.3l.5 4.1l0 191.9l-.8 3.9l-.9 1.7l-2.3 2.3l-1.4 .5l-170.8-15.4l-2-.6l-1-.8l-2-4.2l-.4-3.5l0-161.6l1.2-5l2.7-2.9z"], ["l", 9, "M83.7 161.7l169.1-15.5l2.9 .2l2.5 1.9l1.7 3.3l.5 4.1l0 191.9l-.8 3.9l-1.9 3l-2.7 1.5l-2.9 0l-167.9-15.4l-2-.6l-1-.8l-2-4.2l-.4-3.5l0-161.6l1.2-5l1.7-2.2l2-1"], ["h", 10, "M79.2 317.6l180.7 12.4l0 26l-180.7-16.5z"], ["l", 10, "M78.8 317.5l181.6 12.5"], ["h", 11, "M83.7 162.3l170.8-15.4l2.7 1.2l1.1 1.3l1.4 3.6l.2 2l0 12.7l-.5 4.1l-1.8 3.5l-2.6 2l-1.4 .4l-170.6 10.8l-1.9-1.1l-.8-1.2l-1.1-4.7l.3-14.2l1.3-2.9l1.9-1.8z"], ["l", 11, "M78.8 189.5l181.6-11.6M85.1 171.2l.3 1.5l.9 .7l.9-.3l.6-1.3l0-1.7l-.6-1.2l-.9-.2l-.9 .9l-.3 1.6M90.1 170.8l.3 1.5l.8 .7l1-.3l.6-1.3l0-1.7l-.6-1.2l-1-.2l-.8 .9l-.3 1.6M95.1 170.4l.3 1.5l.9 .7l.9-.3l.7-1.4l0-1.6l-.7-1.2l-.9-.2l-.9 .9l-.3 1.6M89.3 181.6l-3.5 .3M87.2 179.4l-1.4 2.5l1.4 2.3M92.9 181.4l3.6-.3M95.1 178.8l1.4 2.3l-1.4 2.5M106 176.8l132-9.9l1.4 .2l1.1 1.2l.6 1.8l-.1 2.1l-.8 1.7l-1.2 1.1l-1.4 .2l-129.8 8.8l-2.2 .1l-1-.7l-.6-1.3l.1-3.5l.8-1.3l1.1-.5M85.8 195l162.6-9.4l2.9 0l1.3 .8l.8 1.7l.2 2l0 129.9l-.5 2l-1 1.3l-1.4 .4l-2.9-.1l-162.4-10.5l-1-.8l-.7-3.2l0-110.7l.3-1.7l.8-1.2l1-.5M161.8 190.6l0 127.5M148.5 334.4l.7 3.6l2 2.2l2.3-.1l1-1l.8-1.4l.4-3.7l-.4-1.8l-1.8-2.7l-1.1-.5l-2.3 .7l-.9 1.2l-.7 3.5M158.2 335.2l.7 3.6l2 2.2l1.2 .3l1.2-.4l1-1l.8-1.4l.4-3.7l-.4-1.8l-1.8-2.7l-1.2-.6l-2.3 .8l-.9 1.2l-.7 3.5M168 336l.8 3.6l2 2.3l1.3 .2l2.2-1.3l.8-1.5l.4-3.7l-.4-1.9l-1.8-2.7l-2.5-.5l-1.1 .7l-.9 1.2l-.8 3.6"], ["l", 12, "M128.6 273l.5 6.3l1.4 7.7l-.2 5.5l-.8 .4l-.2-1.1l-1.1-.2l-3.3 1.5l-3.2 .3l-3.9-1.1l-1-.7l-.1-1l3-3.9l.3-1.9l-.6-.4l-3.1 2.3M89.9 303.8l12.7-4.9l.2 5.3l1.1 3.5l1 1.2l7.4-6.1l2.9-.5l6.4 0l3.9-1.8l1.3-1.8l2.8-2.3l1.5-3.3l-1.8 4.6l-.6 11.5l.2 4.8M109.8 230.2l1.5-1.1l.6 .5l-.1 .9l-2.1 .1l-.5 2.5l1.1 3.5l2.2 1.6l-.5 .2l.9 9.2l-.4 6.2l-2.9 7l-.2-.6l-3.2 .1l-2-1.3l.7 .7M136.6 314.1l.9-1.8M153.9 283.2l.3-7l.7-2.6l.9-.1l.3 4.8l.6 .1l-1.3 3.3l-3.4 4.6l-7.1 2.4l-1.2 2.5l-4.9 18.2M126.1 219.4l.6 4.4l-.3 4.5l2.2 6.5l-1.7 2.5l-.1 1.3l-2.7 1.5l.5 1.1l1.4 .9l-1.1 5.6l-1.3 .6l-4.3-.6l-.8 5.1l.9 1.1l8.2 4l2.1 2.5l1.2 2.5l-.2-1l-1.2-1.9l1 1.8l1.3 5.2l2.1 27.4l.7-.2l1.8-2.3l1.2 3.1l1.7 2.2l-2.2-3.3M128.2 217.4l-.7-2.3l.9 3.1l.1 7.2l.8 5.2M102.7 219.7l0-1l-.3 .7l-1.3 5.3l.1 3.7l-.3-1.3l-.9 5.8l-3.3 9.4l.2 7.6l-.7 1.2M137.6 289.6l5.4-12.5l7.8-6.3l.8 .4l0 .7l0-1.1M115.4 230.1l.7-1.9l-2.5 1.5l-.2 .9l.5 .4l1.3-.7M103 217.4l3.1-5.2l2.2-2.1l2.5-1.5l2.6-.9l1.8-.1l3.8 .6l2.2 .9l3.6 2.8l-3-2.4M150.8 283.9l1.4-2.2l.3-4.1l-.9-.8l-2.6 0l0-1.1l1.4-1.3M115.8 273.9l-4.7-9.6l5.3 10.8l.9 1.1l.6-.1l1.7-10l.1-12M129.7 233l.5 3.7l-.4 1.5l.2 2.1l-3 10.6l1.2 7.3l.8 1M123.8 217.5l-1.4 3.8l-1.6 2.5M157.4 277.7l.6-5.5l1-.8l1 .4l-.3 1.6l-1.3 1.5M135.3 293.3l-1.4 2.2l.1-.8M84.4 303.9l1.5-12.5l3.1-17.7l1.9-8.1l2.3-5.4M96.1 301.2l3.4-19.8M115.4 244.5l1.9 1.6l-1-.6M143.3 283.1l2.6-.8l2.6 .5M102.8 298.8l4.4-2.3l3.5-3M95.3 253.2l-.8 4.2l.9 0l3.5-2l1.2-.2l1.4 .6l-.1-.4l2.2 2.9M124.9 225.2l-1 0l-2.2 1.2M120.3 296.8l3.9-.4l1.4-.6M126.9 230.1l1.4 3.3M112.1 229.2l.5 .5M112.1 231.4l.3 3.7M153.9 276.7l-1.3 0M114.6 287.9l-1.6 1.8M116.4 227.9l3.4-3M102.7 303.9l.7 2.4M131 301l1-2M109.7 261l2.1 5M156.3 273l.4-1.9l1-.1l.2 .4l0-.3M125.4 217.1l-1-2.2l.1 .8M127.2 214.3l-1.2-1.5l.8 .7M122.1 301.8l-.5-.4l-.3-1.9l6.2-1.5M130.3 285l-.5-2M140.2 283.9l.2-.8l-.3 .9M130.6 292.5l-1 .3l-1.4 1.3M118 256.6l.3-2.9M147.6 276.5l1.2-.1M103 311.8l1.7-1.9M112.2 241.6l-.1-1.4M143.6 291.7l-.9 3.2M109.8 304.5l-1.6 1.3M139.7 297.5l2.2 .4M119.3 247.4l-1.3-.7M221.8 235.5l2-4.6l.2 1.6l-.5-.7l.8-4.7l-.5-4.8l-1-1.9l-.1-3.7l.8-1.8l-1.5-3.2l-1.7-.8l-5.5 .4l-5.8-.5l-2.1-.7l-1.7-1.9l-1.8 4.9l.3 1.8l.4 .2l1.2-2.5M189.9 303.2l-5-9.6l-.7-3.1l4-22.1l1.6-4.8l1.7-2.9M171 271.1l2.1-4.6l-.3 1l5.4-1.3l1.1 .6l.1 1l-1.8 1.9l-3 1.1l-2.2 5.6M217 262l-.5 1.6l.6-1.8l2.9-2l.4 1.1l1 .6l4.7 5.4l.9-1.3l1.9-5.6l1.7-7.9l1-.3l1.9 .8l10.2 6.7M210.7 319.2l.5-32.2l.5-7.3l1.9-8.9l1.6-3.3l.4 0l.4-2.3M173.6 265.5l1.9-2.2l.9-2l-.9-.6l-4 2.3l.2-6.4l-.7-.7l-.9 1l-1.1 8.3l.2 .3l1.3-1l-1.1 2.9l.9 9.1l4.5 10.9l.6 3.2l-.9 .1l-.2 1.9l1.4 11.6l2.4 9.8l2.3 3.6M193 259.2l8.9-5.3l4.4-1.8l-.9 4.8l-.2 4.6l.6 .5l2.5-1.9l1.5 .2l0-1.7l.5 2.2l.8 1l2.1 8l.6 .4M229.4 234.7l-2.2 1.7l-.6 7.8l3 4.1l.8 3M221.7 257.3l2.4-3.4M233.1 224.5l.5-2.1l-.2 1l-.6 0l.1 1.5l-1.2 2.8l.2-.3l-1.7-1.2l-2.5 .2l-1 1.5l-.6 2.1M184 289.8l-1.5 .1l-.5-3.2l.6-9.2l-1.1-6.4l0 .9l-1 1.3l-.5-1.1l-6.2 1.2M181.4 272.6l.3-.5l-1.1-10.7l-1-.4l-1 .8l-.5 4.4M180.1 273.9l-3.9 2.3l-1.1 2.2l.8-.4l1.5 1l2.6 3.9M210.5 242.9l-1.9-.3l-1.2-2.2l1.6 .5l2.2-.1l.2-1.5l-1.3-.7l-3.9-.5l-.2 .7l1.1 1.5M220.4 237.4l-3 1.7l-5.5-3.1l-2.1-.7l-3.4-2.8l2.5-8.4M194.3 317.4l-.5-24.3l-.8-13.8M205.3 207.7l.8-3.8l6.4-4.1l4.1 .5l1.8-.3l7.2 2.4l3.6 2.3l4.3 7l-.1 4.8l.7 .6l-.5 5M223.9 240.8l1.3-6l1.7 2M222.5 243.8l-3.4 3.6l-3.8 1.9l-2.3 .6l-5.4-.4l-2.8-2.5l-1-2.9l-.7-6.9l-.1-9.9l.5-5.5l.3-1.3l.6-.2l1.9 .2l.9 .6M241.6 290.3l3.2 30.8M184.5 299.7l-.6 .9l1-1.1M206.5 248.6l.4 1.6l-.6 1.7M216.3 238.9l-.5-.3M204.7 263.9l.2-1.7l.1 .3l1-.3l.9-1M188.5 267.3l1-3M176.8 309.8l.8 2.9M226.9 245.3l-.6 4.8M175.6 290.9l.8 3.1l.9 .4l2.3-.4l1.1-.7l1.5-1.8l.2-1M184.6 292.6l.8 1.8M209 249.9l-.1 4.5l.5 3.8M230.7 232.6l.8-4.3M213 221.3l2.3 .1l3.1 1.4M182.9 301.6l-2 .7l-2-.1l-2.7-2l-.7 0M223.6 222.4l-.4-1.4M203.7 220.2l.2-4.7M174.3 293.3l1.6 .2M213.9 239l-1.4 .5l-.8-.4l.1 .6l-.2-.7M208.1 235.1l-2 .2l-2.9 1.5M170.8 278.3l-.2-1.1l.3 1.2M203.2 253.3l-2.2 1.2"], ["o", 12, "M123 230.2l.6 .9l.4-.3l0-1.3l-.8 0zM205.3 224.6l.1 .7l.5 .2l.6-.9l-.6-1l-.5 .3zM214.7 224.7l.6 .9l.7-.9l-.2-.7l-.5-.3l-.4 .3z"]], "t": [["Conversation", 334.6, 135.3, "middle"], ["Requirements", 439.9, 135.3, "middle"], ["Goal", 515.4, 135.3, "middle"]], "n": 13 }, { "p": [["z", 0, "M308 186.1l-284 0M308 186.1l284 0"], ["d", 1, "M24 186.1l57-40.8M24 186.1l61 137.8M592 186.1l-59.7-59.6M592 186.1l-57 114.9M260.4 128.3l161.9 7.3M370.1 116.9l162.2 9.6M373.8 319.4l161.2-18.4M264.1 310.4l160.9-15.6"], ["w", 2, "M427.9 135.1l97.6-8.1l2.8 .5l2.3 1.8l.9 1.4l.9 3.2l.1 3.5l2.4 155.2l-1.1 4.8l-2.1 2.3l-1.3 .6l-2.8 .3l-93.8-5.3l-4.8-.6l-2.1-1.7l-1.5-2.7l-.5-3.1l-2.5-143.1l.6-4.7l1.6-2.5l2.1-1.5z"], ["l", 2, "M427.9 135.1l97.6-8.1l2.8 .5l2.3 1.8l.9 1.4l.9 3.2l.1 3.5l2.4 153.4l-.5 5.1l-.6 1.5l-2.1 2.3l-1.3 .6l-2.8 .3l-93.8-5.3l-4.8-.6l-2.1-1.7l-1.5-2.7l-.5-3.1l-2.5-144.7l1.3-4.5l1.9-2l2.3-.9"], ["l", 3, "M453 214.9l.5 6.5l1.8 7.8l3.1 7.2l4.1 6.3l4 4.3l5.7 4.1l6.3 2.6l6.6 .9l4-.3l3.9-.9l5.1-2.2l4.7-3.2l4.2-4.2l4.4-6.4l3.2-7.5l1.6-6.5l.7-6.8l-.7-10.2l-1.1-5l-3-7.7l-4.1-6.8l-5.2-5.5l-5.9-4l-5.2-2.1l-6.6-1l-5.3 .5l-6.4 2.1l-5.8 3.6l-5.1 5.1l-3.4 4.9l-3.8 8.5l-1.8 7.8l-.5 8.1M459 214.8l.9 8.1l1.9 6.1l2.9 5.6l2.7 3.6l3.1 3l4.7 3.2l3.8 1.5l5.3 .8l5.3-.5l3.9-1.3l4.8-2.9l3.3-3l2.8-3.6l3.6-7.2l1.4-4.8l.9-6.7l-.5-8.5l-1.1-4.9l-2.5-6.1l-3.4-5.4l-4.2-4.3l-4.8-3.1l-3.9-1.5l-5.3-.7l-5.3 .6l-5.1 2l-3.5 2.3l-4.1 4.1l-3.3 5l-2.5 5.8l-1.2 4.7l-.6 8.1"], ["h", 3, "M453 214.9l.5 6.5l1.8 7.8l3.1 7.2l4.1 6.3l4 4.3l5.7 4.1l6.3 2.6l6.6 .9l4-.3l3.9-.9l5.1-2.2l4.7-3.2l4.2-4.2l4.4-6.4l3.2-7.5l1.6-6.5l.7-6.8l-.7-10.2l-1.1-5l-3-7.7l-4.1-6.8l-5.2-5.5l-5.9-4l-5.2-2.1l-6.6-1l-5.3 .5l-6.4 2.1l-5.8 3.6l-4.2 4l-4.3 6l-3.3 7l-2.3 9.3l-.5 6.5zM459 214.8l.9 8.1l1.9 6.1l2.9 5.6l2.7 3.6l3.1 3l4.7 3.2l3.8 1.5l5.3 .8l5.3-.5l3.9-1.3l4.8-2.9l3.3-3l2.8-3.6l3.6-7.2l1.4-4.8l.9-6.7l-.5-8.5l-1.1-4.9l-2.5-6.1l-3.4-5.4l-4.2-4.3l-4.8-3.1l-3.9-1.5l-5.3-.7l-5.3 .6l-5.1 2l-3.5 2.3l-4.1 4.1l-3.3 5l-2.5 5.8l-1.2 4.7l-.6 6.5z"], ["l", 4, "M481 170.6l.3 1.5l.9 1l1.2 .4l1.2-.5l.9-1.1l.3-1.6l-.3-1.5l-.9-1.1l-1.3-.3l-1.2 .5l-.8 1.1l-.3 1.6M483.4 173.5l0 .9M483.6 184.8l.1 5.3M484.5 238.9l.1 5.2M461 214.8l4-.1M503.9 214.2l4.3 0M467.3 194.1l2.1 2.5M500.6 193l-2 2.8M468 235.3l2-2.6M501.3 235.5l-2.1-2.7M483.7 190.1l5.3 24.3l-4.5 24.5l-5.2-24.4l4.4-24.4"], ["h", 4, "M483.7 190.1l5.3 24.3l-9.7 .1z"], ["l", 4, "M482.7 214.5l.4 1.2l1 .5l1-.5l.4-1.2l-.4-1.3l-1-.5l-1 .6l-.4 1.2"], ["w", 5, "M352.4 131.6l97.9-8.9l2.9 .5l2.3 1.9l.9 1.5l1 5.3l2.8 168.6l-.4 3.6l-.7 1.6l-2.1 2.4l-1.3 .6l-2.8 .3l-97.8-6.6l-2.3-1.2l-1.8-2.3l-1.2-4.9l-2.8-154.5l.1-1.7l1.1-3l.9-1.3l2.1-1.6z"], ["l", 5, "M352.4 131.6l97.9-8.9l2.9 .5l2.3 1.9l.9 1.5l1 5.3l2.8 164.8l-.4 7.4l-1.6 2.9l-1.2 1.1l-1.3 .6l-2.8 .3l-97.8-6.6l-2.3-1.2l-1.8-2.3l-1.2-4.9l-2.8-154.5l.1-1.7l1.1-3l1.9-2.2l2.3-1"], ["l", 6, "M387.7 176.4l30.4-1.5l.8 1.2l.8 46.7l0 3.6l-.6 1.3l-30.4 .1l-.7-1.2l-.1-1.7l-.8-45.5l0-1.7l.6-1.3M387.1 176.4l32.7 51.3M418.8 174.9l-30.8 52.9"], ["h", 6, "M423.5 174.7l18.1-.9l1.1 .9l.5 22.1l-.5 1.7l-2.7 .4l-16.7 .2l-.5-1.6l-.3-21.8z"], ["l", 6, "M423.5 174.7l18.1-.9l1.1 .9l.5 22.1l-.5 1.7l-2.7 .4l-16.7 .2l-.5-1.6l-.3-21.8l1-1M423.6 203.1l19.3-.3l.4 1.7l.4 21.9l-.7 1.2l-19.4-.1l-.7-21.3l0-1.8l.7-1.3M422.9 203.1l20.8 24.5M443.3 202.6l-20 25.1"], ["w", 6, "M388.4 175.4l8.1-3.6l1.1 4.6l-8.1 3.6zM428.1 173.5l7.3-2.3l.8 4.3l-7.3 2.2z"], ["l", 6, "M388.4 175.4l8.1-3.6l1.1 4.6l-8.1 3.6l-1.1-4.6M428.1 173.5l7.3-2.3l.8 4.3l-7.3 2.2l-.8-4.2"], ["h", 6, "M388.2 241.5l1.4 4.7l2 2.1l1.2 .5l1.3 .1l2.4-.9l1.8-2.3l.8-3.2l-1-5l-.8-1.3l-2.2-1.7l-2.5-.2l-2.3 1.3l-.9 1.2l-1 3z"], ["o", 6, "M415.8 241.8l.6 3.3l1.7 2.7l1.2 .9l2.6 .7l1.3-.3l2.2-1.7l1.5-2.9l.2-1.7l-.3-3.5l-.7-1.6l-1.9-2.4l-1.3-.7l-2.6-.2l-2.4 1.4l-1.6 2.6l-.4 1.6z"], ["l", 6, "M388.2 241.5l1.4 4.7l2 2.1l1.2 .5l1.3 .1l2.4-.9l1.8-2.3l.8-3.2l-.4-3.4l-1.4-2.9l-2.2-1.7l-1.3-.3l-1.2 .1l-2.3 1.3l-1.5 2.6l-.6 3.3M401.8 241.6l1.4 4.8l2.1 2.1l1.2 .5l1.3 .1l2.5-.9l1-1l1.4-2.9l.2-3.4l-.9-3.3l-2-2.4l-2.4-1l-2.6 .6l-1.1 .9l-1.5 2.6l-.6 3.3M415.8 241.8l.1 1.7l1.3 3.1l.9 1.2l2.5 1.4l1.3 .2l2.5-1l1.9-2.4l.6-1.5l-.1-5.2l-1.5-2.9l-2.4-1.8l-2.6-.2l-2.4 1.4l-1.6 2.6l-.5 3.4M431.7 233.4l11 0l1.1 1.1l.3 16.2l-.4 1.7l-8.3 .1l-4-.4l-.5-1.6l-.2-16.1l1-1M433.6 237.2l6.7 0l1.2 .5l.2 1.7l-.7 1.2l-6.7-.1l-1.3-.4l-.1-1.7l.7-1.2M433.7 242.9l5.2 .1l.6 1.2l-.7 1.2l-5.1-.1l-.7-1.3l.7-1.1M433.8 247.7l6.8 .1l.4 1.5l-1.3 .4l-5.5-.1l-1.1-.7l.7-1.2M388.9 259.8l.3 1.7l1.9 2.3l1.2 .2l1.2-.5l.9-1.1l.5-3.3l-.5-1.6l-1-1.2l-1.2-.5l-1.3 .1l-1.8 2.2l-.2 1.7M397.4 264.2l3.3-8.2l3.6 8.4l-6.9-.2M408 256.1l3.9 .1l1.1 .6l.3 6.9l-1 .9l-3.9-.1l-1.1-.6l-.3-6.9l1-.9M417.8 256.8l24.7 .6l1.4 .4l.4 3.6l-.4 3.4l-1.4 .3l-24.7-.8l-.9-1.2l-.1-1.8l0-3.5l1-1"], ["h", 6, "M417.8 256.8l24.7 .6l1.4 .4l.4 3.6l-.4 3.4l-1.4 .3l-24.7-.8l-.9-1.2l-.1-5.3z"], ["w", 7, "M266 127.7l97.2-10.1l2.8 .5l1.3 .9l2 2.8l1 5.8l3.3 182l-1.1 5.6l-2.1 2.6l-1.3 .7l-4.3 .2l-94.5-7.7l-2.4-.6l-1.1-.8l-1.8-2.6l-1-3.4l-.2-5.4l-3.2-160.2l.6-5.4l1.5-2.9l2.1-1.7z"], ["l", 7, "M266 127.7l97.2-10.1l2.8 .5l1.3 .9l2 2.8l1 5.8l3.3 182l-1.1 5.6l-2.1 2.6l-2.7 1l-2.9-.1l-94.5-7.7l-2.4-.6l-1.1-.8l-1.8-2.6l-1-3.4l-.2-5.4l-3.2-162l.6-3.6l1.5-2.9l2.1-1.7l1.2-.3"], ["l", 8, "M283.8 166.4l60.4-3.8l1.4 .1l2.4 1.9l1.3 3.4l.2 3.9l1.9 101.2l-.1 2l-1.1 3.4l-2.4 2l-60.5-2.6l-2.5-.4l-2.1-1.9l-1.2-3.3l-.1-1.9l-1.9-96.4l.4-3.6l.7-1.6l2-2.1l1.2-.3M284.9 185.3l1 5.3l1.6 2.7l2.2 1.7l1.2 .3l1.3 .1l2.3-.9l2.1-2.2l.7-1.4l1.2-5.2l-.3-3.7l-1.9-4.7l-3.3-2.5l-2.5 0l-1.2 .5l-2.1 1.9l-1.5 2.8l-.8 5.3M289.3 182.3l1.2 2.9l1.2 .4l1.1-.5l.8-1.3l.3-1.7l-.4-1.7l-.8-1.2l-1.2-.4l-1.1 .6l-.8 1.2l-.3 1.7M287.6 191.4l.7-1.5l1.1-.9l2.3-.7l2.4 .5l1.1 .9l.7 1.4M303.5 178.8l24.6-1.2l1.3 .5l.4 1.8l-.7 1.5l-1.3 .3l-23.4 1.1l-1.2-.1l-.9-1.2l.1-1.8l1.1-.9M303.7 186.8l15.6-.6l.9 1.2l-.1 1.9l-1.1 .9l-15.6 .5l-.9-1.2l.1-1.8l1.1-.9"], ["h", 8, "M335.1 177.2l6.7-.1l1.1 1l.9 3.5l-.5 1.8l-1 1.3l-1.3 .5l-6.7 .1l-1.2-1l-.7-1.6l-.1-1.9l.5-1.8l1-1.3z"], ["l", 8, "M335.1 177.2l6.7-.1l1.1 1l.9 3.5l-.5 1.8l-1 1.3l-1.3 .5l-5.4 .2l-1.3-.1l-1.2-1l-.7-1.6l-.1-1.9l.5-1.8l1-1.3l1.3-.5M280.1 203.3l69.9-1.8M286.9 211l12.5-.2l.9 1.1l.8 28l-.4 1.8l-1.1 .7l-12.5-.3l-.9-1.1l-.7-27.6l.3-1.7l1.1-.7M285.5 216.6l15.1-.2M288.8 221l8.5-.1l1 .9l-.2 1.7l-9.7 .1l-.5-1.6l.9-1M288.9 226.6l6.1 .2l.5 1.5l-.9 1.1l-6.1-.2l-.5-1.6l.9-1M289.6 234.4l3.6 0l1.2 .6l.5 1.6l-.4 1.6l-1.1 .7l-3.6 0l-1.1-.6l-.5-1.6l.3-1.6l1.1-.7M307.8 210.6l13-.2l1 1.2l.7 28.6l-.4 1.7l-1.1 .7l-13-.2l-1-1.2l-.7-28.1l.4-1.8l1.1-.7M306.4 216.3l15.7-.2M309.7 220.8l9-.1l1 .9l-.3 1.7l-1.2 .3l-7.7 .1l-1.2-.2l-.5-1.6l.9-1.1M309.9 226.5l6.3 .2l.5 1.6l-.9 1.1l-6.4-.2l-.5-1.6l1-1.1M310.6 234.5l3.8 0l1.2 .6l.5 1.6l-.4 1.7l-1.1 .7l-3.8 0l-1.2-.6l-.5-1.6l.4-1.7l1.1-.7"], ["h", 8, "M329.6 210.2l12.1-.3l1.4 .1l1.1 1.2l.7 27.2l-.4 3.8l-1.2 .7l-12.2-.1l-1.3-.1l-1.1-1.2l-.7-26.9l.4-3.7z"], ["l", 8, "M329.6 210.2l12.1-.3l1.4 .1l1.1 1.2l.7 29.2l-.4 1.8l-1.2 .7l-13.5-.2l-1.1-1.2l-.7-28.8l.4-1.8l1.2-.7M328.1 216l16.3-.2M332.8 228.8l2.5 3.5l4.7-8.2M301.6 226.6l4.2-.1M303.8 224.3l2 2.2l-1.9 2.3M323.1 226.5l4.4 0M325.4 224.2l2.1 2.3l-2 2.3M287.2 263.4l4.1-3.7l2.4-.6l2.3 1.2l7.7 6.6l6.2 2.3l3.9 .1l3.6-1.6l8.6-7.9l7.3-4l2.5-1l2.7-.4l6.7 1.5M286.6 273.4l59 2.5"], ["o", 8, "M292.7 259.1l.4 1.2l.8 .5l.8-.4l.3-1.2l-.4-1.2l-.8-.5l-.8 .4zM314 268.9l.3 1.2l.9 .5l.8-.5l.3-1.2l-.3-1.2l-.9-.5l-.8 .5zM335.7 254.5l.4 1.2l.8 .6l.9-.5l0-2.5l-.9-.5l-.9 .5z"], ["w", 9, "M85.4 144.9l155.3-16.4l4.1 .1l2.4 1.9l1.6 3.3l.6 4.2l3.9 194l-.2 4.2l-1.2 3.6l-2.2 2.3l-1.3 .5l-156.5-17.9l-2.9-.4l-1.8-1.3l-1.9-4.2l-.5-3.5l-3.6-158.7l.4-7l1.2-2.8l1.7-1.6z"], ["l", 9, "M85.4 144.9l155.3-16.4l4.1 .1l2.4 1.9l1.6 3.3l.6 4.2l3.8 187.5l-.1 10.7l-1.2 3.6l-1 1.3l-1.2 1l-2.6 .6l-155.2-18l-2.9-.4l-1.8-1.3l-1.9-4.2l-.5-3.5l-3.6-158.7l.1-5.3l.8-3.2l1.5-2.3l1.8-.9"], ["h", 10, "M84.8 301.3l167.7 14.8l.5 26.5l-167.7-19.3z"], ["l", 10, "M84.5 301.3l168.5 14.9"], ["l", 11, "M86.2 152l150-14.5l5.4-.5l1.3 .3l.9 1.5l.3 8.6l3.1 154.2l0 4.3l-.5 1.8l-1.2 .7l-4.1-.3l-150.7-12.2l-1.9-.5l-.6-1.4l-.2-5.4l-3-132.5l.4-3.4l.8-.7M92.7 324.7l.5 21.6M96.6 325.2l.5 21.7M245.3 342.5l.5 25.5M250.7 343.1l.6 25.7"], ["l", 12, "M90.6 345.9l7.7 1.1l1.9 .8l.1 5.2l-1 .2l-8.7-1.3l-.6-3.2l0-1.8l.6-1M242.1 367.5l12.3 1.8l1.3 .7l.3 4.3l-.3 1.9l-1.3 .2l-12.3-1.9l-.7-1.6l-.1-2.1l0-2.1l.8-1.2"], ["l", 13, "M92.6 161.1l8.6-.7l.6 14.1l-.8 .6l-7.7 .5l-.7-.7l0-13.8M104.6 167.4l8.9-.6l.6 14.3l-.9 .6l-7.9 .4l-.7-.6l0-14.1"], ["h", 13, "M104.6 167.4l8.9-.6l.6 14.3l-.9 .6l-6.9 .4l-1 0l-.7-.6l-.3-12.6z"], ["l", 13, "M120.8 157.4l9.3-.7l.5 14.6l-.8 .6l-8.3 .5l-.7-.7l0-14.3M135.8 163.8l9.6-.7l.6 14.8l-.9 .7l-8.5 .5l-.8-.8l0-14.5M155.6 155.8l10.1-.9l.5 15.2l-.9 .7l-8.9 .6l-.8-.8l0-14.8"], ["h", 13, "M155.6 155.8l10.1-.9l.5 15.2l-.9 .7l-8.9 .6l-.8-.8l-.3-13.3z"], ["l", 13, "M170.4 162.5l10.3-.8l.4 1.7l.2 13.8l-.9 .6l-8.1 .5l-1.1 0l-.9-.7l-.3-13.5l.4-1.6M228.4 151l11.7-.9l.4 1.8l.3 14.6l-1.1 .7l-10.5 .7l-1-.8l-.2-14.4l.4-1.7"], ["h", 13, "M228.4 151l11.7-.9l.4 1.8l.3 14.6l-1.1 .7l-10.5 .7l-1-.8l-.2-14.4z"], ["l", 13, "M93.7 268.5l8.6 .4l.6 14.1l-.8 .5l-7.7-.5l-.7-.8l-.3-10.6l.3-3.1M108.3 274.1l9 .5l.5 14.3l-.8 .5l-7.9-.6l-.8-.8l0-13.9"], ["h", 13, "M108.3 274.1l9 .5l.5 14.3l-.8 .5l-7-.5l-.9-.1l-.8-.8l-.3-12.5z"], ["l", 13, "M124.2 279.9l9.3 .6l.6 14.5l-.9 .5l-6.2-.4l-2.1-.2l-.7-.8l-.3-10.9l.3-3.3M140.4 273.2l9.6 .5l.6 14.9l-.9 .5l-6.4-.4l-2.1-.2l-.8-.8l-.3-11.1l.3-3.4"], ["l", 14, "M96.1 246.9l6.2-18.2l1.9-4l1.6-1.9l1-.2l1.8 1.7l6.1 12.9l1.6 2.3l1 .5l1-.3l.9-1l1.8-4.4l5.8-21.6l2.2-4l1-.3l1.1 .5l1.7 2.3l7.2 14.5l2 1.7l1-.2l1.9-1.9l2.1-4.3l5.9-16.1l2.2-4.3l4.8-5l9.9-5.3M118.1 239.9l6.1 15.2l3 5.4l1.7 2l2.1 .9l2-.2l8.1-3.7l3.2-.3l2.1 1l3 2.6l9.1 11.3M93.9 246.8l.2 1.8l1.4 2.3l1 .2l.9-.5l1-2.8l0-1.8l-1.2-2.8l-.9-.5l-1 .1l-1.3 2.3l-.1 1.7M103.8 222.6l.3 1.8l1.4 2.3l1 .2l.9-.6l1.1-2.8l0-1.8l-1.2-2.8l-1-.6l-1.8 1.1l-.7 3.2"], ["h", 14, "M103.8 222.6l.9 3.2l.8 .9l1 .2l.9-.6l1.1-2.8l-.5-3.4l-.7-1.2l-1-.6l-1.8 1.1l-.5 1.5z"], ["l", 14, "M115 239.9l.2 1.8l1.3 2.8l2 1l1-.5l1.4-2.4l.3-3.6l-.4-1.7l-1.5-2.5l-1-.5l-2 .9l-.7 1.2l-.6 3.5M126.8 208.6l.9 3.2l.9 .9l1.1 .2l.9-.6l1.2-2.9l-.5-3.5l-.8-1.2l-1-.6l-1.9 1.2l-.8 3.3"], ["h", 14, "M126.8 208.6l.9 3.2l.9 .9l1.1 .2l1.7-1.8l.4-1.7l-.5-3.5l-1.8-1.8l-1.9 1.2l-.6 1.5z"], ["l", 14, "M140.1 227.4l.9 3.3l1 .9l1 .2l1-.5l.8-1.3l.4-3.5l-1.3-3l-1.1-.6l-1 .2l-1.5 2.5l-.2 1.8M152.8 200.2l.3 1.8l1.6 2.4l1.1 .2l1-.6l.8-1.3l.4-3.7l-1.3-2.9l-1.1-.6l-1.1 .3l-1.5 2.5l-.2 1.9"], ["h", 14, "M152.8 200.2l1 3.3l.9 .9l1.1 .2l1-.6l.8-1.3l.4-1.8l-.5-3.6l-.8-1.2l-1.1-.6l-1.1 .3l-1.5 2.5z"], ["l", 14, "M166.3 190.5l.2 1.9l1.5 3l1 .7l1.2 .1l1.1-.5l1-1.1l1-3.4l-.5-3.9l-.7-1.5l-1-1l-1.2-.4l-2.1 1l-1.4 3.1l-.1 2M126.6 262.5l.9 3.3l.9 1l1 .2l1-.5l1.1-2.9l0-1.8l-1.3-2.9l-1-.6l-1 .1l-1.4 2.4l-.2 1.7M142.3 259.3l.9 3.4l.9 .9l1.1 .3l1-.6l1.2-2.9l-.5-3.6l-.9-1.2l-1-.7l-1 .2l-.9 .9l-.8 3.3M155.9 274l.3 1.9l1.6 2.5l1.1 .3l1.1-.6l1.2-2.9l-.1-1.9l-1.3-3l-1.1-.7l-1.1 .2l-.9 .9l-.8 3.3"], ["W", 15, "M159.2 229.2l10.3 .7l4.4 11.5l-11-.2z"], ["l", 16, "M159.2 229.2l10.3 .7l4.4 11.5l-11-.2l-3.7-12"], ["W", 15, "M206.2 217.5l1.4-.1l0 1l-1.3 0zM205 217.8l3.9-.1l0 1l-3.9 0zM203.9 218.1l6.2-.1l0 1l-6.2 .1zM202.8 218.5l8.6-.2l0 .9l-8.6 .2zM201.9 218.8l10.6-.2l0 .9l-10.6 .2zM201.1 219.1l12.4-.2l.1 .9l-12.5 .3zM200.5 219.5l13.5-.3l0 .9l-13.5 .3zM200.1 219.8l14.3-.3l0 .9l-14.3 .3zM199.6 220.1l15-.3l0 .9l-15 .3zM199.1 220.4l15.7-.3l0 .9l-15.7 .3zM198.8 220.7l16.3-.3l.1 .9l-16.3 .4zM198.7 221l16.6-.3l0 1l-16.6 .3zM198.5 221.4l17-.4l0 1l-17 .3zM198.5 221.7l17.3-.4l0 1l-17.3 .3zM198.7 222l17.2-.4l0 1l-17.2 .3zM198.7 222.3l17.6-.4l0 1l-17.6 .3zM199 222.6l17.5-.3l.1 .9l-17.6 .3zM199.1 222.9l17.8-.3l0 .9l-17.7 .3zM199.3 223.2l17.9-.3l0 .9l-17.8 .3zM199.5 223.5l17.9-.3l0 .9l-17.9 .3zM199.7 223.8l17.9-.3l0 .9l-17.9 .4zM199.7 224.1l18-.3l0 .9l-18 .4zM199.7 224.4l18.1-.3l0 .9l-18.1 .4zM199.7 224.8l18.3-.4l0 .9l-18.3 .4zM199.7 225.1l18.5-.4l0 .9l-18.5 .4zM199.6 225.4l18.6-.4l0 .9l-18.6 .4zM199.4 225.7l18.9-.4l.1 1l-19 .3zM199.4 226l19.1-.4l0 1l-19.1 .3zM199.4 226.3l19.1-.4l0 1l-19.1 .3zM199.2 226.6l19.3-.3l0 .9l-19.3 .4zM199.2 226.9l19.3-.3l0 .9l-19.3 .4zM199.2 227.3l19.2-.4l0 .9l-19.1 .4zM199.2 227.6l19.2-.4l0 .9l-19.1 .4zM199.2 227.9l19.2-.4l0 .9l-19.1 .4zM199.3 228.2l19.1-.4l0 .9l-19.1 .4zM199.3 228.5l19-.4l0 1l-19 .3zM199.3 228.8l19-.4l0 1l-19 .3zM199.3 229.1l19-.4l0 1l-19 .3zM199.3 229.4l18.8-.3l0 .9l-18.8 .4zM199.2 229.7l18.9-.3l0 .9l-18.9 .4zM199.2 230l18.7-.3l.1 .9l-18.8 .4zM199 230.4l18.9-.4l.1 .9l-18.9 .4zM199.1 230.7l18.8-.4l.1 .9l-18.9 .4zM198.9 231l18.9-.4l0 1l-18.9 .3zM198.9 231.3l18.9-.4l.1 1l-19 .3zM198.7 231.6l19-.4l0 1l-19 .3zM198.6 231.9l18.9-.3l.1 .9l-19 .4zM198.5 232.2l18.9-.3l0 .9l-18.9 .4zM198.3 232.6l18.9-.4l.1 .9l-19 .4zM198.3 232.9l18.8-.4l0 .9l-18.8 .4zM198.5 233.2l18.4-.4l.1 .9l-18.5 .4zM198.6 233.5l18.2-.4l0 1l-18.2 .3zM198.7 233.8l17.9-.4l.1 1l-17.9 .3zM198.9 234.1l17.6-.3l0 .9l-17.5 .3zM198.9 234.4l17.4-.3l.1 .9l-17.4 .3zM199.1 234.7l17.1-.3l0 .9l-17 .3zM199.1 235l16.9-.3l.1 .9l-16.9 .4zM199.2 235.3l16.7-.3l.1 .9l-16.8 .4zM199.3 235.6l16.3-.3l0 1l-16.3 .3zM199.3 236l16.1-.4l.1 1l-16.2 .3zM166.9 236.9l.6 0l0 .9l-.6 0zM199.3 236.3l16-.3l0 .9l-16 .3zM166.9 237.2l.8 0l0 .9l-.8 0zM199.3 236.6l15.8-.3l.1 .9l-15.9 .3zM167 237.5l.9 0l0 .9l-.9 0zM199.4 236.9l15.6-.3l0 .9l-15.5 .3zM162.1 237.9l.7 0l0 .9l-.6 .1zM167 237.8l1.2 0l.1 .9l-1.3 .1zM199.4 237.2l15.5-.3l0 .9l-15.4 .3zM162.2 238.2l1 0l0 .9l-1 .1zM167 238.1l1.6 0l0 .9l-1.6 .1zM199.4 237.5l15.3-.3l.1 .9l-15.3 .3zM162.2 238.5l1.1 0l0 1l-1.1 0zM167 238.4l1.8 0l0 .9l-1.8 .1zM199.6 237.8l15-.3l0 1l-14.9 .2zM162.2 238.9l1.4-.1l0 1l-1.4 0zM167 238.8l1.9-.1l0 1l-1.9 0zM199.6 238.1l14.8-.3l0 1l-14.7 .3zM162.2 239.2l1.8-.1l.1 1l-1.9 0zM166.9 239.1l2.1-.1l0 1l-2.1 0zM199.8 238.4l14.6-.3l0 1l-14.5 .3zM162.2 239.5l2.2-.1l0 1l-2.2 0zM166.7 239.4l2.5-.1l0 1l-2.5 0zM200 238.7l14.3-.2l0 .9l-14.3 .3zM162.2 239.8l2.7-.1l0 1l-2.7 0zM166.5 239.7l2.9-.1l0 1l-2.8 0zM200.1 239l14.2-.2l0 .9l-14.2 .3zM162.2 240.1l3.5-.1l0 1l-3.5 0zM165.8 240l3.7 0l0 .9l-3.7 .1zM200.5 239.3l13.8-.2l0 .9l-13.8 .3zM162.2 240.4l7.5-.1l0 .9l-7.5 .1zM200.9 239.7l13.4-.3l0 .9l-13.4 .3zM162.2 240.7l7.7-.1l0 .9l-7.7 .1zM203.2 239.9l11.1-.2l0 .9l-11.1 .2zM162.2 241l7.8-.1l.1 .9l-7.9 .2zM204 240.2l10.3-.2l0 .9l-10.2 .2zM162.2 241.3l8-.1l0 .9l-8 .2zM204.2 240.5l10.2-.2l0 1l-10.1 .2zM162.2 241.6l8-.1l0 .9l-8 .2zM204.4 240.8l10-.2l.1 1l-10.1 .2zM162.2 242l8.1-.2l0 .9l-8 .2zM204.5 241.1l10.1-.2l0 1l-10.1 .2zM162.4 242.3l8.1-.2l0 .9l-8.1 .2zM204.5 241.4l10.3-.2l0 1l-10.3 .2zM162.4 242.6l8.1-.2l0 .9l-8 .2zM204.5 241.8l10.4-.2l.1 .9l-10.5 .2zM162.4 242.9l8.3-.2l0 1l-8.2 .1zM204.5 242.1l11-.2l0 .9l-11 .2zM162.6 243.2l8.1-.2l0 1l-8 .1zM204.5 242.4l11.2-.2l0 .9l-11.2 .2zM162.6 243.5l8.2-.2l.1 1l-8.2 .1zM204.4 242.7l11.5-.2l0 .9l-11.5 .2zM162.9 243.8l8-.1l0 .9l-8 .1zM204.4 243l11.7-.2l0 .9l-11.7 .2zM163.1 244.1l7.8-.1l0 .9l-7.8 .1zM204.3 243.3l11.9-.2l0 .9l-11.9 .2zM163.4 244.4l7.5-.1l0 .9l-7.5 .2zM204.1 243.6l12.1-.2l0 .9l-12.1 .3zM163.7 244.7l7.3-.1l0 .9l-7.3 .2zM203.9 243.9l12.5-.2l0 .9l-12.4 .3zM164.2 245l6.8-.1l0 .9l-6.8 .2zM203.9 244.3l12.8-.3l.1 .9l-12.8 .3zM164.5 245.3l6.5-.1l0 .9l-6.4 .2zM203.8 244.6l13.4-.3l0 .9l-13.4 .3zM164.8 245.6l6.4-.1l0 .9l-6.4 .2zM203.5 244.9l14-.3l0 .9l-14 .3zM165.3 245.9l6.1-.1l0 1l-6.1 .1zM203.1 245.2l14.9-.3l0 .9l-14.9 .3zM165.8 246.2l5.7-.1l0 1l-5.7 .1zM202.1 245.5l16.3-.3l.1 .9l-16.4 .4zM166.3 246.5l5.9-.1l0 1l-5.9 .1zM201.4 245.9l17.5-.4l0 .9l-17.5 .4zM166.7 246.8l5.8-.1l0 1l-5.8 .1zM200.4 246.2l18.9-.4l0 1l-18.8 .3zM166.9 247.1l5.9-.1l0 1l-5.9 .1zM199.6 246.5l20.1-.4l0 1l-20 .3zM167.2 247.5l5.9-.2l0 1l-5.9 .1zM198.9 246.8l21.2-.4l.1 1l-21.3 .4zM167.3 247.8l6.1-.2l0 1l-6 .1zM198.3 247.2l22.3-.5l.1 1l-22.4 .4zM167.7 248.1l5.9-.1l0 .9l-5.9 .1zM197.8 247.5l23.2-.5l0 1l-23.2 .4zM167.8 248.4l6.1-.1l.1 .9l-6.1 .1zM197.2 247.8l24.2-.5l0 1l-24.2 .4zM167.9 248.7l6.3-.1l0 .9l-6.3 .1zM196.6 248.1l25.2-.5l0 1l-25.2 .5zM168 249l6.6-.1l0 .9l-6.6 .1zM195.9 248.4l26.1-.5l.1 1l-26.1 .5zM168 249.3l6.8-.1l0 .9l-6.8 .1zM195.3 248.8l26.9-.6l.1 1l-27 .5zM168 249.6l7-.1l0 .9l-7 .1zM194.9 249.1l27.7-.5l0 .9l-27.7 .5zM168 249.9l7.3-.1l.1 .9l-7.4 .2zM194.3 249.4l28.6-.5l0 .9l-28.6 .5zM168.2 250.2l7.5-.1l0 .9l-7.5 .2zM193.7 249.7l29.4-.5l0 .9l-29.4 .6zM168.2 250.5l7.6-.1l.1 .9l-7.7 .2zM193.2 250.1l30-.6l0 .9l-29.9 .6zM168.4 250.8l7.7-.1l0 .9l-7.7 .2zM192.6 250.4l30.7-.6l0 .9l-30.7 .6zM168.5 251.2l8-.2l0 .9l-8 .2zM192.1 250.7l31.4-.6l0 .9l-31.3 .6zM168.7 251.5l7.9-.2l0 .9l-7.9 .2zM191.5 251l32.2-.6l0 .9l-32.2 .7zM168.8 251.8l8.1-.2l0 .9l-8 .2zM191 251.3l32.8-.6l.1 .9l-32.8 .7zM169 252.1l8.1-.2l0 1l-8 .1zM190.4 251.7l33.6-.7l0 .9l-33.6 .7zM169.2 252.4l8.2-.2l0 1l-8.2 .1zM190 252l34.2-.7l0 .9l-34.2 .7zM169.3 252.7l8.5-.2l0 1l-8.5 .1zM189.4 252.3l35-.7l0 1l-35 .6zM169.5 253l8.4-.2l0 1l-8.4 .1zM188.9 252.6l35.5-.7l0 1l-35.4 .7zM169.7 253.3l8.5-.2l0 1l-8.5 .1zM188.3 252.9l36.2-.7l0 1l-36.2 .7zM169.8 253.6l8.7-.2l0 1l-8.7 .1zM187.8 253.3l36.8-.8l0 1l-36.7 .7zM170 253.9l8.7-.1l0 .9l-8.7 .2zM187.2 253.6l37.4-.7l0 .9l-37.4 .7zM170.1 254.2l8.9-.1l0 .9l-8.8 .2zM186.7 253.9l38.1-.7l0 .9l-38 .7zM170.5 254.5l8.7-.1l0 .9l-8.7 .2zM186.1 254.2l38.7-.7l0 .9l-38.7 .8zM170.6 254.8l8.9-.1l0 .9l-8.9 .2zM185.7 254.5l39.3-.7l0 .9l-39.3 .8zM170.8 255.2l8.9-.2l0 .9l-8.9 .2zM185.1 254.9l39.9-.8l0 .9l-39.9 .8zM171 255.5l8.8-.2l0 .9l-8.8 .2zM184.6 255.2l40.6-.8l0 .9l-40.5 .8zM171.2 255.8l8.9-.2l0 .9l-8.8 .2zM184 255.5l41.2-.8l0 .9l-41.1 .8zM171.4 256.1l8.9-.2l0 .9l-8.9 .2zM183.5 255.8l41.8-.8l0 1l-41.7 .8zM171.6 256.4l9-.2l0 .9l-9 .2zM182.9 256.2l42.4-.9l0 1l-42.4 .8zM171.8 256.7l9.6-.2l0 .9l-9.6 .2zM182.2 256.5l43.3-.9l0 1l-43.3 .8zM172.1 257l53.6-1.1l0 1l-53.6 1zM172.3 257.3l53.4-1l0 .9l-53.4 1zM172.4 257.6l53.4-1l0 .9l-53.4 1zM172.5 257.9l53.3-1l0 .9l-53.3 1zM172.9 258.2l53.1-1l0 .9l-53.1 1zM173 258.5l53-1l0 .9l-52.9 1.1zM173.2 258.8l52.8-1l0 .9l-52.8 1.1zM173.4 259.1l52.6-1l0 .9l-52.6 1.1zM173.7 259.4l52.5-1l0 1l-52.5 1zM173.8 259.8l52.4-1.1l0 1l-52.4 1zM174 260.1l52.4-1.1l0 1l-52.4 1zM174.2 260.4l52.2-1.1l0 1l-52.2 1zM174.4 260.7l52-1l0 .9l-51.9 1zM174.6 261l51.9-1l0 .9l-51.8 1zM174.8 261.3l51.7-1l0 .9l-51.6 1zM175 261.6l51.5-1l0 .9l-51.5 1zM175.3 261.9l51.2-1l.1 .9l-51.3 1zM175.5 262.2l51.2-1l0 .9l-51.2 1zM175.7 262.5l51-1l0 .9l-51 1zM175.9 262.8l17-.3l0 .9l-17 .3zM193.9 262.5l32.8-.7l0 1l-32.7 .6zM176.2 263.1l15.7-.3l0 .9l-15.6 .4zM194.4 262.8l32.3-.7l0 1l-32.3 .6zM176.4 263.4l14.6-.3l.1 1l-14.7 .3zM194.6 263.1l32.3-.7l0 1l-32.3 .6zM176.7 263.7l13.2-.2l0 .9l-13.1 .3zM194.6 263.4l32.3-.6l0 .9l-32.3 .6zM176.9 264l11.9-.2l0 .9l-11.9 .3zM194.8 263.7l32.1-.6l0 .9l-32.1 .6zM177.2 264.3l10.6-.2l0 1l-10.6 .2zM194.8 264l32.1-.6l0 .9l-32.1 .6zM177.5 264.6l9.2-.1l0 .9l-9.2 .2zM194.8 264.3l32.3-.6l0 .9l-32.3 .6zM178 264.9l7.6-.1l0 .9l-7.6 .2zM194.8 264.6l32.3-.6l0 .9l-32.3 .7zM178.5 265.2l5.7-.1l.1 1l-5.8 .1zM194.8 264.9l32.3-.6l0 .9l-32.3 .7zM179.3 265.5l3.7 0l0 .9l-3.7 .1zM194.8 265.2l32.3-.6l0 .9l-32.3 .7zM194.9 265.6l32.2-.7l0 1l-32.1 .6zM194.9 265.9l32.3-.7l.1 1l-32.3 .6zM194.9 266.2l32.4-.7l0 1l-32.3 .6zM195 266.5l32.3-.6l0 .9l-32.3 .6zM195 266.8l32.3-.6l0 .9l-32.3 .6zM195 267.1l32.3-.6l0 .9l-32.3 .6zM195.1 267.4l32.3-.6l0 .9l-32.3 .6zM195.1 267.7l32.3-.6l0 .9l-32.3 .7zM195.1 268l32.3-.6l0 .9l-32.3 .7zM195.1 268.3l32.3-.6l0 .9l-32.3 .7zM195.1 268.7l32.3-.7l0 1l-32.3 .6zM195.1 269l32.5-.7l0 1l-32.4 .6zM195.1 269.3l32.5-.7l0 1l-32.4 .6zM195.1 269.6l32.5-.6l0 .9l-32.4 .6zM195.2 269.9l32.4-.6l.1 .9l-32.5 .6zM195.2 270.2l32.4-.6l.1 .9l-32.5 .6zM195.2 270.5l32.6-.6l.1 .9l-32.7 .6zM195.4 270.8l32.4-.6l.1 .9l-32.5 .7zM195.4 271.1l32.4-.6l.1 .9l-32.5 .7zM195.4 271.4l32.5-.6l0 .9l-32.5 .7zM195.4 271.8l32.5-.7l0 1l-32.5 .6zM195.4 272.1l32.5-.7l0 1l-32.5 .6zM195.4 272.4l32.6-.7l0 1l-32.6 .6zM195.4 272.7l32.6-.7l0 1l-32.6 .6zM195.4 273l32.6-.6l0 .9l-32.6 .6zM195.4 273.3l32.6-.6l0 .9l-32.6 .6zM195.4 273.6l32.6-.6l0 .9l-32.6 .6zM195.4 273.9l32.6-.6l0 .9l-32.6 .7zM195.4 274.2l32.6-.6l.1 .9l-32.7 .7zM195.4 274.5l32.8-.6l0 .9l-32.7 .7zM195.4 274.9l32.8-.7l0 .9l-32.7 .7zM195.4 275.2l32.8-.7l0 1l-32.7 .6zM195.5 275.5l32.6-.7l0 1l-32.6 .6zM195.5 275.8l32.6-.6l0 .9l-32.6 .6zM195.5 276.1l32.6-.6l0 .9l-32.6 .6zM195.5 276.4l32.5-.6l0 .9l-32.5 .6zM195.5 276.7l32.5-.6l0 .9l-32.5 .6zM195.5 277l32.3-.6l0 .9l-32.3 .7zM195.5 277.3l32.3-.6l0 .9l-32.3 .7zM195.5 277.6l32.1-.6l0 1l-32.1 .6zM195.5 278l32-.7l0 1l-32 .6zM195.5 278.3l31.9-.7l0 1l-31.9 .6zM195.5 278.6l31.7-.6l0 .9l-31.7 .6zM195.5 278.9l31.5-.6l0 .9l-31.5 .6zM195.5 279.2l31.4-.6l0 .9l-31.3 .6zM195.5 279.5l31.1-.6l0 .9l-31 .6zM195.5 279.8l30.9-.6l0 .9l-30.8 .6zM195.6 280.1l30.6-.6l0 1l-30.6 .6zM195.6 280.4l30.4-.6l0 1l-30.4 .6zM195.6 280.7l30.1-.5l0 .9l-30.1 .6zM195.6 281.1l29.8-.6l0 .9l-29.8 .6zM195.6 281.4l29.5-.6l0 .9l-29.5 .6zM195.6 281.7l29-.6l0 .9l-29 .6zM195.4 282l28.9-.6l.1 1l-29 .5zM195.4 282.3l28.8-.6l0 1l-28.8 .5zM195.4 282.6l28.6-.5l0 .9l-28.6 .5zM195.4 282.9l28.5-.5l0 .9l-28.5 .6zM195.4 283.2l28.3-.5l.1 .9l-28.4 .6zM195.4 283.5l28.4-.5l0 .9l-28.3 .6zM195.4 283.9l28.4-.6l0 .9l-28.3 .6zM195.4 284.2l28.2-.6l0 .9l-28.1 .6zM195.3 284.5l28.3-.6l0 1l-28.2 .5zM195.3 284.8l28.3-.6l0 1l-28.2 .5zM195.3 285.1l28.3-.6l0 1l-28.2 .5zM195.4 285.4l28.2-.5l0 .9l-28.2 .5zM195.4 285.7l28.2-.5l0 .9l-28.2 .5zM195.4 286l28.2-.5l0 .9l-28.2 .6zM195.4 286.3l28-.5l.1 .9l-28.1 .6zM195.4 286.6l28-.5l.1 .9l-28.1 .6zM195.3 287l28.2-.6l0 .9l-28.2 .6zM195.3 287.3l28.2-.6l0 1l-28.2 .5zM195.3 287.6l28.2-.6l0 1l-28.2 .5zM195.3 287.9l28.2-.6l0 1l-28.2 .5zM195.3 288.2l28.2-.5l0 .9l-28.2 .5zM195.3 288.5l28.2-.5l0 .9l-28.2 .5zM195.1 288.8l28.4-.5l0 .9l-28.4 .6zM195.1 289.1l28.4-.5l0 .9l-28.4 .6zM195.1 289.4l28.6-.5l0 .9l-28.6 .6zM195.1 289.8l28.6-.6l0 .9l-28.5 .6zM195.1 290.1l28.6-.6l0 .9l-28.5 .6zM195.1 290.4l28.6-.6l0 1l-28.5 .5zM195.2 290.7l28.5-.6l0 1l-28.5 .5zM195.2 291l28.7-.6l0 1l-28.7 .5zM195.2 291.3l28.7-.6l0 1l-28.7 .5zM195 291.6l28.9-.5l0 .9l-28.9 .6zM195 291.9l28.9-.5l0 .9l-28.9 .6zM195 292.2l29.1-.5l0 .9l-29.1 .6zM195 292.6l29.1-.6l0 .9l-29.1 .6zM195 292.9l29.1-.6l0 .9l-29.1 .6zM195 293.2l29.1-.6l0 .9l-29.1 .6zM195 293.5l29.2-.6l0 .9l-29.2 .6zM195 293.8l29.2-.6l0 1l-29.2 .5zM195 294.1l29.2-.6l0 1l-29.1 .5zM195 294.4l29.4-.6l0 1l-29.3 .5zM195 294.7l29.4-.5l0 .9l-29.3 .6zM195.1 295l29.5-.5l0 .9l-29.5 .6zM195.1 295.3l29.5-.5l0 .9l-29.5 .6zM195.1 295.7l29.6-.6l.1 .9l-29.7 .6zM195.4 296l29.4-.6l0 .9l-29.3 .6zM195.6 296.3l29.2-.6l0 .9l-29.2 .6zM195.7 296.6l28.9-.6l.1 .9l-29 .6zM195.7 296.9l28.8-.6l0 1l-28.8 .5zM195.9 297.2l28.4-.6l0 1l-28.4 .5zM195.9 297.5l28.3-.6l0 1l-28.3 .5zM195.9 297.8l28.1-.5l.1 .9l-28.2 .5zM195.7 298.1l28.4-.5l0 .9l-28.3 .6zM195.7 298.4l28.4-.5l0 .9l-28.3 .6zM195.6 298.7l28.5-.5l0 .9l-28.4 .6zM195.6 299.1l28.5-.6l0 .9l-28.4 .6zM195.6 299.4l28.5-.6l0 .9l-28.4 .6zM195.7 299.7l28.4-.6l0 1l-28.4 .5zM195.7 300l28.4-.6l0 1l-28.4 .5zM195.5 300.3l28.6-.6l0 1l-28.5 .5zM195.5 300.6l28.6-.5l0 .9l-28.5 .5zM195.6 300.9l28.5-.5l0 .9l-28.5 .5zM195.6 301.2l28.6-.5l.1 .9l-28.7 .6zM195.6 301.5l28.6-.5l.1 .9l-28.7 .6zM195.6 301.8l28.7-.5l0 .9l-28.7 .6zM195.6 302.2l28.7-.6l0 .9l-28.7 .6zM195.6 302.5l28.7-.6l0 .9l-28.7 .6zM195.6 302.8l28.7-.6l0 .9l-28.7 .6zM195.6 303.1l28.8-.6l0 1l-28.8 .5zM195.4 303.4l29-.6l0 1l-29 .5zM195.4 303.7l29-.6l0 1l-29 .5zM195.4 304l29-.5l0 .9l-28.9 .6zM195.4 304.3l29-.5l0 .9l-28.9 .6zM195.4 304.6l29-.5l.1 .9l-29 .6zM195.5 305l28.9-.6l.1 .9l-29 .6zM195.5 305.3l28.9-.6l.1 .9l-29 .6zM195.5 305.6l29-.6l0 .9l-29 .6zM195.5 305.9l29-.6l0 .9l-29 .6zM195.5 306.2l29-.6l0 1l-29 .5zM195.3 306.5l29.2-.6l0 1l-29.2 .5zM195.3 306.8l29.2-.6l0 1l-29.2 .5zM195.3 307.1l29.2-.5l0 .9l-29.2 .6zM195.3 307.4l29.2-.5l0 .9l-29.2 .6zM195.3 307.7l29.2-.5l0 .9l-29.2 .6zM195.3 308.1l29.2-.6l0 .9l-29.2 .6zM195.3 308.4l29.2-.6l0 .9l-29.1 .6zM195.3 308.7l29.2-.6l0 .9l-29.1 .6zM195.3 309l29.2-.6l0 .9l-29.1 .6zM195.5 309.3l29-.6l.1 1l-29 .5zM195.5 309.6l28.9-.6l0 1l-28.8 .5zM195.6 309.9l28.8-.6l0 1l-28.8 .5zM195.6 310.2l28.8-.5l0 .9l-28.8 .6zM195.6 310.5l28.8-.5l.1 .9l-28.9 .6zM195.6 310.8l28.8-.5l.1 .9l-28.9 .6zM195.6 311.2l28.8-.6l.1 .9l-28.9 .6zM195.6 311.5l28.9-.6l0 .9l-28.9 .6zM195.6 311.8l28.9-.6l0 .9l-28.9 .6zM195.6 312.1l28.9-.6l0 .9l-28.9 .6zM195.6 312.4l28.9-.6l0 1l-28.9 .5zM195.6 312.7l28.8-.6l0 1l-28.8 .5zM195.8 313l28.6-.5l0 .9l-28.6 .5zM195.8 313.3l28.6-.5l0 .9l-28.6 .5zM195.8 313.6l28.6-.5l0 .9l-28.6 .6zM195.8 313.9l28.6-.5l0 .9l-28.6 .6zM195.8 314.2l28.6-.5l0 .9l-28.5 .6zM195.8 314.6l28.6-.6l0 .9l-28.5 .6zM195.8 314.9l28.6-.6l0 .9l-28.5 .6zM195.9 315.2l28.5-.6l0 1l-28.5 .5zM195.9 315.5l28.5-.6l0 1l-28.5 .5zM195.9 315.8l28.5-.6l0 1l-28.5 .5zM196 316.1l28.4-.5l0 .9l-28.4 .5zM196 316.4l28.4-.5l0 .9l-28.4 .5zM196 316.7l28.4-.5l.1 .9l-28.5 .6zM196 317l28.4-.5l.1 .9l-28.5 .6zM196 317.3l28.3-.5l0 .9l-28.3 .6zM196 317.7l28.3-.6l0 .9l-28.3 .6zM196 318l28.3-.6l0 .9l-28.2 .6zM196 318.3l28.3-.6l0 1l-28.2 .5zM196.2 318.6l28.1-.6l0 1l-28.1 .5zM196.2 318.9l28.1-.6l0 1l-28.1 .5zM196.2 319.2l28.1-.5l0 .9l-28.1 .5zM196.2 319.5l28.1-.5l0 .9l-28.1 .5zM196.2 319.8l28.1-.5l0 .9l-28.1 .5zM196.2 320.1l28.1-.5l0 .9l-28.1 .6zM196.2 320.4l28.1-.5l0 .9l-28.1 .6zM196.4 320.7l27.9-.5l.1 .9l-28 .6zM196.4 321.1l27.9-.6l.1 .9l-28 .6zM196.4 321.4l27.9-.6l.1 1l-28 .5zM196.4 321.7l28-.6l0 1l-28 .5zM196.4 322l28-.6l0 1l-28 .5zM196.4 322.3l28-.5l0 .9l-27.9 .5zM196.4 322.6l28-.5l0 .9l-27.9 .5zM196.6 322.9l27.8-.5l0 .9l-27.7 .5zM196.6 323.2l27.8-.5l0 .9l-27.7 .6zM196.6 323.5l27.8-.5l0 .9l-27.7 .6zM196.7 323.8l27.7-.5l0 .9l-27.7 .6zM196.7 324.2l27.7-.6l0 .9l-27.7 .6zM196.7 324.5l27.7-.6l0 1l-27.7 .5zM196.7 324.8l27.7-.6l0 1l-27.7 .5zM196.7 325.1l27.7-.6l0 1l-27.7 .5zM196.8 325.4l27.6-.5l0 .9l-27.6 .5zM196.8 325.7l27.6-.5l.1 .9l-27.7 .5zM196.8 326l27.6-.5l.1 .9l-27.7 .5zM196.8 326.3l27.6-.5l.1 .9l-27.7 .5zM196.8 326.6l27.7-.5l0 .9l-27.6 .6zM196.8 326.9l27.7-.5l0 .9l-27.6 .6zM196.8 327.2l15.1-.2l0 .9l-15 .3zM212.1 327l12.4-.3l0 .9l-12.4 .3zM196.9 327.6l14.2-.3l0 .9l-14.2 .3zM212.9 327.2l11.6-.2l0 .9l-11.6 .3zM197 327.9l14-.3l0 .9l-14 .3zM213 327.6l11.5-.3l0 1l-11.5 .2zM197 328.2l13.8-.3l.1 .9l-13.9 .3zM213.1 327.9l11.4-.3l0 1l-11.4 .2zM197 328.5l13.7-.3l0 .9l-13.7 .3zM213.3 328.2l11.2-.3l0 1l-11.2 .2zM197 328.8l13.7-.3l0 1l-13.7 .2zM213.3 328.5l11.2-.2l0 .9l-11.2 .2zM197 329.1l13.7-.3l0 1l-13.7 .2zM213.3 328.8l11.2-.2l0 .9l-11.1 .2zM197 329.4l13.7-.3l0 1l-13.7 .2zM213.5 329.1l11.2-.2l0 .9l-11.2 .2zM197 329.7l13.7-.2l0 .9l-13.7 .3zM213.5 329.4l11.2-.2l0 .9l-11.1 .2zM197 330l13.6-.2l0 .9l-13.5 .3zM213.5 329.7l11.2-.2l0 .9l-11.1 .2zM197 330.3l13.6-.2l0 .9l-13.5 .3zM213.7 330l11-.2l0 .9l-11 .2zM197 330.7l13.6-.3l0 .9l-13.5 .3zM213.7 330.3l11-.2l0 .9l-11 .3zM197.2 331l13.4-.3l0 .9l-13.3 .3zM213.7 330.6l11-.2l0 1l-11 .2zM197.2 331.3l13.4-.3l0 .9l-13.3 .3zM213.8 330.9l10.9-.2l.1 1l-11 .2zM197.3 331.6l13.2-.3l0 .9l-13.2 .3zM214 331.3l10.7-.3l.1 1l-10.8 .2zM197.3 331.9l13.2-.3l0 1l-13.2 .2zM214.2 331.6l10.7-.3l0 1l-10.7 .2zM197.3 332.2l13.2-.3l0 1l-13.2 .2zM214.2 331.9l10.7-.2l0 .9l-10.7 .2zM197.5 332.5l13-.3l0 1l-13 .2zM214.3 332.2l10.6-.2l0 .9l-10.5 .2zM197.5 332.8l13-.2l0 .9l-13 .2zM214.3 332.5l10.7-.2l0 .9l-10.6 .2zM197.5 333.1l12.8-.2l0 .9l-12.8 .3zM214.3 332.8l10.7-.2l0 .9l-10.6 .2zM197.5 333.4l12.8-.2l0 .9l-12.8 .3zM214.5 333.1l10.7-.2l0 .9l-10.7 .2zM197.5 333.7l12.8-.2l0 .9l-12.8 .3zM214.5 333.4l10.7-.2l0 .9l-10.7 .2zM197.6 334l12.7-.2l.1 .9l-12.8 .3zM214.5 333.7l10.7-.2l0 .9l-10.7 .2zM197.6 334.4l12.7-.3l.1 .9l-12.8 .3zM214.5 334l10.9-.2l0 .9l-10.9 .3zM197.6 334.7l12.7-.3l.1 1l-12.8 .2zM214.7 334.3l10.7-.2l0 1l-10.7 .2zM197.6 335l12.8-.3l0 1l-12.7 .2zM214.7 334.6l10.9-.2l0 1l-10.9 .2zM197.6 335.3l12.8-.3l0 1l-12.7 .2zM214.9 335l10.7-.3l0 1l-10.7 .2zM197.8 335.6l12.6-.2l0 .9l-12.6 .2zM215 335.3l10.6-.2l0 .9l-10.6 .2zM197.8 335.9l12.6-.2l0 .9l-12.6 .2zM215 335.6l10.7-.2l0 .9l-10.7 .2zM197.8 336.2l12.6-.2l0 .9l-12.6 .2zM215.2 335.9l10.5-.2l0 .9l-10.5 .2zM197.8 336.5l12.6-.2l0 .9l-12.6 .3zM215.2 336.2l10.7-.2l0 .9l-10.7 .2zM197.8 336.8l12.6-.2l0 .9l-12.6 .3zM215.4 336.5l10.5-.2l0 .9l-10.5 .2zM198 337.1l12.2-.2l0 .9l-12.2 .3zM215.4 336.8l10.7-.2l0 .9l-10.7 .2zM198 337.4l12.2-.2l0 .9l-12.2 .3zM215.4 337.1l10.7-.2l0 .9l-10.7 .2zM198 337.8l12.2-.3l0 1l-12.2 .2zM215.6 337.4l10.6-.2l.1 .9l-10.7 .2zM198 338.1l12.2-.3l.1 1l-12.3 .2zM215.6 337.7l10.6-.2l.1 .9l-10.7 .3zM198.2 338.4l12-.3l.1 1l-12.1 .2zM215.7 338l10.7-.2l0 1l-10.7 .2zM198.2 338.7l12-.2l.1 .9l-12.1 .2zM215.7 338.3l10.7-.2l0 1l-10.7 .2zM198.2 339l12.1-.2l0 .9l-12.1 .2zM215.8 338.7l10.8-.3l0 1l-10.7 .2zM198.3 339.3l12-.2l0 .9l-11.9 .2zM216 339l10.6-.2l0 .9l-10.6 .2zM198.4 339.6l11.9-.2l0 .9l-11.9 .2zM216.2 339.3l10.6-.2l0 .9l-10.6 .2zM198.4 339.9l11.9-.2l0 .9l-11.9 .2zM216.2 339.6l10.7-.2l0 .9l-10.7 .2zM198.4 340.2l11.9-.2l0 .9l-11.9 .3zM216.4 339.9l10.5-.2l0 .9l-10.5 .2zM198.5 340.5l11.8-.2l0 .9l-11.8 .3zM216.4 340.2l10.6-.2l.1 .9l-10.7 .2zM198.5 340.8l11.8-.2l0 .9l-11.8 .3zM216.4 340.5l10.6-.2l.1 .9l-10.7 .2zM198.5 341.2l11.8-.3l0 1l-11.8 .2zM216.4 340.8l10.8-.2l.1 .9l-10.9 .2zM198.5 341.5l11.8-.3l0 1l-11.8 .2zM216.5 341.1l10.7-.2l.1 .9l-10.8 .2zM198.7 341.8l11.6-.3l0 1l-11.6 .2zM216.5 341.4l10.7-.2l.1 .9l-10.8 .3zM198.7 342.1l11.6-.2l0 .9l-11.6 .2zM216.5 341.7l10.9-.2l.1 1l-11 .2zM198.7 342.4l11.6-.2l0 .9l-11.6 .2zM216.5 342l10.9-.2l.1 1l-11 .2zM198.9 342.7l11.6-.2l0 .9l-11.6 .2zM216.7 342.4l10.9-.3l0 1l-10.9 .2zM198.9 343l11.6-.2l0 .9l-11.6 .2zM216.9 342.7l10.7-.2l0 .9l-10.7 .2zM198.9 343.3l11.6-.2l0 .9l-11.6 .2zM217 343l10.7-.2l0 .9l-10.6 .2zM198.9 343.6l11.6-.2l.1 .9l-11.6 .3zM217.2 343.3l10.5-.2l0 .9l-10.5 .2zM199.1 343.9l11.4-.2l.1 .9l-11.5 .3zM217.4 343.6l10.3-.2l0 .9l-10.3 .2zM199.1 344.2l11.4-.2l.1 .9l-11.5 .3zM217.4 343.9l10.5-.2l0 .9l-10.5 .2zM199.1 344.6l11.5-.3l0 1l-11.5 .2zM217.4 344.2l10.5-.2l0 .9l-10.5 .2zM199.1 344.9l11.5-.3l0 1l-11.5 .2zM217.6 344.5l10.3-.2l.1 .9l-10.4 .2zM199.2 345.2l11.6-.3l0 1l-11.6 .2zM217.6 344.8l10.5-.2l0 .9l-10.5 .2zM199.2 345.5l11.6-.2l0 .9l-11.6 .2zM217.6 345.1l10.5-.2l0 .9l-10.5 .3zM199.2 345.8l11.6-.2l0 .9l-11.6 .2zM217.7 345.4l10.4-.2l.1 1l-10.5 .2zM199.4 346.1l11.4-.2l0 .9l-11.4 .2zM217.7 345.7l10.4-.2l.1 1l-10.5 .2zM199.4 346.4l11.4-.2l0 .9l-11.4 .2zM217.9 346l10.2-.2l.1 1l-10.3 .2zM199.4 346.7l11.4-.2l0 .9l-11.4 .2zM217.9 346.4l10.3-.2l0 .9l-10.3 .2zM199.4 347l11.4-.2l0 .9l-11.3 .3zM217.9 346.7l10.3-.2l0 .9l-10.3 .2zM199.6 347.3l11.2-.2l0 .9l-11.2 .3zM218.1 347l10.2-.2l0 .9l-10.2 .2zM199.6 347.6l11.3-.2l0 .9l-11.2 .3zM218.1 347.3l10.2-.2l0 .9l-10.2 .2zM199.6 347.9l11.3-.2l.1 1l-11.3 .2zM218.3 347.6l10-.2l0 .9l-10 .2zM199.6 348.3l11.3-.3l.1 1l-11.3 .2zM218.3 347.9l10-.2l0 .9l-10 .2zM199.7 348.6l11.2-.3l.1 1l-11.3 .2zM218.3 348.2l10-.2l0 .9l-10 .2zM199.8 348.9l11.2-.2l0 .9l-11.2 .2zM218.4 348.5l9.9-.2l0 1l-9.9 .1zM199.8 349.2l11.2-.2l0 .9l-11.2 .2zM218.4 348.8l9.9-.2l0 1l-9.9 .2zM199.8 349.5l11.2-.2l0 .9l-11.2 .2zM218.5 349.1l9.8-.2l.1 1l-9.8 .2zM199.8 349.8l11.2-.2l0 .9l-11.2 .2zM218.5 349.4l9.8-.1l.1 .9l-9.8 .2zM199.8 350.1l11.2-.2l0 .9l-11.2 .2zM218.7 349.7l9.6-.1l.1 .9l-9.6 .2zM199.8 350.4l11.2-.2l0 .9l-11.2 .3zM218.9 350.1l9.6-.2l0 .9l-9.6 .2zM199.9 350.7l11.1-.2l0 .9l-11 .3zM218.9 350.4l9.6-.2l0 .9l-9.5 .2zM200 351l11-.2l0 1l-11 .2zM219.1 350.7l9.4-.2l0 .9l-9.4 .2zM200 351.4l11-.3l0 1l-11 .2zM219.1 351l9.4-.2l0 .9l-9.4 .2zM200 351.7l11-.3l0 1l-11 .2zM219.1 351.3l9.4-.2l0 .9l-9.4 .2zM200 352l11-.2l0 .9l-11 .2zM219.2 351.6l9.3-.2l0 .9l-9.3 .2zM200.2 352.3l10.8-.2l0 .9l-10.8 .2zM219.2 351.9l9.3-.2l0 1l-9.3 .1zM200.2 352.6l10.8-.2l0 .9l-10.8 .2zM219.2 352.2l9.3-.2l0 1l-9.3 .1zM200.2 352.9l10.8-.2l.1 .9l-10.9 .2zM219.4 352.5l9.1-.2l0 1l-9.1 .1zM200.2 353.2l10.8-.2l.1 .9l-10.9 .2zM219.4 352.8l9.1-.1l.1 .9l-9.2 .2zM200.2 353.5l10.8-.2l.1 .9l-10.9 .2zM219.4 353.1l9.1-.1l.1 .9l-9.2 .2zM200.2 353.8l10.9-.2l0 .9l-10.9 .3zM219.4 353.4l9.3-.1l.1 .9l-9.4 .2zM200.4 354.1l10.7-.2l0 1l-10.7 .2zM219.6 353.8l9.1-.2l.1 .9l-9.2 .2zM200.4 354.4l10.7-.2l0 1l-10.7 .2zM219.6 354.1l9.1-.2l.1 .9l-9.2 .2zM200.4 354.7l10.7-.2l0 1l-10.7 .2zM219.6 354.4l9.2-.2l0 .9l-9.1 .2zM200.4 355.1l10.7-.2l0 .9l-10.7 .2zM219.6 354.7l9.2-.2l0 .9l-9.1 .2zM200.4 355.4l10.7-.2l0 .9l-10.7 .2zM219.8 355l9-.2l0 .9l-9 .2zM200.4 355.7l10.7-.2l0 .9l-10.7 .2zM219.8 355.3l9-.2l0 1l-9 .1zM200.6 356l10.4-.2l0 .9l-10.4 .2zM219.8 355.6l9-.2l0 1l-9 .1zM200.6 356.3l10.4-.2l0 .9l-10.4 .2zM219.8 355.9l9-.2l0 1l-9 .1zM200.6 356.6l10.4-.2l0 .9l-10.4 .2zM219.9 356.2l8.9-.1l0 .9l-8.9 .2zM200.6 356.9l10.4-.2l0 .9l-10.4 .2zM219.9 356.5l8.9-.1l0 .9l-8.9 .2zM200.6 357.2l10.4-.2l0 .9l-10.4 .3zM219.9 356.8l8.9-.1l0 .9l-8.8 .2zM200.6 357.5l10.4-.2l0 1l-10.4 .2zM220.1 357.2l8.9-.2l0 .9l-8.9 .2zM200.7 357.8l10.3-.2l0 1l-10.3 .2zM220.1 357.5l8.9-.2l0 .9l-8.8 .2zM200.7 358.1l10.3-.2l0 1l-10.3 .2zM220.1 357.8l8.9-.2l0 .9l-8.8 .2zM200.7 358.5l10.1-.2l.1 .9l-10.1 .2zM220.1 358.1l8.9-.2l0 .9l-8.8 .2zM200.7 358.8l10.1-.2l.1 .9l-10.1 .2zM220.3 358.4l8.7-.2l0 .9l-8.6 .2zM200.7 359.1l10.2-.2l0 .9l-10.1 .2zM220.3 358.7l8.7-.2l0 1l-8.6 .1zM200.8 359.4l10.1-.2l0 .9l-10.1 .2zM220.4 359l8.6-.2l.1 1l-8.7 .1zM200.8 359.7l10.1-.2l0 .9l-10.1 .2zM220.5 359.3l8.5-.2l.1 1l-8.6 .1zM200.8 360l10.1-.2l0 .9l-10.1 .2zM220.6 359.6l8.4-.1l.1 .9l-8.5 .1zM200.8 360.3l10.1-.2l0 .9l-10.1 .2zM220.6 359.9l8.5-.1l0 .9l-8.5 .2zM200.8 360.6l10.1-.2l0 1l-10.1 .2zM220.6 360.2l8.5-.1l0 .9l-8.5 .2zM200.8 360.9l9.9-.2l0 1l-9.9 .2zM220.6 360.5l8.6-.1l0 .9l-8.5 .2zM201 361.2l9.7-.2l0 1l-9.7 .2zM220.8 360.9l8.4-.2l0 .9l-8.4 .2zM201 361.5l9.7-.1l0 .9l-9.7 .2zM220.8 361.2l8.4-.2l0 .9l-8.4 .2zM201 361.9l9.7-.2l0 .9l-9.7 .2zM220.8 361.5l8.4-.2l0 .9l-8.3 .2zM201 362.2l9.7-.2l.1 .9l-9.8 .2zM220.8 361.8l8.4-.2l0 .9l-8.3 .2zM201 362.5l9.7-.2l.1 .9l-9.8 .2zM220.8 362.1l8.4-.2l0 1l-8.3 .1zM201 362.8l9.7-.2l.1 .9l-9.8 .2zM221 362.4l8.2-.2l0 1l-8.1 .1zM201 363.1l9.8-.2l0 .9l-9.8 .2zM221 362.7l8.2-.2l.1 1l-8.2 .1zM201 363.4l9.8-.2l0 .9l-9.8 .2zM221.1 363l8.1-.1l.1 .9l-8.2 .1zM201 363.7l9.6-.2l.1 1l-9.7 .1zM221.1 363.3l8.1-.1l.1 .9l-8.2 .2zM201 364l9.6-.2l.1 1l-9.6 .2zM221.1 363.6l8.2-.1l0 .9l-8.2 .2zM201 364.3l9.7-.2l0 1l-9.6 .2zM221.1 363.9l8.2-.1l0 .9l-8.2 .2zM201 364.6l9.7-.1l0 .9l-9.6 .2zM221.1 364.3l8.2-.2l0 .9l-8.2 .2zM201.1 365l9.6-.2l0 .9l-9.6 .2zM221.2 364.6l8.1-.2l0 .9l-8.1 .2zM201.1 365.3l9.6-.2l0 .9l-9.6 .2zM221.2 364.9l8.1-.2l0 .9l-8.1 .2zM201.1 365.6l9.6-.2l0 .9l-9.6 .2zM221.2 365.2l8.2-.2l0 .9l-8.2 .2zM201.1 365.9l9.6-.2l0 .9l-9.6 .2zM221.2 365.5l8.2-.2l0 1l-8.2 .1zM201.3 366.2l9.4-.2l0 .9l-9.4 .2zM221.4 365.8l8-.2l0 1l-8 .1zM201.3 366.5l9.4-.2l0 .9l-9.4 .2zM221.4 366.1l8-.2l0 1l-8 .1zM201.3 366.8l9.4-.2l0 1l-9.4 .1zM221.6 366.4l7.8-.1l.1 .9l-7.9 .1zM201.3 367.1l9.4-.2l0 1l-9.4 .1zM221.6 366.7l7.8-.1l.1 .9l-7.9 .1zM201.3 367.4l9.4-.2l0 1l-9.4 .2zM221.6 367l7.8-.1l.1 .9l-7.9 .2zM201.3 367.7l9.4-.1l0 .9l-9.4 .2zM221.6 367.3l7.9-.1l0 .9l-7.9 .2zM201.3 368l9.4-.1l.1 .9l-9.5 .2zM221.4 367.7l7.9-.2l.1 .9l-8 .2zM201.3 368.4l9.4-.2l.1 .9l-9.5 .2zM221.3 368l8-.2l.1 .9l-8.1 .2zM201.3 368.7l9.4-.2l.1 .9l-9.5 .2zM221.2 368.3l8-.2l0 .9l-8 .2zM201.3 369l9.5-.2l0 .9l-9.5 .2zM220.4 368.6l8.8-.2l.1 1l-8.9 .1zM201.3 369.3l9.5-.2l0 .9l-9.5 .2zM218.8 368.9l10.4-.2l.1 1l-10.5 .2zM201.3 369.6l9.5-.2l0 .9l-9.4 .2zM218.2 369.3l11-.3l.1 1l-11.1 .2zM201.3 369.9l9.5-.2l0 .9l-9.4 .2zM217.7 369.6l11.6-.2l0 .9l-11.6 .2zM201.5 370.2l9.3-.2l0 1l-9.3 .1zM217.5 369.9l11.8-.2l0 .9l-11.8 .2zM201.5 370.5l9.3-.2l0 1l-9.3 .1zM217.1 370.2l12.2-.2l0 .9l-12.2 .2zM201.5 370.8l9.3-.2l0 1l-9.3 .2zM217.3 370.5l12-.2l0 .9l-12 .2zM201.5 371.1l9.3-.1l0 .9l-9.3 .2zM217.3 370.8l12.1-.2l0 .9l-12.1 .3zM201.5 371.4l9.3-.1l0 .9l-9.3 .2zM217.5 371.1l12-.2l.1 .9l-12.1 .3zM201.5 371.8l9.3-.2l0 .9l-9.3 .2zM217.5 371.4l12.2-.2l0 .9l-12.2 .3zM201.5 372.1l9.3-.2l0 .9l-9.3 .2zM217.6 371.7l12.1-.2l0 .9l-12 .3zM201.5 372.4l9.3-.2l0 .9l-9.3 .2zM217.6 372.1l12.1-.3l.1 1l-12.1 .2zM201.6 372.7l9.1-.2l0 .9l-9 .2zM218 372.4l11.9-.3l0 1l-11.9 .2zM201.7 373l9-.2l0 .9l-9 .2zM218.4 372.7l11.5-.3l.1 1l-11.6 .2zM201.7 373.3l9-.2l0 .9l-9 .2zM218.8 373l11.1-.3l.1 1l-11.2 .2zM201.7 373.6l9-.2l0 1l-9 .1zM219.4 373.3l10.5-.2l.1 .9l-10.6 .2zM201.7 373.9l9-.2l0 1l-9 .1zM220 373.6l10-.2l0 .9l-9.9 .2zM201.6 374.2l9.1-.2l.1 1l-9.2 .2zM220.7 373.9l9.3-.2l0 .9l-9.3 .2zM201.6 374.5l9-.1l0 .9l-9 .2zM221.3 374.2l8.7-.2l0 .9l-8.7 .2zM201.4 374.8l9.2-.1l0 .9l-9.1 .2zM221.9 374.5l8.1-.2l0 .9l-8.1 .2zM201.1 375.2l9.3-.2l0 .9l-9.3 .2zM222.5 374.7l7.5-.1l0 .9l-7.4 .2zM200.3 375.5l10.1-.2l0 .9l-10 .2zM223 375l6.8-.1l0 .9l-6.8 .2zM199.6 375.8l10.8-.2l0 .9l-10.8 .2zM223.4 375.4l6.4-.2l0 1l-6.4 .1zM199 376.1l11.4-.2l0 .9l-11.4 .3zM223.8 375.7l5.8-.2l0 1l-5.8 .1zM198.2 376.5l12.2-.3l0 .9l-12.2 .3zM224.4 375.9l5.2-.1l.1 1l-5.3 .1zM197.1 376.8l13.3-.3l0 1l-13.2 .2zM225.3 376.2l3.3 0l0 .9l-3.3 .1zM196 377.1l14.4-.3l0 1l-14.3 .2zM194.8 377.5l15.6-.4l0 1l-15.6 .3zM193.4 377.8l17-.3l.1 .9l-17 .3zM192 378.1l18.4-.3l.1 .9l-18.5 .4zM191 378.5l19.4-.4l.1 .9l-19.5 .4zM190.5 378.8l20-.4l0 .9l-20 .4zM190.4 379.1l20.1-.4l0 .9l-20.1 .4zM190.4 379.4l20.1-.4l0 .9l-20.1 .4zM190.5 379.7l20-.4l0 .9l-20 .4zM190.6 380l20.1-.4l0 .9l-20 .4zM190.8 380.3l19.9-.4l0 1l-19.9 .3zM191.1 380.6l19.6-.4l0 1l-19.5 .3zM191.6 380.9l19.1-.4l0 1l-19 .3zM191.9 381.2l18.8-.3l0 .9l-18.8 .4zM192.9 381.5l17.8-.3l0 .9l-17.8 .3zM193.7 381.8l17-.3l0 .9l-17 .3zM195.8 382.1l14.9-.3l0 .9l-14.9 .3zM199.4 382.3l11.3-.2l0 .9l-11.3 .2zM203 382.6l7.3-.2l0 .9l-7.3 .2zM204.1 382.8l5.4-.1l0 1l-5.4 .1z"], ["l", 16, "M221.3 368.4l-3 .7l-1.4 1.2l.4 2.6l6.7 3.9l1.9 .5l3.3-.3l.6-.4l.3-1.4l-1.8-30l-3.3-14.3l-.7-33.3l.8-1.8l-1.3-7.9l.2-4.4l.5-1.3l1.6-1.4l1.5-2.3l.8-3.6l-1.8-15.9l-1.3-5.1l-1.9-4.5l-1.7-2l-3.6-2.5M229.3 370.1l-5.4 .1l-2.1-1.6l-.6-2.4l-2.5-16l-4.2-15.3l-2-9.7l-.7-1.3l.4-7.1l.9-4.3l1.4-2.6M211.6 325.1l-.4 .1l-.9 9l.9 20.9l-.7 20.6l.3 7.3l-1.4 .9l-3.9 .2l-11.8-1.2l-2.8-1.5l-.8-2.2l.9-1l4.7-1.1l4.8-1.9l1.8 0l1.4 1l2.9 .7l3.7-.5M190.6 380.6l4.5 .9l9.8 .6l5.6-.6M198.9 261.3l-16.1 5.4l-3.4 0l-1.2-.5l-3.3-3.8l-5.4-8.3l-1.1-1.9l-.4-2.7l-5.4-5.1l-.5-7.7l3.1 3.3l1.7 .6l.5-.4l-.7-2.4l.1-1.2l.4-.1l2.7 3.9l.9 2.4l.4 3.3M217.3 371.9l6.2 2.8l2.5 .5l4-.2M194.4 263.4l.9 17.2l-.5 15.7l1.3 1.9l5.5 1.7l7.3 .9l6.1-.4l9.2-1.6M214.1 238.6l-2.3 .1l-2.6-.8l-1.1-1.1l-1.4-2.9l.5-2.8l-.6-1.4l-2.3 .2l-1.1-.4l-1-1.3l-1.1-2.9l-1.3-.4M203.7 244.6l.7-3.3l-3.8-.6l-.9-1.3l-1-4.9l-.6-.6l1.1-4.5l.4-4.3l-1.1-3.6l.5-1.1l1.6-1.3l5.6-1.8l3.2 .3l4.1 1.1l4.3 5l.8 1.9l-.2 3.8l-1.2 4l-2.3 4.2l-.6 2.5l1.8 2.5l.1 .9l5.1 3.7l-3.7-2.5l-3.7-1.1l-7 .3l-7.7 2.7l-18.4 10.7l.1-.7l-1.9-2.7l-6.7-7.5l-.6-.1l-2 1.1M195.3 298.6l-.2 9.4l1.7 23l3.7 28.3l.9 15.2M224.5 261.1l-1 5.6l.2 17.4M204.5 242.6l3.2-1.1l6.6-.6"]], "t": [["User journey", 315.3, 100.9, "middle"], ["Moodboard", 413.6, 100.9, "middle"], ["Direction", 496.6, 100.9, "middle"]], "n": 17 }, { "p": [["z", 0, "M308 178.4l-284 0M308 178.4l284 0"], ["d", 1, "M592 178.4l-63.8-56.6M592 178.4l-84.7 169.9"], ["w", 2, "M296.2 243.9l198.3 98.1l4.1 2.9l2.1 3.4l-.4 3.5l-2.8 3l-127.2 84.2l-5.6 2.5l-6.9 .8l-6.9-.8l-5.9-2.5l-198.4-123.5l-2.7-2.6l-.4-3.2l2-3.1l3.8-2.6l127.5-60.1l4.5-1.5l5.3-.5l5.2 .5l4.4 1.5z"], ["h", 2, "M296.2 243.9l198.3 98.1l4.1 2.9l2.1 3.4l-.4 3.5l-2.8 3l-127.2 84.2l-5.6 2.5l-6.9 .8l-6.9-.8l-5.9-2.5l-198.4-123.5l-2.7-2.6l-.4-3.2l2-3.1l3.8-2.6l127.5-60.1l4.5-1.5l5.3-.5l5.2 .5l4.4 1.5z"], ["l", 2, "M296.2 243.9l198.3 98.1l2.9 1.8l2.1 2.2l1.2 2.3l0 2.4l-1.1 2.2l-2.1 1.9l-127.2 84.2l-3.6 1.8l-4.2 1.1l-4.7 .4l-4.6-.4l-4.4-1.1l-3.8-1.8l-198.4-123.5l-2-1.7l-1.1-1.9l0-2.2l1.1-2.1l4.7-3.6l127.5-60.1l2.9-1.1l6.9-.9l6.8 .9l2.8 1.1M143 304.8l.5 7.1M501.4 343.4l-.7 7.3"], ["w", 2, "M296.1 237.3l199 97.5l4.1 2.8l2.1 3.5l-.3 3.4l-2.8 3l-127.7 83.7l-5.7 2.5l-6.8 .8l-7-.8l-5.9-2.5l-199.1-122.7l-2.7-2.7l-.3-3.1l1.9-3.1l3.9-2.5l127.8-59.8l4.6-1.4l5.3-.5l5.2 .5l4.4 1.4z"], ["l", 2, "M296.1 237.3l199 97.5l3 1.8l2.1 2.1l1.1 2.4l.1 2.3l-1.1 2.2l-2.1 1.9l-127.7 83.7l-3.6 1.8l-4.3 1.1l-4.6 .4l-4.7-.4l-4.4-1.1l-3.8-1.8l-199.1-122.7l-2-1.7l-1-2l0-2.1l1-2.1l2-1.9l2.8-1.6l127.8-59.8l6.3-1.7l3.6-.2l3.5 .2l6.1 1.7M288 241.2l199.1 98.7l1.1 1.2l-.1 .6l-120.6 78l-2.2 .6l-2.3-.6l-199.9-120l-.1-.6l1.1-1l120.3-56.9l1.8-.4l1.8 .4"], ["l", 3, "M243.5 358.2l-1 .8l-.2 2l2.3 1.4l3.4 0l2.6-1.4l.4-1l-.2-1l-2.3-1.4l-3.4 0l-1.6 .6M417.7 311.4l57.6 28.8l.6 .4l.2 .9l-46.6 29.9l-1.6 .4l-1.7-.4l-57.9-31.2l-.7-.9l.6-.8l46.5-27.1l3 0M362.3 343.7l58 31.5l.8 1l-.5 .9l-54.1 34.6l-1.7 .4l-1.7-.4l-58.2-34.6l-.6-.9l.7-1l54.2-31.5l1.6-.4l1.5 .4M229.8 273.6l54.8 29.9l.6 .8l-.2 .4l-52.6 27.5l-1.6 .4l-1.5-.4l-54.4-32.3l-.5-.8l.8-.8l51.8-24.7l2.8 0M292.3 307.7l59.5 32.5l.6 1.3l-52.8 30.6l-1.6 .4l-1.6-.4l-59.5-35.4l-.5-.8l.7-.9l52.2-27.3l.7-.3l2.3 .3"], ["h", 3, "M356 372.4l-1.9 1.7l-.6 2.1l.8 2l2.1 1.8l3.1 1.2l3.5 .4l3.5-.4l2.9-1.2l1.9-1.8l.5-2l-.8-2.1l-2.1-1.7l-3-1.2l-3.5-.4l-3.5 .4l-2.9 1.2z"], ["l", 3, "M356 372.4l-1.9 1.7l-.6 2.1l.8 2l2.1 1.8l3.1 1.2l3.5 .4l3.5-.4l2.9-1.2l1.9-1.8l.5-2l-.8-2.1l-2.1-1.7l-3-1.2l-3.5-.4l-3.5 .4l-2.9 1.2M350.5 369.3l-2.6 2l-1.5 2.3l-.5 2.6l.7 2.5l1.7 2.4l2.8 2.1l3.6 1.6l4.2 1l4.4 .4l4.4-.4l4-1l3.4-1.6l2.5-2.1l1.5-2.4l.4-2.5l-.8-2.6l-1.9-2.3l-2.8-2l-3.5-1.6l-8.4-1.3l-8.2 1.3l-3.4 1.6"], ["w", 4, "M291.8 166.7l214.7 93.7l2.8 1.7l1.4 2l-.2 2.1l-1.8 1.7l-140.5 83.1l-3.8 1.5l-4.6 .5l-4.6-.5l-4-1.5l-214.8-119l-1.7-1.6l-.3-1.8l1.3-1.8l2.6-1.6l140.8-58.5l6.4-1.1l3.5 .3l2.8 .8z"], ["l", 4, "M291.8 166.7l214.7 93.7l2.8 1.7l1.4 2l-.2 2.1l-1.8 1.7l-140.5 83.1l-3.8 1.5l-4.6 .5l-4.6-.5l-4-1.5l-214.8-119l-1.7-1.6l-.3-1.8l1.3-1.8l2.6-1.6l140.8-58.5l6.4-1.1l3.5 .3l2.8 .8"], ["l", 5, "M200.5 212.9l32.3 16.4l1.8 1.4l.5 1.7l-.9 1.8l-2.2 1.4l-3.2 1l-3.7 .4l-3.5-.4l-2.9-1l-32.3-16.7l-1.6-1.4l-.4-1.6l1.1-1.6l2.2-1.4l3.2-.9l3.5-.3l3.4 .3l2.7 .9"], ["h", 5, "M253 239.6l35.3 17.9l2 1.6l.7 1.8l-.9 1.9l-2.2 1.6l-3.2 1.1l-7.5 0l-3.2-1.1l-35.1-18.3l-1.9-1.5l-.5-1.8l.9-1.7l2.3-1.5l3.1-1l3.7-.4l3.6 .4l2.9 1z"], ["l", 5, "M253 239.6l35.3 17.9l2 1.6l.7 1.8l-.9 1.9l-2.2 1.6l-3.2 1.1l-7.5 0l-3.2-1.1l-35.1-18.3l-1.9-1.5l-.5-1.8l.9-1.7l2.3-1.5l3.1-1l3.7-.4l3.6 .4l2.9 1M310.4 268.7l16.2 8.3l2.2 1.6l.8 2l-.7 2l-2.2 1.7l-3.3 1.2l-3.8 .4l-3.9-.4l-3.3-1.2l-16.3-8.4l-2.1-1.7l-.7-1.9l.9-2l2.2-1.6l3.2-1.1l3.8-.3l3.8 .3l3.2 1.1"], ["w", 5, "M298 269.5l-1.7 1.3l-.7 1.5l.6 1.5l1.6 1.2l2.5 .9l5.9 0l2.5-.9l1.6-1.2l.6-1.5l-.5-1.5l-1.7-1.3l-2.4-.8l-2.9-.3l-3 .3l-2.4 .8z"], ["l", 5, "M298 269.5l-1.7 1.3l-.7 1.5l.6 1.5l1.6 1.2l2.5 .9l5.9 0l2.5-.9l1.6-1.2l.6-1.5l-.5-1.5l-1.7-1.3l-2.4-.8l-2.9-.3l-3 .3l-2.4 .8M406.2 269.3l41.4 19.6l2.6 1.7l1.2 2.1l-.4 2l-1.9 1.8l-3.1 1.2l-3.9 .4l-4-.4l-3.6-1.2l-41.5-20.1l-2.3-1.6l-1-2l.5-1.9l2-1.6l3.1-1.1l3.7-.4l3.9 .4l3.3 1.1"], ["h", 5, "M444.5 261.2l17.7 8.1l2.5 1.6l1.2 1.9l-.3 2l-1.8 1.6l-3 1.1l-3.8 .4l-3.9-.4l-3.5-1.1l-17.7-8.2l-2.4-1.6l-1.1-1.9l.4-1.9l1.9-1.6l3-1.1l3.6-.3l3.8 .3l3.4 1.1z"], ["l", 5, "M444.5 261.2l17.7 8.1l2.5 1.6l1.2 1.9l-.3 2l-1.8 1.6l-3 1.1l-3.8 .4l-3.9-.4l-3.5-1.1l-17.7-8.2l-2.4-1.6l-1.1-1.9l.4-1.9l1.9-1.6l3-1.1l3.6-.3l3.8 .3l3.4 1.1"], ["w", 5, "M450 270.1l-1.4 1.2l-.3 1.5l.9 1.5l1.9 1.3l5.7 1.1l2.9-.3l2.3-.8l1.4-1.3l.2-1.5l-.9-1.5l-1.9-1.2l-2.7-.9l-5.8 0l-2.3 .9z"], ["l", 5, "M450 270.1l-1.4 1.2l-.3 1.5l.9 1.5l1.9 1.3l5.7 1.1l2.9-.3l2.3-.8l1.4-1.3l.2-1.5l-.9-1.5l-1.9-1.2l-2.7-.9l-5.8 0l-2.3 .9M164.9 225.5l-2.3 1.4l-1.2 1.7l.3 1.7l1.7 1.4l2.8 1l7.1 0l3.3-1l2.3-1.4l1.1-1.7l-.3-1.7l-1.7-1.4l-2.8-1l-7 0l-3.3 1M181.2 234.2l-2.4 1.4l-1.1 1.7l.3 1.8l1.8 1.5l2.8 1l7.3 0l3.3-1l2.3-1.5l1.1-1.8l-.4-1.7l-1.8-1.4l-2.8-1l-3.5-.4l-3.7 .4l-3.2 1"], ["w", 6, "M291.1 105.6l221.5 86.2l2.9 1.6l1.4 1.9l-.2 1.8l-1.8 1.6l-144.9 77.2l-3.9 1.4l-4.7 .4l-4.8-.4l-4.1-1.4l-221.6-110.3l-1.8-1.5l-.2-1.6l1.3-1.7l2.7-1.4l145.1-53.8l6.7-1l6.4 1z"], ["l", 6, "M291.1 105.6l221.5 86.2l2.9 1.6l1.4 1.9l-.2 1.8l-1.8 1.6l-144.9 77.2l-3.9 1.4l-4.7 .4l-4.8-.4l-4.1-1.4l-221.6-110.3l-1.8-1.5l-.2-1.6l1.3-1.7l2.7-1.4l145.1-53.8l6.7-1l6.4 1"], ["l", 7, "M195.5 143.6l28.1 12.7M299.8 190.8l33.3 15.1M191.8 146.5l94.9 43.3l.9 1l-1 1l-7.9 3.5l-2.2 .4l-2.2-.4l-94.8-44.1l-.5-.4l.2-.9l8.6-3.4l2.1-.3l1.9 .3M272.2 187.7l-.2 2.4l5.4 0M296.4 194.3l113.2 51.6l.8 .5l.2 1.3l-9.6 5.1l-3.8-.4l-113.2-52.6l-.9-1.1l1-1l8.9-3.7l3.4 .3M165.9 156.3l94.6 45l.8 1l-1 1l-8.2 3.6l-2.3 .4l-2.2-.4l-94.5-45.8l-.6-.9l1.1-.8l8.1-3.1l4.2 0M270.2 205.9l113.2 53.7l1.2 1.2l-.2 .7l-10.1 5.3l-3.8-.4l-113.2-54.8l-.9-1.1l1.1-1l9.2-4l3.5 .4M366.7 256.9l.2 3l6.1 0"], ["w", 8, "M290.4 41.1l228.6 77.6l3 1.4l1.6 1.7l-.2 1.7l-1.9 1.5l-149.5 70.1l-4.1 1.2l-4.9 .5l-4.9-.5l-4.3-1.2l-228.8-100.1l-1.8-1.3l-.3-1.5l1.5-1.5l2.8-1.3l149.7-48.3l6.8-.9l6.7 .9z"], ["l", 8, "M290.4 41.1l228.6 77.6l3 1.4l1.6 1.7l-.2 1.7l-1.9 1.5l-149.5 70.1l-4.1 1.2l-4.9 .5l-4.9-.5l-4.3-1.2l-228.8-100.1l-1.8-1.3l-.3-1.5l1.5-1.5l2.8-1.3l149.7-48.3l6.8-.9l6.7 .9"], ["l", 9, "M271.3 58.4l39.9 14.2l1.7 1.5l-.5 .8l-75.1 27l-4.5 .7l-4.2-.7l-40.7-16.7l-.2-.9l.6-.8l1.5-.7l73.5-24.4l4.1-.6l3.9 .6M258.1 60.1l47.8 17.4M228.9 75.1l24.2 9.3l.7 .7l-1.8 .9l-2.8-.2l-24.1-9.4l-.7-.6l.9-.7l3.6 0M221.1 77.8l16.2 6.2l.7 .7l-1.8 .9l-2.8-.2l-16.2-6.3l-.6-.7l.9-.6l3.6 0M210.9 82.8l27.7 11l1.2 .7l.4 .9l-.6 .9l-3.6 1.2l-4.7 0l-29.6-11.6l-1.1-.7l-.3-.9l2.2-1.5l4.3-.7l4.1 .7"], ["h", 9, "M210.9 82.8l27.7 11l1.2 .7l.4 .9l-.6 .9l-3.6 1.2l-4.7 0l-29.6-11.6l-1.1-.7l-.3-.9l2.2-1.5l4.3-.7l4.1 .7z"], ["l", 9, "M258.5 64.7l34.3 12.8l-22.1 8l-2.1 0l-34.1-13l.5-.6l21.5-7.2l2 0M257.6 64.3l12 21.6M293.4 77.5l-59.5-5.2M338.4 82.4l44.2 15.8l1.5 .8l.6 .9l-.4 .9l-75.1 30.1l-4.6 .8l-4.7-.8l-45.5-18.7l-.3-1l2-1.7l73.9-27.1l4.2-.6l4.2 .6M324.8 84.3l53 19.3M296.3 101l26.9 10.3l.8 .8l-1.7 1l-3-.2l-26.9-10.4l-.8-.8l.9-.7l1.9-.3l1.9 .3M288.5 103.9l18 7l.8 .8l-1.8 1l-2.1 0l-18.9-7.3l-.7-.7l.8-.8l2-.3l1.9 .3M278.4 109.5l31 12.3l1.4 .8l.4 1l-.5 1l-3.5 1.4l-5 0l-33-13l-1.3-.8l-.4-1l2-1.7l4.5-.7l4.4 .7"], ["h", 9, "M278.4 109.5l31 12.3l1.4 .8l.4 1l-.5 1l-3.5 1.4l-5 0l-33-13l-1.3-.8l-.4-1l2-1.7l4.5-.7l4.4 .7z"], ["l", 9, "M326.4 89.6l37.3 14l-7.1 3.2l-2.5 .2l-37.3-13.8l-.7-.6l.7-.6l6.4-2.4l3.2 0M312.5 94.8l36.5 13.7l.6 .9l-7.1 2.9l-2.6 .2l-37.2-14.1l-.7-.6l.7-.6l6.5-2.4l3.3 0M413 109.1l49.4 17.7l1.6 .8l.8 1l-.2 1l-1.2 .9l-73.4 33l-2.1 .7l-2.7 .2l-5-.9l-49.8-20.2l-1.5-.9l-.5-1l.5-1.1l1.4-.9l73.8-30.3l4.3-.7l4.6 .7M398.9 111.2l59.3 21.6M371.5 129.9l30.2 11.6l1 .8l-.2 .5l-2.6 .7l-2.1-.3l-30.2-11.7l-.9-.8l.7-.8l4.1 0M363.7 133.1l20.2 7.9l.9 .8l-.2 .5l-1.5 .7l-3.2-.3l-20.2-7.9l-.9-.8l.8-.9l4.1 0M353.9 139.4l34.8 13.8l1.6 .9l.7 1.1l-.4 1.2l-3.5 1.5l-5.3 0l-2.3-.6l-34.8-14l-1.5-.9l-.6-1l.5-1.1l1.4-.9l4.6-.8l4.8 .8M400.1 125.9l-2.4 1.4l-.9 1.8l.7 1.8l2.2 1.7l3.4 1.3l8.9 .9l4.3-.5l3.6-1l2.3-1.5l.8-1.8l-.7-1.8l-2.3-1.6l-3.4-1.3l-4.2-.8l-8.8 .3l-3.5 1.1M405 127.7l.4 2.8l13.3-.3M278.3 89.6l12.6 4.8M291 92l-.1 2.4l-6.5 0M350.7 117.1l14 5.4M364.5 119.8l.2 2.7l-6.8 0"]], "t": [["UI controls", 44.6, 232.6, "start"], ["Form fields", 39, 166.5, "start"], ["Key flows", 48, 96.2, "start"]], "n": 10 }, { "p": [["z", 0, "M308 245l-284 0M308 245l284 0"], ["d", 1, "M24 245l28.7-129.1M24 245l35.5 18.6M592 245l-28.7-81.4M592 245l-51.5 104.2M219.4 159.8l-166.7-43.9"], ["w", 2, "M58.8 116.1l32.8 1l2.5 .9l2.2 2.3l1.6 3.6l.7 4.1l5.4 131.6l-.3 4l-1.2 3.1l-2 2l-2.4 .5l-32.6-4.7l-2.3-1.1l-2.1-2.5l-1.5-3.5l-.6-3.9l-5.8-127.3l.2-3.9l1.2-3.3l1.9-2.2l2.3-.7z"], ["l", 2, "M58.8 116.1l32.8 1l2 .6l1.9 1.5l1.6 2.4l1 3.1l.5 3.3l5.4 131.6l-.1 3.2l-.8 2.8l-1.4 2.1l-1.7 1.2l-1.9 .3l-32.6-4.7l-1.9-.8l-1.7-1.7l-1.5-2.4l-1-2.9l-6.2-130.5l.1-3.2l.7-2.8l1.3-2.3l1.6-1.4l1.9-.4"], ["l", 3, "M59.7 120.1l31.4 1.1l1.8 .6l1.6 1.8l1.1 2.5l.5 3l5.4 129l-.2 2.9l-.9 2.3l-1.5 1.4l-1.7 .3l-31.2-4.4l-1.7-.8l-1.5-1.7l-1-2.5l-.5-2.9l-5.7-125.2l.2-2.9l.8-2.4l1.4-1.6l1.7-.5M70.3 120.5l10.5 .6l.6 .6l.6 2.1l-.4 2.1l-1.3 .8l-10.4-.6l-1.2-2.8l.4-2l1.2-.8M60.3 134.6l31.7 1.5l.5 1.1l1.5 35.4l-.4 1l-31.9-2.3l-.5-1.1l-1.5-34.5l.6-1.1M59.6 134.5l34.4 39.2M92.4 136l-31.1 35.3M62.6 177.2l31 2.5l.8 1.7l.3 15.2l-.7 .5l-31-3l-.7-1.6l-.7-13.7l.3-1.2l.7-.4M63.6 198.9l31 3l.7 1.7l.6 14l-.3 1.2l-.7 .4l-31-3.4l-.7-1.7l-.6-13.6l.3-1.2l.7-.4"], ["h", 3, "M64.3 222.7l31.2 3.5l.6 .4l.2 .9l.2 5.1l-.7 .6l-31.2-3.7l-.7-1.2l-.2-4.5l.6-1.1zM64.8 234.1l19.3 2.3l.7 1.2l.2 5.1l-.6 .6l-19.3-2.4l-.7-1.2l-.2-5l.6-.6z"], ["l", 3, "M64.3 222.7l31.2 3.5l.6 .4l.2 .9l.2 5.1l-.7 .6l-31.2-3.7l-.7-1.2l-.2-4.5l.6-1.1M64.8 234.1l19.3 2.3l.7 1.2l.2 5.1l-.6 .6l-19.3-2.4l-.7-1.2l-.2-5l.6-.6"], ["w", 4, "M113.6 147.7l91.2 4.9l2.3 .8l2 2l1.3 3l.6 3.5l3.6 115.2l-.4 3.3l-1.1 2.7l-1.9 1.6l-2.2 .4l-90.4-13l-2-.9l-1.7-2l-1.2-2.8l-.5-3.2l-4.4-107.4l.2-3.1l1-2.7l1.6-1.7l2-.6z"], ["l", 4, "M113.6 147.7l91.2 4.9l2.3 .8l2 2l1.3 3l.6 3.5l3.6 115.2l-.4 3.3l-1.1 2.7l-1.9 1.6l-2.2 .4l-90.4-13l-2-.9l-1.7-2l-1.2-2.8l-.5-3.2l-4.4-107.4l.2-3.1l1-2.7l1.6-1.7l2-.6"], ["h", 5, "M108.8 148.1l101.5 5.4l.4 14.1l-101.3-6.4z"], ["l", 5, "M109 161.8l102.2 6.5M114.1 152.6l11.9 .6l.4 .4l.2 4.7l-.3 .4l-12.1-.8l-.4-4.8l.3-.5M162.2 155.3l7.3 .4l.3 5.4l-7.5-.3l-.4-4.9l.3-.6M173.4 155.9l7.4 .5l.3 5.4l-7.7-.3l-.4-5l.4-.6M184.7 156.5l7.4 .4l.4 .5l.1 5.1l-7.9-.4l-.4-5l.4-.6M196.2 157.2l7.7 .5l.3 5.5l-8-.4l-.4-5l.4-.6M115.9 169.4l24 1.6l.6 .2l.9 1.4l3.6 92.6l-.8 2.1l-24.5-3.2l-1.4-1.6l-3.8-90.8l.4-1.7l1-.6M146.1 171.4l25.1 1.8l.6 .2l.9 1.4l3.4 94.6l-.4 1.7l-.5 .4l-25.5-3.3l-.6-.2l-.9-1.5l-3.6-92.7l.4-1.7l1.1-.7M177.6 173.6l26.3 1.8l1.2 .8l.4 .9l3.2 96.7l-.1 1l-.9 1.2l-26.7-3.5l-1.5-1.7l-3.4-94.8l.4-1.7l1.1-.7M128.5 188.2l1.8 .7l1.5 1.7l1.1 2.4l.2 5.6l-.9 2.2l-1.4 1.4l-1.7 .4l-1.7-.7l-1.6-1.7l-1.5-5.2"], ["h", 5, "M121.1 212.6l16.9 1.6l.6 1l.1 2.7l-.6 .5l-16.8-1.7l-.6-.9l-.1-2.4l.5-.8zM121.5 220.3l10.8 1.1l.6 1l-.1 3l-11.2-1l-.6-.9l-.1-2.4l.6-.8zM125.6 235.5l9.7 1.1l1.3 .6l1.9 3.1l.4 2.1l-.9 3.7l-1 1l-1.3 .3l-9.7-1.2l-1.3-.6l-1.9-3.1l-.4-2.1l.9-3.6l1-1l1.3-.3z"], ["l", 5, "M121.1 212.6l16.9 1.6l.6 1l.1 2.7l-.6 .5l-16.8-1.7l-.6-.9l-.1-2.4l.5-.8M121.5 220.3l10.8 1.1l.6 1l-.1 3l-11.2-1l-.6-.9l-.1-2.4l.6-.8M125.6 235.5l9.7 1.1l1.3 .6l1.9 3.1l.4 2.1l-.9 3.7l-1 1l-1.3 .3l-9.7-1.2l-1.3-.6l-1.9-3.1l-.4-2.1l.9-3.6l1-1l1.3-.3M154.3 204.9l4.9-14.2l6 15.2l-10.9-1M159.4 195.6l.1 4.9M159.6 202.7l0 .3M151.4 215.6l17.6 1.7l.6 1l.1 2.8l-.6 .5l-17.6-1.8l-.6-.9l-.1-2.5l.6-.8M154.8 223.8l11.3 1.2l.6 .6l.1 3.2l-.6 .5l-11.3-1.3l-.6-.9l-.1-2.5l.6-.8"], ["h", 5, "M155.9 239l10.2 1.2l1.3 .6l1.2 1.3l1.2 4l-.9 3.8l-1.1 1l-1.4 .3l-10.1-1.3l-1.3-.6l-1.2-1.3l-1.2-4l.9-3.7l1.1-1l1.3-.3z"], ["l", 5, "M155.9 239l10.2 1.2l1.3 .6l1.2 1.3l1.2 4l-.9 3.8l-1.1 1l-1.4 .3l-10.1-1.3l-1.3-.6l-1.2-1.3l-1.2-4l.9-3.7l1.1-1l1.3-.3M185.1 192.9l12.8 1.1l.8 1.8l.4 11.4l-.7 1.7l-12.8-1.1l-.9-.6l-.4-1.4l-.3-11.9l1.1-1M184.2 201.5l4.5 .4l1.3 3.2l3.3 .3l1.1-3l4.5 .4M183 218.7l18.4 1.9l.6 .6l.1 3.2l-.6 .6l-18.4-1.9l-.6-.7l-.1-2.8l.6-.9M186.5 227.1l12.1 1.4l.4 .9l-.1 3.1l-.4 .3l-11.9-1.3l-.6-.7l-.1-2.8l.6-.9M187.6 242.7l10.6 1.2l1.5 .6l2.1 3.3l.1 4.3l-.7 1.7l-1.2 1.1l-1.4 .2l-10.6-1.3l-1.4-.6l-2.1-3.2l-.3-2.2l.9-3.8l1.1-1l1.4-.3M191.5 248.7l3.2 .4M193 246.4l.2 5"], ["w", 6, "M225.4 160.1l87.7 5l2.6 .9l2.3 2.2l1.5 3.2l.6 3.7l2.5 116.9l-.5 3.5l-1.4 2.8l-2.1 1.8l-2.5 .3l-86.9-12.4l-2.3-1l-2-2.2l-1.3-3.1l-.6-3.4l-3.3-109.5l.3-3.4l1.2-2.9l1.9-1.8l2.3-.6z"], ["l", 6, "M225.4 160.1l87.7 5l2.6 .9l2.3 2.2l1.5 3.2l.6 3.7l2.5 116.9l-.5 3.5l-1.4 2.8l-2.1 1.8l-2.5 .3l-86.9-12.4l-2.3-1l-2-2.2l-1.3-3.1l-.6-3.4l-3.3-109.5l.3-3.4l1.2-2.9l1.9-1.8l2.3-.6"], ["h", 7, "M235.5 177.6l24.8 1.7l2.1 .7l1.8 1.9l1.2 2.6l.5 3.1l-.3 3l-1.1 2.5l-1.7 1.5l-2.1 .5l-24.8-2l-2-.7l-1.7-1.8l-1.2-2.6l-.5-3l.3-3l1-2.4l1.7-1.6l2-.4z"], ["l", 7, "M235.5 177.6l24.8 1.7l2.1 .7l1.8 1.9l1.2 2.6l.5 3.1l-.3 3l-1.1 2.5l-1.7 1.5l-2.1 .5l-24.8-2l-2-.7l-1.7-1.8l-1.2-2.6l-.5-3l.3-3l1-2.4l1.7-1.6l2-.4M235.3 173.7l24.9 1.6l2.5 .8l2.3 1.8l1.9 2.8l1.3 3.4l.5 3.7l-.3 3.6l-1.1 3.3l-1.8 2.4l-2.2 1.6l-2.5 .3l-24.8-2l-2.4-.8l-2.2-1.8l-1.8-2.7l-1.2-3.3l-.5-3.6l.3-3.6l1-3.1l1.6-2.5l2.1-1.5l2.4-.4M279 179.2l18.7 1.5l1.3 2l.2 1.3l.3 12.1l-.7 2.4l-1.6 .8l-18.6-1.7l-.8-.8l-.7-2.4l-.3-12l.6-2.3l1.6-.9M281.5 188.7l10.3 .8M288.9 185.9l2.9 3.6l-2.7 3.1M294 185.6l.2 8.1"], ["h", 7, "M237.2 208.1l2.2 .8l1.9 2l1.3 2.8l.5 3.3l-.3 3.2l-1.2 2.6l-1.8 1.6l-2.1 .4z"], ["l", 7, "M231.8 215.9l.5 3.3l1.3 2.8l1.9 2l2.2 .8l2.1-.4l1.8-1.6l1.2-2.6l.3-3.2l-.5-3.3l-1.3-2.8l-1.9-2l-2.2-.8l-2.1 .4l-1.8 1.7l-1.2 2.6l-.3 3.1M237.2 208.1l.5 16.7M248.5 211l49.8 4.5l.7 1.1l.1 2.7l-.7 .9l-49.8-4.6l-.7-1.1l-.1-2.6l.7-.9M248.7 220.1l34.8 3.4l.8 1l0 3.1l-.7 .5l-35-3.5l-.4-.6l-.1-3.4l.6-.5M232.8 235.2l38.1 4.1l.7 .4l1.3 40.2l-.6 1.2l-38.3-5.1l-.6-.4l-1.4-39.2l.2-.9l.6-.3M231.9 235.1l41 46.2M271.8 239.4l-38.7 36.5"], ["w", 7, "M266.2 267.4l16.4 2.1l.4 14.4l-16.4-2.2l-4.7-7.7z"], ["l", 7, "M266.2 267.4l16.4 2.1l.4 14.4l-16.4-2.2l-4.7-7.7l4.3-6.6M265 274.4l.6 1.4l1.1-.2l.3-1l-.7-1.4l-.8-.1l-.5 1.3M270 275l9.1 1.2"], ["h", 7, "M295 265.8l.5 3.3l1.4 3l2 2.1l2.4 1l2.3-.4l2-1.6l1.2-2.7l.4-3.2l-.5-3.4l-1.4-3l-2-2.1l-2.4-1l-2.3 .4l-2 1.7l-1.2 2.6l-.4 3.3z"], ["l", 7, "M295 265.8l.5 3.3l1.4 3l2 2.1l2.4 1l2.3-.4l2-1.6l1.2-2.7l.4-3.2l-.5-3.4l-1.4-3l-2-2.1l-2.4-1l-2.3 .4l-2 1.7l-1.2 2.6l-.4 3.3M291.5 257.4l-.1-5.3l3.7 .4M306.5 253.8l3.8 .5l.1 5.3M310.7 275.7l.2 5.3l-3.8-.5M295.8 279.1l-3.8-.5l-.1-5.3"], ["w", 8, "M338.7 324l194.1 30.4l3.8 1.3l-.2 .8l-1.6 .8l-110.8 32.7l-7.5 1l-8-.4l-203-38.8l-.4-.7l1.1-.8l2.5-.7l117.6-25.2l6.2-.7l6.2 .3z"], ["h", 8, "M338.7 324l194.1 30.4l3.8 1.3l-.2 .8l-1.6 .8l-110.8 32.7l-7.5 1l-8-.4l-203-38.8l-.4-.7l1.1-.8l2.5-.7l117.6-25.2l6.2-.7l6.2 .3z"], ["l", 8, "M338.7 324l194.1 30.4l3.8 1.3l-.2 .8l-1.6 .8l-110.8 32.7l-7.5 1l-8-.4l-203-38.8l-.4-.7l1.1-.8l2.5-.7l117.6-25.2l6.2-.7l6.2 .3M204.9 344.8l.2 6.3M536.6 349.4l0 6.3"], ["w", 8, "M359 153.7l197.8 9.5l2.4 .8l1.9 1.8l1.1 2.6l.1 3.1l-20.8 169.7l-.9 3l-1.7 2.4l-2.3 1.4l-2.6 .2l-196.5-30l-1.9-.8l-1.5-1.8l-.8-2.5l0-2.8l19.6-149.9l.7-2.6l1.4-2.3l1.9-1.4l2.1-.4z"], ["l", 8, "M359 153.7l197.8 9.5l2.4 .8l1.9 1.8l1.1 2.6l.1 3.1l-20.8 169.7l-.9 3l-1.7 2.4l-2.3 1.4l-2.6 .2l-196.5-30l-1.9-.8l-1.5-1.8l-.8-2.5l0-2.8l19.6-149.9l.7-2.6l1.4-2.3l1.9-1.4l2.1-.4"], ["h", 8, "M361.8 163.8l189.4 10.5l1.2 1.8l0 1.2l-19.2 156.1l-1.1 2.2l-1.9 .6l-188-27.7l-1-1.7l0-1.1l18.2-139.2l.9-2l1.5-.7z"], ["l", 8, "M361.8 163.8l189.4 10.5l1.2 1.8l0 1.2l-19.2 156.1l-1.1 2.2l-1.9 .6l-188-27.7l-1-1.7l0-1.1l18.2-139.2l.9-2l1.5-.7"], ["w", 9, "M372.7 175.8l64.2 4l.6 .4l.1 .8l-.4 3.4l-.9 .6l-64.3-4.2l-.6-.7l.3-3.2l1-1.1z"], ["l", 9, "M372.7 175.8l64.2 4l.6 .4l.1 .8l-.4 3.4l-.9 .6l-64.3-4.2l-.6-.7l.3-3.2l1-1.1"], ["w", 9, "M381.6 189.4l82.7 5.8l.7 1.2l-.5 3.4l-.9 .7l-82.6-6l-.7-1.2l.5-3.3l.8-.6z"], ["l", 9, "M381.6 189.4l82.7 5.8l.7 1.2l-.5 3.4l-.9 .7l-82.6-6l-.7-1.2l.5-3.3l.8-.6"], ["w", 9, "M390.7 203.2l48.6 3.8l.7 1.2l-.5 3.4l-.9 .6l-48.5-3.9l-.6-.4l-.1-.8l.5-3.3l.8-.6z"], ["l", 9, "M390.7 203.2l48.6 3.8l.7 1.2l-.5 3.4l-.9 .6l-48.5-3.9l-.6-.4l-.1-.8l.5-3.3l.8-.6"], ["w", 9, "M389 216.2l95.7 8.2l.6 .4l.2 .9l-.5 3.5l-.9 .6l-95.7-8.5l-.7-1.1l.5-3.3l.8-.7z"], ["l", 9, "M389 216.2l95.7 8.2l.6 .4l.2 .9l-.5 3.5l-.9 .6l-95.7-8.5l-.7-1.1l.5-3.3l.8-.7"], ["w", 9, "M376.6 228.3l31 2.9l.7 .8l-.4 3.3l-.3 .8l-.6 .2l-31-3l-.6-.3l-.1-.8l.5-3.3l.8-.6z"], ["l", 9, "M376.6 228.3l31 2.9l.7 .8l-.4 3.3l-.3 .8l-.6 .2l-31-3l-.6-.3l-.1-.8l.5-3.3l.8-.6"], ["w", 9, "M364.3 240.2l19.8 2l.6 .8l-.5 3.7l-.8 .6l-19.7-2.1l-.7-1.1l.5-3.3l.8-.6z"], ["l", 9, "M364.3 240.2l19.8 2l.6 .8l-.5 3.7l-.8 .6l-19.7-2.1l-.7-1.1l.5-3.3l.8-.6"], ["w", 9, "M362.6 253.1l75.6 8.3l.7 .8l-.4 3.4l-1 1.1l-75.5-8.6l-.7-1.1l.5-3.3l.8-.6z"], ["l", 9, "M362.6 253.1l75.6 8.3l.7 .8l-.4 3.4l-1 1.1l-75.5-8.6l-.7-1.1l.5-3.3l.8-.6"], ["w", 9, "M371.6 267.3l100.2 11.8l.7 .8l-.4 3.5l-.3 .8l-.7 .3l-100.2-12.2l-.7-1.1l.4-2.9l1-1z"], ["l", 9, "M371.6 267.3l100.2 11.8l.7 .8l-.4 3.5l-.3 .8l-.7 .3l-100.2-12.2l-.7-1.1l.4-2.9l1-1"], ["w", 9, "M380.6 281.6l59.9 7.6l.7 .8l-.4 3.5l-1 1l-59.9-7.8l-.6-.7l.4-3.4l.9-1z"], ["l", 9, "M380.6 281.6l59.9 7.6l.7 .8l-.4 3.5l-1 1l-59.9-7.8l-.6-.7l.4-3.4l.9-1"], ["w", 9, "M368.2 293.3l36.5 4.9l.7 .8l-.5 3.8l-.9 .6l-36.5-5l-.6-.8l.3-3.3l1-1z"], ["l", 9, "M368.2 293.3l36.5 4.9l.7 .8l-.5 3.8l-.9 .6l-36.5-5l-.6-.8l.3-3.3l1-1"], ["w", 8, "M338.6 318.4l194.2 29.6l2.5 .6l1.3 .8l-.2 .8l-1.6 .7l-110.9 32l-7.5 1l-8-.4l-203.1-37.9l-.4-.8l3.6-1.4l117.7-24.7l6.2-.6l6.2 .3z"], ["l", 8, "M338.6 318.4l194.2 29.6l2.5 .6l1.3 .8l-.2 .8l-1.6 .7l-110.9 32l-7.5 1l-8-.4l-203.1-37.9l-.4-.8l3.6-1.4l117.7-24.7l6.2-.6l6.2 .3M339.7 322.7l168.2 26.2l.6 .4l-1 .8l-54.3 15.2l-3.5 .4l-3.8-.2l-171-29.3l-.3-.3l.4-.4l1.1-.3l57.3-12.3l6.3-.2M317.1 346.8l63.8 11l1.6 .7l-1.4 .8l-28.4 7.3l-3.7 .5l-3.7-.2l-65.3-12.1l-.3-.4l.4-.4l1.2-.4l28.9-6.6l6.9-.2"]], "t": [["Accessibility", 269.7, 143.8, "middle"], ["Error handling", 159.6, 131.5, "middle"], ["Responsive", 75.4, 99.9, "middle"]], "n": 10 }, { "p": [["z", 0, "M308 264.3l-284 0M308 264.3l284 0"], ["d", 1, "M24 264.3l29.7 75M592 264.3l-13-98.1M592 264.3l-27.6 9.3M279.1 185.1l195.7-27.3M379.4 313.8l185-40.2"], ["w", 2, "M481.8 158.4l89.7 7.2l2.8 .8l2.3 1.6l1.3 2.4l.2 2.6l-12.9 94.3l-.8 2.3l-1.9 1.9l-2.5 1.1l-2.8 .1l-86.2-9.9l-2.5-.8l-2.1-1.6l-1.3-2.1l-.2-2.4l9.2-91.5l.8-2.5l1.7-2l2.5-1.2l2.7-.3z"], ["l", 2, "M481.8 158.4l89.7 7.2l2.8 .8l2.3 1.6l1.3 2.4l.2 2.6l-12.9 94.3l-.8 2.3l-1.9 1.9l-2.5 1.1l-2.8 .1l-86.2-9.9l-2.5-.8l-2.1-1.6l-1.3-2.1l-.2-2.4l9.2-91.5l.8-2.5l1.7-2l2.5-1.2l2.7-.3"], ["h", 3, "M496.8 227.8l9 .9l-2.2 19.8l-9-1zM513.8 221.2l9.2 1l-3.4 28.1l-9-1zM531.3 213.7l9.3 .9l-4.7 37.5l-9.2-1z"], ["l", 3, "M496.8 227.8l9 .9l-2.2 19.8l-9-1l2.2-19.7M513.8 221.2l9.2 1l-3.4 28.1l-9-1l3.2-28.1M531.3 213.7l9.3 .9l-4.7 37.5l-9.2-1l4.6-37.4M493 178.2l-7.3 68.4l65.6 7.2M495.5 212l17.7-12.2l9.4 8.3l25.6-20.3M540.9 187.2l7.3 .6l-.8 6.6"], ["w", 4, "M386.8 171.2l91.5 8l2.9 .8l2.3 1.7l1.5 2.5l.3 2.8l-10.5 98.7l-.8 2.4l-1.8 2l-2.6 1.1l-2.8 .1l-87.8-11l-2.7-.8l-2.1-1.6l-1.4-2.3l-.3-2.5l6.6-95.7l.7-2.6l1.7-2.1l2.5-1.3l2.8-.2z"], ["l", 4, "M386.8 171.2l91.5 8l2.9 .8l2.3 1.7l1.5 2.5l.3 2.8l-10.5 98.7l-.8 2.4l-1.8 2l-2.6 1.1l-2.8 .1l-87.8-11l-2.7-.8l-2.1-1.6l-1.4-2.3l-.3-2.5l6.6-95.7l.7-2.6l1.7-2.1l2.5-1.3l2.8-.2"], ["h", 5, "M394.2 248l-1.9-4.3l-1.1-4.6l-.4-9.2l.9-4.6l1.6-4.4l2.2-4.1l2.8-3.8l3.3-3.4l3.9-2.9l4.3-2.4l4.7-1.8l10-1.7l10.2 1l5 1.5l4.7 2.1l4.4 2.7l3.9 3.2l3.4 3.7l-5.1 3.4l-3.5-3.7l-4.2-3.1l-4.7-2.4l-5-1.6l-5.3-.8l-5.2 0l-5.1 .9l-4.9 1.6l-4.4 2.5l-3.8 3.1l-3.2 3.6l-2.5 4.2l-1.6 4.4l-.8 4.7l.1 4.8l1 4.7l1.8 4.5z"], ["l", 5, "M394.2 248l-2.2-5.3l-1.2-5.7l.1-8.5l2.5-8.2l4.6-7.3l6.6-5.9l5.2-3l2.9-1.1l2.9-1l6.1-1.1l9.5 .1l9.2 2.4l8.3 4.5l6.9 6.4l4.9 7.6l2.1 5.6l.6 2.9l.3 8.8l-2.2 8.4l-1.2 2.7l-3.2 4.9M399.7 245.8l-2.1-5.4l-.9-8.4l1.9-8.2l4.6-7.3l4.2-4l8-4.2l9-1.7l6.2 .3l6.1 1.5l5.7 2.6l2.6 1.7l6.6 6.4l3.1 5.2l1.1 2.7l1.3 5.7l0 5.8l-1.3 5.6l-1.1 2.7l-3 4.9M403.3 244.3l2.8-1.1M400.8 232.1l3.1 .3M405.2 220.5l2.6 1.7M415.4 212.6l1.4 2.7M428.7 210.7l-.2 2.9M441.6 215.3l-1.8 2.3M450.5 225.2l-2.9 1.2M452.9 237.7l-3.2-.3M448.2 249.3l-2.6-1.7M428.4 232.5l10.8-14.1M423.5 234.5l.8 2.2l2.1 1l1.2 0l1.1-.6l1.1-1.9l-.8-2.1l-2.1-1.1l-2.3 .6l-1.1 1.9M415.8 257.6l18.2 2.3l.8 1.4l-.4 3.3l-1.5 .7l-18.1-2.2l-.9-1.4l.4-3.4l1.5-.7"], ["w", 6, "M286.4 185.9l93.7 8.9l2.9 .9l2.5 1.9l1.5 2.6l.4 2.9l-7.5 103.8l-.8 2.5l-1.8 2l-2.5 1.2l-2.9 .1l-89.8-12.2l-2.7-.9l-2.2-1.8l-1.4-2.4l-.5-2.6l3.5-100.4l.7-2.7l1.7-2.2l2.4-1.4l2.8-.2z"], ["l", 6, "M286.4 185.9l93.7 8.9l2.9 .9l2.5 1.9l1.5 2.6l.4 2.9l-7.5 103.8l-.8 2.5l-1.8 2l-2.5 1.2l-2.9 .1l-89.8-12.2l-2.7-.9l-2.2-1.8l-1.4-2.4l-.5-2.6l3.5-100.4l.7-2.7l1.7-2.2l2.4-1.4l2.8-.2"], ["l", 7, "M301.6 217.4l.9 2.6l2.6 1.3l2.7-.7l1.2-2.5l-.2-1.4l-.8-1.2l-2.6-1.3l-2.6 .7l-.9 1.1l-.3 1.4M303.2 217.5l1.5 1.7l3-3.2M314.8 218.8l43.3 4.6M300.9 233.6l.9 2.6l2.6 1.4l2.6-.8l.9-1l.3-1.4l-.9-2.6l-2.6-1.3l-2.6 .7l-.9 1.1l-.3 1.3M302.4 233.8l1.6 1.7l3-3.2M314 235.1l31.1 3.5M300.2 249.7l.9 2.6l2.6 1.3l2.6-.7l.9-1l.3-1.4l-1-2.6l-2.5-1.3l-2.6 .7l-.9 1.1l-.3 1.3M301.7 249.9l1.5 1.7l3.1-3.2M313.3 251.2l42.7 5.1M299.5 265.6l.9 2.5l2.6 1.4l2.6-.7l1.2-2.3l-1-2.6l-2.5-1.3l-2.6 .7l-.9 1l-.3 1.3M301 265.8l1.5 1.6l3.1-3.1M312.5 267.2l30.7 3.8"], ["h", 7, "M302 280.7l51.5 6.7l2.6 1.3l.9 2.6l-.3 1.3l-.9 1l-2.7 .7l-51.5-6.8l-2.5-1.3l-.9-2.5l.3-1.3l.9-1l2.6-.7z"], ["l", 7, "M302 280.7l51.5 6.7l2.6 1.3l.9 2.6l-.3 1.3l-.9 1l-2.7 .7l-51.5-6.8l-2.5-1.3l-.9-2.5l.3-1.3l.9-1l2.6-.7"], ["w", 8, "M101.8 315.9l125.3 19l14.4 11.8l-14.3 21.1l-28.9 6.3l-135-22.7l-9.6-12.1l21-18.5z"], ["h", 8, "M101.8 315.9l125.3 19l14.4 11.8l-14.3 21.1l-28.9 6.3l-135-22.7l-9.6-12.1l21-18.5z"], ["l", 8, "M101.8 315.9l125.3 19l14.4 11.8l-14.3 21.1l-28.9 6.3l-135-22.7l-9.6-12.1l21-18.5l27.1-4.9M53.4 332.5l.3 6.8M241.7 339.8l-.2 6.9"], ["w", 8, "M101.6 309.4l125.7 18.7l14.4 11.7l-14.4 20.8l-28.9 6.2l-135.4-22.4l-9.6-11.9l21.1-18.3z"], ["l", 8, "M101.6 309.4l125.7 18.7l14.4 11.7l-14.4 20.8l-28.9 6.2l-135.4-22.4l-9.6-11.9l21.1-18.3l27.1-4.8"], ["h", 8, "M114 331l-1.7 2.1l-1 2.3l-.2 2.2l.6 2.3l1.3 2.2l2.2 2.1l2.9 1.9l7.8 3.2l9.8 2l10.8 .6l5.5-.3l10.5-1.5l4.7-1.3l4.2-1.5l6.6-3.8l2.2-2.1l1.4-2.2l.7-2.3l-.2-2.3l-.9-2.2l-1.7-2.1l-2.4-1.9l-6.7-3.4l-8.6-2.3l-4.8-.7l-5-.4l-10.2 .1l-9.9 1.3l-8.7 2.5l-6.7 3.5l-2.5 2zM120.9 332.1l-1.6 2.1l-.6 2.2l.2 2.2l1.3 2.1l2.1 2l3.1 1.8l8.2 2.7l10.2 1.2l10.5-.5l9.5-2.2l7-3.4l2.2-2l1.4-2.2l.3-2.2l-.5-2.2l-1.5-2.1l-2.4-1.9l-3.1-1.6l-8.1-2.5l-9.6-1.1l-10 .5l-9.1 1.9l-7.1 3.2l-2.4 2z"], ["l", 8, "M114 331l-2 2.6l-.9 2.7l.2 2.7l2.5 4l5 3.5l4.5 1.9l5.3 1.6l9.2 1.5l6.5 .4l6.6-.2l9.6-1.2l5.8-1.4l5.1-1.8l6-3.4l2.8-2.5l2-4.1l-.1-2.7l-1.2-2.6l-2.3-2.5l-3.3-2.2l-4.1-2l-4.9-1.5l-11.3-2l-12.2-.2l-11.8 1.6l-10 3.3l-3.9 2.1l-3.1 2.4M120.9 332.1l-1.8 2.5l-.4 2.7l.9 2.7l2.4 2.5l5.9 3.1l5.2 1.5l6 1l9.6 .3l6.4-.6l8.5-2l4.7-2l3.5-2.3l2.1-2.5l.8-2.7l-.1-1.4l-1.3-2.5l-1.1-1.3l-3.2-2.2l-6.7-2.6l-8.4-1.5l-12.1 0l-8.7 1.4l-7.2 2.5l-5 3.4"], ["w", 9, "M91.2 257.4l1.7-2.7l2.2-2.3l5.9-3.9l7.7-2.7l9.2-1.3l5.1-.1l11 .8l11.7 2.1l12.2 3.4l18.2 7.3l11.6 6.1l15.7 10.5l9 7.6l10.5 11.8l4.7 7.8l2.9 7.4l.8 6.9l-1.2 6.2l-1.3 2.8l-25.7-12.6l1.2-2.9l.3-3.2l-.4-3.4l-3.3-7.6l-2.8-3.9l-7.7-7.8l-4.7-3.7l-10.7-6.7l-5.9-2.9l-12.1-4.6l-11.8-2.7l-5.6-.5l-5.1 0l-4.7 .6l-4 1.1l-3.4 1.6l-2.7 2.1l-1.9 2.5z"], ["l", 9, "M91.2 257.4l2.1-3.2l2.9-2.8l3.6-2.3l4.3-1.9l7.5-1.9l11.9-.9l10 .7l14.3 2.7l14.8 4.6l14.7 6.2l13.9 7.6l12.5 8.6l8.2 6.9l8.9 9.6l6.3 9.4l2.1 4.6l1.4 4.5l.6 4.2l-.1 4l-.8 3.7l-1.5 3.4M117.8 270.5l2.4-3l3.5-2.4l4.6-1.6l8.4-1l6.5 .4l10.6 2l7.4 2.2l10.9 4.7l6.8 3.7l6.4 4.2l5.7 4.5l6.9 7.1l3.4 4.8l2.9 6.8l.2 6.1l-1.3 3.5"], ["w", 9, "M121.8 217.7l1.8-2.7l2.4-2.4l2.9-2.1l3.5-1.7l8.3-2.3l10-.7l11.2 .8l12 2.4l12.4 3.9l12.3 5.2l11.8 6.4l10.8 7.2l9.4 7.8l7.7 8.1l5.7 8.1l2 4l2.5 7.6l.1 6.9l-.8 3.2l-1.3 2.8l-23.3-11.6l1.1-2.9l.3-3.3l-.6-3.6l-1.5-3.7l-2.4-4l-7-7.9l-9.5-7.4l-5.5-3.3l-11.8-5.4l-6-2l-11.7-2.4l-10.1 .1l-4.3 .9l-3.6 1.5l-2.8 2.1l-1.9 2.5z"], ["l", 9, "M121.8 217.7l2.2-3.2l3.1-2.8l6-3.2l4.9-1.5l5.6-.9l9.2-.3l10.3 1l10.8 2.2l11.2 3.5l14.8 6.2l13.9 7.8l9.4 6.7l10.7 9.5l6.3 7.3l4.7 7.3l2.1 4.7l1.3 4.6l.5 6.3l-.8 3.8l-1.5 3.5M145.9 229.8l2.5-3.1l3.8-2.2l4.9-1.5l5.9-.5l10.1 .9l7.3 1.7l7.5 2.6l7.3 3.3l7 3.9l6.3 4.4l5.5 4.7l4.5 4.9l3.3 4.9l2.1 4.7l.6 6.4l-1.3 3.7"], ["w", 9, "M154.5 174.6l2-2.8l2.6-2.5l3.2-2l3.8-1.6l9.1-1.8l10.8 0l12 1.9l12.6 3.7l6.3 2.4l12.4 6l11.4 7.1l5.1 3.9l9.1 8.3l6.9 8.4l2.6 4.2l3.2 8.1l.6 7.4l-.7 3.3l-1.4 3l-20.9-10.6l1.2-3.2l.1-3.5l-1-3.9l-2.1-4.2l-3-4.2l-4-4.2l-4.8-4l-5.3-3.8l-5.9-3.4l-12.5-5.1l-6.2-1.6l-11.4-1l-4.9 .6l-4 1.4l-3.2 2l-2.1 2.7z"], ["l", 9, "M154.5 174.6l3.9-4.7l3.7-2.5l4.6-1.9l8.1-1.6l9.5-.1l10.5 1.3l11 2.8l11.3 4.1l10.9 5.2l10.3 6.2l9.2 6.9l7.9 7.4l6.1 7.5l4.3 7.4l2.2 7.1l.1 6.4l-2 5.5M176.1 185.6l1.1-1.7l3.5-2.7l4.7-1.7l5.9-.6l6.8 .4l7.3 1.5l7.5 2.5l7.5 3.3l7 4.1l6.2 4.7l5.3 4.9l4 5.1l1.5 2.5l1.8 4.8l.3 4.5l-1.3 3.8"], ["W", 10, "M262.8 111.9l-9.4 20.7l-.2 10.6l-1.9 11.8l-4 12.7l-2.8 6.5l-85.6 149.8l-25.9-12.6l81.1-144.5l4-6.4l4.2-5.9l9-10.1l9.3-7.9l9.1-5.9zM121.1 305.6l18.4-32.9l3.1-4.3l3.7-3.2l7.3-4.1l.5 8l-.7 4.6l-2 4.9l-18.4 32.8zM158.9 324l18.7-32.5l3.2-4.3l3.7-3.1l7.2-4l.4 7.8l-.7 4.6l-2 4.8l-18.8 32.4zM154.2 321.7l-1.4 10.3l-23.5-11.4l8.4-6.9zM169.4 329.1l-1.9 7.3l-50.6-24.5l5.4-5.7z"], ["l", 10, "M262.8 111.9l-9.4 20.7l-.1 9.7l-1.6 10.8l-3.3 11.6l-5.2 12.1l-84.3 147.2l-25.9-12.6l83.5-148.5l5.1-7.4l8.3-9.6l8.6-7.7l11.2-7.5l13.1-18.8M151.4 278.6l1.7-4l.8-3.7l.2-3.6l-.5-6.2l-8.8 5.2l-2.9 2.8l-2.4 3.6l-18.4 32.9l11.9 5.8M177.6 291.5l2.5-3.5l2.8-2.8l8.8-5.1l.5 6.1l-.2 3.5l-.9 3.7l-1.7 3.9l-18.8 32.4l-11.7-5.7M137.7 313.7l-8.4 6.9l23.5 11.4l1.4-10.3M122.3 306.2l-5.4 5.7l11.9 5.7l3-6.8M160.1 324.6l-4.3 6.1l11.7 5.7l1.9-7.3M235.1 145.2l13.6 7M214.1 166.9l26.9 14"], ["h", 10, "M211.5 171.7l26.8 13.9l-3.4 5.9l-26.8-13.8z"], ["l", 10, "M211.5 171.7l26.8 13.9M208.1 177.7l26.8 13.8"], ["h", 10, "M177.3 232.4l26.5 13.4l-3.3 5.6l-26.4-13.3z"], ["l", 10, "M177.3 232.4l26.5 13.4M174.1 238.1l26.4 13.3"], ["h", 10, "M152.1 277.5l26.1 12.9l-3.1 5.4l-26.2-12.8z"], ["l", 10, "M152.1 277.5l26.1 12.9M148.9 283l26.2 12.8M232.7 158l-.3 2.6l1.6 2l2.7 .2l2.1-1.6l.3-2.6l-1.6-2l-2.7-.3l-2.1 1.7"], ["w", 9, "M91.2 257.4l-1.3 2.9l-.7 3.1l-.2 3.3l1.2 7.1l3.2 7.6l5.2 7.8l3.2 4l7.7 7.8l9.1 7.4l10.3 7l11.1 6.3l11.7 5.3l11.9 4.4l5.9 1.7l11.6 2.7l16.2 1.5l9.6-.6l8.3-1.8l3.6-1.4l5.9-3.7l4.1-4.7l-25.7-12.6l-1.9 2.4l-2.7 2l-3.4 1.6l-8.6 1.6l-5 0l-5.4-.5l-11.6-2.6l-6-2l-11.7-5.2l-5.6-3.2l-9.9-7.1l-7.8-7.8l-2.9-3.9l-2.2-3.9l-1.4-3.7l-.5-3.5l.2-3.3l1.1-2.9zM91.2 257.4l-1.3 2.9l-.7 3.1l-.2 3.3l1.2 7.1l3.2 7.6l5.2 7.8l3.2 4l7.7 7.8l9.1 7.4l10.3 7l11.1 6.3l11.7 5.3l11.9 4.4l5.9 1.7l11.6 2.7l16.2 1.5l9.6-.6l8.3-1.8l3.6-1.4l5.9-3.7l4.1-4.7l-4.1 6.2l-5 4.2l-6.7 3.1l-8.3 1.9l-4.6 .4l-15.5-.6l-11.4-2l-17.7-5.2l-11.8-4.9l-16.9-9l-10.3-7l-9.1-7.4l-7.7-7.8l-3.2-3.9l-5.2-7.9l-3.2-7.5l-1.2-7.1l.2-3.3l1.9-6z"], ["h", 9, "M91.2 257.4l-1.3 2.9l-.7 3.1l-.2 3.3l1.2 7.1l3.2 7.6l5.2 7.8l3.2 4l7.7 7.8l9.1 7.4l10.3 7l11.1 6.3l11.7 5.3l11.9 4.4l5.9 1.7l11.6 2.7l16.2 1.5l9.6-.6l8.3-1.8l3.6-1.4l5.9-3.7l4.1-4.7l-4.1 6.2l-5 4.2l-6.7 3.1l-8.3 1.9l-4.6 .4l-15.5-.6l-11.4-2l-17.7-5.2l-11.8-4.9l-16.9-9l-10.3-7l-9.1-7.4l-7.7-7.8l-3.2-3.9l-5.2-7.9l-3.2-7.5l-1.2-7.1l.2-3.3l1.9-6z"], ["l", 9, "M91.2 257.4l-1.9 5.4l-.3 4l.5 4.2l1.3 4.5l3.2 7l4.9 7.1l6.2 7.2l7.6 7l5.7 4.5l12.5 8.3l10.3 5.6l10.6 4.9l14.4 5.1l14.2 3.4l13.3 1.6l12-.3l10-2.2l4.2-1.8l3.6-2.2l3-2.6l2.3-3M117.8 270.5l-1.2 3.6l0 4l1.2 4.4l4 7.1l6.3 7.1l5.4 4.5l9.3 6.3l6.9 3.7l7.1 3.2l7.2 2.5l7.1 1.8l10.1 1.4l8.9-.4l4.9-1.2l5.7-3.1l2.4-2.9M91.2 257.4l-3.6 7.4l-.6 3.9l.1 4.1l2.5 8.9l5.4 9.4l5.8 7.1l9.8 9.4l15 10.8l13.4 7.6l17.9 7.6l14.3 4.3l13.8 2.5l12.7 .6l11-1.2l9-3.2l3.6-2.2l3-2.6l4.5-6.7"], ["w", 9, "M121.8 217.7l-1.3 3l-.6 3.3l.4 7.1l2.8 7.8l5 8.1l7.1 8.1l8.7 7.9l10.2 7.4l11.3 6.5l11.9 5.6l12.1 4.3l11.9 3l11.3 1.6l10.3 0l9-1.4l7.3-2.9l5.4-4.3l1.9-2.6l-23.3-11.6l-2 2.4l-2.8 2l-3.5 1.5l-4.2 .9l-4.8 .3l-10.8-1.1l-5.8-1.4l-11.9-4.4l-11.2-6.1l-5.1-3.5l-8.5-7.7l-5.6-7.9l-1.6-3.9l-.8-3.6l.2-3.3l1.1-3zM121.8 217.7l-1.3 3l-.6 3.3l.4 7.1l2.8 7.8l5 8.1l7.1 8.1l8.7 7.9l10.2 7.4l11.3 6.5l11.9 5.6l12.1 4.3l11.9 3l11.3 1.6l10.3 0l9-1.4l7.3-2.9l5.4-4.3l1.9-2.6l-4.2 6.5l-5.4 4.2l-7.3 2.9l-8.9 1.5l-10.3-.1l-5.6-.6l-11.6-2.3l-12.1-3.6l-12-5l-11.7-6.1l-10.7-6.9l-9.5-7.7l-8-8l-6-8.1l-3.9-8l-1.1-3.8l-.6-3.6l.1-3.5l.6-3.3l1.3-2.9z"], ["h", 9, "M121.8 217.7l-1.3 3l-.6 3.3l.4 7.1l2.8 7.8l5 8.1l7.1 8.1l8.7 7.9l10.2 7.4l11.3 6.5l11.9 5.6l12.1 4.3l11.9 3l11.3 1.6l10.3 0l9-1.4l7.3-2.9l5.4-4.3l1.9-2.6l-4.2 6.5l-5.4 4.2l-7.3 2.9l-8.9 1.5l-10.3-.1l-5.6-.6l-11.6-2.3l-12.1-3.6l-12-5l-11.7-6.1l-10.7-6.9l-9.5-7.7l-8-8l-6-8.1l-3.9-8l-1.1-3.8l-.6-3.6l.1-3.5l.6-3.3l1.3-2.9z"], ["l", 9, "M121.8 217.7l-1.9 5.6l.1 6.3l2 6.9l5.5 9.7l6.1 7.3l10.3 9.5l9.1 6.6l13.5 7.9l10.8 5l14.5 5l10.7 2.5l10.1 1.4l6.3 .2l5.9-.4l5.4-.8l4.8-1.4l4.2-1.9l3.5-2.4l3.8-4.5M145.9 229.8l-1.2 3.7l.2 4.3l1.5 4.6l2.8 4.9l4.1 4.9l5.1 4.8l9.2 6.6l6.9 3.8l7.3 3.2l7.3 2.5l7.2 1.7l9.9 .9l5.8-.6l4.8-1.3l3.8-2.3l2.6-2.9M121.8 217.7l-3.6 7.7l-.6 6.1l1.4 6.7l4.7 9.5l5.5 7.3l9.8 9.6l8.7 6.8l9.7 6.2l6.9 3.8l14.4 6.4l10.9 3.6l10.6 2.5l6.9 1l9.6 .5l5.9-.3l5.3-.9l4.8-1.4l4.2-1.9l4.9-3.7l4.7-7"], ["w", 9, "M154.5 174.6l-1.2 3.1l-.6 3.4l.1 3.7l.8 3.9l3.5 8.2l6.1 8.5l8.2 8.3l4.9 4l10.7 7.4l11.8 6.4l12.3 5l12.3 3.5l11.6 1.8l5.5 .2l9.8-.8l8-2.6l5.8-4.3l2-2.7l-20.9-10.6l-2.1 2.6l-3.2 1.9l-4 1.3l-4.8 .6l-5.4-.1l-5.8-.8l-6.1-1.6l-12.3-5l-5.9-3.3l-5.4-3.7l-8.8-8.1l-3.1-4.3l-2.2-4.1l-1.1-4l0-3.6l1.1-3.2zM154.5 174.6l-1.2 3.1l-.6 3.4l.1 3.7l.8 3.9l3.5 8.2l6.1 8.5l8.2 8.3l4.9 4l10.7 7.4l11.8 6.4l12.3 5l12.3 3.5l11.6 1.8l5.5 .2l9.8-.8l8-2.6l5.8-4.3l2-2.7l-4.4 6.7l-2.6 2.3l-6.9 3.5l-8.9 1.7l-10.6 0l-11.6-1.8l-12.3-3.5l-12.3-5l-11.8-6.4l-10.7-7.4l-9.2-8.1l-7.2-8.4l-4.8-8.4l-1.5-4l-.8-3.9l-.1-3.6l.6-3.5l1.3-3.1z"], ["h", 9, "M154.5 174.6l-1.2 3.1l-.6 3.4l.1 3.7l.8 3.9l3.5 8.2l6.1 8.5l8.2 8.3l4.9 4l10.7 7.4l11.8 6.4l12.3 5l12.3 3.5l11.6 1.8l5.5 .2l9.8-.8l8-2.6l5.8-4.3l2-2.7l-4.4 6.7l-2.6 2.3l-6.9 3.5l-8.9 1.7l-10.6 0l-11.6-1.8l-12.3-3.5l-12.3-5l-11.8-6.4l-10.7-7.4l-9.2-8.1l-7.2-8.4l-4.8-8.4l-1.5-4l-.8-3.9l-.1-3.6l.6-3.5l1.3-3.1z"], ["l", 9, "M154.5 174.6l-1.7 5.7l.3 6.6l2.5 7.2l4.6 7.5l6.4 7.5l7.9 7.2l9.3 6.8l10.2 6l10.8 5l11 3.9l10.8 2.6l10.1 1.3l9.3-.1l5.5-.9l4.8-1.4l5.8-3.3l4-4.6M176.1 185.6l-1.2 3.9l.4 4.5l.8 2.4l2.7 5l4.1 5l5.3 5l6.3 4.5l7 4l7.3 3.3l7.5 2.4l7.2 1.4l6.6 .5l5.8-.7l4.7-1.6l3.5-2.6l1.1-1.6M154.5 174.6l-3.6 7.8l-.4 6.4l1.8 6.9l3.9 7.4l8.1 10l8 7.3l9.2 6.7l10.2 6l10.8 5l14.6 4.9l10.6 2.2l13 .8l8.4-1.1l7-2.4l5.2-3.7l4.8-7.2"], ["W", 11, "M127.4 329.5l-1.9 3.9l-3.4 2.8l-4.3 1.6l-4.6 0l-4.4-1.6l-3.3 3.3l-4.3 2.3l-4.8 1.2l-5 0l-4.8-1.2l-4.4-2.3l-3.6-3.3l-3.6 3.4l-4.7 2.2l-5.2 .8l-5.3-.8l-4.8-2.2l-3.9-3.4l-4.3-.5l-3.9-1.9l-2.9-3l-1.6-3.8l.1-4l-1.7-4.2l.2-4.5l1.9-4l3.5-3.1l4.5-1.6l1.9-4.6l3.4-3.9l4.6-2.6l5.3-1.2l5.5 .4l5.2 2l3.7-3.2l4.6-2.2l5.1-.9l5.2 .4l4.9 1.6l4.4 2.8l3.3 3.7l4.9-.8l5 .6l4.6 2l3.6 3.2l2.5 4l1 4.5l3.5 2.9l2 3.8l.4 4.2l-1.3 4l-2.8 3.2z"], ["h", 11, "M122.7 330.9l-3.1 3.7l-4.3 2.4l-5.1 .8l-5-1l-4.4-2.6l-3.2 3.1l-4 2.2l-4.5 1.2l-4.7 0l-4.6-1.2l-4.1-2.2l-3.4-3.1l-3.1-.9l-2.5-1.9l-1.7-2.5l-.5-3l2.2-6.8l2.8-3.3l3.9-2.4l4.4-1.1l4.7 .2l4.4 1.6l3.8-2.8l4.4-1.6l4.8-.6l4.8 .7l4.4 1.8l3.8 2.8l2.9 3.6l3.4 1.2l2.6 2.3l1.6 3l.3 3.3l-1 3.1z"], ["l", 11, "M127.4 329.5l-1 2.5l-1.6 2.2l-4.7 3l-2.8 .7l-2.9 0l-2.9-.5l-2.7-1.2l-4.4 4l-5.7 2.4l-6.3 .5l-6.2-1.4l-5.4-3.3l-2.2-2.2l-2 2.2l-5.3 3.1l-6.2 1.1l-3.2-.3l-6-2.1l-4.8-4l-3.1-.2l-3-.9l-2.6-1.7l-2.1-2.1l-1.4-2.6l-.6-2.8l.2-2.9l-1.3-2.6l-.5-2.7l.1-2.8l.9-2.7l1.6-2.4l2.1-1.9l5.5-2.3l.9-2.8l3.6-5l2.5-1.9l2.9-1.4l3.1-.9l6.6-.1l3.3 .8l3 1.4l2.3-2.2l5.6-3l3.2-.8l6.6-.1l6.3 2l2.8 1.8l4.4 4.5l6.6-.8l3.3 .6l5.9 2.9l2.3 2.3l1.8 2.6l1.2 2.9l.5 3l2.6 1.9l1.9 2.5l1.2 2.8l.3 3.1l-.6 2.9l-1.4 2.7l-2.2 2.2"], ["W", 11, "M235.6 328.1l-.8 3.9l-2.3 3.4l-3.5 2.4l-4.2 1.1l-4.2-.3l-3.5 3.2l-4.3 2.3l-4.8 1.2l-4.9 0l-4.8-1.2l-4.2-2.3l-3.4-3.2l-3.8 3.4l-4.8 2.2l-5.2 .7l-5.3-.7l-4.7-2.2l-3.8-3.4l-4.1-1.3l-3.4-2.5l-2.1-3.5l-.5-4l1-3.9l-.2-4.8l1.7-4.6l3.4-3.6l4.7-2.3l5.2-.5l2.8-3.9l3.9-3.2l4.5-2l5.1-.9l5.1 .4l4.8 1.6l4.1 2.7l4.3-2.1l4.8-.9l4.9 .2l4.6 1.5l4 2.5l3.1 3.4l2 4l4.5 1.6l3.5 3l2 4l.3 4.4l-1.5 4.2z"], ["h", 11, "M230.7 331.6l-1.8 3.2l-3 2.3l-3.6 1.2l-3.9-.1l-3.6-1.3l-3.7 3.3l-4.6 2.1l-5.1 .8l-5.1-.8l-4.6-2.1l-3.7-3.3l-3.2 .3l-3.1-.8l-2.5-1.7l-1.7-2.5l-.6-2.9l1-3.9l2.6-3.3l3.6-2.2l4.3-.8l4.3 .7l3.9-3.2l4.8-2l5.2-.5l5.1 1l4.5 2.3l3.5 3.6l3.7 .1l3.4 1.5l2.5 2.4l1.4 3.2l0 3.4z"], ["l", 11, "M235.6 328.1l-.4 2.8l-1.2 2.7l-1.9 2.2l-2.5 1.8l-2.9 1l-3.1 .4l-3-.4l-4.6 4l-2.8 1.4l-6.1 1.4l-3.1 0l-6.1-1.4l-2.7-1.4l-4.5-4l-4.7 3.9l-5.9 2.2l-6.4 0l-3.1-.8l-5.3-3.1l-2.2-2.2l-3-.8l-2.7-1.4l-2.1-2.1l-1.6-2.5l-.7-2.8l.1-2.8l.9-2.8l-.4-3l.4-3l1.2-2.8l1.8-2.5l2.4-2.1l2.9-1.5l3.2-.8l3.3-.1l3.8-4.9l5.3-3.4l3-1.1l6.5-.6l6.3 1.4l5.4 3.3l2.7-1.4l6-1.6l6.2 .4l5.6 2.3l4.5 3.9l2.7 5l5.5 2.3l2.1 1.9l1.6 2.3l1.2 5.4l-.5 2.8l-1.1 2.5"], ["W", 11, "M180.5 341.5l-3.4 3.5l-4.4 2.3l-4.9 1l-5.1-.4l-4.6-1.9l-3.9-3.1l-3.3 3.3l-4 2.4l-4.5 1.6l-4.8 .5l-4.9-.5l-4.6-1.6l-4-2.4l-3.4-3.3l-4.5 2.2l-5 .5l-4.9-1.3l-4.2-2.8l-4.9-7.1l-.7-3.6l.7-3.5l2.2-3.1l3.2-2.1l2.1-4.6l3.5-3.8l4.7-2.7l5.4-1.1l5.5 .4l5.1 2l3.5-3.1l4.2-2.3l4.7-1.4l5-.3l4.8 .8l4.6 1.8l4 2.7l3.1 3.5l4.8-1l4.8 .4l4.5 1.7l3.7 2.9l2.5 3.8l1.1 4.3l2 3.2l.7 3.6l-.9 3.6l-2.2 3l-3.3 2z"], ["h", 11, "M177 340.7l-3.3 3.2l-4.2 2.1l-4.7 .8l-4.7-.5l-4.4-1.9l-3.5-3l-3.5 3.2l-4.4 1.9l-4.9 .7l-4.8-.8l-4.4-2.1l-5.4-4.8l-1.2-2.1l-.2-2.3l.8-2.2l4.2-5.7l3.7-2.9l4.6-1.7l4.9-.3l4.9 1.1l4.2 2.4l4.2-2.5l4.9-1.3l5.1 .3l4.7 1.6l4 2.9l2.8 3.9l1.8 1.6l1.1 2.1l.2 2.3l-.8 2.2l-1.7 1.8z"], ["l", 11, "M180.5 341.5l-4.2 4.1l-5.5 2.3l-6.1 .3l-3-.6l-2.8-1.1l-4.7-3.6l-4.5 4.2l-5.8 2.7l-3.1 .7l-6.5 0l-3.1-.7l-5.8-2.7l-2.6-1.9l-2.1-2.3l-2.7 1.6l-3 .9l-3.2 .2l-3.1-.5l-3-1.1l-2.6-1.6l-2.2-2.2l-3.2-4.8l-1-2.5l-.2-2.6l.5-2.5l1.3-2.4l1.9-1.9l2.4-1.4l2.7-5.5l2.1-2.3l5.5-3.3l3.2-.8l6.6-.1l6.2 2.2l4.9-4l5.9-2.5l6.6-.6l3.2 .4l6.2 2.2l2.7 1.7l4.4 4.5l3.2-.8l6.4 .2l3.1 1l5.1 3.6l1.8 2.5l1.2 2.7l.6 2.9l1.6 2.2l.9 2.5l.1 2.6l-.6 2.6l-1.3 2.3l-2 1.9l-2.4 1.3"]], "t": [["Tests passed", 333.5, 169.1, "middle"], ["Page speed", 437, 154.5, "middle"], ["Live results", 532.5, 141.8, "middle"]], "n": 12 }];

  const PS_KIND_CLS = {
    l: 'ps-l',
    z: 'ps-z',
    d: 'ps-d',
    w: 'ps-w',
    W: 'ps-w',
    h: 'ps-h',
    o: 'ps-o',
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildWordsHtml(text) {
    return String(text)
      .split(' ')
      .map((word, idx) => `<span class="ps-w8" style="--w: ${idx};">${escapeHtml(word)} </span>`)
      .join('');
  }

  function buildStepArtInner(art, uid) {
    const ht = `${uid}-ht`;
    const pathsHtml = art.p
      .map(([kind, groupIdx, d]) => {
        const cls = PS_KIND_CLS[kind] || 'ps-l';
        const lenAttr = kind === 'l' || kind === 'z' ? ' pathLength="1"' : '';
        const fillAttr = kind === 'h' ? ` fill="url(#${ht})"` : '';
        const ruleAttr =
          kind === 'W'
            ? ' fill-rule="nonzero"'
            : kind === 'l' || kind === 'z' || kind === 'd'
              ? ''
              : ' fill-rule="evenodd"';
        return `<path d="${d}" class="${cls}" style="--g: ${groupIdx};"${lenAttr}${fillAttr}${ruleAttr}/>`;
      })
      .join('');

    const labelsHtml = art.t
      .map(([label, x, y, anchor], idx) => `<text class="ps-t" x="${x}" y="${y}" text-anchor="${anchor}" style="--i: ${idx};">${escapeHtml(label)}</text>`)
      .join('');

    return `<defs><pattern id="${ht}" width="3.4" height="3.4" patternUnits="userSpaceOnUse"><circle cx="1.7" cy="1.7" r="0.62" fill="currentColor" stroke="none"/></pattern></defs>${pathsHtml}${labelsHtml}`;
  }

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

    const whySteps = s.whyChooseUs || [];
    const stepperUid = `qh-ps-${s.id}`;
    const stepperStepLen = 54;
    const processSteps = (s.processSteps || []).map((st, idx) => ({ ...st, idx }));
    const topProcessSteps = processSteps.filter(st => st.idx % 2 === 0);
    const bottomProcessSteps = processSteps.filter(st => st.idx % 2 === 1);
    const fallbackMedia = PROCESS_MEDIA_MAP[s.id] || PROCESS_MEDIA_MAP['data-analytics'];
    const processVideo = fallbackMedia.video;
    const processPoster = s.heroImage || fallbackMedia.poster;

    // Construct Division Specification Architecture
    container.innerHTML = `
      <div class="clean-spec-wrapper">
        <!-- Top Back Nav & Division Controls -->
        <div class="clean-top-nav">
          <a href="index.html#division-${s.divisionNumber}" class="btn-back-services" aria-label="Back to services showcase">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
            <span>Back to services</span>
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
        <section class="clean-hero-card${s.heroImage ? ' has-hero-image' : ' has-3d-stage'}" id="service-hero">
          ${s.heroImage ? `
          <div class="clean-hero-media" aria-hidden="true">
            <img src="${s.heroImage}" alt="" class="clean-hero-img" loading="eager" decoding="async">
          </div>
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
          ` : `
          <svg class="clean-hero-spotlight" viewBox="0 0 3787 2842" fill="none" aria-hidden="true">
            <g filter="url(#qh-spot-${s.id})">
              <ellipse cx="1924.71" cy="273.501" rx="1924.71" ry="273.501" transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)" fill="rgba(226, 232, 240, 0.20)" />
            </g>
            <defs>
              <filter id="qh-spot-${s.id}" x="0.860352" y="0.838989" width="3785.16" height="2840.26" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur stdDeviation="151" result="effect1_foregroundBlur_spot" />
              </filter>
            </defs>
          </svg>
          <div class="clean-hero-layout">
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
            <div class="clean-hero-3d" data-hero-3d-stage aria-hidden="true">
              <span class="clean-hero-3d-loader" aria-hidden="true"></span>
              <canvas class="clean-hero-3d-canvas" data-hero-3d-canvas></canvas>
              <div class="clean-hero-3d-fallback">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(96, 165, 250, 0.85)" stroke-width="1.5">
                  <rect x="4" y="6" width="16" height="12" rx="4" />
                  <circle cx="9.5" cy="12" r="1.4" fill="rgba(96, 165, 250, 0.9)" />
                  <circle cx="14.5" cy="12" r="1.4" fill="rgba(96, 165, 250, 0.9)" />
                  <path d="M12 6V3" />
                </svg>
              </div>
            </div>
          </div>
          `}
        </section>

        <!-- ========================================================
             SECTION 2: WHAT'S INCLUDED (Horizontal 3D Scroll Deck)
             ======================================================== -->
        <section class="clean-block" id="service-whats-included">
          <div class="clean-block-header">
            <h2 class="clean-block-title">What's Included in This Service</h2>
            <p class="clean-block-desc">A complete breakdown of the 10 core modules engineered under this service.</p>
          </div>

          <div class="clean-3d-viewport" id="clean-3d-viewport" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Service modules">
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
             SECTION 6: WHY CHOOSE US (Scroll-Driven Process Stepper)
             ======================================================== -->
        <section class="clean-block clean-block-stepper" id="service-why-choose-us">
          <div
            class="ps-root"
            data-ps-uid="${stepperUid}"
            style="height: calc(100svh + ${Math.max(0, whySteps.length - 1) * stepperStepLen}svh); --ps-k: 1;"
          >
            <div class="ps-sticky">
              <div class="ps-shell">
                <div class="ps-header">
                  <h2 class="ps-heading">
                    <span class="ps-heading-main">Why Choose</span>
                    <span class="ps-heading-muted">QUBITHRS</span>
                  </h2>
                  <p class="ps-subdesc">We eliminate agency bloat and deliver structured engineering quality with documented terms.</p>
                </div>

                <div class="ps-track" data-ps-track>
                  <svg width="0" height="0" class="ps-filter-defs" aria-hidden="true">
                    <filter id="${stepperUid}-goo" x="-5%" y="-60%" width="110%" height="220%" color-interpolation-filters="sRGB">
                      <feGaussianBlur stdDeviation="5" />
                      <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -13" />
                    </filter>
                  </svg>
                  <svg class="ps-ticks" data-ps-ticks stroke-width="1" stroke-linecap="round" aria-hidden="true"></svg>
                  <div class="ps-goo" style="filter: url(#${stepperUid}-goo);" aria-hidden="true">
                    ${whySteps.map((_, i) => `<span class="ps-bdot" data-ps-bdot="${i}"></span>`).join('')}
                    <span class="ps-neck" data-ps-neck></span>
                    <span class="ps-blob" data-ps-blob></span>
                  </div>

                  <ol class="ps-dots">
                    ${whySteps.map((step, i) => `
                      <li>
                        <button
                          type="button"
                          class="ps-dot"
                          data-ps-dot="${i}"
                          aria-label="Step ${i + 1}: ${escapeHtml(step.title)}"
                        >${i + 1}</button>
                      </li>
                    `).join('')}
                  </ol>

                  <span class="ps-pill" data-ps-pill aria-hidden="true">
                    <span class="ps-num" data-ps-num></span>
                    <span class="ps-name" data-ps-name></span>
                    <span class="ps-name ps-old" data-ps-old></span>
                  </span>
                  <span class="ps-tip" data-ps-tip aria-hidden="true"></span>
                  <span class="ps-measure" data-ps-measure aria-hidden="true">
                    ${whySteps.map(step => `
                      <span class="ps-measure-pill">
                        <span class="ps-measure-dot"></span>
                        <span class="ps-name ps-measure-name">${escapeHtml(step.title)}</span>
                      </span>
                    `).join('')}
                  </span>
                </div>

                <div class="ps-stage" aria-live="polite">
                  ${whySteps.map((step, i) => {
      const art = PS_ART[i % PS_ART.length];
      const on = i === 0;
      return `
                      <article class="ps-card ${on ? 'is-active' : ''}" data-ps-card="${i}" aria-hidden="${on ? 'false' : 'true'}">
                        <div class="ps-text" data-on="${on ? 'true' : 'false'}">
                          <span class="ps-card-num">${i + 1}</span>
                          <h3 class="ps-card-title">${buildWordsHtml(step.title)}</h3>
                          <p class="ps-card-desc">${escapeHtml(step.desc)}</p>
                        </div>
                        <div class="ps-art-frame ${on ? 'is-on' : ''}" data-ps-art-frame="${i}">
                          <svg
                            class="ps-art"
                            data-ps-art="${i}"
                            data-s="${on ? 'on' : 'off'}"
                            viewBox="0 0 616 486"
                            aria-hidden="true"
                            style="--n: ${art.n};"
                          ></svg>
                        </div>
                      </article>
                    `;
    }).join('')}
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ========================================================
             SECTION 7: DEVELOPMENT PROCESS (Horizontal Scroll-Scrubbed Timeline)
             ======================================================== -->
        <section class="clean-block clean-block-process" id="service-process">
          <div class="htl-sticky">
            <div class="htl-slider" data-htl-slider>
              <div class="htl-media-card">
                <video
                  class="htl-media-img"
                  data-htl-video
                  muted
                  loop
                  playsinline
                  autoplay
                  preload="metadata"
                  disablepictureinpicture
                  disableremoteplayback
                  poster="${escapeHtml(processPoster)}"
                  aria-label="${escapeHtml(s.title)} workflow preview video"
                >
                  <source src="${escapeHtml(processVideo)}" type="video/mp4" />
                </video>
                <div class="htl-media-caption">
                  <span class="htl-media-kicker">${escapeHtml(s.badge || s.title)}</span>
                  <span class="htl-media-count">01 — 0${processSteps.length} Phases</span>
                </div>
              </div>

              <div class="htl-board" data-htl-board>
                <div class="htl-spine" aria-hidden="true">
                  <span class="htl-spine-cap"></span>
                  <div class="htl-spine-rail">
                    <span class="htl-spine-fill" data-htl-spine-fill></span>
                  </div>
                  <span class="htl-spine-cap"></span>
                </div>

                <div class="htl-row htl-row-top">
                  <div class="htl-intro-top">
                    <h2 class="htl-title">7-Step<br/>Development<br/>Process</h2>
                  </div>
                  <div class="htl-items htl-items-top">
                    ${topProcessSteps.map(step => renderTimelineStepCard(step, step.idx, true)).join('')}
                  </div>
                </div>

                <div class="htl-row htl-row-bottom">
                  <div class="htl-intro-bottom">
                    <p class="htl-period">Phase 01 — Phase 0${processSteps.length}</p>
                    <p class="htl-lead">A structured, transparent engineering methodology from kickoff to production handover.</p>
                  </div>
                  <div class="htl-items htl-items-bottom">
                    ${bottomProcessSteps.map(step => renderTimelineStepCard(step, step.idx, false)).join('')}
                  </div>
                </div>
              </div>
            </div>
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
             SECTION 9: FAQS (Liquid Glass Accordion)
             ======================================================== -->
        <section class="clean-block" id="service-faqs">
          <div class="clean-block-header">
            <h2 class="clean-block-title">Frequently Asked Questions</h2>
            <p class="clean-block-desc">Direct answers regarding timelines, intellectual property, pricing, and post-launch support.</p>
          </div>
          <div class="clean-faq-list" data-liquid-faqs></div>
        </section>

        <!-- ========================================================
             SECTION 10: CTA (Final Contact & Project Kickoff)
             ======================================================== -->
        <section class="clean-cta-box" id="service-cta">
          <video class="clean-cta-video" autoplay muted loop playsinline preload="metadata" aria-hidden="true"
            disablepictureinpicture disableremoteplayback>
            <source src="assets/videos/cta-builders-stage.mp4" type="video/mp4">
          </video>
          <div class="clean-cta-scrim" aria-hidden="true"></div>
          <div class="clean-cta-content">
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

    // FAQs Liquid Glass Accordion ("Spillway" WebGL + CSS fallback)
    if (faqAccordionCleanup) {
      faqAccordionCleanup();
      faqAccordionCleanup = null;
    }
    const faqHost = container.querySelector('#service-faqs [data-liquid-faqs]');
    if (faqHost && typeof window.mountLiquidAccordion === 'function') {
      faqAccordionCleanup = window.mountLiquidAccordion(faqHost, {
        items: s.faqs,
        defaultOpen: 0,
        collapsible: true,
        tone: 'dark',
        sound: false,
        headingLevel: 3,
      });
    } else if (faqHost) {
      faqHost.innerHTML = s.faqs.map((faq, i) => `
        <div class="nimbus-faq" data-tone="dark" data-gl="off">
          <div class="nf-item" data-open="${i === 0 ? 'true' : 'false'}">
            <h3 class="nf-h"><button type="button" class="nf-q" aria-expanded="${i === 0 ? 'true' : 'false'}"><span class="nf-qt">${escapeHtml(faq.q)}</span><span class="nf-ico" aria-hidden="true"></span></button></h3>
            <div class="nf-panel"><div class="nf-inner"><div class="nf-a"><p>${escapeHtml(faq.a)}</p></div></div></div>
          </div>
        </div>
      `).join('');
    }

    // Interactive 3D Robot Bust Hero Stage & Studio Spotlight
    if (hero3dCleanup) {
      hero3dCleanup();
      hero3dCleanup = null;
    }
    const hero3dCard = container.querySelector('#service-hero.has-3d-stage');
    if (hero3dCard && typeof window.mountHero3DStage === 'function') {
      hero3dCleanup = window.mountHero3DStage(hero3dCard);
    }

    // Horizontal 3D Scrolling Carousel for What's Included section
    initWhatsIncluded3DCarousel(container);

    // Velocity-Skew Horizontal Momentum Rail for Engineering Capabilities
    initCapabilitiesVelocitySkew(container);

    // Interactive Scroll-Driven Process Stepper for Why Choose QUBITHRS
    initWhyProcessStepper(container, whySteps, stepperUid);

    // Horizontal Scroll-Scrubbed 7-Step Timeline (Hyperiux Vault port)
    initProcessTimeline(container);

    // Ambient Builders Stage Video inside Section 10 CTA
    initCtaVideo(container);

    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initCtaVideo(container) {
    if (ctaVideoCleanup) {
      ctaVideoCleanup();
      ctaVideoCleanup = null;
    }

    const ctaBox = container.querySelector('#service-cta');
    const vid = ctaBox ? ctaBox.querySelector('video.clean-cta-video') : null;
    if (!ctaBox || !vid) return;

    vid.muted = true;
    vid.defaultMuted = true;
    vid.setAttribute('playsinline', 'true');
    vid.setAttribute('webkit-playsinline', 'true');

    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    if (reduce || saveData) {
      vid.removeAttribute('autoplay');
      vid.pause();
      return;
    }

    const safePlay = () => {
      vid.muted = true;
      vid.defaultMuted = true;
      const p = vid.play();
      if (p !== undefined) {
        p.catch(() => {
          vid.addEventListener('canplay', () => vid.play().catch(() => { }), { once: true });
        });
      }
    };

    let io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(entries => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) safePlay();
        else vid.pause();
      }, { threshold: 0.1 });
      io.observe(ctaBox);
    } else {
      safePlay();
    }

    ctaVideoCleanup = () => {
      if (io) io.disconnect();
      vid.pause();
    };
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

  function getScrollParent(el) {
    for (let p = el.parentElement; p; p = p.parentElement) {
      const o = window.getComputedStyle(p).overflowY;
      if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) {
        return p;
      }
    }
    return window;
  }

  function initWhyProcessStepper(container, steps, uid) {
    if (whyStepperCleanup) {
      whyStepperCleanup();
      whyStepperCleanup = null;
    }

    const root = container.querySelector('#service-why-choose-us .ps-root');
    if (!root || !steps || steps.length < 2) return;

    const track = root.querySelector('[data-ps-track]');
    const ticksSvg = root.querySelector('[data-ps-ticks]');
    const pill = root.querySelector('[data-ps-pill]');
    const num = root.querySelector('[data-ps-num]');
    const nameEl = root.querySelector('[data-ps-name]');
    const oldEl = root.querySelector('[data-ps-old]');
    const tipEl = root.querySelector('[data-ps-tip]');
    const blob = root.querySelector('[data-ps-blob]');
    const neck = root.querySelector('[data-ps-neck]');
    const measureEl = root.querySelector('[data-ps-measure]');

    if (!track || !ticksSvg || !pill || !num || !nameEl || !oldEl || !tipEl || !blob || !neck || !measureEl) {
      return;
    }

    const dots = Array.from(root.querySelectorAll('[data-ps-dot]'));
    const bdots = Array.from(root.querySelectorAll('[data-ps-bdot]'));
    const cards = Array.from(root.querySelectorAll('[data-ps-card]'));
    const texts = cards.map(c => c.querySelector('.ps-text'));
    const frames = cards.map(c => c.querySelector('[data-ps-art-frame]'));
    const svgs = cards.map(c => c.querySelector('[data-ps-art]'));

    const n = steps.length;
    const names = steps.map(s => s.title);
    const MOTION = { lag: 0.82, smooth: 90, neck: 120 };
    const TICK = { rest: 14, peak: 34, reach: 90, w: 1 };
    const PAD = 8;
    const Y = 26;
    const FLIP_MS = 760;
    const SVGNS = 'http://www.w3.org/2000/svg';
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (t, a = 0, b = 1) => Math.min(b, Math.max(a, t));
    const ease3 = t => t * t * (3 - 2 * t);

    const k = { W: 0, pillH: 36, dot: 24, neck: 0, flipGap: Infinity };
    let tt = [];
    let w = [];
    let nw = [];
    let ticks = [];
    let smooth = -1;
    let lag = 0;
    let vt = 0;
    let cur = -1;
    let last = 0;
    let flip = 0;
    let ot = 0;
    let fromOt = 0;
    let flipAt = 0;
    let oldFlip = 0;
    let oldW = 0;
    let oldUntil = 0;
    const leaveTimers = new Map();

    function mountSvgArt(idx) {
      const svg = svgs[idx];
      if (!svg) return;
      if (leaveTimers.has(idx)) {
        clearTimeout(leaveTimers.get(idx));
        leaveTimers.delete(idx);
      }
      if (!svg.firstChild || svg.dataset.s === 'off') {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = `<svg xmlns="${SVGNS}">${buildStepArtInner(PS_ART[idx % PS_ART.length], `${uid}-${idx}`)}</svg>`;
        const parsedSvg = wrapper.firstElementChild;
        if (parsedSvg) {
          svg.replaceChildren(...Array.from(parsedSvg.childNodes));
        }
        void svg.getBoundingClientRect();
      }
      svg.dataset.s = 'on';
    }

    function unmountSvgArtSoon(idx) {
      const svg = svgs[idx];
      if (!svg) return;
      if (leaveTimers.has(idx)) {
        clearTimeout(leaveTimers.get(idx));
      }
      svg.dataset.s = 'out';
      const timer = window.setTimeout(() => {
        leaveTimers.delete(idx);
        if (idx !== cur) {
          svg.dataset.s = 'off';
          svg.replaceChildren();
        }
      }, 320);
      leaveTimers.set(idx, timer);
    }

    function applyStepCards(nextIdx, prevIdx) {
      cards.forEach((card, i) => {
        const isActive = i === nextIdx;
        card.classList.toggle('is-active', isActive);
        card.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        if (texts[i]) texts[i].dataset.on = isActive ? 'true' : 'false';
        if (frames[i]) frames[i].classList.toggle('is-on', isActive);
      });

      if (prevIdx >= 0 && prevIdx !== nextIdx) {
        unmountSvgArtSoon(prevIdx);
      }
      mountSvgArt(nextIdx);
    }

    function progress() {
      const r = root.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, r.height - window.innerHeight));
    }

    function xAt(s) {
      const i = Math.min(n - 2, Math.max(0, Math.floor(s)));
      return tt[i] + (tt[i + 1] - tt[i]) * (s - i) + 0.5;
    }

    function restart(el, cls) {
      el.classList.remove(cls);
      void el.offsetWidth;
      el.classList.add(cls);
    }

    function frame(now, force = false) {
      if (!tt.length) return;
      const dt = last && !force ? Math.min(64, now - last) : 16.7;
      last = now;

      const raw = clamp(progress() * n - 0.5, 0, n - 1);
      smooth = force || reduce || smooth < 0 ? raw : smooth + (raw - smooth) * (1 - Math.exp(-dt / MOTION.smooth));
      const lagT = -16.7 / Math.log(MOTION.lag);
      lag = force || reduce ? smooth : lag + (raw - lag) * (1 - Math.exp(-dt / (MOTION.smooth + 2 * lagT)));

      const Nt = xAt(smooth);
      const Vt = xAt(lag);
      const half = k.pillH / 2;
      const fits = idx => Nt - half + w[idx] <= k.W - PAD;

      let at = Math.round(smooth);
      if (at > 0 && !fits(at) && fits(at - 1)) {
        at -= 1;
      }

      if (at !== cur) {
        const first = cur < 0;
        if (!first && !reduce) {
          oldEl.textContent = nameEl.textContent;
          oldFlip = flip;
          oldW = nw[cur];
          oldUntil = now + 260;
          restart(oldEl, 'is-out');
        }
        const prev = cur;
        cur = at;
        num.textContent = String(cur + 1);
        nameEl.textContent = names[cur];
        tipEl.textContent = names[cur];
        if (!first && !reduce) {
          restart(pill, 'is-swap');
          restart(tipEl, 'is-swap');
        }
        dots.forEach((d, i) => {
          if (i === cur) d.setAttribute('aria-current', 'step');
          else d.removeAttribute('aria-current');
        });
        applyStepCards(cur, first ? -1 : prev);
      }

      // Near the end, flip the pill to grow leftwards from its active dot.
      const want = fits(cur) ? 0 : 1;
      if (want !== flip) {
        flip = want;
        fromOt = ot;
        flipAt = now;
      }
      ot = force || reduce ? want : fromOt + (want - fromOt) * ease3(clamp((now - flipAt) / FLIP_MS));

      const step = (w[cur] - vt) * (1 - 0.72 ** (dt / 16.7));
      vt = force || reduce || !vt ? w[cur] : vt + clamp(step, -3.5, 3.5);
      const over = Math.max(ot, clamp((Nt - half + vt - (k.W - PAD)) / Math.max(1, vt - k.pillH)));
      const fit = x => clamp(x, PAD + vt / 2, k.W - PAD - vt / 2);
      const shift = ((1 - 2 * over) * (vt - k.pillH)) / 2;
      const a = fit(Nt + shift);
      const b = fit(Vt + shift);
      const left = a - vt / 2;

      pill.style.width = `${vt.toFixed(2)}px`;
      pill.style.transform = `translate3d(${left.toFixed(2)}px,0,0)`;
      num.style.transform = `translate3d(${(Nt - k.dot / 2 - left).toFixed(2)}px,0,0)`;
      nameEl.style.transform = `translate3d(${((flip ? Nt - half - nw[cur] : Nt + half) - left).toFixed(2)}px,-50%,0)`;

      if (now < oldUntil) {
        oldEl.style.transform = `translate3d(${((oldFlip ? Nt - half - oldW : Nt + half) - left).toFixed(2)}px,-50%,0)`;
      } else {
        oldEl.classList.remove('is-out');
      }

      const bx = Math.min(a, b) - vt / 2;
      const bw = Math.abs(a - b) + vt;
      blob.style.width = `${bw.toFixed(2)}px`;
      blob.style.transform = `translate3d(${bx.toFixed(2)}px,0,0)`;

      let nx = 0;
      let nf = 0;
      let gap = Infinity;
      for (let i = n - 1; i >= 0; i--) {
        if (tt[i] + 0.5 + k.dot / 2 <= bx) {
          nx = tt[i] + 0.5;
          nf = bx + vt / 2;
          gap = bx - (nx + k.dot / 2);
          break;
        }
      }
      const G = k.neck + (Math.min(k.neck, k.flipGap) - k.neck) * over;
      const nh = gap <= 0 || reduce ? 0 : k.dot * 0.62 * Math.max(0, 1 - gap / G);
      neck.style.setProperty('--nh', `${nh < 3 ? 0 : nh.toFixed(2)}px`);
      neck.style.width = `${Math.max(0, nf - nx).toFixed(2)}px`;
      neck.style.transform = `translate3d(${nx.toFixed(2)}px,0,0)`;

      const reach = Math.max(Nt, Vt);
      const r = k.dot / 2 - 2;
      dots.forEach((d, i) => {
        const x = tt[i] + 0.5;
        d.classList.toggle('is-past', x <= reach + 0.5);
        d.classList.toggle('is-covered', x + r > bx && x - r < bx + bw);
        d.classList.toggle('is-here', i === cur && x <= Nt + 0.5);
        d.classList.toggle('is-ahead', i === cur && x > Nt + 0.5);
      });
      bdots.forEach((d, i) => {
        d.classList.toggle('is-past', tt[i] + 0.5 <= reach + 0.5);
      });

      for (const tick of ticks) {
        const past = tick.x + 0.5 <= reach + 0.5;
        if (past !== tick.past) {
          tick.past = past;
          tick.el.classList.toggle('is-past', past);
        }
        const edge = Math.max(0, bx - tick.x, tick.x - (bx + bw));
        const h = Math.round((TICK.rest + (TICK.peak - TICK.rest) * ease3(clamp(1 - edge / TICK.reach))) * 2) / 2;
        if (h !== tick.h) {
          tick.h = h;
          tick.el.setAttribute('y1', String(Y + (h - TICK.w) / 2));
          tick.el.setAttribute('y2', String(Y - (h - TICK.w) / 2));
        }
      }
    }

    function measure() {
      const W = track.clientWidth;
      if (!W) return;
      root.classList.remove('is-compact');
      k.W = W;
      k.pillH = pill.offsetHeight || 36;
      k.dot = dots[0] ? (dots[0].offsetWidth || 24) : 24;
      const half = k.pillH / 2;
      const measurePills = Array.from(measureEl.children);
      const place = () => Array.from({ length: n }, (_, i) => Math.round(PAD + half + ((W - 2 * PAD - k.pillH - 1) * i) / (n - 1)));
      const widths = () => measurePills.map(p => Math.ceil(p.getBoundingClientRect().width));

      tt = place();
      w = widths();
      nw = measurePills.map(p => p.lastElementChild.getBoundingClientRect().width);

      if (
        tt[n - 1] + half - w[n - 1] - 6 < tt[n - 2] + k.dot / 2 ||
        w.some((x, i) => i < n - 1 && tt[i] - half + x + 6 > tt[i + 1] - k.dot / 2)
      ) {
        root.classList.add('is-compact');
        tt = place();
        w = widths();
      }

      const span = tt[1] - tt[0];
      k.neck = Math.min((MOTION.neck * span) / (1200 / n), span - (k.pillH + k.dot) / 2);
      k.flipGap = tt[n - 1] + half - w[n - 1] - (tt[n - 2] + k.dot / 2);

      dots.forEach((d, i) => {
        d.style.left = `${tt[i] + 0.5}px`;
      });
      bdots.forEach((d, i) => {
        d.style.left = `${tt[i] + 0.5}px`;
      });

      const xs = [];
      for (let g = 0; g < n - 1; g++) {
        const gw = tt[g + 1] - tt[g];
        const c = Math.max(4, Math.round(gw / 12));
        for (let j = 0; j < c; j++) {
          xs.push(tt[g] + Math.round((j * gw) / c));
        }
      }
      xs.push(tt[n - 1]);

      ticksSvg.setAttribute('viewBox', `0 0 ${W} ${Y}`);
      ticksSvg.replaceChildren();
      ticks = xs
        .filter(x => tt.every(t => Math.abs(x - t) >= k.dot / 2 + 4))
        .map(x => {
          const el = document.createElementNS(SVGNS, 'line');
          el.setAttribute('x1', String(x + 0.5));
          el.setAttribute('x2', String(x + 0.5));
          el.setAttribute('y1', String(Y + (TICK.rest - TICK.w) / 2));
          el.setAttribute('y2', String(Y - (TICK.rest - TICK.w) / 2));
          ticksSvg.append(el);
          return { x, el, past: false, h: TICK.rest };
        });

      frame(performance.now(), true);
    }

    function goTo(i) {
      const r = root.getBoundingClientRect();
      getScrollParent(root).scrollBy({
        top: r.top + (r.height - window.innerHeight) * ((i + 0.5) / n),
        behavior: reduce ? 'auto' : 'smooth',
      });
    }

    const dotHandlers = dots.map((btn, i) => {
      const fn = () => goTo(i);
      btn.addEventListener('click', fn);
      return [btn, fn];
    });

    let raf = 0;
    let live = false;
    function loop(t) {
      frame(t);
      raf = live ? window.requestAnimationFrame(loop) : 0;
    }

    const io = new IntersectionObserver(entries => {
      const entry = entries[0];
      if (!entry) return;
      live = entry.isIntersecting;
      if (live && !raf) {
        last = 0;
        raf = window.requestAnimationFrame(loop);
      }
    });
    io.observe(root);

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        if (track.clientWidth !== k.W) measure();
      });
      ro.observe(track);
    }

    measure();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure).catch(() => { });
    }

    whyStepperCleanup = () => {
      live = false;
      if (raf) window.cancelAnimationFrame(raf);
      io.disconnect();
      if (ro) ro.disconnect();
      dotHandlers.forEach(([btn, fn]) => btn.removeEventListener('click', fn));
      leaveTimers.forEach(timer => clearTimeout(timer));
      leaveTimers.clear();
    };
  }

  function initProcessTimeline(container) {
    if (processTimelineCleanup) {
      processTimelineCleanup();
      processTimelineCleanup = null;
    }

    const section = container.querySelector('#service-process');
    if (!section) return;

    const sticky = section.querySelector('.htl-sticky');
    const slider = section.querySelector('[data-htl-slider]');
    const spineFill = section.querySelector('[data-htl-spine-fill]');
    const mediaVideo = section.querySelector('[data-htl-video]');
    if (!sticky || !slider || !spineFill) return;

    const stepModels = Array.from(section.querySelectorAll('[data-htl-step]'))
      .sort((a, b) => Number(a.getAttribute('data-htl-step')) - Number(b.getAttribute('data-htl-step')))
      .map((el, idx) => ({
        idx,
        bar: el.querySelector('.htl-bar'),
        dot: el.querySelector('.htl-dot'),
        words: Array.from(el.querySelectorAll('.htl-w-in')),
      }));

    if (!stepModels.length) return;

    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
    const easeOut = t => 1 - Math.pow(1 - t, 2.5);

    let maxSlidePx = 0;
    let smoothP = 0;
    let targetP = 0;
    let raf = 0;
    let live = true;

    function measure() {
      maxSlidePx = Math.max(0, slider.scrollWidth - sticky.clientWidth);
    }

    function readProgress() {
      const rect = section.getBoundingClientRect();
      const scrollRange = Math.max(1, rect.height - window.innerHeight);
      return clamp(-rect.top / scrollRange, 0, 1);
    }

    function applyFrame(p) {
      slider.style.transform = `translate3d(${(-p * maxSlidePx).toFixed(2)}px, 0, 0)`;

      const lineRatio = reduce ? 1 : clamp(Math.max(0.02, p / 0.88), 0, 1);
      spineFill.style.width = `${(lineRatio * 100).toFixed(2)}%`;

      const count = stepModels.length;
      const isCompact = window.innerWidth < 680;
      const span = isCompact ? 0.24 : 0.22;
      const stride = (0.86 - span) / Math.max(1, count - 1);

      for (let i = 0; i < count; i++) {
        const m = stepModels[i];
        if (reduce) {
          if (m.bar) m.bar.style.transform = 'scaleY(1)';
          if (m.dot) m.dot.style.transform = 'scale(1)';
          for (let w = 0; w < m.words.length; w++) {
            m.words[w].style.transform = 'translate3d(0, 0, 0)';
            m.words[w].style.opacity = '1';
          }
          continue;
        }

        const start = -0.05 + i * (stride + 0.01);
        const end = start + span;
        const u = clamp((p - start) / Math.max(0.01, end - start), 0, 1);
        const stemU = easeOut(clamp(u / 0.45, 0, 1));

        if (m.bar) m.bar.style.transform = `scaleY(${stemU.toFixed(4)})`;
        if (m.dot) m.dot.style.transform = `scale(${stemU.toFixed(4)})`;

        const textU = clamp((u - 0.16) / 0.84, 0, 1);
        const totalWords = m.words.length;
        for (let w = 0; w < totalWords; w++) {
          const wStart = totalWords > 1 ? (w / totalWords) * 0.48 : 0;
          const wu = easeOut(clamp((textU - wStart) / 0.52, 0, 1));
          m.words[w].style.transform = `translate3d(0, ${((1 - wu) * 108).toFixed(1)}%, 0)`;
          m.words[w].style.opacity = wu.toFixed(3);
        }
      }
    }

    function tick() {
      targetP = readProgress();
      const diff = targetP - smoothP;
      if (reduce || Math.abs(diff) < 0.0005) {
        smoothP = targetP;
        applyFrame(smoothP);
        raf = 0;
        return;
      }
      smoothP += diff * 0.18;
      applyFrame(smoothP);
      if (live) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    }

    function requestUpdate() {
      if (!raf) {
        raf = window.requestAnimationFrame(tick);
      }
    }

    function onResize() {
      measure();
      smoothP = readProgress();
      applyFrame(smoothP);
    }

    const io = new IntersectionObserver(entries => {
      const e = entries[0];
      if (!e) return;
      live = e.isIntersecting;
      if (mediaVideo) {
        if (live && !reduce) {
          mediaVideo.play().catch(() => { });
        } else {
          mediaVideo.pause();
        }
      }
      if (live) requestUpdate();
    });
    io.observe(section);

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onResize);
      ro.observe(slider);
      ro.observe(sticky);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    measure();
    smoothP = readProgress();
    applyFrame(smoothP);
    if (mediaVideo && reduce) {
      mediaVideo.pause();
    }

    processTimelineCleanup = () => {
      live = false;
      if (raf) window.cancelAnimationFrame(raf);
      if (mediaVideo) mediaVideo.pause();
      io.disconnect();
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', onResize);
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
