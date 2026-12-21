/**
 * Your contact details. Fill these in before you deploy.
 * Anything left as "" is hidden from the site.
 */
export const contact = {
  email: "", // "you@example.com" (the contact form needs this)
  whatsapp: "", // digits only with country code, e.g. "919876543210"
  linkedin: "", // "https://www.linkedin.com/in/..."
  github: "", // "https://github.com/..."
  city: "", // e.g. "Mohali"
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const person = {
  name: "Amit Sharma",
  role: "Senior UI Developer",
  description:
    "Senior UI developer with 13+ years of experience building fast, accessible web and mobile apps with React, Next.js, TypeScript and Node.js.",
};

export type ProjectId =
  | "wallet" | "journey" | "quiz" | "land" | "ticket" | "tag" | "chat" | "offers";

export type Project = {
  id: ProjectId;
  name: string;
  /** Set for projects shown under their real name. */
  url?: string;
  /** True when the client's name has been replaced. */
  renamed?: boolean;
  role: string;
  summary: string;
  points: string[];
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "wallet",
    name: "Aurora Pass",
    renamed: true,
    role: "Fullstack engineer, Iceland",
    summary: "Public services moved onto the phone: digital ID cards, tickets and wallet passes.",
    points: [
      "Built the digital ID cards and wallet services in Next.js and React",
      "Made modular components for ticketing and identity verification",
      "Hosted it on AWS with secure data exchange, improving performance and security",
    ],
    tech: ["Next.js", "React", "React Native", "AWS"],
  },
  {
    id: "journey",
    name: "LeadHerself",
    url: "https://www.leadherself.com/",
    role: "Frontend developer",
    summary: "A career growth platform that helps women build confidence through guided journeys, assessments and practical exercises.",
    points: [],
    tech: ["Next.js"],
  },
  {
    id: "quiz",
    name: "Trim",
    url: "https://gettrim.co.uk/",
    role: "Frontend developer, United Kingdom",
    summary: "An online weight-loss service with UK-registered clinicians, from the eligibility quiz to progress tracking.",
    points: [],
    tech: ["Next.js"],
  },
  {
    id: "land",
    name: "Wildmere",
    renamed: true,
    role: "Frontend and integration engineer, USA",
    summary: "A GIS application that layers land data over aerial imagery.",
    points: [
      "Delivered a responsive map interface with real-time rendering",
      "Integrated aerial imagery APIs",
      "Tuned the ASP.NET and SQL Server connection, deployed on AWS",
    ],
    tech: ["React", "React Native", "ASP.NET", "SQL Server", "AWS"],
  },
  {
    id: "ticket",
    name: "Velvet Row",
    renamed: true,
    role: "Fullstack developer, United Kingdom",
    summary: "A members’ app that fills empty seats at live events with discounted tickets.",
    points: [
      "Built the cross-platform mobile app",
      "Wrote the APIs for inventory, live seat allocation and sign-in",
      "Designed the database for memberships, bookings and events",
    ],
    tech: ["React Native", "Node.js", "PostgreSQL"],
  },
  {
    // wooftag.com was offline when this was written. Add a fuller summary and
    // url: "https://wooftag.com/" once the site is back.
    id: "tag",
    name: "Woof Tag",
    role: "Frontend developer",
    summary: "The web frontend for Woof Tag, built in Next.js.",
    points: [],
    tech: ["Next.js"],
  },
  {
    id: "chat",
    name: "Marigold",
    renamed: true,
    role: "Lead frontend developer, USA",
    summary: "A matchmaking app for the Indian diaspora.",
    points: [
      "Led development of a modular React Native codebase",
      "Integrated real-time messaging and profile sync",
    ],
    tech: ["React Native", "PHP"],
  },
  {
    id: "offers",
    name: "Goldleaf",
    renamed: true,
    role: "Backend engineer",
    summary: "A members-only app for partner discounts.",
    points: [
      "Engineered the backend and integrated a partner-offers API",
      "Managed the full lifecycle, including deployment and support",
    ],
    tech: ["Java", "REST APIs"],
  },
];

export const services = [
  {
    title: "Build a new web app",
    text: "A responsive, accessible product in React, Next.js and TypeScript, structured so your team can keep building on it.",
  },
  {
    title: "Speed up an existing one",
    text: "Faster rendering, cleaner state and data fetching, and Next.js server rendering and metadata that help search engines read your pages.",
  },
  {
    title: "Ship a mobile app",
    text: "Cross-platform apps in React Native, connected to your existing APIs or new ones.",
  },
  {
    title: "Connect the backend",
    text: "Node.js and Express APIs, payment gateways and third-party services, deployed on AWS with CI/CD and monitoring.",
  },
  {
    title: "Lead the frontend",
    text: "Sprint planning, code reviews and mentoring for teams working in React and Node.js.",
  },
];

export const experience = [
  {
    from: "2019",
    to: "now",
    title: "Senior Software Engineer",
    text: "I design and build web applications in React, Next.js and TypeScript, along with their Node.js APIs and serverless AWS infrastructure. I also lead sprint planning and code reviews, and mentor junior developers.",
  },
  {
    from: "2015",
    to: "2019",
    title: "Software Engineer",
    text: "Built modular React frontends, designed databases and tuned their queries, and integrated payment gateways and third-party services into production apps.",
  },
  {
    from: "2013",
    to: "2015",
    title: "Junior Software Engineer",
    text: "Developed reusable UI components and backend logic for enterprise applications, and helped move legacy apps to modern JavaScript frameworks.",
  },
];

export const skills = [
  { group: "Frontend", items: "React, Next.js, TypeScript, JavaScript (ES6+), React Native, HTML5, CSS3" },
  { group: "Next.js", items: "App and Pages Router, SSR, SSG, ISR, Server Components, Route Handlers, caching, SEO and metadata" },
  { group: "UI libraries", items: "Tailwind CSS, shadcn/ui, Radix UI, Material UI, Ant Design, Chakra UI, Styled Components, SASS" },
  { group: "State and forms", items: "Redux Toolkit, Zustand, Context API, TanStack Query, React Hook Form, Zod" },
  { group: "Backend and data", items: "Node.js, Express, REST APIs, PostgreSQL, MongoDB, MS SQL Server, SQLite" },
  { group: "Cloud and delivery", items: "AWS Lambda, Fargate, S3, CloudWatch, CI/CD, infrastructure as code, Git" },
  { group: "Code quality", items: "ESLint, Prettier, Husky, lint-staged, pull request reviews" },
];
