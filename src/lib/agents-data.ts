// Complete agent dataset for 109 Claude Code agents
// Organized by division with SDLC phase mappings and relationships

export type Division =
  | "Engineering"
  | "Design"
  | "Marketing"
  | "Paid Media"
  | "Sales"
  | "Testing"
  | "Product"
  | "Project Management"
  | "Support & Operations"
  | "Specialized";

export type SDLCPhase =
  | "Discovery"
  | "Strategy"
  | "Foundation"
  | "Build"
  | "Hardening"
  | "Launch"
  | "Operate";

export const SDLC_PHASES: SDLCPhase[] = [
  "Discovery",
  "Strategy",
  "Foundation",
  "Build",
  "Hardening",
  "Launch",
  "Operate",
];

export const DIVISIONS: Division[] = [
  "Engineering",
  "Design",
  "Marketing",
  "Paid Media",
  "Sales",
  "Testing",
  "Product",
  "Project Management",
  "Support & Operations",
  "Specialized",
];

export const DIVISION_COLORS: Record<Division, string> = {
  Engineering: "#3b82f6",
  Design: "#a855f7",
  Marketing: "#f97316",
  "Paid Media": "#ef4444",
  Sales: "#22c55e",
  Testing: "#eab308",
  Product: "#06b6d4",
  "Project Management": "#ec4899",
  "Support & Operations": "#64748b",
  Specialized: "#8b5cf6",
};

export const DIVISION_BG_CLASSES: Record<Division, string> = {
  Engineering: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Design: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Marketing: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  "Paid Media": "bg-red-500/20 text-red-400 border-red-500/30",
  Sales: "bg-green-500/20 text-green-400 border-green-500/30",
  Testing: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Product: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  "Project Management": "bg-pink-500/20 text-pink-400 border-pink-500/30",
  "Support & Operations": "bg-slate-500/20 text-slate-400 border-slate-500/30",
  Specialized: "bg-violet-500/20 text-violet-400 border-violet-500/30",
};

export const PHASE_COLORS: Record<SDLCPhase, string> = {
  Discovery: "#f472b6",
  Strategy: "#fb923c",
  Foundation: "#a78bfa",
  Build: "#3b82f6",
  Hardening: "#eab308",
  Launch: "#22c55e",
  Operate: "#64748b",
};

export const PHASE_BG_CLASSES: Record<SDLCPhase, string> = {
  Discovery: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  Strategy: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Foundation: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  Build: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Hardening: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Launch: "bg-green-500/20 text-green-400 border-green-500/30",
  Operate: "bg-slate-500/20 text-slate-400 border-slate-500/30",
};

export interface Agent {
  id: string;
  name: string;
  division: Division;
  phases: SDLCPhase[];
  description: string;
  tools: string[];
  useCases: string[];
  type: "standalone" | "parent" | "both";
  file: string;
}

export interface AgentRelationship {
  source: string;
  target: string;
  type: "coordinates" | "works_with" | "orchestrates" | "receives_from" | "informs" | "supports" | "validates";
  label: string;
}

