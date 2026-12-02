export const site = {
  name: "Farhan Ramadhan",
  shortName: "FR",
  photo: "/assets/farhan-portrait.jpg",
  role: "Full Stack Developer",
  location: "Jakarta, Indonesia",
  locationShort: "Jakarta, UTC+7",
  title: "Farhan Ramadhan | Full Stack Developer",
  description:
    "Full-stack developer in Jakarta. Laravel and Vue for ERP and commerce, Next.js for product surfaces. Founder of Archiden.",
  headline: "Software that runs the whole business.",
  leadBold: "Full-stack developer in Jakarta.",
  lead:
    "Laravel and Vue for ERP and commerce, Next.js for product surfaces. Founder of Archiden.",
  email: "farhanram71@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/hanvee" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/farhanram/" },
  ],
  nav: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
  ],
  cta: { label: "Work with me", href: "#contact" },
  education: {
    school: "BINUS University, Computer Science",
    extra: "BINUS Blockchain and Crypto Club",
  },
  passBack:
    "Experienced in translating complex business workflows into practical system designs across application, database, and integration layers.",
  aboutHeading: "Complex workflows, turned into practical systems.",
  aboutBody:
    "Full Stack Developer with 4+ years of experience building business-critical web systems, from ERP and e-commerce platforms to AI-powered features. Mostly Laravel and Vue.js.",
  workIntro: {
    label: "Selected work",
    heading: "Five projects.",
    headingLine: "Product work first.",
    body: "From my own studio to systems that people use every day. Start with Archiden.",
  },
  experienceIntro: {
    label: "Experience",
    heading: "Four roles in 4+ years.",
    body: "ERP, e-commerce and e-learning systems, built in Jakarta and Bandung.",
  },
  contactHeading: "Tell me what your business runs on.",
  contactLine: "Email is the fastest way to reach me.",
  marquee: [
    "I build ERP for 30+ entities",
    "I build AI sales reports",
    "I build video pipelines",
    "I build e-learning for 10+ schools",
  ],
};

export type WorkButton = {
  label: string;
  href: string;
  primary?: boolean;
  external?: boolean;
};

export type WorkProject = {
  id: string;
  title: string;
  cardTitle: string;
  cardPitch: string;
  cardMeta: string;
  heroCredit: string;
  meta: string[];
  status?: string;
  pitch: string;
  fact: string;
  steps: string[];
  credit: string;
  note?: string;
  buttons: WorkButton[];
  scene: "arch" | "ai" | "inv" | "noz" | "sharp";
  sceneImage: string;
  slabImages: string[];
  objectImage: string;
};

