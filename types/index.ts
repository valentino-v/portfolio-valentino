// Tipos principales del portafolio

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  category: "ai" | "web" | "cloud" | "backend";
  featured: boolean;
  links: {
    github?: string;
    demo?: string;
  };
  tech: string[];
  date: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
  current: boolean;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface SkillGroup {
  category: string;
  color: "purple" | "teal" | "amber" | "coral";
  skills: {
    name: string;
    level: number; // 0-100
  }[];
}
