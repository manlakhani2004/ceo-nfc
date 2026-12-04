// Services content from https://qtech-drab.vercel.app/services (and the home page's service tabs).
// Copied from the official website — keep it in sync rather than writing new claims here.

export const servicesIntro =
  'Qrious Tech is a senior engineering studio that plans the AI strategy, designs the product and ships the software, from AI agents to Salesforce and the cloud. No hand-offs, no guesswork.';

/** Core capabilities. `project.productId` links to our product page; `project.url` to the official case study. */
export const coreServices = [
  {
    "id": "ai-agents",
    "name": "AI Agents",
    "title": "AI agents that do the work, not just the talking.",
    "body": "They read every request, check your systems, take the action and reply, around the clock. A person steps in only when it really matters.",
    "tags": [
      "24/7 Execution",
      "System Actions",
      "Human Escalation"
    ],
    "project": {
      "label": "FitMind AI",
      "productId": "fitmind-ai"
    }
  },
  {
    "id": "generative-ai",
    "name": "Generative AI",
    "title": "Answers from your own documents.",
    "body": "Private language models grounded in your policies, contracts and wikis. Every answer cites its source, and your data never leaves your cloud.",
    "tags": [
      "Private Models",
      "Source Cited",
      "Your Cloud"
    ],
    "project": {
      "label": "Enterprise GPT",
      "productId": "enterprise-gpt"
    }
  },
  {
    "id": "salesforce",
    "name": "Salesforce",
    "title": "A Salesforce your team actually enjoys.",
    "body": "Sales, Service and Experience Cloud, CPQ and Einstein AI, set up around how you really sell, so reps spend time selling and not updating fields.",
    "tags": [
      "Sales & Service",
      "Experience Cloud",
      "CPQ & Einstein AI"
    ],
    "project": {
      "label": "Scene+ portal",
      "productId": "sceneplus"
    }
  },
  {
    "id": "power-bi",
    "name": "Power BI",
    "title": "Numbers your leadership trusts.",
    "body": "We connect your ERP, sales and finance data into Power BI dashboards that refresh on their own, with forecasts that show what's coming next.",
    "tags": [
      "ERP & Finance",
      "Auto-Refresh",
      "Predictive Forecasts"
    ],
    "project": {
      "label": "Vitco Foods",
      "url": "https://qtech-drab.vercel.app/case-studies/vitco-foods"
    }
  },
  {
    "id": "servicenow",
    "name": "ServiceNow",
    "title": "IT and ops workflows that run themselves.",
    "body": "ITSM, HRSD and custom ServiceNow workflows connected to your cloud, identity and enterprise apps, so tickets route, approve and resolve automatically.",
    "tags": [
      "ITSM & HRSD",
      "Cloud & Identity",
      "Auto-Resolution"
    ],
    "project": null
  },
  {
    "id": "web-mobile",
    "name": "Web & Mobile",
    "title": "Products your customers use every day.",
    "body": "From the first idea to launch and beyond: fast, secure web and mobile apps with AI features built in, designed and engineered by one team.",
    "tags": [
      "Web & Mobile",
      "Built-in AI",
      "Single-Team Build"
    ],
    "project": {
      "label": "Thymos Health",
      "productId": "thymos"
    }
  }
];

/** Engagement models. */
export const serviceGroups = [
  {
    "id": "ai-modernization",
    "title": "AI Modernization Partner",
    "description": "Already have a product? We inject advanced AI into established SaaS platforms, legacy enterprise systems, and B2B portals—automating manual workflows with LLMs, predictive insights, OCR, and vector search without disrupting core operations."
  },
  {
    "id": "dedicated-teams",
    "title": "Dedicated Development Teams",
    "description": "Scale your engineering capacity with pre-vetted senior developers, AI specialists, and QA leads who work exclusively on your roadmap. Integrated directly inside your Slack, Jira, and GitHub within days—with full visibility into progress and without the hassle of hiring."
  },
  {
    "id": "saas-partner",
    "title": "SaaS Development Partner",
    "description": "Turn an early product idea into a SaaS product that's ready to scale. From the first prototype to secure customer data, subscription billing and AI features, we partner with you end to end."
  }
];