export const projects: WorkProject[] = [
  {
    id: "archiden",
    title: "Archiden",
    cardTitle: "Archiden",
    cardPitch: "Automations and internal tools.",
    cardMeta: "Founder",
    heroCredit: "Archiden · my own studio, at archiden.xyz",
    meta: ["Founder", "For service businesses and sellers"],
    pitch: "A small studio for automations and internal tools.",
    fact: "Fixed price, written async, built to keep running.",
    steps: ["Scope in writing", "Build for reliability", "Clean handover"],
    credit: "Screens from archiden.xyz",
    note: "Founded, designed and built by me",
    buttons: [
      { label: "Visit archiden.xyz", href: "https://archiden.xyz", primary: true, external: true },
      { label: "See packages", href: "https://archiden.xyz/#products", external: true },
    ],
    scene: "arch",
    sceneImage: "/assets/archiden-scene.jpg",
    slabImages: ["/assets/archiden-hero.png"],
    objectImage: "/assets/archiden-object.jpg",
  },
  {
    id: "keyframly",
    title: "Keyframly",
    cardTitle: "Keyframly",
    cardPitch: "Prompt in, ad video out.",
    cardMeta: "2026 · Core system",
    heroCredit: "Keyframly · dashboard design, not public yet",
    meta: ["2026 to now", "Core system engineer"],
    status: "Ongoing",
    pitch: "The backend for an app that turns a prompt into ad videos and short dramas.",
    fact: "Video generation through the ByteDance Seedance API.",
    steps: ["Prompt in", "Generated with Seedance", "Video delivered"],
    credit: "Dashboard design, not public yet",
    note: "Core services and backend architecture",
    buttons: [
      { label: "Ask me about it", href: "mailto:farhanram71@gmail.com?subject=Keyframly", primary: true },
    ],
    scene: "ai",
    sceneImage: "/assets/aivideo.jpg",
    slabImages: ["/assets/keyframly-beranda.png", "/assets/keyframly-hasil-video.png"],
    objectImage: "/assets/aivideo.jpg",
  },
  {
    id: "inventory",
    title: "Enterprise Inventory System",
    cardTitle: "Inventory",
    cardPitch: "Stock, purchasing, invoices, reports.",
    cardMeta: "Internal system",
    heroCredit: "Enterprise Inventory System · internal system, client name hidden",
    meta: ["Internal system"],
    pitch: "One admin for stock, purchasing, invoicing and sales reporting.",
    fact: "Built with Laravel and Vue.",
    steps: ["Purchasing", "Stock and invoices", "Sales reports"],
    credit: "Internal system, client name hidden",
    note: "No public link",
    buttons: [
      { label: "Ask me about it", href: "mailto:farhanram71@gmail.com?subject=Enterprise Inventory System", primary: true },
    ],
    scene: "inv",
    sceneImage: "/assets/inventory-scene.jpg",
    slabImages: ["/assets/meridian-crop.jpg"],
    objectImage: "/assets/inventory-object.jpg",
  },
  {
    id: "nozora",
    title: "Nozora AI",
    cardTitle: "Nozora AI",
    cardPitch: "A company profile, built with GSAP.",
    cardMeta: "Company site",
    heroCredit: "Nozora AI · company profile site, live at nozora.ai",
    meta: ["Company profile site"],
    status: "Live",
    pitch:
      "Company profile website for Nozora AI, an AI company that helps organizations adopt, integrate and scale AI.",
    fact: "Built with Laravel, Tailwind CSS and GSAP.",
    steps: ["Laravel backend", "Tailwind CSS layout", "GSAP motion"],
    credit: "Screens from nozora.ai",
    buttons: [
      { label: "Visit nozora.ai", href: "https://nozora.ai/", primary: true, external: true },
    ],
    scene: "noz",
    sceneImage: "/assets/nozora-scene.jpg",
    slabImages: ["/assets/nozora-crop.jpg"],
    objectImage: "/assets/nozora-object.jpg",
  },
  {
    id: "sharp-mapping",
    title: "Sharp Mapping",
    cardTitle: "Sharp Mapping",
    cardPitch: "A company profile for heavy equipment.",
    cardMeta: "Company site",
    heroCredit: "Sharp Mapping · company profile site, live at sharpmapping.com",
    meta: ["Company profile site"],
    status: "Live",
    pitch:
      "A professional company profile website for a heavy equipment industry business, with a focus on clarity, performance and strong brand presentation.",
    fact: "Built with Laravel and MySQL.",
    steps: ["Laravel backend", "Services and products", "Brand presentation"],
    credit: "Screens from sharpmapping.com",
    buttons: [
      { label: "Visit sharpmapping.com", href: "https://sharpmapping.com/", primary: true, external: true },
    ],
    scene: "sharp",
    sceneImage: "/assets/sharp-mapping-scene.jpg",
    slabImages: ["/assets/sharp-mapping-card.jpg"],
    objectImage: "/assets/sharp-mapping-object.jpg",
  },
];

export type ExperienceRole = {
  id: string;
  when: string;
  dates: string;
  place?: string;
  title: string;
  company: string;
  current?: boolean;
  bullets: string[];
  stat?: string;
  statLabel?: string;
  stack?: string;
  barLabel: string;
  barStart: number;
  barEnd: number;
};

