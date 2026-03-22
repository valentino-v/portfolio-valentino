import type { Project, Experience, Certification, SkillGroup } from "@/types";

export const projects: Project[] = [
  {
    slug: "oracle-telegram-chatbot",
    title: "Oracle Telegram Chatbot",
    description:
      "Chatbot en Spring Boot integrado con Oracle OCI y Telegram API para automatizar gestión de tareas en equipo.",
    longDescription:
      "Desarrollado en el Tec de Monterrey, este chatbot automatiza la gestión de tareas usando Spring Boot como backend, Oracle Cloud Infrastructure para el deploy y la Telegram API como interfaz de usuario. Mejora la visibilidad y accountability del equipo al centralizar la gestión de actividades en un canal de Telegram.",
    tags: ["Java", "Spring Boot", "Oracle OCI", "Telegram API", "React"],
    category: "ai",
    featured: true,
    links: {
      github: "",
      demo: "",
    },
    tech: ["Java", "Spring Boot", "Oracle OCI", "Telegram API", "React"],
    date: "2025",
  },
  {
    slug: "motor-leads",
    title: "Motor Leads — Web App",
    description:
      "Sistema de consulta de base de datos con login, menú de selección de vehículos y gráficas dinámicas en tiempo real.",
    longDescription:
      "Aplicación web fullstack desarrollada para Motor Leads durante una consultoría junior. Incluye sistema de login, menú interactivo para selección de modelos y características de vehículos, consultas a base de datos vía API REST, y visualización de resultados con gráficas dinámicas.",
    tags: ["HTML/CSS", "PHP", "JavaScript", "API REST"],
    category: "web",
    featured: false,
    links: {
      github: "",
    },
    tech: ["HTML", "CSS", "PHP", "JavaScript"],
    date: "2024",
  },
];

export const experience: Experience[] = [
  {
    id: "oracle-chatbot",
    role: "Developer",
    company: "Oracle Telegram Chatbot · Tec de Monterrey",
    period: "Feb 2025 — Jun 2025",
    description:
      "Desarrollo de chatbot con Spring Boot integrado con Oracle Cloud Infrastructure y Telegram API. Automatización de gestión de tareas mejorando productividad y visibilidad del equipo.",
    tags: ["Java", "Spring Boot", "OCI", "Telegram API", "React"],
    current: true,
  },
  {
    id: "motor-leads",
    role: "Junior Consultant — Web Developer",
    company: "Motor Leads · Tec Toluca",
    period: "May 2024 — Jun 2024",
    description:
      "Diseño e implementación de página web con HTML/CSS en frontend y PHP/JavaScript en backend. Sistema de consulta a base de datos vía API y visualización con gráficas dinámicas.",
    tags: ["HTML/CSS", "PHP", "JavaScript", "API REST"],
    current: false,
  },
  {
    id: "compra-auto",
    role: "Digital Marketing & Online Sales",
    company: "Compra Auto Toluca",
    period: "Feb 2022 — Jun 2022",
    description:
      "Creación y gestión de anuncios en Mercado Libre. Administración de redes sociales para incrementar visibilidad de productos.",
    tags: ["Marketing Digital", "E-commerce", "Mercado Libre"],
    current: false,
  },
];

export const certifications: Certification[] = [
  {
    id: "oci-2024",
    name: "OCI 2024 Certified Foundations Associate",
    issuer: "Oracle",
    year: "2025",
  },
  {
    id: "python-specialist",
    name: "IT Specialist — Python",
    issuer: "Certiport · Pearson",
    year: "2024",
  },
  {
    id: "ccna-intro",
    name: "CCNA: Introduction to Networks",
    issuer: "Cisco",
    year: "2024",
  },
  {
    id: "ccna-switching",
    name: "CCNA: Switching, Routing & Wireless Essentials",
    issuer: "Cisco",
    year: "2024",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "AI / Machine Learning",
    color: "purple",
    skills: [
      { name: "Python", level: 90 },
      { name: "ML / Data Science", level: 80 },
      { name: "R", level: 70 },
      { name: "Matlab", level: 65 },
    ],
  },
  {
    category: "Cloud / DevOps",
    color: "teal",
    skills: [
      { name: "Oracle OCI", level: 85 },
      { name: "Docker", level: 75 },
      { name: "Kubernetes", level: 65 },
      { name: "Git", level: 85 },
    ],
  },
  {
    category: "Backend",
    color: "amber",
    skills: [
      { name: "Java · Spring Boot", level: 85 },
      { name: "SQL", level: 80 },
      { name: "C++", level: 70 },
      { name: "PHP", level: 65 },
    ],
  },
  {
    category: "Frontend",
    color: "coral",
    skills: [
      { name: "React / Next.js", level: 80 },
      { name: "JavaScript / TypeScript", level: 75 },
      { name: "HTML / CSS", level: 85 },
    ],
  },
];

export const siteConfig = {
  name: "Valentino Villegas",
  role: "Computer Technologies Engineer",
  tagline: "AI · Data Analysis · Full Stack",
  available: "Jun 2026",
  email: "valentino.villegas@outlook.com",
  linkedin: "valentino-villegas",
  github: "",
  phone: "722-370-7466",
  location: "Monterrey, México",
  bio: "Estudiante de último año en el Tec de Monterrey con especialización en AI para Data Science. Construyo soluciones que combinan inteligencia artificial, cloud y desarrollo web para resolver problemas reales.",
};
