import type { Message, Profile, Project, SkillGroup } from "./types";

const projects: Project[] = [
  { id: "devstack", name: "DevStack", summary: "A developer workspace for shipping full-stack products.", stack: ["React", "TypeScript", "Tailwind"], href: "/projects/devstack" },
  { id: "bazardor", name: "Bazardor", summary: "A marketplace experience with a focused product flow.", stack: ["Next.js", "BetterAuth"], href: "/projects/bazardor" },
  { id: "studiospace", name: "StudioSpace", summary: "A booking platform for creative spaces and teams.", stack: ["Full stack", "Bookings"], href: "/projects/studiospace" },
  { id: "fixmate", name: "FixMate", summary: "A service platform connecting people with trusted help.", stack: ["Full stack", "Stripe"], href: "/projects/fixmate" },
];

const skills: SkillGroup[] = [
  { id: "frontend", name: "Front-End Development", summary: "Responsive interfaces and reusable components.", skills: ["React", "Next.js", "TypeScript"] },
  { id: "styling", name: "Styling & Design", summary: "Clean, consistent layouts.", skills: ["Tailwind CSS", "Flexbox", "Grid"] },
  { id: "languages", name: "Programming Languages", summary: "The foundation of everything I build.", skills: ["JavaScript", "TypeScript"] },
  { id: "deployment", name: "Version Control & Deployment", summary: "Shipping and sharing my work.", skills: ["Git", "GitHub", "Vercel"] },
  { id: "backend", name: "Back-End Development", summary: "APIs, authentication and server logic.", skills: ["Node.js", "Express.js", "BetterAuth"] },
  { id: "database", name: "Database Management", summary: "Modeling and storing data.", skills: ["MongoDB", "Mongoose"] },
];

const profile: Profile = { name: "Abdullah Al Mamun", role: "Full Stack Developer", location: "Dhaka, Bangladesh", bio: "I build full stack web apps with Next.js, Express and MongoDB.", email: "[YOUR EMAIL]" };
const messages: Message[] = [];

export async function fetchProjects(): Promise<Project[]> { return projects.map(project => ({ ...project, stack: [...project.stack] })); }
export async function fetchSkills(): Promise<SkillGroup[]> { return skills.map(group => ({ ...group, skills: [...group.skills] })); }
export async function fetchProfile(): Promise<Profile> { return { ...profile }; }
export async function fetchMessages(): Promise<Message[]> { return messages.map(message => ({ ...message })); }

export type { Message, Profile, Project, SkillGroup } from "./types";
