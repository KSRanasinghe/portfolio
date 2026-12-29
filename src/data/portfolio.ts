import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa";
import {
  SiClaude,
  SiCss3,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { VscGitPullRequest, VscJson } from "react-icons/vsc";
import type { HeadlineText } from "@/components/headline";

// All the text on the site lives here. Edit this file to change the content.

export const site = {
  name: "Keshara Ranasinghe",
  wordmark: "Keshara",
  url: "https://kesharasr.vercel.app",
  title: "Keshara Ranasinghe | Portfolio",
  description:
    "Portfolio of Keshara Ranasinghe. Full-stack web applications built with Java, Spring Boot, React and Next.js.",
};

export const links = {
  github: "https://github.com/KSRanasinghe",
  linkedin: "https://www.linkedin.com/in/keshara-ranasinghe-20m08/",
};

// Change to true to show the Certificates section and its menu link
export const showCertificates = false;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  ...(showCertificates
    ? [{ href: "#certificates", label: "Certificates" }]
    : []),
];

export const hero = {
  status: "Open to opportunities",
  greeting: "Hi, I'm",
  firstName: "Keshara",
  lastName: "Ranasinghe",
  tagline:
    "Turning ideas into full-stack web apps with Java, Spring Boot, React and Next.js.",
  photo: "/keshara-ranasinghe.webp",
  cardTitle: "Aspiring Full-Stack Software Eng.",
  cardLocation: "Gampaha, Sri Lanka",
};

export const about = {
  // Headings are thin, and the highlight is bold
  headline: {
    start: "Clean design,",
    highlight: "solid backend",
    end: " logic, and performance.",
  },
  text: "I'm a Web Developer who enjoys building complete web applications, from the interface to the database. In my own projects I work with Java, Spring Boot, React and Next.js. I'm currently open to software engineering opportunities, and I'd love to help build products people enjoy using.",
  details: [
    { label: "Role", value: "Web Developer" },
    { label: "Location", value: "Gampaha, Sri Lanka" },
    { label: "Availability", value: "Open to opportunities" },
  ],
};

