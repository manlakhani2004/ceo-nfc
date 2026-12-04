// All products published on https://qtech-drab.vercel.app/products (33 products).
// Generated from the official website's product data — do not invent entries here.
// Long-form details (overview, features, technologies, results) live in productDetails.js,
// which is only loaded when a product page is opened.
// Images: src/assets/products/thumb/<id>.webp (grid) and src/assets/products/hero/<id>.webp (detail page).

const thumbs = import.meta.glob('../assets/products/thumb/*.webp', { eager: true, import: 'default' });
const heroes = import.meta.glob('../assets/products/hero/*.webp', { eager: true, import: 'default' });
const img = (map, dir, id) => map[`../assets/products/${dir}/${id}.webp`];

export const sectors = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI Products' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'finance', label: 'Finance' },
  { id: 'workforce', label: 'Workforce & Enterprise' },
  { id: 'commerce', label: 'Retail & Commerce' },
  { id: 'community', label: 'Community & Entertainment' },
  { id: 'housing', label: 'Real Estate & Housing' },
];

export const sectorLabel = (id) => sectors.find((s) => s.id === id)?.label ?? id;

export const inSector = (product, sectorId) =>
  sectorId === 'all' || (sectorId === 'ai' ? product.isAI : product.sector === sectorId);

const data = [
  {
    "id": "chatseo",
    "name": "ChatSEO",
    "subtitle": "AI Search Visibility & Brand Citation Analytics Platform",
    "category": "Generative Engine Optimization (GEO)",
    "sector": "commerce",
    "isAI": true,
    "year": null,
    "summary": "ChatSEO shows how leading AI assistants—ChatGPT, Google Gemini, Perplexity, and Claude—talk about a brand. Marketing teams track mention share, ranking prominence, and sentiment across customer questions from one dashboard.",
    "url": "https://qtech-drab.vercel.app/products/ecommerce/chatseo"
  },
  {
    "id": "video-analyzer",
    "name": "Video Analyzer",
    "subtitle": "Real-Time Video Analytics & Multi-Camera Visitor Tracking",
    "category": "Spatial Intelligence",
    "sector": "commerce",
    "isAI": true,
    "year": null,
    "summary": "Video Analyzer turns live security feeds into useful operational metrics. Using object detection and person tracking across cameras, it measures visitor counts, wait times, crowd density, and traffic paths automatically.",
    "url": "https://qtech-drab.vercel.app/products/ecommerce/video-analyzer"
  },
  {
    "id": "migraflow",
    "name": "MigraFlow",
    "subtitle": "Visual AI-Assisted Database Migration Platform",
    "category": "AI Data Migration Platform",
    "sector": "workforce",
    "isAI": true,
    "year": null,
    "summary": "MigraFlow lets engineering teams design and run database migrations visually. Lightweight agents connect to source databases while teams map tables into targets using an AI-assisted planner.",
    "url": "https://qtech-drab.vercel.app/products/workforce/migraflow"
  },
  {
    "id": "qbot",
    "name": "QBot",
    "subtitle": "Automated Interview Analysis & Candidate Scoring Platform",
    "category": "AI-Powered Interview Analysis",
    "sector": "workforce",
    "isAI": true,
    "year": null,
    "summary": "QBot turns recorded job interviews into structured, shareable hiring reports. Recruiters upload a video along with the candidate's stated experience and an optional job description, and the system transcribes calls, scores each answer against the right level, highlights strengths and risks, and builds a downloadable PDF.",
    "url": "https://qtech-drab.vercel.app/products/workforce/qbot"
  },
  {
    "id": "fitmind-ai",
    "name": "FitMind AI",
    "subtitle": "Mobile & Web Platform for Personalized AI Fitness Coaching",
    "category": "Autonomous Fitness Intelligence",
    "sector": "healthcare",
    "isAI": true,
    "year": null,
    "summary": "FitMind AI is a personal fitness coach that adapts every workout and meal plan to the person using it. Training, nutrition, recovery, and progress live in one place, on the web and on the phone.",
    "url": "https://qtech-drab.vercel.app/products/healthcare/fitmind-ai"
  },
  {
    "id": "hirematch",
    "name": "HireMatch",
    "subtitle": "AI Recruitment Platform for Bulk Resume Screening & Email Sync",
    "category": "Multi-Tenant AI Recruitment",
    "sector": "workforce",
    "isAI": true,
    "year": null,
    "summary": "HireMatch helps HR and recruiting teams work together in shared workspaces, import resumes in bulk or sync recruitment inboxes automatically, and rank hundreds of candidates in minutes.",
    "url": "https://qtech-drab.vercel.app/products/workforce/hirematch"
  },
  {
    "id": "enterprise-gpt",
    "name": "Enterprise GPT",
    "subtitle": "Role-Authorized Company Knowledge Hub with Department AI Agents",
    "category": "Enterprise AI",
    "sector": "workforce",
    "isAI": true,
    "year": null,
    "summary": "Enterprise GPT gives every employee an AI assistant grounded in the company's own documents, showing only the information their role is allowed to see.",
    "url": "https://qtech-drab.vercel.app/products/workforce/enterprise-gpt"
  },
  {
    "id": "voicerix",
    "name": "VoiceRix",
    "subtitle": "Natural AI Voice Agents for Inbound & Outbound Business Calls",
    "category": "AI Voice Platform",
    "sector": "workforce",
    "isAI": true,
    "year": null,
    "summary": "VoiceRix runs AI voice agents that handle inbound and outbound phone calls—renewals, support questions, and follow-ups—with natural back-and-forth conversation.",
    "url": "https://qtech-drab.vercel.app/products/workforce/voicerix"
  },
  {
    "id": "papervisor",
    "name": "Papervisor",
    "subtitle": "AI Exam Builder & Curriculum-Grounded Assessment Platform",
    "category": "EdTech & Generative AI",
    "sector": "community",
    "isAI": true,
    "year": null,
    "summary": "Papervisor changes how teachers and schools prepare exams. Educators upload textbook chapters and syllabus guides, pick their point structure and difficulty mix, and let AI draft complete tests with answer keys, grading guides, and custom school headers in minutes.",
    "url": "https://qtech-drab.vercel.app/products/community/papervisor"
  },
  {
    "id": "meeting-bot",
    "name": "Meeting Bot",
    "subtitle": "Automated Meeting Notes, Decisions & Action Items Across Calls",
    "category": "Enterprise Workspace Intelligence",
    "sector": "workforce",
    "isAI": true,
    "year": null,
    "summary": "Meeting Bot joins calls on Google Meet, Zoom, and Microsoft Teams, records and transcribes discussions, and turns conversations into clear notes and action items.",
    "url": "https://qtech-drab.vercel.app/products/workforce/meeting-bot"
  },
  {
    "id": "virtual-buddy",
    "name": "Virtual Buddy",
    "subtitle": "Voice AI Companion with Long-Term Memory & 3D Avatar",
    "category": "Multimodal AI Companion",
    "sector": "community",
    "isAI": true,
    "year": null,
    "summary": "Virtual Buddy turns plain text chat into a natural, responsive voice companion. Built with Next.js and structured AI workflows, it combines live spoken dialogue, mood awareness, and a Three.js 3D avatar with smooth lip-sync animation.",
    "url": "https://qtech-drab.vercel.app/products/community/virtual-buddy"
  },
  {
    "id": "budget-bee",
    "name": "BudgetBee",
    "subtitle": "Expense Management Application",
    "category": "Personal Finance & Budget Management Platform",
    "sector": "finance",
    "isAI": false,
    "year": "2022",
    "summary": "A smart personal finance platform that helps users track daily expenses, manage receipts, create monthly budgets, and gain actionable insights into spending habits through interactive dashboards and visual reports.",
    "url": "https://qtech-drab.vercel.app/products/finance/budget-bee"
  },
  {
    "id": "thymos",
    "name": "Thymos",
    "subtitle": "Healthcare Management Platform",
    "category": "Healthcare Management Platform",
    "sector": "healthcare",
    "isAI": false,
    "year": "2023",
    "summary": "A healthcare management platform for providers and patients, covering appointments, patient records, prescriptions, reports, schedules, secure messaging, real-time notifications and connections to existing electronic health records.",
    "url": "https://qtech-drab.vercel.app/products/healthcare/thymos"
  },
  {
    "id": "faith-connect",
    "name": "FaithConnect",
    "subtitle": "Community & Social Networking Platform",
    "category": "Community & Social Networking Platform",
    "sector": "community",
    "isAI": false,
    "year": "2023",
    "summary": "A faith-based community engagement platform that connects church members through events, social groups, real-time communication, community feeds, business directories, and personalized notifications.",
    "url": "https://qtech-drab.vercel.app/products/community/faith-connect"
  },
  {
    "id": "cartiva",
    "name": "Cartiva",
    "subtitle": "E-commerce & Rewards Platform",
    "category": "E-commerce & Rewards Platform",
    "sector": "commerce",
    "isAI": false,
    "year": "2024",
    "summary": "An online store and rewards platform with product management, reward points, easy returns and refunds, content management and built-in marketing and analytics tools.",
    "url": "https://qtech-drab.vercel.app/products/ecommerce/cartiva"
  },
  {
    "id": "restro-staff",
    "name": "RestroStaff",
    "subtitle": "Restaurant Workforce Management Platform",
    "category": "Restaurant Workforce Management Platform",
    "sector": "workforce",
    "isAI": false,
    "year": "2024",
    "summary": "A restaurant workforce management platform for staff onboarding, employee assignments, training programs, quizzes, scheduling, announcements, tasks and operational compliance.",
    "url": "https://qtech-drab.vercel.app/products/workforce/restro-staff"
  },
  {
    "id": "hooplive-stats",
    "name": "Hooplive Stats",
    "subtitle": "Basketball Tournament Management Platform",
    "category": "Basketball Tournament Management Platform",
    "sector": "community",
    "isAI": false,
    "year": "2024",
    "summary": "A basketball tournament platform that replaces paper score sheets with live scoreboards, scheduling tools and player profiles.",
    "url": "https://qtech-drab.vercel.app/products/community/hooplive-stats"
  },
  {
    "id": "advance-health-academy",
    "name": "Advance Health Academy",
    "subtitle": "Blood Test Insights & Health Report Portal",
    "category": "Blood Test Insights & Patient Portal",
    "sector": "healthcare",
    "isAI": false,
    "year": "2024",
    "summary": "Reads blood test reports, highlights the key health markers and creates easy-to-understand health reports that can be shared securely.",
    "url": "https://qtech-drab.vercel.app/products/healthcare/advance-health-academy"
  },
  {
    "id": "move-mint",
    "name": "MoveMint",
    "subtitle": "Fitness Rewards App",
    "category": "Fitness Rewards App",
    "sector": "healthcare",
    "isAI": false,
    "year": "2022",
    "summary": "A fitness rewards mobile application that integrates with Google Fit and Apple Health to convert daily physical activity into reward points, enabling users to participate in challenges, earn incentives, and unlock exclusive benefits.",
    "url": "https://qtech-drab.vercel.app/products/healthcare/move-mint"
  },
  {
    "id": "property-listing",
    "name": "Property Listing",
    "subtitle": "Real Estate Rental Analysis & Property Management Portal",
    "category": "Real Estate Rental Analysis & Property Management Portal",
    "sector": "housing",
    "isAI": false,
    "year": "2021",
    "summary": "A real estate analytics and property management platform that helps investors, buyers and property managers evaluate rental opportunities, analyze market trends and make data-driven investment decisions.",
    "url": "https://qtech-drab.vercel.app/products/housing/property-listing"
  },
  {
    "id": "metric-voice",
    "name": "MetricVoice",
    "subtitle": "Customer Experience & Survey Engagement Platform",
    "category": "Customer Experience & Survey Engagement Platform",
    "sector": "community",
    "isAI": false,
    "year": "2023",
    "summary": "A customer experience and feedback intelligence platform that transforms survey responses into actionable insights through engagement-driven data collection, analytics dashboards, and enterprise reporting.",
    "url": "https://qtech-drab.vercel.app/products/community/metric-voice"
  },
  {
    "id": "gamora",
    "name": "Gamora",
    "subtitle": "Web3 Gaming & Token Rewards Platform",
    "category": "Web3 Gaming & Token Rewards Platform",
    "sector": "community",
    "isAI": false,
    "year": "2023",
    "summary": "A game where players use a crypto wallet to deposit, withdraw and track digital tokens.",
    "url": "https://qtech-drab.vercel.app/products/community/gamora"
  },
  {
    "id": "bloomify",
    "name": "Bloomify",
    "subtitle": "Online Plant Store & Delivery Tracking",
    "category": "Online Plant Store & Delivery Platform",
    "sector": "commerce",
    "isAI": false,
    "year": "2019",
    "summary": "An online plant store and delivery platform where customers discover, buy and track plants, while administrators manage inventory, pricing and the product catalog.",
    "url": "https://qtech-drab.vercel.app/products/ecommerce/bloomify"
  },
  {
    "id": "city-pulse",
    "name": "CityPulse",
    "subtitle": "Urban Facilities & Service Request Management Portal",
    "category": "Urban Facilities & Service Request Management Portal",
    "sector": "workforce",
    "isAI": false,
    "year": "2023",
    "summary": "A centralized urban operations and workforce management platform that streamlines service requests, facility maintenance, carpool coordination, procurement tracking, payroll management, and administrative workflows.",
    "url": "https://qtech-drab.vercel.app/products/workforce/city-pulse"
  },
  {
    "id": "family-vest",
    "name": "FamilyVest",
    "subtitle": "Family Wealth Management Platform",
    "category": "Family Wealth Management & Portfolio Analytics Platform",
    "sector": "finance",
    "isAI": false,
    "year": "2023",
    "summary": "A family wealth management platform where households, family members and financial advisors track investments, monitor assets, analyze portfolio performance and manage financial goals, each with their own access level.",
    "url": "https://qtech-drab.vercel.app/products/finance/family-vest"
  },
  {
    "id": "rent-bridge",
    "name": "RentBridge",
    "subtitle": "Emergency Rental Assistance Platform",
    "category": "Emergency Rental Assistance Platform",
    "sector": "housing",
    "isAI": false,
    "year": "2022",
    "summary": "A multi-portal rental assistance platform that streamlines emergency housing support by connecting applicants, landlords, and administrators through secure workflows, document verification, and payment processing.",
    "url": "https://qtech-drab.vercel.app/products/housing/rent-bridge"
  },
  {
    "id": "vestora",
    "name": "Vestora",
    "subtitle": "Stock Asset Management & Charitable Giving Platform",
    "category": "Stock Asset Management & Charitable Giving Platform",
    "sector": "finance",
    "isAI": false,
    "year": "2022",
    "summary": "A stock management and charitable giving platform that lets users track investment portfolios, generate tax receipts automatically and donate stock directly.",
    "url": "https://qtech-drab.vercel.app/products/finance/vestora"
  },
  {
    "id": "banking-platform",
    "name": "Banking Integration Platform",
    "subtitle": "Unified Global Payment & Multi-Bank Settlement Console",
    "category": "FinTech Integration Platform",
    "sector": "finance",
    "isAI": false,
    "year": null,
    "summary": "The platform connects an organization's payments, wire transfers, and account checks with a network of partner banks across three regions, settling them through a single system.",
    "url": "https://qtech-drab.vercel.app/products/finance/banking-platform"
  },
  {
    "id": "sceneplus",
    "name": "Scene+",
    "subtitle": "Salesforce Experience Cloud Loyalty & Merchant Network Portal",
    "category": "Loyalty & Retail Partnership Analytics",
    "sector": "commerce",
    "isAI": false,
    "year": null,
    "summary": "The Scene+ partner portal gives retail partners one shared place to track loyalty members, points activity, and campaign performance.",
    "url": "https://qtech-drab.vercel.app/products/ecommerce/sceneplus"
  },
  {
    "id": "john-hancock",
    "name": "John Hancock",
    "subtitle": "24/7 Insurance Policyholder & Claims Self-Service Portal",
    "category": "Insurance Customer Self-Service Platform",
    "sector": "finance",
    "isAI": false,
    "year": null,
    "summary": "The John Hancock Experience Cloud portal gives policyholders one secure place to review active life, home, and auto policies, check payment history, submit claims, track Vitality wellness rewards, and download documents anytime.",
    "url": "https://qtech-drab.vercel.app/products/finance/john-hancock"
  },
  {
    "id": "us-311",
    "name": "US 311 Services",
    "subtitle": "Salesforce Service Cloud 311 Citizen Request & Dispatch Portal",
    "category": "Public Sector Service Automation",
    "sector": "workforce",
    "isAI": false,
    "year": null,
    "summary": "The US 311 Citizen Service Portal modernizes city service requests—from potholes and broken streetlights to waste pickup. Residents submit GPS-tagged photos via web and mobile apps while Salesforce Flows route tickets automatically to the right local crew.",
    "url": "https://qtech-drab.vercel.app/products/workforce/us-311"
  },
  {
    "id": "utimaco-bnp",
    "name": "Utimaco & BNP Paribas",
    "subtitle": "Salesforce Quoting (CPQ) & Automated B2B Billing Portal",
    "category": "Financial Services CPQ Automation",
    "sector": "finance",
    "isAI": false,
    "year": null,
    "summary": "Built for enterprise financial and security sales teams, the Utimaco & BNP Paribas quoting portal streamlines complex multi-tier product bundles, live currency conversion, rule-based discount approvals, digital contract signing, and automated SAP billing.",
    "url": "https://qtech-drab.vercel.app/products/finance/utimaco-bnp"
  },
  {
    "id": "salesforce-journey",
    "name": "Code to Cloud",
    "subtitle": "Enterprise Multi-Cloud Salesforce & AWS Integration Platform",
    "category": "Salesforce Architecture Leadership",
    "sector": "workforce",
    "isAI": false,
    "year": null,
    "summary": "Code to Cloud brings together 13 years of enterprise Salesforce and AWS architecture across healthcare, public services, consumer goods, quoting, and SAP integration—linking clean user portals with dependable cloud backends.",
    "url": "https://qtech-drab.vercel.app/products/workforce/salesforce-journey"
  }
];

export const allProducts = data.map((p) => ({
  ...p,
  thumb: img(thumbs, 'thumb', p.id),
  hero: img(heroes, 'hero', p.id),
}));

export const getProduct = (id) => allProducts.find((p) => p.id === id);

// The 11 AI products shown on the "Our Products" page.
export const aiProducts = allProducts.filter((p) => p.isAI);

// Shown in the home-page carousel.
export const featuredIds = ['chatseo', 'video-analyzer', 'migraflow', 'qbot', 'fitmind-ai', 'enterprise-gpt'];
export const featuredProducts = featuredIds.map(getProduct);