/** Detailed services (each has its own page at /services/:id). */
export const serviceItems = [
  {
    "id": "llm-integration-copilots",
    "number": "01",
    "title": "LLM Integration & Copilots",
    "tagline": "Context-aware conversational bots, document summaries, and assistive writing.",
    "howItWorks": "We audit your codebase and map product workflows to design non-disruptive pathways for LLMs—embedding context-aware conversational bots, document summarization modules, and assistive text or code writers directly into customer and internal workflows.",
    "outcome": "Practical AI copilots layered cleanly into your product with cost-effective API consumption, low server latency, and dependable user experiences.",
    "deliverables": [
      "Context-Aware Conversational Bots",
      "Document Summarization Modules",
      "Assistive Text & Code Writers",
      "Low-Latency LLM API Routing"
    ],
    "group": "ai-modernization"
  },
  {
    "id": "predictive-insights",
    "number": "02",
    "title": "Predictive Insights",
    "tagline": "Custom ML models for churn forecasting, user segments, and maintenance.",
    "howItWorks": "For data-rich applications and B2B portals, we train and integrate predictive machine learning models on historical usage and operational signals to forecast customer churn, identify user segments, and trigger predictive maintenance.",
    "outcome": "Actionable forecasts delivered inside existing dashboards so product and operations teams act early instead of reacting to past trends.",
    "deliverables": [
      "Customer Churn Forecasting Models",
      "Behavioral User Segmentation",
      "Predictive Maintenance Scoring",
      "Model Latency & Cost Tuning"
    ],
    "group": "ai-modernization"
  },
  {
    "id": "workflow-automation",
    "number": "03",
    "title": "Workflow Automation",
    "tagline": "AI classification and OCR pipelines that automate repetitive manual work.",
    "howItWorks": "We combine automated AI classification and OCR systems to eliminate repetitive data entry, sorting, and reporting across legacy enterprise systems, B2B ERP portals, and customer support channels.",
    "outcome": "Re-engineered core processes that cut manual sorting time while keeping existing enterprise data pipelines steady and auditable.",
    "deliverables": [
      "AI Classification & Triage Rules",
      "Automated OCR Document Extraction",
      "Ticket & Request Routing Pipelines",
      "Automated Operational Reporting"
    ],
    "group": "ai-modernization"
  },
  {
    "id": "semantic-search-recommendations",
    "number": "04",
    "title": "Semantic Search & Recommendations",
    "tagline": "Upgrade database queries to vector search with Pinecone and pgvector.",
    "howItWorks": "We upgrade rigid keyword database queries into meaning-aware vector search powered by Pinecone and pgvector—combining semantic retrieval and tailored recommendations without replacing your primary transactional database.",
    "outcome": "Highly accurate search results and relevant recommendations across dense knowledge bases, catalogs, and enterprise records.",
    "deliverables": [
      "Pinecone & pgvector Vector Search",
      "Semantic Retrieval Pipelines",
      "Personalized Recommendation API",
      "Incremental Schema & Index Sync"
    ],
    "group": "ai-modernization"
  },
  {
    "id": "ai-audit-strategy",
    "number": "05",
    "title": "AI Audit & Strategy",
    "tagline": "Initial feasibility audit of your codebase, bottlenecks, and database schemas.",
    "howItWorks": "Suited for legacy enterprise systems, SaaS platforms, data-rich apps, B2B workflow portals, and support channels—we review your codebase, performance bottlenecks, and database schemas to chart non-disruptive LLM, neural, and automation pathways.",
    "outcome": "A complete technical AI modernization roadmap focused on practical utility, low latency, and predictable API costs before implementation begins.",
    "deliverables": [
      "Technical AI Feasibility Audit",
      "Codebase & Database Schema Review",
      "Performance Bottleneck Assessment",
      "Prioritized AI Modernization Roadmap"
    ],
    "group": "ai-modernization"
  },
  {
    "id": "48-hour-talent-matching",
    "number": "06",
    "title": "48-Hour Talent Matching",
    "tagline": "Pre-vetted senior AI, full-stack, and cloud engineers aligned to your timezone.",
    "howItWorks": "We evaluate your technical architecture, domain requirements, and preferred collaboration window, then present curated senior developer profiles within 48 hours. You lead live technical interviews and code reviews directly with every candidate before onboarding begins.",
    "outcome": "Close critical engineering and AI/ML skill gaps immediately—bypassing months of sourcing cycles, HR overhead, and local hiring bottlenecks.",
    "deliverables": [
      "Curated Senior Developer CVs (48h)",
      "Direct Technical Interview & Screening",
      "Team Line-Up Matched to Your Stack & Time Zone",
      "3-to-7 Day Onboarding Kickoff"
    ],
    "group": "dedicated-teams"
  },
  {
    "id": "embedded-sprint-execution",
    "number": "07",
    "title": "Working Inside Your Team",
    "tagline": "Exclusive engineers operating inside your daily standups and workflows.",
    "howItWorks": "Your dedicated team works exclusively on your product inside your Slack channels, Jira boards, and GitHub repositories. Senior tech leads drive disciplined two-week sprints with daily async updates, peer PR reviews, and weekly staging builds under your priority direction.",
    "outcome": "In-house accountability and direct roadmap control with predictable velocity—zero account-manager middlemen slowing down delivery.",
    "deliverables": [
      "Dedicated Team (AI, Backend, Frontend, QA)",
      "Direct Slack, Jira & GitHub Integration",
      "Two-Week Agile Sprint Cadence",
      "Weekly Staging Builds & Code Reviews"
    ],
    "group": "dedicated-teams"
  },
  {
    "id": "flexible-pod-scaling",
    "number": "08",
    "title": "Flexible Scaling & IP Protection",
    "tagline": "Grow or shrink your team easily, with 100% source code ownership from day one.",
    "howItWorks": "Begin with a lean core team and seamlessly add specialized AI, QA automation, or DevOps capacity as scope expands. Every engagement runs under strict mutual NDAs, isolated environments, and transparent 14-to-30 day notice flexibility.",
    "outcome": "Full cost and capacity agility without long-term headcount lock-in, backed by complete IP ownership and clean architecture documentation.",
    "deliverables": [
      "Mutual NDA & No Lock-In Terms",
      "On-Demand Role Scaling (AI / Dev / QA)",
      "100% IP & Repository Ownership",
      "Orderly Codebase & Architecture Handover"
    ],
    "group": "dedicated-teams"
  },
  {
    "id": "saas-mvp-prototyping",
    "number": "09",
    "title": "MVP Scoping & Prototyping",
    "tagline": "Move from rough requirements to validated working SaaS in under 90 days.",
    "howItWorks": "We sharpen product scope around high-value user pain points, craft clickable prototypes and responsive UI systems, and ship clean production Next.js, Node.js, and Python services without accruing throwaway technical debt.",
    "outcome": "A focused, market-ready MVP that validates customer demand rapidly while conserving engineering runway and avoiding feature bloat.",
    "deliverables": [
      "Lean MVP Scope & Architecture Spec",
      "User Flows & Interactive UI System",
      "90-Day Production MVP Release",
      "Early-Adopter Feedback Telemetry"
    ],
    "group": "saas-partner"
  },
  {
    "id": "multi-tenant-cloud-billing",
    "number": "10",
    "title": "Multi-Tenant Cloud & Billing",
    "tagline": "Tenant-isolated schemas, RBAC security, and automated subscription billing.",
    "howItWorks": "Each customer's data is kept separate and secure, with single sign-on, user roles, admin tools and subscription billing (Stripe) built in, deployed with automated releases on AWS or Google Cloud.",
    "outcome": "Production B2B SaaS infrastructure built to onboard new customer workspaces safely while automating plans, upgrades, invoices, and permissions.",
    "deliverables": [
      "Multi-Tenant DB & Tenant Isolation",
      "SSO / RBAC Workspace Permissions",
      "Stripe Subscription & Webhook Billing",
      "AWS / GCP Automated CI/CD Pipelines"
    ],
    "group": "saas-partner"
  },
  {
    "id": "saas-ai-scaling",
    "number": "11",
    "title": "Add AI & Scale Up",
    "tagline": "Embed custom AI workflows and scale cloud capacity without downtime.",
    "howItWorks": "As adoption accelerates, we integrate private LLM features, RAG search, and workflow automation directly into your SaaS core while refactoring bottlenecks via distributed queues, caching, and zero-downtime cloud autoscaling.",
    "outcome": "Differentiated AI-native SaaS capabilities paired with executive usage analytics and resilient performance across high-concurrency growth.",
    "deliverables": [
      "Embedded LLM & Workflow Automation",
      "High-Concurrency API & Caching Layer",
      "SaaS Admin & Usage Telemetry Views",
      "Zero-Downtime Horizontal Cloud Scale"
    ],
    "group": "saas-partner"
  }
];

