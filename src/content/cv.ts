export type Locale = "en" | "ru";

export const locales: Locale[] = ["en", "ru"];

export type Experience = {
  company: string;
  url?: string;
  role: string;
  period: string;
  bullets: string[];
};

export type Project = {
  name: string;
  url: string;
  description: string;
  stack: string[];
};

export type Cv = {
  name: string;
  title: string;
  summary: string;
  location: string;
  contacts: {
    email: string;
    telegram: string;
    github: string;
    linkedin: string;
    phone: string;
    website: string;
  };
  experience: Experience[];
  projects: Project[];
  skills: {
    languages: string[];
    backend: string[];
    frontend: string[];
    data: string[];
    cloud: string[];
    other: string[];
  };
  spoken: { language: string; level: string }[];
  education: { school: string; degree: string; year: string }[];
  ui: {
    experience: string;
    projects: string;
    skills: string;
    education: string;
    languages: string;
    themeLight: string;
    themeDark: string;
    switchLang: string;
    downloadHint: string;
  };
  /** Structured keywords for ATS / AI HR agents (not shown visually) */
  aiKeywords: string[];
  aiProfile: string;
};

const contacts = {
  email: "denis.glebko@gmail.com",
  telegram: "https://t.me/dglebko",
  github: "https://github.com/Saturnych",
  linkedin: "https://www.linkedin.com/in/saturn/",
  phone: "+79259190223",
  website: "https://denisglebko.cv",
};

const projectsEn: Project[] = [
  {
    name: "BurnLink",
    url: "https://github.com/Saturnych/burnlink",
    description:
      "Secure one-time secret and link sharing — self-destructing payloads for sensitive handoffs.",
    stack: ["TypeScript", "SvelteKit", "Cloudflare"],
  },
  {
    name: "ohmybeer.ru",
    url: "https://github.com/Saturnych/ohmybeer.ru",
    description: "Production Astro site for a beer brand / community presence.",
    stack: ["Astro", "TypeScript"],
  },
  {
    name: "kurjerzy",
    url: "https://github.com/Saturnych/kurjerzy",
    description: "Courier tracking product surface (kurjerzy.pl) with typed web stack.",
    stack: ["TypeScript"],
  },
  {
    name: "OPFS Video Cut",
    url: "https://github.com/Saturnych/opfs-video-cut",
    description:
      "Browser NLE prototype: cut short clips from multi‑GB video via Origin Private File System without full rewrites.",
    stack: ["TypeScript", "OPFS", "Web APIs"],
  },
  {
    name: "Seedmonic",
    url: "https://github.com/Saturnych/seedmonic",
    description: "BIP39 wordlist search and mnemonic tooling.",
    stack: ["Svelte", "BIP39"],
  },
  {
    name: "AI Website Cloner",
    url: "https://github.com/Saturnych/ai-website-cloner",
    description: "AI-assisted site cloning / reconstruction tooling.",
    stack: ["TypeScript", "AI"],
  },
  {
    name: "Cloudflare Workers kit",
    url: "https://github.com/Saturnych/cf-workers",
    description: "Reusable Cloudflare Workers patterns and edge utilities.",
    stack: ["TypeScript", "Workers"],
  },
  {
    name: "Telegram / RSS bots",
    url: "https://github.com/Saturnych/supanews",
    description:
      "grammY Telegram bots and RSS parsing pipelines (news, automation, ops).",
    stack: ["TypeScript", "grammY", "Telegram API"],
  },
];