export const experience = {
  title: { start: "Work", highlight: "experience" },
  jobs: [
    {
      role: "Web Developer",
      company: "Dimensions-IT",
      period: "Jul 2025 – Present",
      points: [
        "Build responsive UI components and full homepage rebuilds with HTML5, SCSS and Bootstrap, matching the designs closely.",
        "Connect dynamic content from a custom CMS, using PHP and JavaScript for page functionality.",
        "Write SEO-friendly markup, fix cross-browser issues and support manual QA for live releases.",
      ],
      tags: ["HTML5", "SCSS", "JavaScript", "Bootstrap", "PHP"],
    },
    {
      role: "Junior Web Developer",
      company: "Dimensions-IT",
      period: "Dec 2024 – Jun 2025",
      points: [
        "Rebuilt the front end of legacy web applications with HTML5, CSS3 and Bootstrap for better responsiveness and performance.",
        "Converted outdated static and CMS-driven pages into standards-compliant, SEO-friendly layouts.",
        "Updated JavaScript and PHP in existing production systems, working closely with senior developers.",
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP"],
    },
  ],
};

export type Project = {
  name: string;
  status?: string;
  summary: string;
  points: string[];
  tags: string[];
  // Path of an image in /public
  image: string;
  github: string;
};

export const projects: {
  title: HeadlineText;
  items: Project[];
} = {
  title: { start: "Featured", highlight: "projects" },
  items: [
    {
      name: "KR Creations POS",
      summary:
        "A point-of-sale system for a graphic design business, covering customers, orders, payments and invoices.",
      points: [
        "Secure login with rotating tokens",
        "PDF invoices",
        "Automated tests and Docker",
      ],
      tags: ["Java", "Spring Boot", "PostgreSQL", "React", "TypeScript"],
      image: "/projects/krc-pos.webp",
      github: "https://github.com/KSRanasinghe/krc-pos-backend",
    },
    {
      name: "Crave Lab",
      status: "In progress",
      summary:
        "A restaurant ordering system with a customer website and a live dashboard for staff.",
      points: [
        "Live order updates for staff over WebSocket",
        "Separate cashier, kitchen and admin screens",
        "Customer login with a phone code",
      ],
      tags: ["Java", "Spring Boot", "PostgreSQL", "React", "TypeScript", "WebSocket"],
      image: "/projects/crave-lab.webp",
      github: "https://github.com/KSRanasinghe/crave_lab",
    },
    {
      name: "NetBean Coffee",
      summary:
        "A desktop app for running a small café, from sign-in to sales reports.",
      points: [
        "Separate admin and cashier access",
        "Staff, product and customer management",
        "Sales and inventory reports",
      ],
      tags: ["Java Swing", "MySQL", "JasperReports"],
      image: "/projects/netbean-coffee.webp",
      github: "https://github.com/KSRanasinghe/cms",
    },
  ],
};

export const education = {
  title: { start: "My", highlight: "education" },
  items: [
    {
      title: "B.Eng. (Hons) in Software Engineering",
      place: "IIC University of Technology, Cambodia (via Java Institute, Sri Lanka)",
      period: "2020 – 2025",
    },
    {
      title: "Diploma in Information Technology (Pearson Assured)",
      place: "Esoft Metro Campus, Sri Lanka",
      period: "2019 – 2020",
    },
    {
      title: "G.C.E. Advanced Level, Biological Science",
      place: "Bandaranayake College, Gampaha",
      period: "2020",
    },
  ],
};

export const skills: {
  title: HeadlineText;
  // On large screens each row fits 8 skills (4 + 4, 5 + 3, 3 + 5)
  groups: { label: string; items: { name: string; icon: IconType }[] }[];
} = {
  title: { start: "Tech", highlight: "stack" },
  groups: [
    {
      label: "Languages",
      items: [
        { name: "Java", icon: FaJava },
        { name: "PHP", icon: SiPhp },
        { name: "JavaScript", icon: SiJavascript },
        { name: "TypeScript", icon: SiTypescript },
      ],
    },
    {
      label: "Backend",
      items: [
        { name: "Spring Boot", icon: SiSpringboot },
        { name: "Express.js", icon: SiExpress },
        { name: "Node.js", icon: SiNodedotjs },
        { name: "REST APIs", icon: VscJson },
      ],
    },
    {
      label: "Frontend",
      items: [
        { name: "React", icon: SiReact },
        { name: "Next.js", icon: SiNextdotjs },
        { name: "HTML", icon: SiHtml5 },
        { name: "CSS", icon: SiCss3 },
        { name: "Tailwind CSS", icon: SiTailwindcss },
      ],
    },
    {
      label: "Databases",
      items: [
        { name: "MySQL", icon: SiMysql },
        { name: "PostgreSQL", icon: SiPostgresql },
        { name: "MongoDB", icon: SiMongodb },
      ],
    },
    {
      label: "AI Tools",
      items: [
        { name: "Claude Code", icon: SiClaude },
        { name: "GitHub Copilot", icon: SiGithubcopilot },
        { name: "OpenAI Codex", icon: SiOpenai },
      ],
    },
    {
      label: "DevOps & Tools",
      items: [
        { name: "Docker", icon: SiDocker },
        { name: "Git", icon: SiGit },
        { name: "GitHub", icon: SiGithub },
        { name: "Postman", icon: SiPostman },
        { name: "Code reviews", icon: VscGitPullRequest },
      ],
    },
  ],
};

export const coreStack = {
  title: { start: "The", highlight: "core stack,", end: " and why" },
  items: [
    {
      role: "Backend",
      name: "Java / Spring Boot",
      text: "Strong typing catches mistakes early, and a clear layered structure keeps bigger projects easy to maintain. Both of my main projects run on it.",
      tags: ["Spring Security", "REST APIs", "WebSocket"],
    },
    {
      role: "Frontend",
      name: "React / Next.js",
      text: "Reusable components keep the interface consistent. Next.js adds routing and server rendering for fast, SEO-friendly pages, like this portfolio.",
      tags: ["TypeScript", "Tailwind CSS"],
    },
    {
      role: "Database",
      name: "PostgreSQL",
      text: "A reliable relational database that keeps connected data, like orders and payments, correct. It also has room to grow as an app scales.",
      tags: ["SQL", "JPA / Hibernate"],
    },
  ],
};

export const certificates: {
  title: HeadlineText;
  items: {
    title: string;
    issuer: string;
    year?: string;
    // Path of an image in /public. Without one, a simple drawing is shown.
    image?: string;
    href?: string;
  }[];
} = {
  title: { start: "My", highlight: "certificates" },
  items: [
    {
      title: "Introduction to Programming using Python",
      issuer: "Great Learning",
    },
    { title: "Fundamentals of MongoDB", issuer: "Great Learning" },
    { title: "Fundamentals of TypeScript", issuer: "Simplilearn" },
  ],
};

export const contact = {
  title: { start: "Let's", highlight: "work together" },
  text: "Have a role or a project in mind? Send me a message and I'll get back to you soon.",
  email: "kesharashakthi71@gmail.com",
  location: "Gampaha, Sri Lanka",
  // The place shown on the Google map
  mapPlace: "Kirillawala, Gampaha, Sri Lanka",
};

export const footer = "Designed & built by Keshara Ranasinghe · © 2026";
