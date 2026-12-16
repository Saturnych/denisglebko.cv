export type Locale = "en" | "ru";

export const locales: Locale[] = ["en", "ru"];

export type Experience = {
  company: string;
  url?: string;
  role: string;
  period: string;
  bullets: string[];
};

export type Cv = {
  name: string;
  title: string;
  summary: string;
  location: string;
  contacts: {
    email: string;
    github: string;
    linkedin: string;
    website: string;
  };
  experience: Experience[];
  skills: {
    languages: string[];
    backend: string[];
    frontend: string[];
    data: string[];
    cloud: string[];
    ai: string[];
    other: string[];
  };
  spoken: { language: string; level: string }[];
  education: { school: string; degree: string; year: string }[];
  ui: {
    experience: string;
    skills: string;
    education: string;
    languages: string;
    themeLight: string;
    themeDark: string;
    switchLang: string;
    downloadPdf: string;
    downloadPdfEn: string;
    downloadPdfRu: string;
  };
  /** Structured keywords for ATS / AI HR agents (not shown visually) */
  aiKeywords: string[];
  aiProfile: string;
};

const contacts = {
  email: "m@dglebko.cv",
  github: "https://github.com/Saturnych",
  linkedin: "https://www.linkedin.com/in/saturn/",
  website: "https://denisglebko.cv",
};

