import type { HomeContent, Message, Profile, Project, ProjectsContent, SkillGroup } from "./types";

const projects: Project[] = [
  { id: "devstack", name: "DevStack", summary: "A developer workspace for shipping full-stack products.", stack: ["React", "TypeScript", "Tailwind"], category: "frontend", href: "/projects", image: "/project-placeholder.svg", liveUrl: null, sourceUrl: null },
  { id: "bazardor", name: "Bazardor", summary: "A marketplace experience with a focused product flow.", stack: ["Next.js", "BetterAuth"], category: "full-stack", href: "/projects", image: "/project-placeholder.svg", liveUrl: null, sourceUrl: null },
  { id: "studiospace", name: "StudioSpace", summary: "A booking platform for creative spaces and teams.", stack: ["Full stack", "Bookings"], category: "full-stack", href: "/projects", image: "/project-placeholder.svg", liveUrl: null, sourceUrl: null },
  { id: "fixmate", name: "FixMate", summary: "A service platform connecting people with trusted help.", stack: ["Full stack", "Stripe"], category: "full-stack", href: "/projects", image: "/project-placeholder.svg", liveUrl: null, sourceUrl: null },
];

const skills: SkillGroup[] = [
  { id: "frontend", icon: "⌘", name: "Front-End Development", summary: "Responsive interfaces and reusable components.", skills: ["React", "Next.js", "TypeScript"] },
  { id: "styling", icon: "◉", name: "Styling & Design", summary: "Clean, consistent layouts.", skills: ["Tailwind CSS", "Flexbox", "Grid"] },
  { id: "languages", icon: "{}", name: "Programming Languages", summary: "The foundation of everything I build.", skills: ["JavaScript", "TypeScript"] },
  { id: "deployment", icon: "⌁", name: "Version Control & Deployment", summary: "Shipping and sharing my work.", skills: ["Git", "GitHub", "Vercel"] },
  { id: "backend", icon: "▤", name: "Back-End Development", summary: "APIs, authentication and server logic.", skills: ["Node.js", "Express.js", "BetterAuth"] },
  { id: "database", icon: "◌", name: "Database Management", summary: "Modeling and storing data.", skills: ["MongoDB", "Mongoose"] },
];

const profile: Profile = { name: "Abdullah Al Mamun", role: "Full Stack Developer", location: "Dhaka, Bangladesh", bio: "I build full stack web apps with Next.js, Express and MongoDB.", email: "[YOUR EMAIL]" };
const messages: Message[] = [];
const projectsContent: ProjectsContent = {
  eyebrow: "Selected work",
  title: "Projects I’ve built and shipped",
  filters: [
    { label: "All", value: "all" },
    { label: "Full stack", value: "full-stack" },
    { label: "Frontend", value: "frontend" },
  ],
  liveLabel: "Live site",
  sourceLabel: "Source",
  unavailableLabel: "Not published yet",
  ctaLabel: "That’s all for now",
  ctaTitle: "Got a project in mind? Let’s talk.",
  ctaLinkLabel: "Get in touch",
};
const homeContent: HomeContent = {
  heroLabel: "Portrait",
  heroTitle: "Full Stack Developer",
  introLabel: "Intro",
  introLinkLabel: "More about me",
  introBody: "As a student, I’m always learning and building new ideas.",
  locationPrefix: "Based in",
  locationBody: "Open to junior developer roles and freelance projects.",
  selectedWorkLabel: "Projects I’ve built",
  selectedWorkTitle: "Selected Works",
  selectedWorkLinkLabel: "Explore more",
  skillsLabel: "Toolbox",
  skillsTitle: "Skills I build with",
  skillsIntro: "The tools I use to take an idea from the database all the way to the interface.",
  ctaLabel: "That’s all for now",
  ctaTitle: "Got a project in mind? Let’s talk.",
  ctaLinkLabel: "Get in touch",
};

export async function fetchProjects(): Promise<Project[]> { return projects.map(project => ({ ...project, stack: [...project.stack] })); }
export async function fetchSkills(): Promise<SkillGroup[]> { return skills.map(group => ({ ...group, skills: [...group.skills] })); }
export async function fetchProfile(): Promise<Profile> { return { ...profile }; }
export async function fetchMessages(): Promise<Message[]> { return messages.map(message => ({ ...message })); }
export async function fetchHomeContent(): Promise<HomeContent> { return { ...homeContent }; }
export async function fetchProjectsContent(): Promise<ProjectsContent> { return { ...projectsContent, filters: projectsContent.filters.map(filter => ({ ...filter })) }; }

export type { HomeContent, Message, Profile, Project, ProjectsContent, SkillGroup } from "./types";
