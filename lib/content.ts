export const site = {
  name: "Farhan Ramadhan",
  shortName: "FR.",
  role: "Software Developer",
  location: "Jakarta, Indonesia",
  title: "Farhan Ramadhan | Software Developer",
  description:
    "Portfolio of Farhan Ramadhan, an experienced Software Developer specializing in Web Development, Laravel, Vue.js, and Next.js.",
  bio: "Crafting scalable web applications with seamless user experiences and reliable backend systems.",
  about: [
    "I am an experienced Software Developer with a robust focus on Web Development. I am proficient in engineering both scalable backend systems and intuitive, dynamic frontend interfaces.",
    "My passion lies in solving complex problems through elegant code and delivering seamless user experiences from database to browser.",
  ],
  email: "farhanram71@gmail.com",
  phone: "+62 851-5693-0678",
  resumeUrl:
    "https://drive.google.com/file/d/1GOVfKH_EUYpd7P25bEbZvNH8niEZFhrg/view?usp=drive_link",
  socials: [
    { label: "GitHub", href: "https://github.com/hanvee" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/farhanram/" },
  ],
  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
};

export const skills = {
  Languages: ["Python", "TypeScript", "PHP", "JavaScript", "Java", "Solidity"],
  Frameworks: ["Laravel", "Vue.js", "Next.js", "Tailwind CSS", "Vite", "GSAP"],
  "Databases & Tools": ["MySQL", "PostgreSQL", "Redis", "Git", "Jira", "SVN"],
};

export const experience = [
  {
    role: "Software Engineer",
    company: "Kecerdasan Data Indonesia",
    date: "August 2025 — Present",
    description:
      "Built an ERP system for purchasing, billing, payments, and inventory across 30+ business entities using Vue.js 3, Laravel, and MySQL. Developed an integrated online sales system and delivered 20+ full-stack features across UI, APIs, transactions, and database design.",
  },
  {
    role: "Software Developer",
    company: "Origin Wiracipta Lestari",
    date: "August 2024 — July 2025",
    description:
      "Developed features for a large-scale ERP system used by 1,000+ users, integrating warehouse operations with IoT devices and mobile applications. Improved data retrieval performance by ~30% through SQL optimization and transaction handling.",
  },
  {
    role: "Software Engineer Intern",
    company: "Berani Digital ID",
    date: "April 2024 — July 2024",
    description:
      "Assisted in developing and maintaining web application features using modern frontend technologies, while collaborating with senior developers to learn and apply best practices in software development and code structure.",
  },
  {
    role: "Full Stack Developer (Freelance)",
    company: "Adici Jaya Bersama",
    date: "September 2022 — August 2024",
    description:
      "Built and deployed an e-learning platform adopted by 10+ schools in Indonesia, featuring interactive learning modules and digital workflows. Developed a Computer Assisted Test (CAT) system with timed exams, automatic scoring, and real-time results.",
  },
];

export type Project = {
  title: string;
  description: string;
  image: string;
  tech: string[];
  url?: string;
};

export const projects: Project[] = [
  {
    title: "Nozora AI — Company Profile",
    description:
      "Company profile website for Nozora AI, an artificial intelligence company focused on helping organizations adopt, integrate, and scale AI through intelligent systems, automation, and custom solutions. Transforms ideas into intelligent experiences by combining strategy, engineering, creativity, and emerging technologies.",
    image: "/assets/nozora.png",
    tech: ["Laravel", "Tailwind CSS", "GSAP", "Vite"],
    url: "https://nozora.ai/",
  },
  {
    title: "Enterprise Inventory System",
    description:
      "A robust inventory management system designed for complex supply chain operations. It features comprehensive modules for stock management, purchasing, invoicing, and sales reporting, enabling real-time visibility and data-driven decision making.",
    image: "/assets/chu-project.png",
    tech: ["Vue.js", "Laravel", "MySQL"],
  },
  {
    title: "Sharp Mapping Website",
    description:
      "A professional company profile website developed for a heavy equipment industry business. The platform showcases services, product offerings, and company expertise with a focus on clarity, performance, and strong brand presentation.",
    image: "/assets/sharp-mapping.png",
    tech: ["Laravel", "MySQL"],
    url: "https://sharpmapping.com/",
  },
];