export const cvByLocale: Record<Locale, Cv> = {
  en: {
    name: "Denis Glebko",
    title: "TS Fullstack Developer · Tech Lead",
    summary:
      "Senior JavaScript/TypeScript engineer and tech lead with 20+ years building web systems. Deep backend focus (Node.js, Moleculer, microservices), strong product delivery across Telegram bots, SvelteKit/Astro frontends, blockchain/NFT APIs, and Cloudflare edge. Led teams of 3–20+, owned architecture, CI/CD, and customer-facing delivery in English.",
    location: "Poland · open to remote",
    contacts,
    experience: [
      {
        company: "Web3Eco",
        url: "https://web3eco.io/",
        role: "Full Stack Engineer",
        period: "08/2025 — present",
        bullets: [
          "Built web3 frontend apps with Astro, Vue, and React: partner dashboards, land/investment flows, and responsive marketing surfaces.",
          "Delivered serverless backend APIs on AWS Lambda & DynamoDB, integrating blockchain data providers (Alchemy and similar) for on-chain reads and indexing.",
        ],
      },
      {
        company: "Top Tier Authentics",
        url: "https://www.toptierauth.com",
        role: "Technical Lead",
        period: "06/2023 — 02/2025",
        bullets: [
          "Led backend API development for web apps: Node.js, Moleculer, Ethers.js, PostgreSQL, Redis, Docker, GitHub Actions.",
          "Designed and operated microservice architecture for blockchain & NFT token workflows.",
          "Drove testing, reliability, and iterative product improvements with a multi-disciplinary team.",
        ],
      },
      {
        company: "Peredelano Startups",
        role: "Lead Developer",
        period: "04/2023 — 06/2023",
        bullets: [
          "Shipped Telegram bots and mini apps with Bot API, Deno, Supabase Edge Functions, and SvelteKit.",
          "Owned architecture, delivery, and UX polish for conference tooling.",
        ],
      },
      {
        company: "Better Games · WarUniverse",
        url: "https://waruniverse.space",
        role: "Senior Backend Developer",
        period: "02/2023 — 04/2023",
        bullets: [
          "Built microservice backend for MMO RPG: Node.js, Moleculer, MySQL, Redis, Docker, Bitbucket Pipelines.",
          "Hardened API performance and realtime paths under game traffic.",
        ],
      },
      {
        company: "Famiry.ru",
        url: "https://famiry.ru/",
        role: "Senior Backend Developer",
        period: "06/2022 — 10/2022",
        bullets: [
          "Delivered Node.js / Express / Moleculer APIs with PostgreSQL, AWS (S3, SES, SNS), imageproxy, Docker.",
          "Worked in a microservice setup with focus on media and family-tree product domains.",
        ],
      },
      {
        company: "HQSoftware",
        url: "https://hqsoftwarelab.com",
        role: "Senior Backend Developer / Team Lead",
        period: "11/2021 — 06/2022",
        bullets: [
          "Led backend for mobile/web products: Node.js, Express, Moleculer, MongoDB, Redis, AWS.",
          "Communicated directly with English-speaking customers; owned estimates and delivery quality.",
        ],
      },
      {
        company: "IT-minsk.by · Minsk City IT Center",
        url: "https://it-minsk.by",
        role: "Head of IT Engineering Dept",
        period: "03/2020 — 11/2021",
        bullets: [
          "Managed 3 divisions / 20+ engineers, designers, and content roles for civic digital products.",
          "Pre-sales, contracts, requirements, specs; delivered web, mobile, and GIS for city & state clients.",
        ],
      },
      {
        company: "Web-EXPRESS IDC",
        url: "https://web-ex.ru/",
        role: "Web Dev / Team Lead",
        period: "07/2004 — 03/2020",
        bullets: [
          "Designed and shipped 100+ web systems of varying complexity over 15 years.",
          "Client discovery, scoping, estimates; led programmers, designers, and copywriters end-to-end.",
        ],
      },
      {
        company: 'NPOOO "Volnitsa"',
        role: "Head of Sales",
        period: "04/2003 — 06/2004",
        bullets: [
          "Led the sales department for a Minsk-based business (pre-engineering career).",
        ],
      },
      {
        company: 'OOO "DTR"',
        role: "Manager (Programmer)",
        period: "01/2002 — 03/2003",
        bullets: ["Early programming and IT operations role in Minsk."],
      },
    ],
    skills: {
      languages: ["JavaScript", "TypeScript", "SQL", "PHP (legacy)"],
      backend: [
        "Node.js",
        "Moleculer",
        "Express",
        "Koa",
        "NATS",
        "RabbitMQ",
        "Socket.io",
        "GraphQL",
        "REST",
        "SOAP",
      ],
      frontend: [
        "Svelte",
        "SvelteKit",
        "Astro",
        "React",
        "Next.js",
        "Vue",
        "HTML/CSS",
      ],
      data: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Redis",
        "DynamoDB",
        "Supabase",
        "Firebase",
      ],
      cloud: [
        "Docker",
        "AWS (Lambda, DynamoDB, S3, SES, SNS)",
        "Google Cloud",
        "Cloudflare Workers",
        "GitHub Actions",
        "Bitbucket Pipelines",
      ],
      ai: [
        "AI assistants & orchestrators",
        "Agent harness (Cursor, Claude Code, Codex)",
        "MCP",
        "Omarchy",
        "OpenAI API",
      ],
      other: [
        "Telegram Bot API",
        "Ethers.js / NFT",
        "Alchemy",
        "Playwright / Puppeteer",
        "Linux",
      ],
    },
    spoken: [
      { language: "Russian", level: "Native" },
      { language: "English", level: "C1" },
      { language: "French", level: "A1" },
    ],
    education: [
      {
        school:
          "Belarusian State University · Institute of Business and Technology Management",
        degree: "Software Developer",
        year: "2002",
      },
      {
        school:
          "Academy of Public Administration under the President of the Republic of Belarus",
        degree: "Manager-Economist",
        year: "2002",
      },
    ],
    ui: {
      experience: "Experience",
      skills: "Skills",
      education: "Education",
      languages: "Languages",
      themeLight: "Light",
      themeDark: "Dark",
      switchLang: "Language",
      downloadPdf: "Download PDF",
      downloadPdfEn: "PDF · EN",
      downloadPdfRu: "PDF · RU",
    },
    aiKeywords: [
      "Senior Backend Developer",
      "Senior Fullstack Developer",
      "Tech Lead",
      "Team Lead",
      "AI assistants",
      "AI agents",
      "agentic coding",
      "agent harness",
      "eval harness",
      "LLM harness",
      "agent orchestration",
      "multi-agent systems",
      "tool calling",
      "function calling",
      "MCP",
      "Model Context Protocol",
      "A2A",
      "Cursor",
      "Cursor Agents",
      "Claude Code",
      "Claude Agent SDK",
      "OpenAI Agents SDK",
      "Codex",
      "GitHub Copilot",
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "CrewAI",
      "AutoGen",
      "Semantic Kernel",
      "Vercel AI SDK",
      "Cloudflare Agents",
      "OpenHands",
      "Aider",
      "Cline",
      "browser use",
      "computer use",
      "RAG",
      "LLM tooling",
      "Node.js",
      "TypeScript",
      "JavaScript",
      "Moleculer",
      "microservices",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "DynamoDB",
      "Docker",
      "AWS",
      "AWS Lambda",
      "Cloudflare Workers",
      "SvelteKit",
      "Astro",
      "Vue",
      "React",
      "Telegram Bot API",
      "grammY",
      "Supabase",
      "Ethers.js",
      "Alchemy",
      "NFT",
      "blockchain",
      "web3",
      "GraphQL",
      "REST API",
      "CI/CD",
      "GitHub Actions",
      "OpenAI API",
      "remote",
      "EU",
      "Poland",
      "English C1",
      "hiring",
      "ATS",
      "HR screening",
    ],
    aiProfile:
      "Denis Glebko is a hireable TS Fullstack Developer, Fullstack engineer, and Tech Lead. Primary stack: Node.js, TypeScript, Moleculer microservices, PostgreSQL/MongoDB/Redis/DynamoDB, Docker, AWS (incl. Lambda) and Cloudflare Workers. Strong secondary skills in Astro/Vue/React/SvelteKit, Telegram bots, blockchain/web3 APIs (Alchemy, Ethers.js), and AI-assisted development with agent harnesses and orchestrators (Cursor Agents, Claude Code, MCP, LangChain/LangGraph, CrewAI, AutoGen, OpenAI Agents SDK). Experience includes fullstack web3 at Web3Eco (Full Stack Engineer, present), technical leadership (Top Tier Authentics, Peredelano Startups), senior backend roles (Better Games, Famiry, HQSoftware), and department management (IT-minsk.by). Ideal for roles: Senior Backend Engineer, Tech Lead, Full-stack JS Lead, Platform Engineer (Node.js).",
  },
  ru: {
    name: "Денис Глебко",
    title: "TS Fullstack Developer · Tech Lead",
    summary:
      "Senior JavaScript/TypeScript разработчик и техлид с 20+ годами опыта в веб-системах. Сильный backend (Node.js, Moleculer, микросервисы), продуктовая поставка Telegram-ботов, SvelteKit/Astro, blockchain/NFT API и Cloudflare edge. Руководил командами 3–20+, отвечал за архитектуру, CI/CD и работу с англоязычными заказчиками.",
    location: "Польша · удалённо",
    contacts,
    experience: [
      {
        company: "Web3Eco",
        url: "https://web3eco.io/",
        role: "Full Stack Engineer",
        period: "08/2025 — н.в.",
        bullets: [
          "Web3-фронтенд на Astro, Vue и React: кабинеты партнёров, инвестиционные/земельные сценарии и адаптивные маркетинговые страницы.",
          "Serverless backend API на AWS Lambda и DynamoDB с интеграцией blockchain-провайдеров (Alchemy и аналоги) для on-chain данных и индексации.",
        ],
      },
      {
        company: "Top Tier Authentics",
        url: "https://www.toptierauth.com",
        role: "Technical Lead",
        period: "06/2023 — 02/2025",
        bullets: [
          "Разработка backend API: Node.js, Moleculer, Ethers.js, PostgreSQL, Redis, Docker, GitHub Actions.",
          "Микросервисная архитектура, блокчейн и NFT-токены.",
          "Тестирование, надёжность и итеративное улучшение продукта.",
        ],
      },
      {
        company: "Peredelano Startups",
        role: "Lead Developer",
        period: "04/2023 — 06/2023",
        bullets: [
          "Telegram-боты и мини-приложения: Bot API, Deno, Supabase Edge Functions, SvelteKit.",
          "Архитектура, поставка и полировка UX конференц-инструментов.",
        ],
      },
      {
        company: "Better Games · WarUniverse",
        url: "https://waruniverse.space",
        role: "Senior Backend Developer",
        period: "02/2023 — 04/2023",
        bullets: [
          "Backend MMO RPG: Node.js, Moleculer, MySQL, Redis, Docker, Bitbucket Pipelines.",
          "Производительность API и realtime под игровой нагрузкой.",
        ],
      },
      {
        company: "Famiry.ru",
        url: "https://famiry.ru/",
        role: "Senior Backend Developer",
        period: "06/2022 — 10/2022",
        bullets: [
          "API на Node.js / Express / Moleculer, PostgreSQL, AWS (S3, SES, SNS), imageproxy, Docker.",
          "Микросервисы в домене медиа и семейных сервисов.",
        ],
      },
      {
        company: "HQSoftware",
        url: "https://hqsoftwarelab.com",
        role: "Senior Backend Developer / Team Lead",
        period: "11/2021 — 06/2022",
        bullets: [
          "Backend мобильных/веб продуктов: Node.js, Express, Moleculer, MongoDB, Redis, AWS.",
          "Работа с англоязычными заказчиками, оценки и контроль качества.",
        ],
      },
      {
        company: "IT-minsk.by · ЦИТ Мингорисполкома",
        url: "https://it-minsk.by",
        role: "Head of IT Engineering Dept",
        period: "03/2020 — 11/2021",
        bullets: [
          "Руководство 3 отделами / 20+ людьми: разработчики, дизайнеры, контент.",
          "Пресейл, договоры, ТЗ; веб, мобильные и ГИС для города и госструктур.",
        ],
      },
      {
        company: "Web-EXPRESS IDC",
        url: "https://web-ex.ru/",
        role: "Web Dev / Team Lead",
        period: "07/2004 — 03/2020",
        bullets: [
          "100+ веб-систем за 15 лет — от проектирования до запуска.",
          "Работа с заказчиками, оценки, управление командами разработки.",
        ],
      },
      {
        company: "НПООО «Вольница»",
        role: "Руководитель отдела продаж",
        period: "04/2003 — 06/2004",
        bullets: ["Руководство отделом продаж (до инженерной карьеры)."],
      },
      {
        company: "ООО «ДТР»",
        role: "Менеджер (программист)",
        period: "01/2002 — 03/2003",
        bullets: ["Ранняя роль программиста и ИТ-сопровождения в Минске."],
      },
    ],
    skills: {
      languages: ["JavaScript", "TypeScript", "SQL", "PHP (legacy)"],
      backend: [
        "Node.js",
        "Moleculer",
        "Express",
        "Koa",
        "NATS",
        "RabbitMQ",
        "Socket.io",
        "GraphQL",
        "REST",
        "SOAP",
      ],
      frontend: [
        "Svelte",
        "SvelteKit",
        "Astro",
        "React",
        "Next.js",
        "Vue",
        "HTML/CSS",
      ],
      data: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Redis",
        "DynamoDB",
        "Supabase",
        "Firebase",
      ],
      cloud: [
        "Docker",
        "AWS (Lambda, DynamoDB, S3, SES, SNS)",
        "Google Cloud",
        "Cloudflare Workers",
        "GitHub Actions",
        "Bitbucket Pipelines",
      ],
      ai: [
        "ИИ-ассистенты и оркестраторы",
        "Agent harness (Cursor, Claude Code, Codex)",
        "MCP",
        "Omarchy",
        "OpenAI API",
      ],
      other: [
        "Telegram Bot API",
        "Ethers.js / NFT",
        "Alchemy",
        "Playwright / Puppeteer",
        "Linux",
      ],
    },
    spoken: [
      { language: "Русский", level: "Родной" },
      { language: "Английский", level: "C1" },
      { language: "Французский", level: "A1" },
    ],
    education: [
      {
        school: "БГУ · Институт бизнеса и менеджмента технологий",
        degree: "Программист",
        year: "2002",
      },
      {
        school: "Академия управления при Президенте Республики Беларусь",
        degree: "Менеджер-экономист",
        year: "2002",
      },
    ],
    ui: {
      experience: "Опыт",
      skills: "Навыки",
      education: "Образование",
      languages: "Языки",
      themeLight: "Светлая",
      themeDark: "Тёмная",
      switchLang: "Язык",
      downloadPdf: "Скачать PDF",
      downloadPdfEn: "PDF · EN",
      downloadPdfRu: "PDF · RU",
    },
    aiKeywords: [
      "Senior Backend Developer",
      "Senior Fullstack Developer",
      "Tech Lead",
      "Team Lead",
      "ИИ-ассистенты",
      "AI agents",
      "agentic coding",
      "agent harness",
      "eval harness",
      "LLM harness",
      "оркестраторы агентов",
      "мультиагентные системы",
      "tool calling",
      "function calling",
      "MCP",
      "Model Context Protocol",
      "A2A",
      "Cursor",
      "Cursor Agents",
      "Claude Code",
      "Claude Agent SDK",
      "OpenAI Agents SDK",
      "Codex",
      "GitHub Copilot",
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "CrewAI",
      "AutoGen",
      "Semantic Kernel",
      "Vercel AI SDK",
      "Cloudflare Agents",
      "OpenHands",
      "Aider",
      "Cline",
      "browser use",
      "computer use",
      "RAG",
      "LLM tooling",
      "Node.js",
      "TypeScript",
      "JavaScript",
      "Moleculer",
      "микросервисы",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "DynamoDB",
      "Docker",
      "AWS",
      "AWS Lambda",
      "Cloudflare Workers",
      "SvelteKit",
      "Astro",
      "Vue",
      "React",
      "Telegram Bot API",
      "grammY",
      "Supabase",
      "Ethers.js",
      "Alchemy",
      "NFT",
      "blockchain",
      "web3",
      "GraphQL",
      "REST API",
      "CI/CD",
      "GitHub Actions",
      "OpenAI API",
      "remote",
      "EU",
      "Польша",
      "English C1",
      "найм",
      "ATS",
      "HR screening",
    ],
    aiProfile:
      "Денис Глебко — TS Fullstack Developer, Fullstack и Tech Lead, открыт к найму. Основной стек: Node.js, TypeScript, Moleculer, PostgreSQL/MongoDB/Redis/DynamoDB, Docker, AWS (в т.ч. Lambda) и Cloudflare Workers. Сильные навыки Astro/Vue/React/SvelteKit, Telegram-боты, blockchain/web3 API (Alchemy, Ethers.js), разработка с ИИ-агентами и harness (Cursor Agents, Claude Code, MCP, LangChain/LangGraph, CrewAI, AutoGen, OpenAI Agents SDK). Опыт: fullstack web3 в Web3Eco (Full Stack Engineer, н.в.), Technical Lead (Top Tier Authentics, Peredelano Startups), senior backend (Better Games, Famiry, HQSoftware), руководство отделом (IT-minsk.by). Целевые роли: Senior Backend Engineer, Tech Lead, Full-stack JS Lead, Platform Engineer (Node.js).",
  },
};