const projectsRu: Project[] = [
  {
    name: "BurnLink",
    url: "https://github.com/Saturnych/burnlink",
    description:
      "Безопасный обмен секретами и ссылками с одноразовым доступом и самоуничтожением.",
    stack: ["TypeScript", "SvelteKit", "Cloudflare"],
  },
  {
    name: "ohmybeer.ru",
    url: "https://github.com/Saturnych/ohmybeer.ru",
    description: "Продакшен-сайт на Astro для пивного бренда / сообщества.",
    stack: ["Astro", "TypeScript"],
  },
  {
    name: "kurjerzy",
    url: "https://github.com/Saturnych/kurjerzy",
    description: "Продукт трекинга курьеров (kurjerzy.pl) на типизированном веб-стеке.",
    stack: ["TypeScript"],
  },
  {
    name: "OPFS Video Cut",
    url: "https://github.com/Saturnych/opfs-video-cut",
    description:
      "Прототип браузерного NLE: нарезка клипов из многогигабайтных видео через OPFS без полной перезаписи.",
    stack: ["TypeScript", "OPFS", "Web APIs"],
  },
  {
    name: "Seedmonic",
    url: "https://github.com/Saturnych/seedmonic",
    description: "Поиск по BIP39 wordlist и утилиты для мнемоник.",
    stack: ["Svelte", "BIP39"],
  },
  {
    name: "AI Website Cloner",
    url: "https://github.com/Saturnych/ai-website-cloner",
    description: "Инструменты AI-assisted клонирования / реконструкции сайтов.",
    stack: ["TypeScript", "AI"],
  },
  {
    name: "Cloudflare Workers kit",
    url: "https://github.com/Saturnych/cf-workers",
    description: "Паттерны и утилиты для Cloudflare Workers на edge.",
    stack: ["TypeScript", "Workers"],
  },
  {
    name: "Telegram / RSS bots",
    url: "https://github.com/Saturnych/supanews",
    description:
      "Telegram-боты на grammY и пайплайны парсинга RSS (новости, автоматизация).",
    stack: ["TypeScript", "grammY", "Telegram API"],
  },
];