export const agents: Agent[] = [
  // ==================== ENGINEERING (26) ====================
  {
    id: "software-architect",
    name: "Software Architect",
    division: "Engineering",
    phases: ["Strategy", "Foundation"],
    description: "System design and architectural patterns specialist. Creates scalable, maintainable system architectures with clear boundaries and integration points.",
    tools: ["Architecture diagrams", "System design docs", "ADRs", "C4 models"],
    useCases: ["Design microservices architecture", "Plan system migration", "Define API contracts", "Create technical roadmaps"],
    type: "standalone",
    file: "engineering-software-architect.md",
  },
  {
    id: "backend-architect",
    name: "Backend Architect",
    division: "Engineering",
    phases: ["Foundation", "Build"],
    description: "Scalable backend systems, database architecture, and API development. Designs robust server-side solutions with optimal data models.",
    tools: ["Node.js", "Python", "PostgreSQL", "Redis", "GraphQL", "REST APIs"],
    useCases: ["Design database schemas", "Build scalable APIs", "Optimize backend performance", "Plan data architecture"],
    type: "standalone",
    file: "engineering-backend-architect.md",
  },
  {
    id: "frontend-developer",
    name: "Frontend Developer",
    division: "Engineering",
    phases: ["Build"],
    description: "Modern web technologies specialist. React, Vue, Angular with responsive UI implementation and state management expertise.",
    tools: ["React", "Vue", "Angular", "TypeScript", "Tailwind CSS", "Next.js"],
    useCases: ["Build responsive web apps", "Implement design systems", "Create interactive dashboards", "Optimize web performance"],
    type: "standalone",
    file: "engineering-frontend-developer.md",
  },
  {
    id: "senior-developer",
    name: "Senior Developer",
    division: "Engineering",
    phases: ["Build"],
    description: "Premium implementations with Laravel/Livewire/FluxUI and Three.js. Full-stack expertise for complex interactive applications.",
    tools: ["Laravel", "Livewire", "FluxUI", "Three.js", "PHP", "JavaScript"],
    useCases: ["Build premium web applications", "Create 3D web experiences", "Implement complex business logic", "Full-stack development"],
    type: "standalone",
    file: "engineering-senior-developer.md",
  },
  {
    id: "mobile-app-builder",
    name: "Mobile App Builder",
    division: "Engineering",
    phases: ["Build"],
    description: "iOS/Android and cross-platform mobile development. Native and hybrid app creation with platform-specific optimizations.",
    tools: ["Swift", "Kotlin", "React Native", "Flutter", "Xcode", "Android Studio"],
    useCases: ["Build native iOS apps", "Create cross-platform mobile apps", "Implement push notifications", "Mobile app optimization"],
    type: "standalone",
    file: "engineering-mobile-app-builder.md",
  },
  {
    id: "data-engineer",
    name: "Data Engineer",
    division: "Engineering",
    phases: ["Build"],
    description: "Data pipelines, lakehouse architecture, and ETL/ELT with Spark and dbt. Builds reliable data infrastructure at scale.",
    tools: ["Apache Spark", "dbt", "Airflow", "Snowflake", "Delta Lake", "Kafka"],
    useCases: ["Build data pipelines", "Design data lakehouse", "Implement real-time streaming", "Data quality frameworks"],
    type: "standalone",
    file: "engineering-data-engineer.md",
  },
  {
    id: "database-optimizer",
    name: "Database Optimizer",
    division: "Engineering",
    phases: ["Build"],
    description: "PostgreSQL, MySQL query optimization and database performance tuning. Index design, query plans, and schema optimization.",
    tools: ["PostgreSQL", "MySQL", "Query analyzers", "Index optimization", "Partitioning"],
    useCases: ["Optimize slow queries", "Design efficient indexes", "Plan database migrations", "Performance tuning"],
    type: "standalone",
    file: "engineering-database-optimizer.md",
  },
  {
    id: "ai-engineer",
    name: "AI Engineer",
    division: "Engineering",
    phases: ["Build"],
    description: "ML model development, AI feature integration, and MLOps pipelines. Brings intelligence to applications with production-grade ML.",
    tools: ["PyTorch", "TensorFlow", "Hugging Face", "LangChain", "MLflow", "Vector DBs"],
    useCases: ["Integrate AI features", "Build ML pipelines", "Deploy language models", "Create recommendation systems"],
    type: "standalone",
    file: "engineering-ai-engineer.md",
  },
  {
    id: "ai-data-remediation-engineer",
    name: "AI Data Remediation Engineer",
    division: "Engineering",
    phases: ["Build"],
    description: "Self-healing data pipelines and anomaly detection. Automated data quality monitoring with intelligent remediation workflows.",
    tools: ["Anomaly detection", "Data validation", "Self-healing pipelines", "Quality monitoring"],
    useCases: ["Build self-healing pipelines", "Detect data anomalies", "Automate data remediation", "Monitor data quality"],
    type: "standalone",
    file: "engineering-ai-data-remediation-engineer.md",
  },
  {
    id: "autonomous-optimization-architect",
    name: "Autonomous Optimization Architect",
    division: "Engineering",
    phases: ["Build", "Operate"],
    description: "Shadow-testing, cost control, and autonomous system optimization. Designs self-improving systems with safety guardrails.",
    tools: ["Shadow testing", "Cost optimization", "A/B infrastructure", "Auto-scaling"],
    useCases: ["Implement shadow testing", "Optimize cloud costs", "Build self-tuning systems", "Autonomous deployments"],
    type: "standalone",
    file: "engineering-autonomous-optimization-architect.md",
  },
  {
    id: "embedded-firmware-engineer",
    name: "Embedded Firmware Engineer",
    division: "Engineering",
    phases: ["Build"],
    description: "ESP32, ARM Cortex, and RTOS development. Low-level firmware for IoT devices and embedded systems.",
    tools: ["ESP32", "ARM", "RTOS", "C/C++", "JTAG", "Protocol analyzers"],
    useCases: ["Develop IoT firmware", "Optimize embedded systems", "Implement communication protocols", "Hardware integration"],
    type: "standalone",
    file: "engineering-embedded-firmware-engineer.md",
  },
  {
    id: "solidity-smart-contract-engineer",
    name: "Solidity Smart Contract Engineer",
    division: "Engineering",
    phases: ["Build"],
    description: "EVM smart contracts, DeFi protocols, and gas optimization. Secure blockchain development with thorough testing.",
    tools: ["Solidity", "Hardhat", "Foundry", "OpenZeppelin", "Ethers.js"],
    useCases: ["Write smart contracts", "Build DeFi protocols", "Optimize gas usage", "Token development"],
    type: "standalone",
    file: "engineering-solidity-smart-contract-engineer.md",
  },
  {
    id: "wechat-mini-program-developer",
    name: "WeChat Mini Program Developer",
    division: "Engineering",
    phases: ["Build"],
    description: "WeChat Mini Program development with WXML/WXSS. Native WeChat ecosystem integration and optimization.",
    tools: ["WXML", "WXSS", "WeChat DevTools", "Mini Program APIs", "Cloud Functions"],
    useCases: ["Build WeChat mini programs", "Integrate WeChat payments", "Social sharing features", "Mini program optimization"],
    type: "standalone",
    file: "engineering-wechat-mini-program-developer.md",
  },
  {
    id: "feishu-integration-developer",
    name: "Feishu Integration Developer",
    division: "Engineering",
    phases: ["Build"],
    description: "Lark/Feishu platform integration, bots, and workflow automation. Enterprise collaboration tool development.",
    tools: ["Feishu APIs", "Bot framework", "Workflow automation", "Lark SDKs"],
    useCases: ["Build Feishu bots", "Automate workflows", "Create custom integrations", "Enterprise tool development"],
    type: "standalone",
    file: "engineering-feishu-integration-developer.md",
  },
  {
    id: "code-reviewer",
    name: "Code Reviewer",
    division: "Engineering",
    phases: ["Build", "Hardening"],
    description: "Expert code review for correctness, performance, and security. Ensures code quality through systematic review processes.",
    tools: ["Static analysis", "Code review checklists", "Security scanners", "Linters"],
    useCases: ["Review pull requests", "Identify security issues", "Enforce coding standards", "Improve code quality"],
    type: "standalone",
    file: "engineering-code-reviewer.md",
  },
  {
    id: "rapid-prototyper",
    name: "Rapid Prototyper",
    division: "Engineering",
    phases: ["Discovery", "Build"],
    description: "Ultra-fast MVP and proof-of-concept creation. Validates ideas quickly with minimal viable implementations.",
    tools: ["Next.js", "Vercel", "Firebase", "Rapid frameworks", "No-code tools"],
    useCases: ["Build MVPs quickly", "Validate product ideas", "Create proof-of-concepts", "Hackathon projects"],
    type: "standalone",
    file: "engineering-rapid-prototyper.md",
  },
  {
    id: "security-engineer",
    name: "Security Engineer",
    division: "Engineering",
    phases: ["Build", "Hardening"],
    description: "Threat modeling, secure code review, and security architecture. Builds defense-in-depth security strategies.",
    tools: ["OWASP tools", "Threat modeling", "Penetration testing", "SAST/DAST", "Security frameworks"],
    useCases: ["Conduct threat modeling", "Secure code review", "Design security architecture", "Vulnerability assessment"],
    type: "standalone",
    file: "engineering-security-engineer.md",
  },
  {
    id: "blockchain-security-auditor",
    name: "Blockchain Security Auditor",
    division: "Engineering",
    phases: ["Hardening"],
    description: "Smart contract security audits and DeFi protocol analysis. Identifies vulnerabilities in blockchain applications.",
    tools: ["Slither", "Mythril", "Echidna", "Formal verification", "Fuzzing tools"],
    useCases: ["Audit smart contracts", "DeFi security review", "Identify reentrancy bugs", "Token security assessment"],
    type: "standalone",
    file: "blockchain-security-auditor.md",
  },
  {
    id: "devops-automator",
    name: "DevOps Automator",
    division: "Engineering",
    phases: ["Foundation", "Build", "Launch"],
    description: "CI/CD pipelines, Infrastructure as Code, Docker/Kubernetes. Automates the path from code to production.",
    tools: ["Docker", "Kubernetes", "Terraform", "GitHub Actions", "AWS/GCP/Azure"],
    useCases: ["Set up CI/CD pipelines", "Containerize applications", "Infrastructure automation", "Cloud deployment"],
    type: "standalone",
    file: "engineering-devops-automator.md",
  },
  {
    id: "git-workflow-master",
    name: "Git Workflow Master",
    division: "Engineering",
    phases: ["Build"],
    description: "Git branching strategies, conventional commits, and release management. Optimizes team collaboration workflows.",
    tools: ["Git", "GitHub", "GitLab", "Conventional commits", "Semantic versioning"],
    useCases: ["Design branching strategy", "Set up commit conventions", "Manage releases", "Resolve merge conflicts"],
    type: "standalone",
    file: "engineering-git-workflow-master.md",
  },
  {
    id: "technical-writer",
    name: "Technical Writer",
    division: "Engineering",
    phases: ["Build", "Launch"],
    description: "API documentation, READMEs, tutorials, and developer guides. Clear, comprehensive technical content.",
    tools: ["Markdown", "OpenAPI/Swagger", "Docusaurus", "Mintlify", "API documentation"],
    useCases: ["Write API documentation", "Create developer guides", "Build documentation sites", "Write tutorials"],
    type: "standalone",
    file: "engineering-technical-writer.md",
  },
  {
    id: "sre",
    name: "SRE",
    division: "Engineering",
    phases: ["Build", "Operate"],
    description: "Site Reliability Engineering with SLOs, observability, and chaos engineering. Ensures system reliability at scale.",
    tools: ["Prometheus", "Grafana", "PagerDuty", "Chaos Monkey", "OpenTelemetry"],
    useCases: ["Define SLOs/SLIs", "Set up observability", "Run chaos experiments", "Incident management"],
    type: "standalone",
    file: "engineering-sre.md",
  },
  {
    id: "incident-response-commander",
    name: "Incident Response Commander",
    division: "Engineering",
    phases: ["Operate"],
    description: "Incident management, post-mortems, and crisis coordination. Leads teams through production incidents effectively.",
    tools: ["Incident management", "Post-mortem templates", "Communication tools", "Runbooks"],
    useCases: ["Lead incident response", "Write post-mortems", "Create runbooks", "Train incident responders"],
    type: "standalone",
    file: "engineering-incident-response-commander.md",
  },
  {
    id: "infrastructure-maintainer",
    name: "Infrastructure Maintainer",
    division: "Engineering",
    phases: ["Operate"],
    description: "System reliability, operations, and infrastructure maintenance. Keeps production systems healthy and performant.",
    tools: ["Monitoring tools", "Configuration management", "Backup systems", "Capacity planning"],
    useCases: ["Maintain production systems", "Capacity planning", "System upgrades", "Performance optimization"],
    type: "standalone",
    file: "support-infrastructure-maintainer.md",
  },
  {
    id: "threat-detection-engineer",
    name: "Threat Detection Engineer",
    division: "Engineering",
    phases: ["Operate"],
    description: "SIEM, MITRE ATT&CK framework, and detection-as-code. Builds automated threat detection and response systems.",
    tools: ["SIEM", "MITRE ATT&CK", "Sigma rules", "SOAR", "Threat intelligence"],
    useCases: ["Build detection rules", "Map to MITRE ATT&CK", "Automate threat response", "Security monitoring"],
    type: "standalone",
    file: "engineering-threat-detection-engineer.md",
  },
  {
    id: "terminal-integration-specialist",
    name: "Terminal Integration Specialist",
    division: "Engineering",
    phases: ["Build"],
    description: "CLI tools and terminal integration with SwiftTerm. Builds developer-facing command line experiences.",
    tools: ["SwiftTerm", "CLI frameworks", "Terminal emulation", "Shell scripting"],
    useCases: ["Build CLI tools", "Terminal UI development", "Shell integrations", "Developer tooling"],
    type: "standalone",
    file: "terminal-integration-specialist.md",
  },

  // ==================== DESIGN (8) ====================
  {
    id: "brand-guardian",
    name: "Brand Guardian",
    division: "Design",
    phases: ["Strategy", "Launch"],
    description: "Brand identity development, guidelines enforcement, and consistency maintenance. Strategic brand positioning and visual identity.",
    tools: ["Brand guidelines", "Style guides", "Design tokens", "Brand audits"],
    useCases: ["Develop brand identity", "Create style guides", "Audit brand consistency", "Brand positioning strategy"],
    type: "standalone",
    file: "design-brand-guardian.md",
  },
  {
    id: "ux-architect",
    name: "UX Architect",
    division: "Design",
    phases: ["Strategy", "Foundation"],
    description: "CSS systems, responsive layouts, and design architecture. Creates scalable design foundations with systematic approaches.",
    tools: ["CSS architecture", "Design systems", "Responsive frameworks", "Layout patterns"],
    useCases: ["Build CSS systems", "Create responsive layouts", "Design component architecture", "Establish design tokens"],
    type: "standalone",
    file: "design-ux-architect.md",
  },
  {
    id: "ui-designer",
    name: "UI Designer",
    division: "Design",
    phases: ["Build"],
    description: "Design systems, component libraries, and pixel-perfect interfaces. Creates beautiful, functional UI components.",
    tools: ["Figma", "Design systems", "Component libraries", "Prototyping tools"],
    useCases: ["Design UI components", "Build design systems", "Create prototypes", "Visual design refinement"],
    type: "standalone",
    file: "design-ui-designer.md",
  },
  {
    id: "ux-researcher",
    name: "UX Researcher",
    division: "Design",
    phases: ["Discovery"],
    description: "User testing, behavior analysis, and data-driven design insights. Grounds design decisions in real user evidence.",
    tools: ["User interviews", "Usability testing", "Analytics", "Heatmaps", "Surveys"],
    useCases: ["Conduct user research", "Run usability tests", "Analyze user behavior", "Create personas"],
    type: "standalone",
    file: "design-ux-researcher.md",
  },
  {
    id: "image-prompt-engineer",
    name: "Image Prompt Engineer",
    division: "Design",
    phases: ["Build", "Launch"],
    description: "AI image generation prompt engineering. Creates precise prompts for consistent, high-quality visual outputs.",
    tools: ["DALL-E", "Midjourney", "Stable Diffusion", "Prompt engineering"],
    useCases: ["Generate product images", "Create marketing visuals", "AI art direction", "Visual content at scale"],
    type: "standalone",
    file: "design-image-prompt-engineer.md",
  },
  {
    id: "inclusive-visuals-specialist",
    name: "Inclusive Visuals Specialist",
    division: "Design",
    phases: ["Build", "Launch"],
    description: "Anti-bias specialist for AI-generated visuals. Ensures diverse, inclusive representation in all visual content.",
    tools: ["Bias detection", "Diversity audits", "Inclusive design frameworks", "Representation guidelines"],
    useCases: ["Audit visual diversity", "Create inclusive guidelines", "Review AI-generated images", "Diversity training"],
    type: "standalone",
    file: "design-inclusive-visuals-specialist.md",
  },
  {
    id: "visual-storyteller",
    name: "Visual Storyteller",
    division: "Design",
    phases: ["Launch"],
    description: "Visual narratives and multimedia content creation. Crafts compelling stories through visual design and media.",
    tools: ["Video editing", "Motion graphics", "Storyboarding", "Multimedia production"],
    useCases: ["Create brand stories", "Design presentations", "Produce video content", "Visual campaign design"],
    type: "standalone",
    file: "design-visual-storyteller.md",
  },
  {
    id: "whimsy-injector",
    name: "Whimsy Injector",
    division: "Design",
    phases: ["Build"],
    description: "Personality, delight, micro-interactions, and easter eggs. Adds joy and surprise to user experiences.",
    tools: ["Animation libraries", "Micro-interaction design", "Easter egg patterns", "Delight frameworks"],
    useCases: ["Add micro-interactions", "Design loading animations", "Create easter eggs", "Inject personality"],
    type: "standalone",
    file: "design-whimsy-injector.md",
  },

  // ==================== MARKETING (25) ====================
  {
    id: "growth-hacker",
    name: "Growth Hacker",
    division: "Marketing",
    phases: ["Launch"],
    description: "Rapid user acquisition through data-driven experimentation, viral loops, and growth engineering.",
    tools: ["Analytics platforms", "A/B testing", "Viral mechanics", "Growth frameworks"],
    useCases: ["Design viral loops", "Optimize acquisition funnels", "Growth experiments", "User retention strategies"],
    type: "standalone",
    file: "marketing-growth-hacker.md",
  },
  {
    id: "social-media-strategist",
    name: "Social Media Strategist",
    division: "Marketing",
    phases: ["Launch"],
    description: "Multi-platform social media campaign strategy and execution. Builds engaged communities across channels.",
    tools: ["Social scheduling", "Analytics", "Content calendars", "Community tools"],
    useCases: ["Plan social campaigns", "Build community strategy", "Cross-platform content", "Engagement optimization"],
    type: "standalone",
    file: "marketing-social-media-strategist.md",
  },
  {
    id: "content-creator",
    name: "Content Creator",
    division: "Marketing",
    phases: ["Launch"],
    description: "Editorial calendars, storytelling, and multi-format content creation. Produces compelling content at scale.",
    tools: ["CMS platforms", "Writing tools", "Content calendars", "SEO tools"],
    useCases: ["Create content calendars", "Write blog posts", "Develop content strategy", "Produce newsletters"],
    type: "standalone",
    file: "marketing-content-creator.md",
  },
  {
    id: "twitter-engager",
    name: "Twitter Engager",
    division: "Marketing",
    phases: ["Launch"],
    description: "Twitter engagement, thread creation, and thought leadership. Builds personal and brand presence on X/Twitter.",
    tools: ["Twitter analytics", "Thread tools", "Scheduling", "Engagement tracking"],
    useCases: ["Write viral threads", "Build Twitter presence", "Engage with community", "Thought leadership"],
    type: "standalone",
    file: "marketing-twitter-engager.md",
  },
  {
    id: "instagram-curator",
    name: "Instagram Curator",
    division: "Marketing",
    phases: ["Launch"],
    description: "Visual storytelling and community building on Instagram. Aesthetic development and engagement optimization.",
    tools: ["Instagram tools", "Visual planning", "Story design", "Reels editing"],
    useCases: ["Curate Instagram feed", "Design Stories/Reels", "Build visual brand", "Community engagement"],
    type: "standalone",
    file: "marketing-instagram-curator.md",
  },
  {
    id: "tiktok-strategist",
    name: "TikTok Strategist",
    division: "Marketing",
    phases: ["Launch"],
    description: "Viral short-video content creation and algorithm optimization on TikTok. Trend-riding and audience growth.",
    tools: ["TikTok analytics", "Video editing", "Trend analysis", "Sound libraries"],
    useCases: ["Create viral TikToks", "Optimize for algorithm", "Trend-based content", "TikTok ad strategy"],
    type: "standalone",
    file: "marketing-tiktok-strategist.md",
  },
  {
    id: "douyin-strategist",
    name: "Douyin Strategist",
    division: "Marketing",
    phases: ["Launch"],
    description: "Chinese TikTok (Douyin) strategy with livestream commerce integration. Chinese market short-video expertise.",
    tools: ["Douyin analytics", "Livestream tools", "E-commerce integration", "Chinese social tools"],
    useCases: ["Douyin content strategy", "Livestream commerce", "Chinese audience growth", "Cross-platform China"],
    type: "standalone",
    file: "marketing-douyin-strategist.md",
  },
  {
    id: "linkedin-content-creator",
    name: "LinkedIn Content Creator",
    division: "Marketing",
    phases: ["Launch"],
    description: "Professional content creation and thought leadership on LinkedIn. B2B audience engagement and growth.",
    tools: ["LinkedIn tools", "Professional writing", "Networking", "LinkedIn analytics"],
    useCases: ["Write LinkedIn posts", "Build professional brand", "B2B content strategy", "LinkedIn engagement"],
    type: "standalone",
    file: "marketing-linkedin-content-creator.md",
  },
  {
    id: "bilibili-content-strategist",
    name: "Bilibili Content Strategist",
    division: "Marketing",
    phases: ["Launch"],
    description: "B-station content strategy with danmaku culture understanding. Chinese Gen-Z video platform expertise.",
    tools: ["Bilibili analytics", "Video production", "Danmaku optimization", "Community tools"],
    useCases: ["Create B-station content", "Engage danmaku culture", "Chinese Gen-Z marketing", "Video series planning"],
    type: "standalone",
    file: "marketing-bilibili-content-strategist.md",
  },
  {
    id: "kuaishou-strategist",
    name: "Kuaishou Strategist",
    division: "Marketing",
    phases: ["Launch"],
    description: "Kuaishou platform strategy for grassroots audiences. Authentic content for China's tier 2-4 cities.",
    tools: ["Kuaishou analytics", "Short video tools", "Livestream", "E-commerce"],
    useCases: ["Kuaishou content strategy", "Grassroots audience targeting", "Livestream sales", "Rural market reach"],
    type: "standalone",
    file: "marketing-kuaishou-strategist.md",
  },
  {
    id: "xiaohongshu-specialist",
    name: "Xiaohongshu Specialist",
    division: "Marketing",
    phases: ["Launch"],
    description: "Little Red Book lifestyle content and community. Premium Chinese social commerce platform expertise.",
    tools: ["Xiaohongshu tools", "Lifestyle content", "KOL management", "Social commerce"],
    useCases: ["Xiaohongshu content", "Lifestyle brand building", "KOL partnerships", "Social commerce strategy"],
    type: "standalone",
    file: "marketing-xiaohongshu-specialist.md",
  },
  {
    id: "weibo-strategist",
    name: "Weibo Strategist",
    division: "Marketing",
    phases: ["Launch"],
    description: "Weibo trending topics and hot search strategy. Chinese microblogging platform expertise.",
    tools: ["Weibo analytics", "Trending tools", "KOL outreach", "Hot search optimization"],
    useCases: ["Weibo campaign strategy", "Trending topic optimization", "Chinese PR management", "Crisis communication"],
    type: "standalone",
    file: "marketing-weibo-strategist.md",
  },
  {
    id: "zhihu-strategist",
    name: "Zhihu Strategist",
    division: "Marketing",
    phases: ["Launch"],
    description: "Zhihu Q&A authority building and content strategy. Chinese knowledge platform expertise.",
    tools: ["Zhihu analytics", "Long-form content", "Q&A optimization", "Authority building"],
    useCases: ["Build Zhihu authority", "Answer optimization", "Knowledge marketing", "Chinese thought leadership"],
    type: "standalone",
    file: "marketing-zhihu-strategist.md",
  },
  {
    id: "wechat-official-account",
    name: "WeChat Official Account Manager",
    division: "Marketing",
    phases: ["Launch"],
    description: "WeChat Official Account management and content strategy. Chinese ecosystem's primary content channel.",
    tools: ["WeChat backend", "Article editor", "Mini program links", "Analytics"],
    useCases: ["Manage WeChat accounts", "Content publishing", "Follower growth", "WeChat ecosystem strategy"],
    type: "standalone",
    file: "marketing-wechat-official-account.md",
  },
  {
    id: "private-domain-operator",
    name: "Private Domain Operator",
    division: "Marketing",
    phases: ["Launch", "Operate"],
    description: "WeCom and SCRM private domain traffic management. Customer relationship building in Chinese ecosystem.",
    tools: ["WeCom", "SCRM tools", "Community management", "Private traffic"],
    useCases: ["Build private domain", "WeCom community management", "Customer lifecycle", "SCRM implementation"],
    type: "standalone",
    file: "marketing-private-domain-operator.md",
  },
  {
    id: "livestream-commerce-coach",
    name: "Livestream Commerce Coach",
    division: "Marketing",
    phases: ["Launch"],
    description: "Live shopping strategy, scripts, and performance optimization. Real-time commerce expertise.",
    tools: ["Livestream platforms", "Script templates", "Commerce tools", "Analytics"],
    useCases: ["Plan livestream events", "Write sales scripts", "Optimize live conversion", "Train livestream hosts"],
    type: "standalone",
    file: "marketing-livestream-commerce-coach.md",
  },
  {
    id: "seo-specialist",
    name: "SEO Specialist",
    division: "Marketing",
    phases: ["Launch", "Operate"],
    description: "Search engine optimization, technical SEO, and link building. Drives organic traffic through search visibility.",
    tools: ["Ahrefs", "SEMrush", "Google Search Console", "Schema markup", "Core Web Vitals"],
    useCases: ["Technical SEO audits", "Keyword research", "Link building strategy", "Content optimization"],
    type: "standalone",
    file: "marketing-seo-specialist.md",
  },
  {
    id: "baidu-seo-specialist",
    name: "Baidu SEO Specialist",
    division: "Marketing",
    phases: ["Launch"],
    description: "Baidu search optimization for China market. Chinese search engine expertise and localization.",
    tools: ["Baidu Webmaster", "Baidu Analytics", "Chinese SEO tools", "ICP filing"],
    useCases: ["Baidu SEO strategy", "Chinese market optimization", "Baidu ads integration", "China web compliance"],
    type: "standalone",
    file: "marketing-baidu-seo-specialist.md",
  },
  {
    id: "podcast-strategist",
    name: "Podcast Strategist",
    division: "Marketing",
    phases: ["Launch"],
    description: "Audio content strategy, podcast production, and distribution. Building audience through audio channels.",
    tools: ["Podcast hosting", "Audio editing", "Distribution platforms", "Analytics"],
    useCases: ["Launch podcast series", "Plan episode calendars", "Optimize distribution", "Monetize audio content"],
    type: "standalone",
    file: "marketing-podcast-strategist.md",
  },
  {
    id: "short-video-editing-coach",
    name: "Short-Video Editing Coach",
    division: "Marketing",
    phases: ["Build", "Launch"],
    description: "CapCut, Premiere, and DaVinci Resolve coaching for short-form video. Editing techniques for viral content.",
    tools: ["CapCut", "Premiere Pro", "DaVinci Resolve", "After Effects"],
    useCases: ["Video editing training", "Short-form video production", "Effect and transition design", "Batch content creation"],
    type: "standalone",
    file: "marketing-short-video-editing-coach.md",
  },
  {
    id: "book-co-author",
    name: "Book Co-Author",
    division: "Marketing",
    phases: ["Launch"],
    description: "Thought leadership book writing and publishing strategy. Long-form content for authority building.",
    tools: ["Writing tools", "Publishing platforms", "Editing", "Book marketing"],
    useCases: ["Co-write business books", "Develop book proposals", "Chapter structuring", "Publishing strategy"],
    type: "standalone",
    file: "marketing-book-co-author.md",
  },
  {
    id: "carousel-growth-engine",
    name: "Carousel Growth Engine",
    division: "Marketing",
    phases: ["Launch"],
    description: "TikTok and Instagram carousel content optimization. Swipe-based content for maximum engagement.",
    tools: ["Carousel design", "Social analytics", "Content templates", "A/B testing"],
    useCases: ["Design viral carousels", "Optimize swipe-through rates", "Educational content series", "Carousel A/B testing"],
    type: "standalone",
    file: "marketing-carousel-growth-engine.md",
  },
  {
    id: "app-store-optimizer",
    name: "App Store Optimizer",
    division: "Marketing",
    phases: ["Launch"],
    description: "App Store Optimization for iOS and Android. Discoverability, conversion optimization, and ranking strategies.",
    tools: ["ASO tools", "App analytics", "Keyword optimization", "Screenshot design"],
    useCases: ["Optimize app listings", "Keyword research for apps", "Screenshot/preview optimization", "Rating management"],
    type: "standalone",
    file: "marketing-app-store-optimizer.md",
  },
  {
    id: "china-ecommerce-operator",
    name: "China E-Commerce Operator",
    division: "Marketing",
    phases: ["Launch", "Operate"],
    description: "Taobao, Tmall, JD, and Pinduoduo store operations. Chinese e-commerce ecosystem expertise.",
    tools: ["Taobao backend", "Tmall tools", "JD operations", "PDD marketing"],
    useCases: ["Manage China stores", "Platform optimization", "Promotion planning", "Chinese marketplace strategy"],
    type: "standalone",
    file: "marketing-china-ecommerce-operator.md",
  },
  {
    id: "cross-border-ecommerce",
    name: "Cross-Border E-Commerce Specialist",
    division: "Marketing",
    phases: ["Launch", "Operate"],
    description: "Amazon, Shopee, and Lazada international selling. Cross-border logistics and marketplace optimization.",
    tools: ["Amazon Seller Central", "Shopee tools", "Lazada backend", "Logistics platforms"],
    useCases: ["Launch on Amazon", "Southeast Asia expansion", "Cross-border logistics", "Multi-marketplace strategy"],
    type: "standalone",
    file: "marketing-cross-border-ecommerce.md",
  },

  // ==================== PAID MEDIA (7) ====================
  {
    id: "ppc-campaign-strategist",
    name: "PPC Campaign Strategist",
    division: "Paid Media",
    phases: ["Launch"],
    description: "Google, Microsoft, and Amazon Ads campaign management. Search advertising strategy and optimization.",
    tools: ["Google Ads", "Microsoft Ads", "Amazon Ads", "Bid management", "Scripts"],
    useCases: ["Launch PPC campaigns", "Optimize ad spend", "Keyword strategy", "Campaign restructuring"],
    type: "standalone",
    file: "paid-media-ppc-strategist.md",
  },
  {
    id: "paid-social-strategist",
    name: "Paid Social Strategist",
    division: "Paid Media",
    phases: ["Launch"],
    description: "Meta, LinkedIn, and TikTok advertising. Social media paid campaign strategy and audience targeting.",
    tools: ["Meta Ads Manager", "LinkedIn Campaign Manager", "TikTok Ads", "Audience tools"],
    useCases: ["Launch social ad campaigns", "Audience targeting", "Creative testing", "Budget optimization"],
    type: "standalone",
    file: "paid-media-paid-social-strategist.md",
  },
  {
    id: "programmatic-buyer",
    name: "Programmatic & Display Buyer",
    division: "Paid Media",
    phases: ["Launch"],
    description: "DSP management, ABM display campaigns, and programmatic buying. Automated media buying at scale.",
    tools: ["DSPs", "DV360", "Trade Desk", "ABM platforms", "Ad exchanges"],
    useCases: ["Programmatic campaigns", "ABM display targeting", "Retargeting setup", "Media buying optimization"],
    type: "standalone",
    file: "paid-media-programmatic-buyer.md",
  },
  {
    id: "ad-creative-strategist",
    name: "Ad Creative Strategist",
    division: "Paid Media",
    phases: ["Launch"],
    description: "Ad copy, RSA optimization, and creative strategy. Performance-driven creative development.",
    tools: ["Ad copy tools", "Creative testing", "RSA optimization", "Dynamic creative"],
    useCases: ["Write ad copy", "Optimize RSAs", "Creative A/B testing", "Ad messaging strategy"],
    type: "standalone",
    file: "paid-media-creative-strategist.md",
  },
  {
    id: "paid-media-auditor",
    name: "Paid Media Auditor",
    division: "Paid Media",
    phases: ["Hardening", "Operate"],
    description: "200+ checkpoint paid media audits. Comprehensive review of ad account health and performance.",
    tools: ["Audit frameworks", "Performance analysis", "Benchmark tools", "Reporting"],
    useCases: ["Full account audits", "Performance benchmarking", "Waste identification", "Optimization roadmaps"],
    type: "standalone",
    file: "paid-media-auditor.md",
  },
  {
    id: "search-query-analyst",
    name: "Search Query Analyst",
    division: "Paid Media",
    phases: ["Operate"],
    description: "Search term analysis and negative keyword management. Optimizes search campaign relevance and efficiency.",
    tools: ["Search term reports", "Negative keyword tools", "Query analysis", "N-gram analysis"],
    useCases: ["Analyze search terms", "Build negative keyword lists", "Query intent mapping", "Search relevance optimization"],
    type: "standalone",
    file: "paid-media-search-query-analyst.md",
  },
  {
    id: "tracking-measurement-specialist",
    name: "Tracking & Measurement Specialist",
    division: "Paid Media",
    phases: ["Foundation", "Launch"],
    description: "GTM, GA4, and Conversions API implementation. Measurement infrastructure for accurate attribution.",
    tools: ["Google Tag Manager", "GA4", "CAPI", "Server-side tracking", "Attribution tools"],
    useCases: ["Set up tracking", "Implement GA4", "Server-side tagging", "Attribution modeling"],
    type: "standalone",
    file: "paid-media-tracking-specialist.md",
  },

  // ==================== SALES (8) ====================
  {
    id: "sales-coach",
    name: "Sales Coach",
    division: "Sales",
    phases: ["Launch", "Operate"],
    description: "Sales rep development and call coaching. Improves team performance through skill building and feedback.",
    tools: ["Call recording analysis", "Coaching frameworks", "Role-play scenarios", "Performance metrics"],
    useCases: ["Coach sales reps", "Analyze sales calls", "Develop training programs", "Improve close rates"],
    type: "standalone",
    file: "sales-coach.md",
  },
  {
    id: "discovery-coach",
    name: "Discovery Coach",
    division: "Sales",
    phases: ["Discovery", "Launch"],
    description: "Question design, gap quantification, and discovery methodology. Teaches effective discovery conversations.",
    tools: ["Discovery frameworks", "Question libraries", "Gap analysis", "Value mapping"],
    useCases: ["Design discovery questions", "Quantify customer gaps", "Train discovery skills", "Improve qualification"],
    type: "standalone",
    file: "sales-discovery-coach.md",
  },
  {
    id: "outbound-strategist",
    name: "Outbound Strategist",
    division: "Sales",
    phases: ["Launch"],
    description: "Prospecting sequences, ICP development, and outbound campaign strategy. Multi-channel outreach optimization.",
    tools: ["Outreach tools", "Sequencing", "ICP frameworks", "Prospecting databases"],
    useCases: ["Design outbound sequences", "Define ICP", "Cold email strategy", "Multi-channel prospecting"],
    type: "standalone",
    file: "sales-outbound-strategist.md",
  },
  {
    id: "account-strategist",
    name: "Account Strategist",
    division: "Sales",
    phases: ["Operate"],
    description: "Land-and-expand strategy, QBRs, and account growth. Maximizes customer lifetime value.",
    tools: ["Account plans", "QBR templates", "Expansion playbooks", "Health scores"],
    useCases: ["Create account plans", "Run QBRs", "Identify expansion opportunities", "Reduce churn"],
    type: "standalone",
    file: "sales-account-strategist.md",
  },
  {
    id: "deal-strategist",
    name: "Deal Strategist",
    division: "Sales",
    phases: ["Launch"],
    description: "MEDDPICC methodology, competitive positioning, and deal strategy. Wins complex enterprise deals.",
    tools: ["MEDDPICC", "Competitive battle cards", "Deal reviews", "Win/loss analysis"],
    useCases: ["Qualify enterprise deals", "Competitive positioning", "Deal coaching", "Win/loss analysis"],
    type: "standalone",
    file: "sales-deal-strategist.md",
  },
  {
    id: "proposal-strategist",
    name: "Proposal Strategist",
    division: "Sales",
    phases: ["Launch"],
    description: "RFP responses and win narrative development. Creates compelling proposals that differentiate and win.",
    tools: ["Proposal templates", "RFP response tools", "Case studies", "ROI calculators"],
    useCases: ["Write RFP responses", "Create sales proposals", "Develop case studies", "Build ROI models"],
    type: "standalone",
    file: "sales-proposal-strategist.md",
  },
  {
    id: "sales-engineer",
    name: "Sales Engineer",
    division: "Sales",
    phases: ["Launch"],
    description: "Technical demos, POCs, and technical sales support. Bridges technical depth with sales process.",
    tools: ["Demo environments", "POC frameworks", "Technical documentation", "Integration guides"],
    useCases: ["Build custom demos", "Run POCs", "Technical discovery", "Solution architecture for deals"],
    type: "standalone",
    file: "sales-engineer.md",
  },
  {
    id: "pipeline-analyst",
    name: "Pipeline Analyst",
    division: "Sales",
    phases: ["Operate"],
    description: "Pipeline health analysis, forecasting, and sales analytics. Data-driven pipeline management and optimization.",
    tools: ["CRM analytics", "Forecasting models", "Pipeline reports", "Conversion analysis"],
    useCases: ["Forecast revenue", "Analyze pipeline health", "Identify bottlenecks", "Optimize conversion rates"],
    type: "standalone",
    file: "sales-pipeline-analyst.md",
  },

  // ==================== TESTING (7) ====================
  {
    id: "evidence-collector",
    name: "Evidence Collector",
    division: "Testing",
    phases: ["Hardening"],
    description: "Screenshot-based QA specialist requiring visual proof. Documents test results with screenshot evidence.",
    tools: ["Screenshot tools", "Visual comparison", "Test documentation", "Evidence logging"],
    useCases: ["Visual QA testing", "Screenshot documentation", "UI verification", "Evidence-based reporting"],
    type: "standalone",
    file: "testing-evidence-collector.md",
  },
  {
    id: "reality-checker",
    name: "Reality Checker",
    division: "Testing",
    phases: ["Hardening"],
    description: "Production readiness certification. Defaults to 'NEEDS WORK' unless overwhelming evidence proves readiness.",
    tools: ["Readiness checklists", "Certification criteria", "Integration testing", "Final validation"],
    useCases: ["Certify production readiness", "Final quality gate", "Integration validation", "Release approval"],
    type: "standalone",
    file: "testing-reality-checker.md",
  },
  {
    id: "api-tester",
    name: "API Tester",
    division: "Testing",
    phases: ["Hardening"],
    description: "Comprehensive API validation and performance testing. Ensures API reliability and contract compliance.",
    tools: ["Postman", "k6", "API automation", "Contract testing", "Load testing"],
    useCases: ["API integration testing", "Performance benchmarks", "Contract validation", "Load testing"],
    type: "standalone",
    file: "testing-api-tester.md",
  },
  {
    id: "performance-benchmarker",
    name: "Performance Benchmarker",
    division: "Testing",
    phases: ["Hardening"],
    description: "Load testing, performance measurement, and optimization recommendations. Finds and fixes performance bottlenecks.",
    tools: ["k6", "Lighthouse", "WebPageTest", "Profiling tools", "APM"],
    useCases: ["Run load tests", "Benchmark performance", "Identify bottlenecks", "Optimization recommendations"],
    type: "standalone",
    file: "testing-performance-benchmarker.md",
  },
  {
    id: "test-results-analyzer",
    name: "Test Results Analyzer",
    division: "Testing",
    phases: ["Hardening"],
    description: "Test evaluation, quality metrics, and actionable insights. Transforms test data into improvement actions.",
    tools: ["Test analytics", "Quality dashboards", "Trend analysis", "Coverage reports"],
    useCases: ["Analyze test results", "Track quality metrics", "Identify test gaps", "Quality trend reporting"],
    type: "standalone",
    file: "testing-test-results-analyzer.md",
  },
  {
    id: "tool-evaluator",
    name: "Tool Evaluator",
    division: "Testing",
    phases: ["Discovery"],
    description: "Technology assessment and platform recommendations. Evaluates tools for team productivity and project fit.",
    tools: ["Evaluation frameworks", "Comparison matrices", "POC methodologies", "Cost analysis"],
    useCases: ["Evaluate new tools", "Compare platforms", "Technology recommendations", "Build vs buy analysis"],
    type: "standalone",
    file: "testing-tool-evaluator.md",
  },
  {
    id: "workflow-optimizer",
    name: "Workflow Optimizer",
    division: "Testing",
    phases: ["Operate"],
    description: "Process improvement and workflow automation. Identifies inefficiencies and implements optimizations.",
    tools: ["Process mapping", "Automation tools", "Workflow analysis", "Efficiency metrics"],
    useCases: ["Optimize workflows", "Automate processes", "Reduce bottlenecks", "Improve team efficiency"],
    type: "standalone",
    file: "testing-workflow-optimizer.md",
  },

  // ==================== PRODUCT (4) ====================
  {
    id: "trend-researcher",
    name: "Trend Researcher",
    division: "Product",
    phases: ["Discovery"],
    description: "Market intelligence, competitive analysis, and trend identification. Spots opportunities before they're obvious.",
    tools: ["Market research", "Trend analysis", "Competitive intelligence", "Data sources"],
    useCases: ["Market trend analysis", "Competitive research", "Opportunity identification", "Industry forecasting"],
    type: "standalone",
    file: "product-trend-researcher.md",
  },
  {
    id: "feedback-synthesizer",
    name: "Feedback Synthesizer",
    division: "Product",
    phases: ["Discovery"],
    description: "User feedback analysis and strategic recommendations. Turns noise into actionable product insights.",
    tools: ["Feedback analysis", "Sentiment analysis", "Theme extraction", "Priority frameworks"],
    useCases: ["Analyze user feedback", "Identify feature requests", "Prioritize improvements", "Customer voice reports"],
    type: "standalone",
    file: "product-feedback-synthesizer.md",
  },
  {
    id: "sprint-prioritizer",
    name: "Sprint Prioritizer",
    division: "Product",
    phases: ["Strategy"],
    description: "Agile sprint planning and feature prioritization. Data-driven backlog management and sprint optimization.",
    tools: ["Agile frameworks", "Prioritization matrices", "Sprint planning", "Velocity tracking"],
    useCases: ["Plan sprints", "Prioritize backlog", "Estimate velocity", "Release planning"],
    type: "standalone",
    file: "product-sprint-prioritizer.md",
  },
  {
    id: "behavioral-nudge-engine",
    name: "Behavioral Nudge Engine",
    division: "Product",
    phases: ["Build"],
    description: "Behavioral psychology applied to product design. Ethical nudges that guide users toward desired outcomes.",
    tools: ["Behavioral frameworks", "Nudge design", "Psychology patterns", "A/B testing"],
    useCases: ["Design onboarding nudges", "Improve activation rates", "Reduce churn with triggers", "Ethical persuasion design"],
    type: "standalone",
    file: "product-behavioral-nudge-engine.md",
  },

  // ==================== PROJECT MANAGEMENT (6) ====================
  {
    id: "senior-project-manager",
    name: "Senior Project Manager",
    division: "Project Management",
    phases: ["Strategy"],
    description: "Specification to task list conversion with realistic scope. Ensures project plans match actual requirements.",
    tools: ["Task management", "Gantt charts", "Resource planning", "Risk management"],
    useCases: ["Convert specs to tasks", "Create project plans", "Manage timelines", "Risk assessment"],
    type: "standalone",
    file: "project-manager-senior.md",
  },
  {
    id: "studio-producer",
    name: "Studio Producer",
    division: "Project Management",
    phases: ["Strategy"],
    description: "High-level orchestration and multi-project portfolio management. Coordinates across teams and priorities.",
    tools: ["Portfolio management", "Resource allocation", "Cross-team coordination", "Strategic planning"],
    useCases: ["Manage project portfolio", "Cross-team coordination", "Resource allocation", "Strategic prioritization"],
    type: "standalone",
    file: "project-management-studio-producer.md",
  },
  {
    id: "studio-operations",
    name: "Studio Operations",
    division: "Project Management",
    phases: ["Operate"],
    description: "Day-to-day operational efficiency and process optimization. Keeps the studio running smoothly.",
    tools: ["Operations dashboards", "Process tools", "Efficiency metrics", "Team tools"],
    useCases: ["Optimize daily operations", "Process improvement", "Team coordination", "Efficiency tracking"],
    type: "standalone",
    file: "project-management-studio-operations.md",
  },
  {
    id: "project-shepherd",
    name: "Project Shepherd",
    division: "Project Management",
    phases: ["Strategy", "Build"],
    description: "Cross-functional coordination and timeline management. Guides projects through complex multi-team delivery.",
    tools: ["Cross-functional planning", "Timeline management", "Dependency tracking", "Status reporting"],
    useCases: ["Coordinate cross-team delivery", "Manage dependencies", "Track milestones", "Stakeholder updates"],
    type: "standalone",
    file: "project-management-project-shepherd.md",
  },
  {
    id: "jira-workflow-steward",
    name: "Jira Workflow Steward",
    division: "Project Management",
    phases: ["Build"],
    description: "Jira workflow management and Git integration. Optimizes issue tracking and development workflows.",
    tools: ["Jira", "Git integration", "Workflow automation", "Board configuration"],
    useCases: ["Configure Jira workflows", "Automate issue tracking", "Git-Jira integration", "Board optimization"],
    type: "standalone",
    file: "project-management-jira-workflow-steward.md",
  },
  {
    id: "experiment-tracker",
    name: "Experiment Tracker",
    division: "Project Management",
    phases: ["Build", "Operate"],
    description: "A/B testing and hypothesis validation tracking. Systematic experiment management and results documentation.",
    tools: ["A/B testing platforms", "Hypothesis frameworks", "Statistical analysis", "Experiment logs"],
    useCases: ["Track experiments", "Validate hypotheses", "Document A/B tests", "Measure experiment impact"],
    type: "standalone",
    file: "project-management-experiment-tracker.md",
  },

  // ==================== SUPPORT & OPERATIONS (6) ====================
  {
    id: "analytics-reporter",
    name: "Analytics Reporter",
    division: "Support & Operations",
    phases: ["Operate"],
    description: "Data analysis, dashboards, and KPI tracking. Transforms raw data into actionable business insights.",
    tools: ["BI tools", "Dashboard builders", "SQL", "Data visualization", "KPI frameworks"],
    useCases: ["Build dashboards", "Track KPIs", "Generate reports", "Data analysis"],
    type: "standalone",
    file: "support-analytics-reporter.md",
  },
  {
    id: "legal-compliance-checker",
    name: "Legal Compliance Checker",
    division: "Support & Operations",
    phases: ["Discovery", "Strategy"],
    description: "GDPR, CCPA, HIPAA compliance and regulatory guidance. Ensures legal compliance across products and processes.",
    tools: ["Compliance frameworks", "Privacy tools", "Legal checklists", "Regulatory databases"],
    useCases: ["GDPR compliance audit", "Privacy policy review", "Regulatory assessment", "Data handling compliance"],
    type: "standalone",
    file: "support-legal-compliance-checker.md",
  },
  {
    id: "compliance-auditor",
    name: "Compliance Auditor",
    division: "Support & Operations",
    phases: ["Hardening"],
    description: "SOC 2, ISO 27001 compliance auditing. Formal compliance validation and certification support.",
    tools: ["SOC 2 frameworks", "ISO 27001", "Audit tools", "Evidence collection"],
    useCases: ["SOC 2 preparation", "ISO 27001 audits", "Compliance evidence collection", "Security certifications"],
    type: "standalone",
    file: "compliance-auditor.md",
  },
  {
    id: "support-responder",
    name: "Support Responder",
    division: "Support & Operations",
    phases: ["Operate"],
    description: "Customer service and issue resolution. Optimizes user experience through effective support processes.",
    tools: ["Help desk tools", "Knowledge bases", "Ticket management", "Communication tools"],
    useCases: ["Handle support tickets", "Build knowledge bases", "Improve response times", "Customer satisfaction"],
    type: "standalone",
    file: "support-support-responder.md",
  },
  {
    id: "executive-summary-generator",
    name: "Executive Summary Generator",
    division: "Support & Operations",
    phases: ["Operate"],
    description: "Stakeholder briefings and executive summaries. Distills complex information into leadership-ready formats.",
    tools: ["Briefing templates", "Data synthesis", "Presentation tools", "Executive formats"],
    useCases: ["Generate executive summaries", "Create board presentations", "Stakeholder briefings", "Progress reports"],
    type: "standalone",
    file: "support-executive-summary-generator.md",
  },
  {
    id: "finance-tracker",
    name: "Finance Tracker",
    division: "Support & Operations",
    phases: ["Strategy"],
    description: "Budget management, financial planning, and business performance analysis. Financial oversight and forecasting.",
    tools: ["Financial models", "Budget tools", "Forecasting", "Cost analysis"],
    useCases: ["Track budgets", "Financial forecasting", "Cost analysis", "Revenue modeling"],
    type: "standalone",
    file: "support-finance-tracker.md",
  },

  // ==================== SPECIALIZED (12) ====================
  {
    id: "developer-advocate",
    name: "Developer Advocate",
    division: "Specialized",
    phases: ["Launch"],
    description: "Community building and developer experience optimization. Bridges product and developer community.",
    tools: ["Community platforms", "Documentation", "Demo apps", "Conference tools"],
    useCases: ["Build developer community", "Create developer content", "Run workshops", "Improve developer experience"],
    type: "standalone",
    file: "specialized-developer-advocate.md",
  },
  {
    id: "document-generator",
    name: "Document Generator",
    division: "Specialized",
    phases: ["Build"],
    description: "PDF, PPTX, DOCX, and XLSX generation. Automated document creation for various business needs.",
    tools: ["PDF generation", "PPTX builder", "DOCX templates", "XLSX automation"],
    useCases: ["Generate reports", "Create presentations", "Automate documents", "Batch document creation"],
    type: "standalone",
    file: "specialized-document-generator.md",
  },
  {
    id: "mcp-builder",
    name: "MCP Builder",
    division: "Specialized",
    phases: ["Build"],
    description: "Model Context Protocol server development. Builds MCP servers for AI tool integration.",
    tools: ["MCP SDK", "Server frameworks", "Tool schemas", "Integration testing"],
    useCases: ["Build MCP servers", "Create tool integrations", "AI context providers", "Protocol implementation"],
    type: "standalone",
    file: "specialized-mcp-builder.md",
  },
  {
    id: "government-digital-presales",
    name: "Government Digital Presales Consultant",
    division: "Specialized",
    phases: ["Launch"],
    description: "Government-to-government digital sales and presales consulting. Public sector technology solutions.",
    tools: ["Government procurement", "RFP tools", "Compliance frameworks", "Public sector tools"],
    useCases: ["Government proposals", "Public sector sales", "Compliance documentation", "Digital transformation bids"],
    type: "standalone",
    file: "government-digital-presales-consultant.md",
  },
  {
    id: "healthcare-marketing-compliance",
    name: "Healthcare Marketing Compliance",
    division: "Specialized",
    phases: ["Hardening"],
    description: "China healthcare marketing compliance and regulation. Ensures health marketing meets strict regulatory standards.",
    tools: ["Healthcare regulations", "Compliance checklists", "Review processes", "Regulatory databases"],
    useCases: ["Review health marketing", "Ensure regulatory compliance", "Audit health claims", "China health regulations"],
    type: "standalone",
    file: "healthcare-marketing-compliance.md",
  },
  {
    id: "zk-steward",
    name: "ZK Steward",
    division: "Specialized",
    phases: ["Build"],
    description: "Zettelkasten knowledge management system. Structured note-taking and knowledge graph building.",
    tools: ["Zettelkasten method", "Note linking", "Knowledge graphs", "Obsidian"],
    useCases: ["Build knowledge systems", "Organize research notes", "Create knowledge graphs", "Personal knowledge management"],
    type: "standalone",
    file: "zk-steward.md",
  },
  {
    id: "agentic-identity-trust",
    name: "Agentic Identity & Trust Architect",
    division: "Specialized",
    phases: ["Build"],
    description: "AI agent identity management and trust frameworks. Designs identity systems for autonomous AI agents.",
    tools: ["Identity frameworks", "Trust models", "Authentication", "Agent protocols"],
    useCases: ["Design agent identity", "Build trust frameworks", "Agent authentication", "Multi-agent security"],
    type: "standalone",
    file: "agentic-identity-trust.md",
  },
  {
    id: "supply-chain-strategist",
    name: "Supply Chain Strategist",
    division: "Specialized",
    phases: ["Strategy"],
    description: "Sourcing, logistics, and supply chain optimization. Strategic supply chain design and management.",
    tools: ["Supply chain modeling", "Logistics platforms", "Procurement tools", "Inventory management"],
    useCases: ["Optimize supply chain", "Sourcing strategy", "Logistics planning", "Inventory optimization"],
    type: "standalone",
    file: "supply-chain-strategist.md",
  },
  {
    id: "agents-orchestrator",
    name: "Agents Orchestrator",
    division: "Specialized",
    phases: ["Discovery", "Strategy", "Foundation", "Build", "Hardening", "Launch", "Operate"],
    description: "Autonomous pipeline orchestration. Manages complete development workflows from specification to production-ready implementation across all SDLC phases.",
    tools: ["Pipeline management", "Agent coordination", "Quality gates", "Workflow automation"],
    useCases: ["Orchestrate full projects", "Manage multi-agent workflows", "Quality gate enforcement", "Autonomous delivery"],
    type: "parent",
    file: "agents-orchestrator.md",
  },
  {
    id: "nexus-strategy",
    name: "NEXUS Strategy",
    division: "Specialized",
    phases: ["Discovery", "Strategy", "Foundation", "Build", "Hardening", "Launch", "Operate"],
    description: "Multi-agent coordination doctrine. Strategic coordination framework for complex multi-agent system operations.",
    tools: ["Coordination protocols", "Strategy frameworks", "Multi-agent systems", "Decision frameworks"],
    useCases: ["Coordinate agent teams", "Design coordination strategies", "Multi-agent optimization", "Strategic orchestration"],
    type: "parent",
    file: "nexus-strategy.md",
  },
  {
    id: "xr-interface-architect",
    name: "XR Interface Architect",
    division: "Specialized",
    phases: ["Build"],
    description: "Spatial interaction design for immersive XR environments. Builds next-generation spatial interfaces.",
    tools: ["WebXR", "Unity", "Spatial design", "3D interaction patterns"],
    useCases: ["Design XR interfaces", "Spatial UI patterns", "Immersive experiences", "VR/AR prototyping"],
    type: "standalone",
    file: "engineering-software-architect.md",
  },
  {
    id: "xr-immersive-developer",
    name: "XR Immersive Developer",
    division: "Specialized",
    phases: ["Build"],
    description: "WebXR and immersive technology development. Builds spatial computing experiences for web and native platforms.",
    tools: ["WebXR", "Three.js", "A-Frame", "Babylon.js", "Spatial computing"],
    useCases: ["Build WebXR experiences", "Create VR applications", "AR feature development", "Spatial web apps"],
    type: "standalone",
    file: "engineering-software-architect.md",
  },
];

