// Long-form product details from https://qtech-drab.vercel.app/products, keyed by product id.
// Loaded only by the product detail page (code-split from the NFC landing page).

export const productDetails = {
  "fitmind-ai": {
    "overview": [
      "We partnered with the founding team from the first product decisions through launch: shaping the coaching model, designing the experience, and engineering the platform and mobile apps.",
      "Every morning the app opens on a clear daily plan: today's workout, calories and macros, a recovery score, and weekly progress, with an AI coach that explains what to adjust and why.",
      "The same engine powers web and mobile, so new programs and coaching features ship once and reach every user at the same time."
    ],
    "technicalOverview": [
      "Most fitness apps hand everyone the same plan. FitMind needed to turn sleep, heart-rate variability, training history, and nutrition into daily guidance that feels personal, without burying users in complex charts.",
      "We engineered an asynchronous, domain-driven multi-agent architecture orchestrated by LangGraph StateGraph on FastAPI and PostgreSQL with pgvector. The system synchronizes 8 specialized AI agents (Safety, Recovery, Workout, Nutrition, Progress, Schedule, Assessment, and Coach) with deterministic biomechanical formulas. Real-time pgvector cosine similarity powers intelligent exercise substitution across a 768-dimensional movement database."
    ],
    "metrics": [
      {
        "value": "100%",
        "label": "Adaptation Rate"
      },
      {
        "value": "< 1.2s",
        "label": "Decision Cycle"
      },
      {
        "value": "3.2x",
        "label": "Retention Boost"
      }
    ],
    "features": [
      "Closed-Loop Recovery Engine",
      "LangGraph Multi-Agent Fabric",
      "pgvector Semantic Substitution",
      "GDPR Article 9 Privacy Shield",
      "LangGraph StateGraph Core",
      "Vector Storage & Relational Core",
      "Reactive Client & Live Telemetry"
    ],
    "technologies": [
      "LangGraph",
      "FastAPI",
      "Python 3.11",
      "PostgreSQL 16",
      "pgvector",
      "SQLAlchemy Async",
      "React 19",
      "Vite",
      "Tailwind CSS v4"
    ]
  },
  "hirematch": {
    "overview": [
      "We built the full platform with custom scoring weights (Must-Have Skills, Experience, Project Impact, Domain), hybrid keyword and meaning-based search, and AI candidate ranking.",
      "Recruiters process 10,000+ resumes an hour from local folders or read-only Gmail connections, grouped by experience range with clear scoring breakdowns and 75+ detected skills per applicant.",
      "Combining meaning-based search, keyword matching, and AI reranking cuts manual resume review by 90% across fast-moving hiring teams."
    ],
    "technicalOverview": [
      "Old keyword filters reject qualified applicants who phrase their experience differently, forcing recruiters to sort CVs manually across multiple email inboxes and spreadsheets.",
      "We engineered HireMatch as a multi-tenant SaaS platform with HR team RBAC, automated Google/Gmail mailbox connectors (30+ recruitment keyword filters), and an adjustable three-stage ranking engine: configurable scoring weights (Must-Have 50%, Experience 20%, Semantic, Project Impact, Domain, Education), hybrid retrieval (70% Semantic / 30% BM25), and 80/20 ATS + LLM reranking."
    ],
    "metrics": [
      {
        "value": "90%",
        "label": "Screening Cut"
      },
      {
        "value": "10,000+",
        "label": "CVs Parsed / Hour"
      },
      {
        "value": "95%",
        "label": "Match Precision"
      }
    ],
    "features": [
      "Google / Gmail Connectors",
      "Configurable ATS Engine",
      "Hybrid Semantic + BM25 Matcher",
      "Transparent Score Breakdown",
      "Smart JD Analyzer",
      "AI Resume Parser",
      "Semantic Matcher",
      "Recruiter Dashboard"
    ],
    "technologies": [
      "Gap Detection",
      "LangChain NLP",
      "AWS Textract",
      "OCR Ingestion",
      "PGVector",
      "Vector Embeddings",
      "S3 Uploads",
      "Gap Analysis"
    ]
  },
  "qbot": {
    "overview": [
      "Heavy audio cleanup, speech transcription, duplicate-file detection, and PDF export run smoothly in background queues while the web app updates live.",
      "Complete interview analysis and PDF report delivery take under 5 minutes, cutting manual review time by 80% with reliable queue safeguards keeping pipelines at 99.9% uptime.",
      "Consistent rule checks verify depth and role alignment in code so every decision stays fair, repeatable, and backed by exact quotes."
    ],
    "technicalOverview": [
      "More than 70% of manual interview reviews relied on gut feel, took hours to write up, and rarely connected a hiring verdict back to specific answers on the call.",
      "We architected an asynchronous, multi-stage analysis platform: FastAPI + Celery + Redis ingest a video, ffmpeg cleans the audio, Whisper/Gemini transcribes it, and a 5-node LangGraph LLM pipeline scores every answer against an experience-tier rubric (Entry → Staff), aggregates topics, and computes a pinned hiring decision through deterministic gates (alignment, depth, probe density). Optional Job Descriptions add requirement tagging, fit scoring, HR minimum-score checks, and an ON_HOLD status for strong candidates who mismatch the role. Everything heavy runs in Celery workers so the API stays responsive."
    ],
    "metrics": [
      {
        "value": "< 5 min",
        "label": "Full Analysis"
      },
      {
        "value": "5 tiers",
        "label": "Scoring Rubrics"
      },
      {
        "value": "100%",
        "label": "Exact Scoring"
      }
    ],
    "features": [
      "Experience-Tier Scoring",
      "Deterministic Hiring Decision",
      "JD-Based Fit & ON_HOLD",
      "Audio Fingerprint Dedup",
      "FastAPI + Celery Pipeline",
      "LangGraph 5-Node Analysis",
      "Experience Standards Module"
    ],
    "technologies": [
      "FastAPI",
      "Celery",
      "Redis",
      "PostgreSQL",
      "LangGraph",
      "LLMs",
      "Whisper/Gemini",
      "Python",
      "Pydantic",
      "Alembic"
    ]
  },
  "enterprise-gpt": {
    "overview": [
      "It connects to Google Drive, Salesforce, Slack, Microsoft 365, and Jira, giving HR, Finance, Sales, and Engineering teams their own dedicated assistants.",
      "Employees ask questions in plain English and receive step-by-step answers with source files linked, strictly limited to folders their role can access.",
      "Department assistants share one secure search engine, so adding a new team means connecting its folders rather than building a separate tool."
    ],
    "technicalOverview": [
      "Company knowledge was scattered across dozens of tools, and public AI chatbots could not be used with confidential records. Any internal tool had to honor existing access permissions and cite exact source files.",
      "We designed a multi-tenant RAG architecture with permission-aware vector indexing. Using LangChain, NestJS, and Pinecone with namespace isolation, we built department-specific AI agents (HR, Finance, Sales) that enforce RBAC checks at query time. AWS Cognito handles authentication with JWT tokens."
    ],
    "metrics": [
      {
        "value": "2.5 hrs",
        "label": "Time Saved"
      },
      {
        "value": "100%",
        "label": "RBAC Compliance"
      },
      {
        "value": "SOC2",
        "label": "Security Standard"
      }
    ],
    "features": [
      "Permission-Aware Vector Indexing",
      "Departmental AI Agents",
      "Multi-Tenant RAG",
      "Incremental SaaS Sync",
      "Multi-Tenant Core",
      "Departmental Agents",
      "Semantic RAG Engine",
      "SaaS Connectors"
    ],
    "technologies": [
      "AWS Cognito",
      "Tenant Admin",
      "LangChain",
      "NestJS",
      "Pinecone",
      "Weaviate",
      "MS Graph",
      "REST APIs"
    ]
  },
  "voicerix": {
    "overview": [
      "We engineered the real-time voice pipeline and designed the web console teams use to launch, customize, and monitor live calls.",
      "Voice agents respond in around 180 milliseconds, keep track of multi-step conversations naturally, and update CRM records while calls are still underway.",
      "Teams follow live transcripts on screen and spin up new voice workflows without editing underlying code."
    ],
    "technicalOverview": [
      "Phone conversations are unforgiving: even a brief pause breaks natural flow, and every call outcome has to sync accurately into the CRM.",
      "We designed and engineered a low-latency Conversational AI engine utilizing real-time bidirectional WebSocket audio pipelines. Integrating Speech-to-Text (Deepgram) and Text-to-Speech (ElevenLabs), the platform achieves sub-800ms speech synthesis round-trips. We implemented an asynchronous Redis and NestJS buffer queue to handle concurrent CRM state synchronization safely."
    ],
    "metrics": [
      {
        "value": "100%",
        "label": "Call Coverage"
      },
      {
        "value": "< 800ms",
        "label": "Voice Latency"
      },
      {
        "value": "4.5x",
        "label": "Cost Savings"
      }
    ],
    "features": [
      "Sub-Second Inbound Coverage",
      "WebSocket Stream Ingestion",
      "Asynchronous State Buffers",
      "Security & Auditing",
      "Telephony Gateway",
      "Cognitive Processor",
      "State Coordinator"
    ],
    "technologies": [
      "Twilio SIP",
      "WebSockets",
      "Deepgram STT",
      "ElevenLabs TTS",
      "Redis Queue",
      "NestJS"
    ]
  },
  "migraflow": {
    "overview": [
      "We built the web control plane, local streaming agents, and visual pipeline builder from the ground up.",
      "Teams map merge pipelines visually—like combining two databases into one—and let the AI draft the schema plan before a single row moves.",
      "Local agents stream records steadily with live health checks so migrations stay fast, resumable, and transparent."
    ],
    "technicalOverview": [
      "Combining data from different database engines usually means weeks of custom scripts, fragile type mappings, and little visibility into what is moving.",
      "We split the platform into two simple parts: an AI planner in the cloud and a local runner inside Docker. The cloud planner uses Google Gemini and LangGraph to design the migration plan by reading table and column names only—it never sees actual customer data. Then, a local Docker agent streams the records in small, steady batches of 50,000 rows using Polars and DuckDB. If an issue occurs, the runner saves its progress and automatically refines the plan."
    ],
    "metrics": [
      {
        "value": "0 OOM",
        "label": "Memory Crashes"
      },
      {
        "value": "100%",
        "label": "Private & Local"
      },
      {
        "value": "95%+",
        "label": "AI Plan Accuracy"
      }
    ],
    "features": [
      "Zero Private Data Uploads",
      "Smart AI Blueprint Planner",
      "Crash-Free Streaming",
      "Self-Healing on Errors",
      "Cloud Control Dashboard",
      "Local Docker Agent",
      "Step-by-Step Task Runner"
    ],
    "technologies": [
      "FastAPI",
      "Next.js",
      "LangGraph",
      "Google Gemini",
      "Docker",
      "Polars",
      "DuckDB",
      "SQLAlchemy",
      "Task Queue",
      "Checkpoints",
      "PostgreSQL",
      "Data Verification"
    ]
  },
  "papervisor": {
    "overview": [
      "We built the full system using a Flutter app, Google Gemini for question generation, and a sharp vector PDF engine ready for classroom printing.",
      "Papervisor cuts test preparation time by 85%, turning an all-day task into a 3-minute workflow while keeping every question tied strictly to the uploaded chapters and double-checking all point totals automatically.",
      "Background PDF reading and fast print-ready export let teachers review, watermark, and download clean tests and grading keys right from their phone or tablet."
    ],
    "technicalOverview": [
      "Teachers normally spend 6 to 10 hours drafting a balanced exam by hand—matching learning objectives, totaling section points, avoiding repeat questions from past tests, and formatting layouts.",
      "We engineered an intelligent multi-step assessment synthesis platform powered by Google Gemini (Gemini Flash) with prompt disambiguation and completeness checking. The platform combines PDF document parsing with a dynamic blueprint engine that balances question difficulty, chapter weightages, and section structures, outputting production-grade, publication-ready vector PDFs directly to mobile and print workflows."
    ],
    "metrics": [
      {
        "value": "85%",
        "label": "Drafting Saved"
      },
      {
        "value": "< 3 min",
        "label": "Paper Creation"
      },
      {
        "value": "100%",
        "label": "Syllabus Match"
      }
    ],
    "features": [
      "Curriculum-Grounded Synthesis",
      "Configurable Blueprint Engine",
      "Native Vector PDF Typesetting",
      "Secure Mobile-First Architecture",
      "Mobile Client & Studio UI",
      "AI Cognitive Core",
      "Document & Typesetting Engine"
    ],
    "technologies": [
      "Flutter",
      "Dart",
      "FlutterSecureStorage",
      "Google Gemini",
      "LLM Clarification",
      "RAG Pipeline",
      "PDF Vector Engine",
      "Printing SDK",
      "Multipart Ingestion"
    ]
  },
  "video-analyzer": {
    "overview": [
      "We built the edge-to-cloud video pipeline and web dashboard, streaming live events through Kafka and WebSockets into security and store management consoles.",
      "Smart motion-triggered frame selection cuts GPU workload by 75%, scaling smoothly across 10,000+ live streams while eliminating 95% of manual video review.",
      "On-device privacy protection keeps personal identity safe while cross-camera matching delivers live crowd and safety alerts in under 100 milliseconds."
    ],
    "technicalOverview": [
      "Over 95% of recorded security video is never reviewed, yet running heavy AI models on every single frame across thousands of cameras makes GPU costs skyrocket.",
      "We engineered an automated Computer Vision behavior tracking system powered by YOLOv26 + DeepSORT. To minimize GPU server latency and run frame-by-frame inference affordably, we built a keyframe-selective pipeline using optical flow motion estimators. Identity persistence across blind spots is handled via person Re-ID vectors indexed in Weaviate."
    ],
    "metrics": [
      {
        "value": "95%",
        "label": "Review Saved"
      },
      {
        "value": "10k+",
        "label": "Live Streams"
      },
      {
        "value": "< 100ms",
        "label": "Alert Speed"
      }
    ],
    "features": [
      "Edge Object Recognition",
      "Multi-Camera Re-ID",
      "Sub-100ms Incident Alerts",
      "GDPR-Compliant Anonymization",
      "Inference Edge",
      "Vector Matching Layer",
      "Alert Router"
    ],
    "technologies": [
      "YOLOv26",
      "DeepSORT",
      "Weaviate",
      "Biometric Hash",
      "Kafka",
      "WebSockets"
    ]
  },
  "chatseo": {
    "overview": [
      "Powered by FastAPI, Celery, and Redis, the platform runs real buyer prompts across models, checks which competitor websites AI tools cite, audits robots.txt and llms.txt crawler settings, and tracks fixes over time.",
      "Full multi-AI brand visibility audits wrap up in under 5 minutes while batched link checks and 7-day caching cut external API usage by 94%.",
      "Teams see an average 3.8x increase in AI answer citations backed by automated background queues running at 99.9% uptime."
    ],
    "technicalOverview": [
      "As buyers ask AI tools for software recommendations instead of typing keywords into search engines, over 78% of brands have no visibility into whether chatbots mention them accurately—or leave them out completely.",
      "We architected an asynchronous, multi-engine intelligence platform powered by FastAPI, Celery, and Redis. ChatSEO deploys multi-model synthetic query runners across major LLMs, parses cited domains, benchmarks domain authority in 100-domain batches via OpenPageRank, audits agentic readiness (robots.txt and llms.txt compliance), and delivers a 1-click experimentation engine for automated citation recovery."
    ],
    "metrics": [
      {
        "value": "3.8x",
        "label": "AI Citation Lift"
      },
      {
        "value": "< 5 min",
        "label": "Site Audit Time"
      },
      {
        "value": "94%",
        "label": "API Quota Saved"
      }
    ],
    "features": [
      "Multi-Surface AI Visibility",
      "Citation Authority Benchmarking",
      "Agentic Readiness Auditing",
      "1-Click Experiment Engine",
      "Multi-Model Orchestrator",
      "Authority & Citation Parser",
      "Async Task & Reaper Engine"
    ],
    "technologies": [
      "Google Gemini",
      "OpenAI ChatGPT",
      "Perplexity AI",
      "OpenPageRank",
      "Redis Cache",
      "FastAPI",
      "Celery Workers",
      "PostgreSQL",
      "Redis Queue"
    ]
  },
  "meeting-bot": {
    "overview": [
      "We designed the product and built the meeting bot runner, AI summary pipeline, and team dashboard.",
      "Every call generates a clean transcript, concise summary, key decisions, and assigned tasks with owners and due dates.",
      "Teams keep a searchable library of past meetings across platforms so nothing gets forgotten."
    ],
    "technicalOverview": [
      "Key decisions and follow-ups routinely slipped through the cracks between calls, and manual notes varied widely from one team to another.",
      "We built an autonomous meeting intelligence platform that joins Google Meet, Zoom, and Microsoft Teams meetings automatically, records audio, generates searchable transcripts, and uses AI-powered meeting intelligence to extract summaries, decisions, tasks, deadlines, and timelines."
    ],
    "metrics": [
      {
        "value": "90%",
        "label": "Notes Saved"
      },
      {
        "value": "< 3m",
        "label": "Summary Speed"
      },
      {
        "value": "10k+",
        "label": "Max Meetings"
      }
    ],
    "features": [
      "Autonomous Joining",
      "High-Fidelity Audio",
      "Speech-to-Text",
      "Meeting Intelligence"
    ],
    "technologies": [
      "Playwright",
      "Chromium",
      "PulseAudio",
      "FFmpeg",
      "Whisper",
      "Deepgram",
      "LangChain",
      "OpenAI"
    ]
  },
  "virtual-buddy": {
    "overview": [
      "A two-layer memory system combines database profiles with private vector storage per user so the companion remembers personal details, preferences, and past chats across weeks and months.",
      "Streaming sentence-by-sentence voice audio on background threads delivers replies in under 900 milliseconds alongside smooth 60 FPS 3D character animation.",
      "Isolated per-user memory keeps personal context intact with zero data overlap across users and steady 99.9% uptime."
    ],
    "technicalOverview": [
      "Standard chatbots forget everything once a session closes, while generating spoken audio in a single blocking step introduces awkward 3 to 5 second pauses that ruin conversation flow.",
      "We architected a LangGraph-powered cognitive agent backed by a dual-tier retrieval memory ladder (PostgreSQL relational + isolated per-user ChromaDB vector collections). For real-time interactivity, we implemented a sentence-chunked Piper TTS audio pipeline over WebSockets with sub-second speech delivery, integrated PAD (Pleasure-Arousal-Dominance) emotional modeling, and paired it with a reactive Three.js / React Three Fiber 3D avatar with real-time lip synchronization."
    ],
    "metrics": [
      {
        "value": "< 900ms",
        "label": "Voice Latency"
      },
      {
        "value": "100%",
        "label": "Memory Recall"
      },
      {
        "value": "Zero",
        "label": "Data Leakage"
      }
    ],
    "features": [
      "Dual-Tier Long-Term Memory",
      "Real-Time Voice & Sentence TTS",
      "Interactive 3D Avatar (Three.js)",
      "PAD Affective Emotional Model",
      "Cognitive AI Graph",
      "Dual-Tier Memory Ladder",
      "Multimodal Audio & 3D Client"
    ],
    "technologies": [
      "LangGraph",
      "FastAPI",
      "Multi-LLM",
      "PostgreSQL",
      "ChromaDB",
      "Redis",
      "Next.js",
      "Three.js",
      "Piper TTS"
    ]
  },
  "budget-bee": {
    "overview": [
      "BudgetBee enables users to record day-to-day transactions, store receipts digitally, and organize expenses across categories such as Food, Travel, Entertainment, Education, Shopping, and Utilities.",
      "The platform provides complete visibility into monthly budgets and spending patterns, helping users control expenses, improve financial planning, and make informed money management decisions."
    ],
    "technicalOverview": [
      "The application was developed using modern frontend technologies to provide a fast, responsive, and intuitive user experience across desktop and mobile devices.",
      "Core functionality includes budget planning, expense categorization, transaction tracking, month-wise reporting, category-based analysis, and real-time financial calculations.",
      "Interactive charts and visual dashboards offer users meaningful insights into their spending behavior, making it easier to monitor financial goals and optimize budgets."
    ],
    "metrics": [
      {
        "value": "10+",
        "label": "Core features"
      },
      {
        "value": "Web",
        "label": "Responsive app"
      },
      {
        "value": "Live",
        "label": "Spending insights"
      }
    ],
    "features": [
      "Daily expense tracking",
      "Digital receipt management",
      "Monthly budget planning",
      "Category-wise expense organization",
      "Month-wise transaction filtering",
      "Interactive charts and analytics",
      "Financial insights dashboard",
      "Real-time budget calculations",
      "Spending trend analysis",
      "Responsive user experience"
    ],
    "technologies": [
      "React",
      "JavaScript / TypeScript",
      "HTML5",
      "CSS3 / SCSS",
      "Chart.js / Recharts",
      "REST APIs",
      "Responsive Web Design"
    ]
  },
  "thymos": {
    "overview": [
      "Thymos streamlines collaboration between healthcare providers and patients through a unified web and mobile ecosystem.",
      "The platform enables healthcare professionals to manage appointments, patient records, prescriptions, schedules, medical reports, and operational workflows while giving patients convenient access to healthcare services and medical information.",
      "A Slack-based chatbot supports real-time communication, appointment notifications, operational support, and better care coordination."
    ],
    "technicalOverview": [
      "The platform was developed using Spring Boot and PostgreSQL to provide a scalable, secure, and high-performance healthcare solution.",
      "JWT-based authentication was used for secure access control, while integrations with healthcare and communication services supported real-time collaboration and operational workflows.",
      "The system integrates with Oyster HR EHR, AWS Chime, AWS SNS, and Slack APIs for secure healthcare data management, communications, notification delivery, and chatbot-driven interactions."
    ],
    "metrics": [
      {
        "value": "14+",
        "label": "Care features"
      },
      {
        "value": "4",
        "label": "Integrations"
      },
      {
        "value": "2",
        "label": "Dual portals"
      }
    ],
    "features": [
      "Healthcare provider profile management",
      "Appointment scheduling and management",
      "Patient intake and registration forms",
      "Electronic medical record management",
      "Prescription generation and management",
      "Medical report management",
      "Oyster HR EHR integration",
      "Slack chatbot integration",
      "Real-time appointment notifications",
      "Secure patient-provider communication",
      "Role-based access control",
      "Healthcare workflow automation",
      "AWS SNS notification services",
      "Cross-platform web and mobile support"
    ],
    "technologies": [
      "Spring Boot",
      "Java",
      "PostgreSQL",
      "JWT Authentication",
      "Slack API",
      "AWS Chime",
      "AWS SNS",
      "Oystehr EHR Integration",
      "REST APIs",
      "Mobile & Web Applications"
    ]
  },
  "faith-connect": {
    "overview": [
      "FaithConnect was developed to strengthen relationships and communication within church communities and faith-based organizations.",
      "The platform enables members to create profiles, discover church events, participate in community groups, share updates, and engage with fellow members through an interactive social experience.",
      "It serves as a centralized hub for community engagement, event coordination, content sharing, and meaningful connections among church members."
    ],
    "technicalOverview": [
      "FaithConnect was built as a cross-platform mobile application using React Native, providing a seamless experience across both iOS and Android devices.",
      "The platform leverages Google Cloud Platform services to ensure scalability, reliability, and secure data management.",
      "Google Cloud Functions manage backend services, Google Pub/Sub handles asynchronous event processing, Redux powers application state management, Temporal orchestrates workflows, and Jest ensures application quality through automated testing."
    ],
    "metrics": [
      {
        "value": "14+",
        "label": "Core features"
      },
      {
        "value": "iOS + Android",
        "label": "Platforms"
      },
      {
        "value": "Real-time",
        "label": "Chat & feed"
      }
    ],
    "features": [
      "Mobile number-based registration and secure authentication",
      "Church member profile creation and management",
      "Church event planning and participation management",
      "Community feed for announcements and updates",
      "Real-time chat and messaging",
      "Faith group communication and collaboration",
      "Church and business directory management",
      "Push notifications and engagement alerts",
      "Third-party integrations and data synchronization",
      "Cloud-native backend infrastructure",
      "Workflow automation powered by Temporal",
      "Cross-platform support for iOS and Android",
      "State management using Redux",
      "Automated testing and quality assurance with Jest"
    ],
    "technologies": [
      "React Native",
      "Next.js",
      "Node.js",
      "Redux",
      "Google Cloud Platform (GCP)",
      "Google Cloud Functions",
      "Google Pub/Sub",
      "Temporal",
      "REST APIs",
      "Jest",
      "Real-Time Messaging"
    ]
  },
  "cartiva": {
    "overview": [
      "Cartiva delivers a seamless online shopping experience while giving businesses tools for product management, customer engagement, and sales growth.",
      "Customers can browse products, make purchases, earn reward points, redeem benefits, manage accounts, and handle returns or refunds through a responsive interface.",
      "The solution uses a headless commerce approach to combine flexible content management with scalable ecommerce capabilities."
    ],
    "technicalOverview": [
      "The platform was developed using Next.js and NestJS with a headless architecture for speed, scalability, SEO, and flexible content operations.",
      "BigCommerce acts as the commerce engine for product management, inventory synchronization, order processing, and pricing management.",
      "A Headless CMS allows content teams to update website content independently, while SEO improvements include dynamic sitemap generation and optimized rendering. Google Analytics and third-party integrations support customer journey and conversion tracking."
    ],
    "metrics": [
      {
        "value": "14+",
        "label": "Commerce features"
      },
      {
        "value": "Rewards",
        "label": "Loyalty points"
      },
      {
        "value": "SEO-ready",
        "label": "SEO pages"
      }
    ],
    "features": [
      "Product catalog and inventory management",
      "BigCommerce integration",
      "Headless commerce architecture",
      "Dynamic content management through Headless CMS",
      "SEO optimization and sitemap generation",
      "Reward points and loyalty management system",
      "Points earning and redemption workflows",
      "Returns and refunds management",
      "Customer account management",
      "Order processing and tracking",
      "Google Analytics integration",
      "Third-party marketing and engagement integrations",
      "Responsive web application",
      "Performance-optimized shopping experience"
    ],
    "technologies": [
      "Next.js",
      "NestJS",
      "Node.js",
      "BigCommerce",
      "Headless CMS",
      "Google Analytics",
      "REST APIs",
      "SEO Optimization",
      "Server-Side Rendering (SSR)",
      "JavaScript / TypeScript"
    ]
  },
  "restro-staff": {
    "overview": [
      "RestroStaff optimizes restaurant operations by managing staff, training programs, communication, and daily activities across multiple restaurant locations.",
      "Administrators can add, update, remove, and assign employees while ensuring staff remain aligned with training and operational procedures.",
      "The platform centralizes employee management, training delivery, task scheduling, and internal communication to improve workforce productivity and service consistency."
    ],
    "technicalOverview": [
      "The system was built with a serverless cloud architecture powered by AWS services for scalability, reliability, and cost-efficient operations.",
      "Node.js and AWS Lambda handle business logic, user management, training workflows, scheduling, and content delivery without dedicated server infrastructure.",
      "AWS API Gateway exposes secure REST APIs, Amazon Cognito manages authentication and access control, PostgreSQL stores operational data, Amazon S3 stores media assets, and CloudWatch provides logging and monitoring."
    ],
    "metrics": [
      {
        "value": "15+",
        "label": "Team features"
      },
      {
        "value": "Training",
        "label": "Courses & quizzes"
      },
      {
        "value": "Cloud",
        "label": "Hosted on AWS"
      }
    ],
    "features": [
      "Multi-restaurant staff management",
      "Employee onboarding and profile management",
      "Staff assignment across restaurant locations",
      "Training course creation and assignment",
      "Quiz and assessment management",
      "Video library for instructional content",
      "Internal news and announcements management",
      "Employee recognition and celebration posts",
      "Calendar-based scheduling system",
      "Daily task management and tracking",
      "Role-based authentication and access control",
      "Secure cloud-based content storage",
      "Real-time monitoring and logging",
      "Scalable serverless infrastructure",
      "Workforce productivity and compliance tracking"
    ],
    "technologies": [
      "Node.js",
      "AWS Lambda",
      "AWS API Gateway",
      "Amazon Cognito",
      "Amazon S3",
      "PostgreSQL",
      "Amazon CloudWatch",
      "Serverless Framework",
      "REST APIs",
      "AWS Serverless Architecture"
    ]
  },
  "hooplive-stats": {
    "overview": [
      "Hooplive Stats is a comprehensive basketball tournament management system that streamlines scheduling, team management, and match updates.",
      "The software eliminates manual calculations and data entry errors, providing fans and league admins with an online live scoring portal."
    ],
    "technicalOverview": [
      "Built with a React JS frontend and Node JS/Express backend backend to coordinate high-frequency match metrics.",
      "Integrates WebSockets (Socket.io) for real-time live score updates, Sequelize ORM for MySQL db interactions, and JWT tokens for secure authentication."
    ],
    "metrics": [
      {
        "value": "Live",
        "label": "Scoreboards"
      },
      {
        "value": "Web + mobile",
        "label": "Platforms"
      },
      {
        "value": "2021–2024",
        "label": "Timeline"
      }
    ],
    "features": [
      "Tournament Creation and Management",
      "Team and Player Management",
      "Match Scheduling & Live Score Updates",
      "Match Results and Statistics",
      "User Authentication and Roles & Notification System",
      "Responsive UI and User Profiles"
    ],
    "technologies": [
      "React",
      "React Native",
      "Node.js",
      "MySQL",
      "Next.js",
      "WebSockets",
      "JWT",
      "Sequelize",
      "Burp Suite"
    ]
  },
  "advance-health-academy": {
    "overview": [
      "Advance Health Academy is a comprehensive medical application designed to empower users with personalized insights into their health through automated blood test analysis.",
      "The platform parses test reports to highlight potential organ abnormalities, helping patients proactively coordinate care with their healthcare providers."
    ],
    "technicalOverview": [
      "Uses Python-based AWS Lambda functions and image processing algorithms to parse scanned blood test reports into structured data.",
      "Implements unit standardization on the backend to reconcile variations in clinical metrics across different countries.",
      "Integrates Amazon SES for secure clinical profile email delivery, Stripe for payment handling, and Dynamo DB for health records."
    ],
    "metrics": [
      {
        "value": "Auto",
        "label": "Lab parsing"
      },
      {
        "value": "Secure",
        "label": "Report sharing"
      },
      {
        "value": "Stripe",
        "label": "Online payments"
      }
    ],
    "features": [
      "Blood Test Profiling",
      "Comprehensive Blood Test Reports",
      "Organ-Specific Insights",
      "Image Processing Algorithms",
      "Lambda Functions for Data Processing",
      "Data Standardization Across Countries",
      "Secure Profile Sharing via Amazon SES",
      "Stripe Payment Integrations"
    ],
    "technologies": [
      "React",
      "React Native",
      "Node.js",
      "AWS Lambda",
      "Amazon SES",
      "DynamoDB",
      "Stripe",
      "Material UI",
      "Firebase",
      "AWS EC2",
      "Amazon S3"
    ]
  },
  "move-mint": {
    "overview": [
      "MoveMint is a fitness engagement platform designed to encourage healthier lifestyles through gamification and reward-based motivation.",
      "Users can track daily steps, earn reward points, join community and corporate fitness challenges, compete on leaderboards, and redeem rewards from partnered merchants."
    ],
    "technicalOverview": [
      "Developed as a cross-platform mobile application using React Native, Redux-thunk, and TypeScript to deliver a seamless user experience across iOS and Android devices.",
      "The platform integrates with Google Fit and Apple Health to securely synchronize fitness activity data, enabling accurate step tracking, challenge participation, and reward calculations in real time."
    ],
    "metrics": [
      {
        "value": "iOS + Android",
        "label": "Platforms"
      },
      {
        "value": "Health sync",
        "label": "Health sync"
      },
      {
        "value": "Rewards",
        "label": "Challenges"
      }
    ],
    "features": [
      "Google Fit integration",
      "Apple Health integration",
      "Daily step tracking",
      "Reward points and coin system",
      "Fitness challenge participation",
      "Corporate wellness challenges",
      "Leaderboards and rankings",
      "Subscription management",
      "Reward redemption workflows",
      "Merchant partnership rewards",
      "Cross-platform mobile experience",
      "State management using Redux-thunk"
    ],
    "technologies": [
      "React Native",
      "TypeScript",
      "Redux",
      "react-navigation"
    ]
  },
  "property-listing": {
    "overview": [
      "Property Listing enables users to discover real estate opportunities across multiple cities while analyzing property values, rental income potential, and investment performance.",
      "The platform supports detailed analysis of single-family and multi-family properties, helping users compare rental yields, occupancy potential, and investment returns through advanced filtering and reporting tools."
    ],
    "technicalOverview": [
      "Built using React JS and Core UI to deliver an interactive and responsive user experience for property discovery and investment analysis.",
      "The platform utilizes a Node.js backend with Sequelize ORM for efficient data management and integrates advanced visualization tools to present market trends, pricing insights, and rental performance metrics.",
      "Interactive dashboards and analytics reports help investors evaluate opportunities and monitor property portfolios with actionable real-time insights."
    ],
    "metrics": [
      {
        "value": "3",
        "label": "User types"
      },
      {
        "value": "Rental",
        "label": "ROI analysis"
      },
      {
        "value": "Trends",
        "label": "Market analytics"
      }
    ],
    "features": [
      "Property listing and search portal",
      "Property details and pricing insights",
      "Rental yield estimation",
      "Investment return calculations",
      "Multi-family property analysis",
      "Real estate market analytics",
      "Interactive maps and visualizations",
      "Property portfolio tracking",
      "Opportunity comparison tools",
      "Advanced property filtering"
    ],
    "technologies": [
      "React",
      "Node.js",
      "Express",
      "Sequelize",
      "Core UI",
      "Ant Design (AntD)",
      "Bizcharts",
      "Redux"
    ]
  },
  "metric-voice": {
    "overview": [
      "MetricVoice empowers organizations to collect, analyze, and act on customer feedback through structured survey engagements and framework-based data analysis.",
      "The platform transforms responses into meaningful visual insights, helping businesses improve customer satisfaction, employee engagement, and strategic decision-making.",
      "Role-based access controls ensure secure collaboration between administrators, members, and guests across the organization."
    ],
    "technicalOverview": [
      "Built using React.js and Material UI on the frontend, with Node.js and NestJS powering scalable backend services.",
      "An API Gateway architecture centralizes service communication while Elastic Search delivers high-performance querying across large volumes of survey and engagement data.",
      "Interactive reporting and visualization capabilities are powered by ECharts, providing real-time analytics and trend analysis."
    ],
    "metrics": [
      {
        "value": "Surveys",
        "label": "Feedback flow"
      },
      {
        "value": "Dashboards",
        "label": "Customer insights"
      },
      {
        "value": "Reports",
        "label": "Live reports"
      }
    ],
    "features": [
      "Survey engagement management",
      "Framework-based data collection structures",
      "Dynamic questionnaire builder",
      "Web and mobile collector interfaces",
      "Elastic Search-powered query optimization",
      "Interactive reports and analytics dashboards",
      "Real-time charts and visualizations",
      "Admin, Member, and Guest role management",
      "Customer experience measurement",
      "Feedback aggregation and analysis",
      "Enterprise reporting tools",
      "Secure access control and permissions"
    ],
    "technologies": [
      "React",
      "Node.js",
      "NestJS",
      "Material UI",
      "API Gateway",
      "React ECharts",
      "Elasticsearch",
      "Role-Based Access Control (RBAC)",
      "REST APIs",
      "JavaScript / TypeScript"
    ]
  },
  "gamora": {
    "overview": [
      "Gamora connects cryptocurrency assets with casual gaming to provide a rewarding user experience.",
      "Integrates MetaMask, tracks match metrics, and generates notifications for updates and token claim timelines."
    ],
    "technicalOverview": [
      "Built with a Next.js and Redux frontend and a Node.js backend managing account and match details.",
      "Integrates MetaMask SDK extensions for secure transaction signatures, Yup for validations, and Chart.js for progress records."
    ],
    "metrics": [
      {
        "value": "Wallet",
        "label": "Wallet login"
      },
      {
        "value": "Tokens",
        "label": "Fast payouts"
      },
      {
        "value": "2022–2023",
        "label": "Timeline"
      }
    ],
    "features": [
      "MetaMask Web3 wallet integration",
      "Game APIs database",
      "In-game token deposits and withdrawals",
      "Progress charting using Chart.js",
      "User profile photo uploads",
      "Email updates and notices"
    ],
    "technologies": [
      "Next.js",
      "Redux",
      "Chart.js",
      "MetaMask SDK",
      "Node.js",
      "Web3 Integration"
    ]
  },
  "bloomify": {
    "overview": [
      "Bloomify allows customers to browse a wide range of indoor plants, outdoor plants, gardening products, and seasonal collections through an intuitive e-commerce experience.",
      "The platform provides real-time order tracking, promotional campaigns, personalized product discovery, and a comprehensive administration portal for inventory management, pricing updates, and catalog maintenance."
    ],
    "technicalOverview": [
      "Built using React.js and Next.js to deliver a fast, SEO-optimized shopping experience with server-side rendering and improved search engine visibility.",
      "The platform leverages Node.js and MySQL to manage products, orders, inventory, customer accounts, and delivery workflows efficiently.",
      "Additional optimizations include prerendering strategies for organic search performance, automated catalog synchronization, and security validation using industry-standard scanning tools."
    ],
    "metrics": [
      {
        "value": "Online",
        "label": "Plant ordering"
      },
      {
        "value": "Live",
        "label": "Order tracking"
      },
      {
        "value": "Inventory",
        "label": "Stock & pricing"
      }
    ],
    "features": [
      "Online plant marketplace",
      "Plant catalog and advanced filtering",
      "Real-time order and shipment tracking",
      "SEO-optimized product pages",
      "Discounts and promotional campaigns",
      "Seasonal collections management",
      "Customer account management",
      "Inventory and stock management",
      "Admin pricing controls",
      "Responsive shopping experience"
    ],
    "technologies": [
      "React",
      "Next.js",
      "Node.js",
      "MySQL",
      "Prerender.io",
      "REST APIs",
      "Burp Suite"
    ]
  },
  "city-pulse": {
    "overview": [
      "CityPulse was developed to modernize urban operations by providing a unified platform for managing facility services, workforce activities, and administrative processes.",
      "The platform enables employees and operational teams to submit service requests, coordinate transportation, manage purchase records, track payroll information, and monitor facility-related activities through an intuitive interface.",
      "By centralizing operational workflows, CityPulse improves response times, increases transparency, and enhances collaboration across departments and city service teams."
    ],
    "technicalOverview": [
      "The platform was built using React JS and Kendo UI to deliver responsive dashboards, dynamic forms, advanced data grids, and efficient administrative workflows.",
      "A Java-based backend powers business operations and integrates with a MySQL database to securely manage requests, employee records, facility data, and operational transactions.",
      "REST APIs facilitate seamless communication between frontend and backend systems while supporting real-time updates and scalable service management processes."
    ],
    "metrics": [
      {
        "value": "Requests",
        "label": "Service tracking"
      },
      {
        "value": "Facilities",
        "label": "Maintenance"
      },
      {
        "value": "Payroll",
        "label": "& procurement"
      }
    ],
    "features": [
      "Facility service request management",
      "Maintenance request submission and tracking",
      "Carpool scheduling and ride coordination",
      "Employee payroll and timesheet management",
      "Procurement and purchase request logging",
      "Administrative dashboard and reporting",
      "Role-based user access management",
      "Dynamic forms and workflow automation",
      "Request assignment and status tracking",
      "Operational analytics and reporting",
      "Mobile-friendly user experience",
      "Department-wide collaboration tools",
      "Centralized workforce management",
      "Secure data management and auditing"
    ],
    "technologies": [
      "React",
      "Java",
      "Kendo UI",
      "MySQL",
      "REST APIs"
    ]
  },
  "family-vest": {
    "overview": [
      "FamilyVest provides a centralized platform for managing family wealth, allowing Heads of Household, Family Members, and Financial Advisors to securely access and manage financial portfolios.",
      "The platform enables household heads to monitor aggregated family assets, switch between member portfolios, review investment performance, and gain real-time visibility into overall financial health."
    ],
    "technicalOverview": [
      "Built with React.js for interactive dashboards and portfolio visualization, delivering a responsive user experience across devices.",
      "The backend leverages ASP.NET and SQL Server to securely manage financial transactions, portfolio data, user permissions, and advisor workflows.",
      "Role-based access control, credential encryption, and third-party financial integrations ensure secure management of investment data and real-time portfolio analytics."
    ],
    "metrics": [
      {
        "value": "3",
        "label": "User roles"
      },
      {
        "value": "Portfolio",
        "label": "Live analytics"
      },
      {
        "value": "Goals",
        "label": "Wealth planning"
      }
    ],
    "features": [
      "Family portfolio management",
      "Household asset aggregation",
      "Personal wealth tracking dashboards",
      "Investment performance analytics",
      "Financial advisor management portal",
      "Role-based access control",
      "Portfolio and transaction monitoring",
      "Asset allocation visualization",
      "Financial goal tracking",
      "Task and activity management",
      "Secure credential management",
      "Real-time financial reporting"
    ],
    "technologies": [
      "React",
      ".NET",
      "ASP.NET",
      "SQL Server",
      "MySQL",
      "Role-Based Access Control (RBAC)"
    ]
  },
  "rent-bridge": {
    "overview": [
      "RentBridge simplifies the emergency rental assistance process by providing a centralized platform for applicants, landlords, and program administrators.",
      "The system manages the complete assistance lifecycle, including application submissions, document verification, lease validation, landlord collaboration, payment approvals, and fund distribution.",
      "By consolidating multiple user portals into a unified platform, RentBridge improves transparency, reduces processing time, and enhances communication between all stakeholders."
    ],
    "technicalOverview": [
      "The platform was developed using React JS for a responsive user experience and Node.js with MySQL for secure and scalable backend operations.",
      "Document management workflows support lease verification, applicant eligibility validation, landlord documentation review, and case tracking.",
      "Integrated payment processing and administrative workflows ensure efficient assistance distribution while maintaining compliance and auditability."
    ],
    "metrics": [
      {
        "value": "3",
        "label": "Portals"
      },
      {
        "value": "Documents",
        "label": "Verification"
      },
      {
        "value": "Payments",
        "label": "Built in"
      }
    ],
    "features": [
      "Applicant registration and assistance application workflows",
      "Landlord portal and rental ledger management",
      "Document upload and verification system",
      "Lease agreement validation and review",
      "Case management and application tracking",
      "Administrative approval workflows",
      "Payment request and disbursement management",
      "Role-based portal access and authentication",
      "Status notifications and communication tools",
      "Secure document storage and management",
      "Audit logs and compliance reporting",
      "Multi-portal architecture for different user roles",
      "Application eligibility verification",
      "Centralized assistance program administration"
    ],
    "technologies": [
      "React",
      "Node.js",
      "MySQL",
      "REST APIs",
      "Payment Gateway"
    ]
  },
  "vestora": {
    "overview": [
      "Vestora combines modern portfolio management with seamless charitable giving capabilities.",
      "Investors, advisors, and heads of households can monitor stock performance, manage risk profiles, and maximize tax-efficient donations.",
      "The platform streamlines stock-based philanthropy while providing comprehensive asset tracking and reporting tools."
    ],
    "technicalOverview": [
      "Built using React and TypeScript with GraphQL powering communication across frontend and backend services.",
      "Apollo API Gateway orchestrates requests across multiple microservices, ensuring scalability, performance, and efficient data aggregation.",
      "The microservice architecture enables independent deployment, simplified maintenance, and optimized portfolio and donation workflows."
    ],
    "metrics": [
      {
        "value": "Portfolio",
        "label": "Tracking"
      },
      {
        "value": "Stock",
        "label": "Donations"
      },
      {
        "value": "Auto",
        "label": "Tax receipts"
      }
    ],
    "features": [
      "Stock portfolio tracking and valuation",
      "Investment performance analytics",
      "Risk profile assessment tools",
      "Direct stock donation workflows",
      "Automated tax receipt generation",
      "GraphQL API gateway integration",
      "Microservice-based architecture",
      "Portfolio reporting dashboards",
      "Advisor and household account management",
      "Tax-efficient charitable giving",
      "Asset monitoring and tracking",
      "Secure financial data management"
    ],
    "technologies": [
      "React",
      "TypeScript",
      "Node.js",
      "GraphQL",
      "Apollo API Gateway",
      "Microservice Architecture",
      "REST APIs",
      "Portfolio Analytics",
      "Tax Automation",
      "Financial Reporting"
    ]
  },
  "banking-platform": {
    "overview": [
      "We designed the architecture, built the integration layer, and delivered the operations console that finance and support teams use every day.",
      "Operators now see live transaction volume, completed, pending, and failed states, and the health of every partner bank in one dashboard, with individual transfers a click away.",
      "Partner connectors follow one standard structure, so onboarding a new bank takes simple configuration instead of custom rework, and every action is recorded in the audit log."
    ],
    "technicalOverview": [
      "Transactions flowed through partner bank connections with different file formats, cut-off times, and error codes. Teams had no single view of what succeeded, stayed pending, or failed, and issues often surfaced only after customers noticed.",
      "Designed a modular banking integration platform using Adapter Pattern, Factory Pattern, and configuration-driven multi-tenant architecture. Built a unified transaction engine capable of routing requests through provider-specific adapters while maintaining a consistent API and transaction lifecycle."
    ],
    "metrics": [
      {
        "value": "Multi-Bank",
        "label": "Provider Support"
      },
      {
        "value": "Unified",
        "label": "Transaction API"
      },
      {
        "value": "Config-Driven",
        "label": "Tenant Routing"
      }
    ],
    "features": [
      "Unified Transaction API",
      "Adapter Architecture",
      "Multi-Tenant Configuration",
      "Transaction Reliability",
      "Core Transaction Engine",
      "Adapter Factory",
      "Bank Adapters",
      "Configuration Layer"
    ],
    "technologies": [
      "NestJS",
      "Transaction Engine",
      "Factory Pattern",
      "Adapter Pattern",
      "Multi-Tenant"
    ]
  },
  "sceneplus": {
    "overview": [
      "We designed and built it on Salesforce Experience Cloud, connected directly to the program's live member and points records.",
      "Partners track members, points issued and redeemed, sign-up trends, and top redemption categories in one live dashboard.",
      "Campaign reach, engagement, and return on investment sit side by side so partners can compare offers and adjust them in real time."
    ],
    "technicalOverview": [
      "Partners previously waited on periodic static reports to see how customers earned and redeemed points, making it hard to adjust offers while a promotion was still running.",
      "Designed and implemented a partner-facing Experience Cloud platform powered by Data Cloud, MuleSoft APIs, Einstein Analytics, Apex, Flows, and Lightning Web Components. The portal delivers real-time KPI dashboards, self-service data exports, audience segment requests, secure file exchange, and strict partner-level data isolation."
    ],
    "metrics": [
      {
        "value": "4+",
        "label": "Partner Orgs"
      },
      {
        "value": "6",
        "label": "Data Exports"
      },
      {
        "value": "24/7",
        "label": "Portal Access"
      }
    ],
    "features": [
      "Partner Dashboard",
      "Data Export Hub",
      "Audience Management",
      "Einstein Analytics",
      "Experience Layer",
      "CRM & Data Platform",
      "Analytics & AI",
      "Integration Layer"
    ],
    "technologies": [
      "Experience Cloud",
      "Sales Cloud",
      "Data Cloud",
      "CRM Analytics",
      "Einstein AI",
      "MuleSoft",
      "REST APIs"
    ]
  },
  "john-hancock": {
    "overview": [
      "Built with custom Lightning Web Components, Apex services, NetSuite billing links, and Box document storage, it connects policy and claims data smoothly.",
      "Customers gained round-the-clock self-service access across policies, investments, Vitality milestones, and live claim updates.",
      "Centralized Box document folders eliminated manual email attachments, while NetSuite APIs surfaced live payment records instantly."
    ],
    "technicalOverview": [
      "Policyholders previously had to call support or wait on manual emails just to get billing statements, verify payments, or check where a claim stood.",
      "Built a Salesforce Experience Cloud portal using Lightning Web Components (LWC), Apex services, and REST integrations with NetSuite, Box, and external authentication APIs. Implemented self-service policy dashboards, premium tracking, investment portfolio visibility, document management, and case management workflows."
    ],
    "metrics": [
      {
        "value": "100%",
        "label": "Portal Access"
      },
      {
        "value": "24/7",
        "label": "Portal Uptime"
      },
      {
        "value": "0",
        "label": "Manual Emails"
      }
    ],
    "features": [
      "Experience Cloud Portal",
      "Insurance Policy Management",
      "Financial Integrations",
      "Document Management",
      "Customer Portal",
      "Lightning Components",
      "Integration Layer",
      "External Systems"
    ],
    "technologies": [
      "Salesforce Experience Cloud",
      "Lightning Web Components",
      "Apex & REST APIs",
      "NetSuite / Box / Auth API"
    ]
  },
  "us-311": {
    "overview": [
      "Connecting React Native and Lightning Out directly to Salesforce Service Cloud gives city managers live tracking without expensive extra middleware.",
      "Automated Salesforce Flow routing assigns field crews in under 60 seconds with zero third-party middleware, cutting average resolution time by 40% from 5.2 days to 3.1 days.",
      "Live service-target dashboards give supervisors clear visibility across roads, lighting, and sanitation crews."
    ],
    "technicalOverview": [
      "City teams previously sorted requests by hand, maintained costly middleware tools, and averaged over five days to resolve everyday resident tickets.",
      "Designed a hybrid Salesforce architecture leveraging Lightning Out, Service Cloud, React Native, Salesforce Flows, and geospatial routing logic. Enabled direct citizen issue reporting with GPS coordinates, image capture, automated case classification, and intelligent vendor or emergency responder assignment."
    ],
    "metrics": [
      {
        "value": "<60 Sec",
        "label": "Auto Dispatch"
      },
      {
        "value": "40%",
        "label": "Faster Resolution"
      },
      {
        "value": "0",
        "label": "Middleware Load"
      }
    ],
    "features": [
      "Citizen Service Portal",
      "Lightning Out Integration",
      "Geospatial Routing",
      "Municipal Operations",
      "Citizen Application",
      "Lightning Out Layer",
      "Service Cloud Core",
      "Routing Engine"
    ],
    "technologies": [
      "React Native",
      "Lightning Out",
      "Salesforce Service Cloud",
      "Salesforce Flow"
    ]
  },
  "utimaco-bnp": {
    "overview": [
      "Available on desktop and Salesforce Mobile Publisher, sales reps build accurate quotes and close orders independently without waiting on back-office teams.",
      "Sales teams handle 100% self-service quoting with live currency pricing, automated approval routing, and instant order-to-invoice sync into SAP."
    ],
    "technicalOverview": [
      "Account executives previously relied on finance analysts and spreadsheets to calculate multi-currency bundles, check margin rules, and chase approvals across email.",
      "Designed a Salesforce CPQ solution integrated with Experience Cloud, Mobile Publisher, SAP, DocuSign, Esperatos, and Currency APIs. Built custom Lightning Web Components, automated order-to-fulfillment workflows, subscription lifecycle management, multi-currency pricing, and mobile-first self-service sales capabilities."
    ],
    "metrics": [
      {
        "value": "100%",
        "label": "Quick Quoting"
      },
      {
        "value": "Real-Time",
        "label": "Global Pricing"
      },
      {
        "value": "Automated",
        "label": "Order-to-Invoice"
      }
    ],
    "features": [
      "Salesforce CPQ",
      "Experience Cloud Portal",
      "Mobile Publisher",
      "Order Automation",
      "Experience Layer",
      "CPQ Core",
      "Order & Fulfillment",
      "Enterprise Integrations"
    ],
    "technologies": [
      "Experience Cloud",
      "Mobile Publisher",
      "Salesforce CPQ",
      "Salesforce Flow",
      "Order Management",
      "SAP ERP",
      "DocuSign",
      "Payments API"
    ]
  },
  "salesforce-journey": {
    "overview": [
      "The reference setup connects web and mobile apps through managed API gateways, syncing Apex and MuleSoft with RabbitMQ queues, PostgreSQL databases, Okta single sign-on, and Datadog monitoring.",
      "Delivers proven cloud patterns used across 7 enterprise programs, uniting Salesforce CPQ, Consumer Goods Cloud, Service Cloud, and SAP systems under clear uptime standards."
    ],
    "technicalOverview": [
      "Growing Salesforce from department workflows into a company-wide platform requires clean data ownership, reliable background queues, and consistent security checks.",
      "Each career chapter intentionally expanded capabilities—starting with platform development, progressing into leadership, specializing in CPQ and subscription management, and ultimately architecting enterprise-scale Salesforce ecosystems integrating ERP, third-party platforms, and cloud applications."
    ],
    "metrics": [
      {
        "value": "13+",
        "label": "Years Experience"
      },
      {
        "value": "7",
        "label": "Organizations"
      },
      {
        "value": "3",
        "label": "Career Stages"
      }
    ],
    "features": [
      "Developer Foundation",
      "Leadership Growth",
      "CPQ Expertise",
      "Enterprise Architecture",
      "Platform Development",
      "Leadership & Delivery",
      "CPQ Specialization"
    ],
    "technologies": [
      "Platform Engineering",
      "Technical Leadership",
      "Salesforce CPQ",
      "Enterprise Architecture"
    ]
  }
};