export const cvByLocale: Record<Locale, Cv> = {
  en: {
    name: "Denis Glebko",
    title: "Senior JS/TS Backend Developer · Tech Lead",
    summary:
      "Senior JavaScript/TypeScript engineer and tech lead with 20+ years building web systems. Deep backend focus (Node.js, Moleculer, microservices), strong product delivery across Telegram bots, SvelteKit/Astro frontends, blockchain/NFT APIs, and Cloudflare edge. Led teams of 3–20+, owned architecture, CI/CD, and customer-facing delivery in English.",
    location: "Poland · open to remote / EU",
    contacts,
    experience: [
      {
        company: "Top Tier Authentics",
        url: "https://www.toptierauth.com",
        role: "Tech Lead",
        period: "06/2023 — 02/2025",
        bullets: [
          "Led backend API development for web apps: Node.js, Moleculer, Ethers.js, PostgreSQL, Redis, Docker, GitHub Actions.",
          "Designed and operated microservice architecture for blockchain & NFT token workflows.",
          "Drove testing, reliability, and iterative product improvements with a multi-disciplinary team.",
        ],
      },
      {
        company: "PeredelanoConf",
        url: "https://peredelanoconf.com",
        role: "Tech Lead",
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
        role: "Head of IT Engineering Department",
        period: "03/2020 — 11/2021",
        bullets: [
          "Managed 3 divisions / 20+ engineers, designers, and content roles for civic digital products.",
          "Pre-sales, contracts, requirements, specs; delivered web, mobile, and GIS for city & state clients.",
        ],
      },
      {
        company: "Web-EXPRESS IDC",
        url: "http://web-ex.biz",
        role: "Web Developer · Project Manager",
        period: "07/2004 — 12/2019",
        bullets: [
          "Designed and shipped 100+ web systems of varying complexity over 15 years.",
          "Client discovery, scoping, estimates; led programmers, designers, and copywriters end-to-end.",
        ],
      },
    ],
    projects: projectsEn,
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
      data: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase", "Firebase"],
      cloud: [
        "Docker",
        "AWS (S3, SES, SNS)",
        "Google Cloud",
        "Cloudflare Workers",
        "GitHub Actions",
        "Bitbucket Pipelines",
      ],
      other: [
        "Telegram Bot API",
        "OpenAI API",
        "Ethers.js / NFT",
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
        school: "Belarusian State University · Institute of Business and Technology Management",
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
      projects: "Selected projects",
      skills: "Skills",
      education: "Education",
      languages: "Languages",
      themeLight: "Light",
      themeDark: "Dark",
      switchLang: "Language",
      downloadHint: "Prefer a printable PDF? Ask — happy to share.",
    },
    aiKeywords: [
      "Senior Backend Developer",
      "Tech Lead",
      "Team Lead",
      "Node.js",
      "TypeScript",
      "JavaScript",
      "Moleculer",
      "microservices",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Docker",
      "AWS",
      "Cloudflare Workers",
      "SvelteKit",
      "Astro",
      "Telegram Bot API",
      "grammY",
      "Supabase",
      "Ethers.js",
      "NFT",
      "blockchain",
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
      "Denis Glebko is a hireable Senior JS/TS Backend Developer and Tech Lead. Primary stack: Node.js, TypeScript, Moleculer microservices, PostgreSQL/MongoDB/Redis, Docker, AWS and Cloudflare Workers. Strong secondary skills in SvelteKit/Astro, Telegram bots, and blockchain/NFT APIs. Experience includes tech leadership (Top Tier Authentics, PeredelanoConf), senior backend roles (Better Games, Famiry, HQSoftware), and department management (IT-minsk.by). Ideal for roles: Senior Backend Engineer, Tech Lead, Full-stack JS Lead, Platform Engineer (Node.js).",
  },
  ru: {
    name: "Денис Глебко",
    title: "Senior JS/TS Backend Developer · Tech Lead",
    summary:
      "Senior JavaScript/TypeScript разработчик и техлид с 20+ годами опыта в веб-системах. Сильный backend (Node.js, Moleculer, микросервисы), продуктовая поставка Telegram-ботов, SvelteKit/Astro, blockchain/NFT API и Cloudflare edge. Руководил командами 3–20+, отвечал за архитектуру, CI/CD и работу с англоязычными заказчиками.",
    location: "Польша · remote / EU",
    contacts,
    experience: [
      {
        company: "Top Tier Authentics",
        url: "https://www.toptierauth.com",
        role: "Tech Lead",
        period: "06/2023 — 02/2025",
        bullets: [
          "Разработка backend API: Node.js, Moleculer, Ethers.js, PostgreSQL, Redis, Docker, GitHub Actions.",
          "Микросервисная архитектура, блокчейн и NFT-токены.",
          "Тестирование, надёжность и итеративное улучшение продукта.",
        ],
      },
      {
        company: "PeredelanoConf",
        url: "https://peredelanoconf.com",
        role: "Tech Lead",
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
        role: "Начальник управления проектирования ИТ",
        period: "03/2020 — 11/2021",
        bullets: [
          "Руководство 3 отделами / 20+ людьми: разработчики, дизайнеры, контент.",
          "Пресейл, договоры, ТЗ; веб, мобильные и ГИС для города и госструктур.",
        ],
      },
      {
        company: "Web-EXPRESS IDC",
        url: "http://web-ex.biz",
        role: "Web-разработчик · менеджер проектов",
        period: "07/2004 — 12/2019",
        bullets: [
          "100+ веб-систем за 15 лет — от проектирования до запуска.",
          "Работа с заказчиками, оценки, управление командами разработки.",
        ],
      },
    ],
    projects: projectsRu,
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
      data: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase", "Firebase"],
      cloud: [
        "Docker",
        "AWS (S3, SES, SNS)",
        "Google Cloud",
        "Cloudflare Workers",
        "GitHub Actions",
        "Bitbucket Pipelines",
      ],
      other: [
        "Telegram Bot API",
        "OpenAI API",
        "Ethers.js / NFT",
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
      projects: "Избранные проекты",
      skills: "Навыки",
      education: "Образование",
      languages: "Языки",
      themeLight: "Светлая",
      themeDark: "Тёмная",
      switchLang: "Язык",
      downloadHint: "Нужен PDF? Напишите — пришлю.",
    },
    aiKeywords: [
      "Senior Backend Developer",
      "Tech Lead",
      "Team Lead",
      "Node.js",
      "TypeScript",
      "JavaScript",
      "Moleculer",
      "микросервисы",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Docker",
      "AWS",
      "Cloudflare Workers",
      "SvelteKit",
      "Astro",
      "Telegram Bot API",
      "grammY",
      "Supabase",
      "Ethers.js",
      "NFT",
      "blockchain",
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
      "Денис Глебко — Senior JS/TS Backend Developer и Tech Lead, открыт к найму. Основной стек: Node.js, TypeScript, Moleculer, PostgreSQL/MongoDB/Redis, Docker, AWS и Cloudflare Workers. Сильные навыки SvelteKit/Astro, Telegram-боты, blockchain/NFT API. Опыт: техлид (Top Tier Authentics, PeredelanoConf), senior backend (Better Games, Famiry, HQSoftware), руководство отделом (IT-minsk.by). Целевые роли: Senior Backend Engineer, Tech Lead, Full-stack JS Lead, Platform Engineer (Node.js).",
  },
};