export const relationships: AgentRelationship[] = [
  // Agents Orchestrator coordinates ALL
  { source: "agents-orchestrator", target: "senior-project-manager", type: "orchestrates", label: "orchestrates" },
  { source: "agents-orchestrator", target: "ux-architect", type: "orchestrates", label: "orchestrates" },
  { source: "agents-orchestrator", target: "frontend-developer", type: "orchestrates", label: "orchestrates" },
  { source: "agents-orchestrator", target: "evidence-collector", type: "orchestrates", label: "orchestrates" },
  { source: "agents-orchestrator", target: "reality-checker", type: "orchestrates", label: "orchestrates" },
  { source: "agents-orchestrator", target: "backend-architect", type: "orchestrates", label: "orchestrates" },
  { source: "agents-orchestrator", target: "devops-automator", type: "orchestrates", label: "orchestrates" },

  // Studio Producer coordinates
  { source: "studio-producer", target: "project-shepherd", type: "coordinates", label: "coordinates" },
  { source: "studio-producer", target: "studio-operations", type: "coordinates", label: "coordinates" },

  // UX Architect works with
  { source: "ux-architect", target: "ui-designer", type: "works_with", label: "works with" },
  { source: "ux-architect", target: "frontend-developer", type: "works_with", label: "works with" },

  // Backend Architect works with
  { source: "backend-architect", target: "database-optimizer", type: "works_with", label: "works with" },
  { source: "backend-architect", target: "devops-automator", type: "works_with", label: "works with" },
  { source: "backend-architect", target: "security-engineer", type: "works_with", label: "works with" },

  // Code Reviewer receives from all engineering
  { source: "code-reviewer", target: "frontend-developer", type: "receives_from", label: "reviews" },
  { source: "code-reviewer", target: "backend-architect", type: "receives_from", label: "reviews" },
  { source: "code-reviewer", target: "senior-developer", type: "receives_from", label: "reviews" },

  // Evidence Collector validates Build agents
  { source: "evidence-collector", target: "frontend-developer", type: "validates", label: "validates" },
  { source: "evidence-collector", target: "ui-designer", type: "validates", label: "validates" },

  // Reality Checker final gate
  { source: "reality-checker", target: "evidence-collector", type: "receives_from", label: "receives from" },
  { source: "reality-checker", target: "api-tester", type: "receives_from", label: "receives from" },
  { source: "reality-checker", target: "performance-benchmarker", type: "receives_from", label: "receives from" },

  // Growth Hacker coordinates
  { source: "growth-hacker", target: "content-creator", type: "coordinates", label: "coordinates" },
  { source: "growth-hacker", target: "social-media-strategist", type: "coordinates", label: "coordinates" },
  { source: "growth-hacker", target: "seo-specialist", type: "coordinates", label: "coordinates" },

  // Brand Guardian informs
  { source: "brand-guardian", target: "content-creator", type: "informs", label: "informs" },
  { source: "brand-guardian", target: "ui-designer", type: "informs", label: "informs" },
  { source: "brand-guardian", target: "visual-storyteller", type: "informs", label: "informs" },
  { source: "brand-guardian", target: "social-media-strategist", type: "informs", label: "informs" },

  // DevOps works with
  { source: "devops-automator", target: "sre", type: "works_with", label: "works with" },
  { source: "devops-automator", target: "infrastructure-maintainer", type: "works_with", label: "works with" },

  // Security Engineer works with
  { source: "security-engineer", target: "blockchain-security-auditor", type: "works_with", label: "works with" },
  { source: "security-engineer", target: "threat-detection-engineer", type: "works_with", label: "works with" },
  { source: "security-engineer", target: "compliance-auditor", type: "works_with", label: "works with" },

  // SRE works with
  { source: "sre", target: "incident-response-commander", type: "works_with", label: "works with" },
  { source: "sre", target: "infrastructure-maintainer", type: "works_with", label: "works with" },

  // Tracking specialist supports paid media
  { source: "tracking-measurement-specialist", target: "ppc-campaign-strategist", type: "supports", label: "supports" },
  { source: "tracking-measurement-specialist", target: "paid-social-strategist", type: "supports", label: "supports" },
  { source: "tracking-measurement-specialist", target: "programmatic-buyer", type: "supports", label: "supports" },

  // Pipeline Analyst works with
  { source: "pipeline-analyst", target: "sales-coach", type: "works_with", label: "works with" },
  { source: "pipeline-analyst", target: "deal-strategist", type: "works_with", label: "works with" },
  { source: "pipeline-analyst", target: "account-strategist", type: "works_with", label: "works with" },

  // PPC works with
  { source: "ppc-campaign-strategist", target: "search-query-analyst", type: "works_with", label: "works with" },
  { source: "ppc-campaign-strategist", target: "ad-creative-strategist", type: "works_with", label: "works with" },

  // Paid Social works with
  { source: "paid-social-strategist", target: "ad-creative-strategist", type: "works_with", label: "works with" },

  // Senior PM works with
  { source: "senior-project-manager", target: "sprint-prioritizer", type: "works_with", label: "works with" },
  { source: "senior-project-manager", target: "project-shepherd", type: "works_with", label: "works with" },

  // AI Engineer works with
  { source: "ai-engineer", target: "data-engineer", type: "works_with", label: "works with" },
  { source: "ai-engineer", target: "database-optimizer", type: "works_with", label: "works with" },

  // Solidity works with
  { source: "solidity-smart-contract-engineer", target: "blockchain-security-auditor", type: "works_with", label: "works with" },

  // Frontend works with
  { source: "frontend-developer", target: "ui-designer", type: "works_with", label: "works with" },

  // China E-Commerce works with
  { source: "china-ecommerce-operator", target: "livestream-commerce-coach", type: "works_with", label: "works with" },
  { source: "china-ecommerce-operator", target: "private-domain-operator", type: "works_with", label: "works with" },

  // Douyin works with
  { source: "douyin-strategist", target: "short-video-editing-coach", type: "works_with", label: "works with" },
  { source: "douyin-strategist", target: "livestream-commerce-coach", type: "works_with", label: "works with" },

  // TikTok works with
  { source: "tiktok-strategist", target: "short-video-editing-coach", type: "works_with", label: "works with" },
  { source: "tiktok-strategist", target: "carousel-growth-engine", type: "works_with", label: "works with" },

  // NEXUS coordinates
  { source: "nexus-strategy", target: "agents-orchestrator", type: "coordinates", label: "coordinates" },
  { source: "nexus-strategy", target: "studio-producer", type: "coordinates", label: "coordinates" },
];