export const getService = (id) => serviceItems.find((s) => s.id === id);
export const getGroup = (id) => serviceGroups.find((g) => g.id === id);

/** How an engagement starts. */
export const onboardingSteps = [
  {
    "title": "Share Requirements",
    "description": "Tell us your goals, team needs, and timeline via a quick discovery call.",
    "tag": "Discovery call"
  },
  {
    "title": "Choose Your Model",
    "description": "We recommend the best model and assemble the right team for you.",
    "tag": "Model fit"
  },
  {
    "title": "Meet Your Team",
    "description": "Interview candidates, review CVs, and confirm who you want to work with.",
    "tag": "48h shortlists"
  },
  {
    "title": "Sign & Kick Off",
    "description": "Finalize the agreement and your team starts on the confirmed date.",
    "tag": "Day-one launch"
  }
];

/** Technologies behind production systems. */
export const techStack = [
  {
    "title": "AI Agents, Models & RAG",
    "items": [
      "LangGraph",
      "LangChain",
      "OpenAI",
      "Google Gemini",
      "pgvector",
      "Pinecone",
      "Weaviate",
      "Pydantic",
      "Whisper",
      "ElevenLabs"
    ]
  },
  {
    "title": "Platforms, APIs & Engineering",
    "items": [
      "Python",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "FastAPI",
      "Java",
      "Spring Boot",
      "React Native",
      "Flutter",
      "PostgreSQL"
    ]
  },
  {
    "title": "Enterprise Systems & Cloud",
    "items": [
      "Salesforce",
      "ServiceNow",
      "Power BI",
      "Power Automate",
      "Tableau",
      "SQL Server",
      "AWS",
      "Google Cloud",
      "Azure",
      "Docker",
      "Redis",
      "Apache Kafka"
    ]
  }
];