export const experience: ExperienceRole[] = [
  {
    id: "kdi",
    when: "2025 to now",
    dates: "Jul 2025 to present",
    place: "Jakarta, Indonesia",
    title: "Full Stack Developer",
    company: "PT Kecerdasan Data Indonesia",
    current: true,
    bullets: [
      "Translated purchasing, billing, payment and inventory workflows across 30+ business entities into a unified ERP system.",
      "Built an online sales system connecting the ERP with B2C channels, synchronizing product, pricing and inventory data.",
      "Developed an AI-powered business analytics feature to automate sales reporting and generate business performance insights.",
    ],
    stat: "30+",
    statLabel: "business entities in one ERP",
    stack: "Laravel, Vue.js 3, TypeScript, Tailwind CSS, MySQL, Redis",
    barLabel: "PT Kecerdasan Data Indonesia",
    barStart: 34,
    barEnd: 51,
  },
  {
    id: "origin",
    when: "2024 to 2025",
    dates: "Aug 2024 to Jul 2025",
    place: "Jakarta, Indonesia",
    title: "Software Engineer",
    company: "PT Origin Wiracipta Lestari",
    bullets: [
      "Developed and maintained an ERP platform serving 1,000+ users across purchasing, inventory, billing and financial operations.",
      "Integrated ERP workflows with IoT devices and mobile applications, syncing warehouse, field and back-office data.",
      "Improved data retrieval performance by ~30% through SQL optimization, legacy code refactoring and more efficient transaction handling.",
    ],
    stat: "1,000+",
    statLabel: "ERP users",
    stack: "Vanilla JS, PHP, Symfony, MySQL",
    barLabel: "PT Origin Wiracipta Lestari",
    barStart: 23,
    barEnd: 34,
  },
  {
    id: "adici",
    when: "2022 to 2024",
    dates: "Sep 2022 to Aug 2024",
    place: "Bandung, Indonesia",
    title: "Full Stack Developer (Freelance)",
    company: "PT Adici Jaya Bersama",
    bullets: [
      "Built and deployed an e-learning platform adopted by 10+ schools in Indonesia.",
      "Developed a Computer Assisted Test (CAT) system with timed exams, automatic scoring and question management.",
    ],
    stat: "10+",
    statLabel: "schools on the e-learning platform",
    stack: "Laravel, React.js, Tailwind CSS, MySQL",
    barLabel: "Freelance, PT Adici Jaya Bersama",
    barStart: 0,
    barEnd: 19,
  },
  {
    id: "berani",
    when: "2024",
    dates: "April 2024 — July 2024",
    title: "Software Engineer Intern",
    company: "Berani Digital ID",
    bullets: [
      "Assisted in developing and maintaining web application features using modern frontend technologies, while collaborating with senior developers to learn and apply best practices in software development and code structure.",
    ],
    barLabel: "Intern",
    barStart: 19,
    barEnd: 23,
  },
];

export const timelineYears = [
  { year: "2022", at: 0 },
  { year: "2023", at: 8 },
  { year: "2024", at: 16 },
  { year: "2025", at: 28 },
  { year: "2026", at: 40 },
];

export const timelineEnd = 51;

export const skillLayers = [
  {
    name: "AI & LLM",
    items: "OpenAI API, LLM integration, ByteDance Seedance API, Cursor",
    hot: true,
  },
  {
    name: "Frameworks & Libraries",
    items: "Laravel, Vue.js, React.js, Next.js, Express.js, Tailwind CSS",
  },
  {
    name: "Programming Languages",
    items: "PHP, TypeScript, JavaScript, Python, Java, Solidity",
  },
  {
    name: "Databases",
    items: "MySQL, PostgreSQL, SQLite, Redis",
  },
  {
    name: "Tools & Cloud",
    items: "Git, SVN, AWS, Docker, CI/CD",
  },
];

export const stats = [
  { value: "4+", label: "years of experience" },
  { value: "30+", label: "business entities in one ERP" },
  { value: "1,000+", label: "ERP users" },
  { value: "10+", label: "schools on the e-learning platform" },
];