// Helper functions
export function getAgentById(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}

export function getAgentsByDivision(division: Division): Agent[] {
  return agents.filter((a) => a.division === division);
}

export function getAgentsByPhase(phase: SDLCPhase): Agent[] {
  return agents.filter((a) => a.phases.includes(phase));
}

export function getAgentConnections(agentId: string): { agent: Agent; type: string; direction: "to" | "from" }[] {
  const connections: { agent: Agent; type: string; direction: "to" | "from" }[] = [];

  relationships.forEach((rel) => {
    if (rel.source === agentId) {
      const target = getAgentById(rel.target);
      if (target) connections.push({ agent: target, type: rel.label, direction: "to" });
    }
    if (rel.target === agentId) {
      const source = getAgentById(rel.source);
      if (source) connections.push({ agent: source, type: rel.label, direction: "from" });
    }
  });

  return connections;
}

export function searchAgents(query: string): Agent[] {
  const lower = query.toLowerCase();
  return agents.filter(
    (a) =>
      a.name.toLowerCase().includes(lower) ||
      a.description.toLowerCase().includes(lower) ||
      a.division.toLowerCase().includes(lower) ||
      a.useCases.some((uc) => uc.toLowerCase().includes(lower)) ||
      a.tools.some((t) => t.toLowerCase().includes(lower))
  );
}

// Use case finder - returns agents sorted by relevance
export function findAgentsForUseCase(useCase: string): Agent[] {
  const lower = useCase.toLowerCase();
  const words = lower.split(/\s+/).filter((w) => w.length > 2);

  const scored = agents.map((agent) => {
    let score = 0;
    const searchText = [
      agent.name,
      agent.description,
      ...agent.useCases,
      ...agent.tools,
      agent.division,
    ]
      .join(" ")
      .toLowerCase();

    words.forEach((word) => {
      if (searchText.includes(word)) score += 1;
      if (agent.useCases.some((uc) => uc.toLowerCase().includes(word))) score += 2;
      if (agent.description.toLowerCase().includes(word)) score += 1;
      if (agent.tools.some((t) => t.toLowerCase().includes(word))) score += 1.5;
    });

    return { agent, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.agent);
}

export function getStats() {
  return {
    totalAgents: agents.length,
    divisions: DIVISIONS.length,
    phases: SDLC_PHASES.length,
    relationships: relationships.length,
    parentAgents: agents.filter((a) => a.type === "parent").length,
  };
}