export const faqs = [
  {
    "q": "What’s the benefit of working with a dedicated Qrious Tech team?",
    "a": "You get a battle-tested team of senior AI engineers, full-stack architects, and data specialists without recruitment friction, onboarding overhead, or long-term headcount liabilities. Priorities adapt sprint by sprint, and our engineers embed directly into your Slack, Jira, and GitHub from day one."
  },
  {
    "q": "How quickly can you allocate senior engineers to our project?",
    "a": "We move with startup speed. If you need a specialized team for AI agents, mobile (Flutter/iOS/Android), Salesforce, or Power BI, our matching engine identifies vetted senior engineers within 48 hours. Onboarding typically completes within 3 to 7 business days, ensuring seamless scaling without sprint disruption."
  },
  {
    "q": "What is your approach to AI safety, zero data-leakage, and IP ownership?",
    "a": "100% of the code, models, fine-tuned weights, and intellectual property belong to you from day one under a strict mutual NDA. We use private cloud deployments, AI providers that do not train on your data, and industry-standard encryption."
  },
  {
    "q": "How do you manage sprints, communication, and project delivery?",
    "a": "We run disciplined Agile two-week sprints with transparent daily async check-ins, weekly stakeholder staging demos, and real-time sprint velocity dashboards. You work directly with senior architects and hands-on engineers — zero account managers playing telephone."
  },
  {
    "q": "Can you modernize our existing enterprise systems and databases with AI?",
    "a": "Yes. Many of our enterprise projects modernize existing systems: connecting CRM and ERP data (Salesforce, SAP, NetSuite) to AI search, Power BI dashboards and AI agents."
  },
  {
    "q": "What happens if our product roadmap changes or we need to scale down?",
    "a": "We prioritize long-term partnership over rigid lock-in contracts. You have complete flexibility with standard 14 to 30-day notice periods, seamless knowledge transfer, and comprehensive architecture runbooks with zero vendor lock-in."
  },
  {
    "q": "What technologies do your engineering teams specialize in?",
    "a": "Our teams specialize in Python, PyTorch, LangGraph, CrewAI, Next.js, React, Flutter, Swift, Kotlin, Salesforce and Power BI, deployed on AWS, Google Cloud and Microsoft Azure."
  },
  {
    "q": "How long has Qrious Tech been in business, and what is your team's experience?",
    "a": "Qrious Tech Team LLP has been serving clients since 2017—over 8 years of delivering 500+ web, mobile, cloud, and AI systems for 200+ companies. Our senior engineers hold certifications across AWS, Google Cloud, Salesforce, and modern AI stacks."
  },
  {
    "q": "Can we request specific developers and stay involved in development?",
    "a": "Yes. You can request engineers with specific tech-stack or industry experience before kickoff. Throughout the build, you stay directly involved in defining priorities, reviewing UX designs, testing releases, and approving weekly sprint demos."
  },
  {
    "q": "What post-launch support, QA testing, and bug resolution do you provide?",
    "a": "Every release goes through structured QA testing with prioritized bug tracking and resolution before launch. Afterward, we provide ongoing maintenance, monitoring, training documentation, and feature updates so your product stays reliable at scale."
  }
];

export const BOOK_A_CALL_URL = 'https://qtech-drab.vercel.app/book-a-call';
