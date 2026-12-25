import type { AboutContent, ContactContent, HomeContent, Message, Profile, Project, ProjectsContent, SendMessageInput, Settings, SkillGroup } from "./types";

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
const contactContent: ContactContent = {
  eyebrow: "Let’s design something together. Write to", intro: "Email is the quickest way to start a conversation.", emailUnavailable: "Email not configured yet", copyLabel: "Click to copy", copiedLabel: "Copied to clipboard",
  getStartedLabel: "Get Started", getStartedLinkLabel: "Go", projectsLabel: "Projects", aboutLabel: "About", homeLabel: "Home", locationLabel: "Location", availability: "Open to junior roles & freelance projects", socialLabel: "Social",
  socials: [{ label: "GitHub", href: null }, { label: "LinkedIn", href: null }], formTitle: "Or send a message", nameLabel: "Name", emailLabel: "Email", messageLabel: "Message", namePlaceholder: "Your name", emailPlaceholder: "you@example.com", messagePlaceholder: "Tell me a little about the project", submitLabel: "Send message", sendingLabel: "Sending…", successMessage: "Thanks — your message has been sent.", errorMessage: "Please check the form and try again.", ctaLabel: "That’s all for now", ctaTitle: "Got a project in mind? Let’s talk.", ctaLinkLabel: "Back to home",
};
const aboutContent: AboutContent = {
  heroKicker: "Portfolio",
  heroTitle: "About",
  heroBody: "Full stack developer and EEE student from Dhaka, turning ideas into working products, from the database to the interface.",
  techChips: [
    { label: "Next.js", icon: "N", tone: "lime" },
    { label: "React", icon: "◎", tone: "light" },
    { label: "TypeScript", icon: "TS", tone: "muted" },
    { label: "Node.js", icon: "JS", tone: "light" },
    { label: "Express.js", icon: "ex", tone: "lime" },
    { label: "MongoDB", icon: "◒", tone: "muted" },
    { label: "Tailwind CSS", icon: "≋", tone: "light" },
    { label: "Git & GitHub", icon: "●", tone: "lime" },
    { label: "Vercel", icon: "▲", tone: "muted" },
    { label: "BetterAuth", icon: "H", tone: "light" },
  ],
  introEyebrow: "Hello",
  introTitle: "Hi, I’m Abdullah Al Mamun.",
  introLead: "I’m a full stack developer and EEE student in Dhaka. I like taking an idea from an empty database to a polished interface that people actually enjoy using.",
  introBody: "Right now I’m building projects with Next.js, Express and MongoDB, and open to junior roles and freelance work.",
  cvLabel: "Download CV",
  educationEyebrow: "Education",
  educationTitle: "BSc in Electrical and Electronic Engineering",
  educationSchool: "Presidency University, Dhaka",
  posterEyebrow: "Open to work",
  posterHeadline: "you don’t need more ideas,",
  posterAccent: "EXECUTION,",
  posterBody: "you need someone to build it",
  posterLinkLabel: "Let’s talk",
  processEyebrow: "/",
  processTitle: "How I build",
  processIntro: "A sample four-week plan for a small project.",
  processWeeks: ["Week 1", "Week 2", "Week 3", "Week 4"],
  processSteps: [
    { label: "Plan", week: 1, span: 1, tone: "lime" },
    { label: "Design", week: 1, span: 2, tone: "dark" },
    { label: "Build", week: 2, span: 2, tone: "light" },
    { label: "Ship", week: 4, span: 1, tone: "muted" },
  ],
  marqueeWords: ["Next.js", "Express", "MongoDB", "TypeScript", "Tailwind"],
  ctaLabel: "That’s all for now",
  ctaTitle: "Got a project in mind? Let’s talk.",
  ctaLinkLabel: "Get in touch",
};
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

const CONTENT_REVALIDATE_SECONDS = 60 * 60;
const CONTENT_TAGS = { projects: "content-projects", skills: "content-skills", profile: "content-profile", settings: "content-settings" } as const;
const cloneProjects = (items: Project[]) => items.map(project => ({ ...project, stack: [...project.stack] }));
const cloneSkills = (items: SkillGroup[]) => items.map(group => ({ ...group, skills: [...group.skills] }));
const cloneProfile = (): Profile => ({ ...profile, socialLinks: [], education: [], processSteps: [], openToWork: false });
const seedSettings: Settings = { siteTitle: profile.name, description: profile.bio, contactEmail: profile.email, openToWork: false, socialLinks: [], navigationLabels: {} };

async function publicContent<T>(path: string, tag: string, fallback: () => T): Promise<T> {
  const base = process.env.ADMIN_API_URL?.replace(/\/$/, "");
  if (!base) { console.error(`[content] ADMIN_API_URL is not configured; using bundled data for ${path}`); return fallback(); }
  try {
    const response = await fetch(`${base}${path}`, { next: { revalidate: CONTENT_REVALIDATE_SECONDS, tags: [tag] } });
    if (!response.ok) throw new Error(`Admin API returned ${response.status}`);
    const data = await response.json() as T | null;
    if (data === null || data === undefined) {
      console.error(`[content] Empty response for ${path}; using bundled data`);
      return fallback();
    }
    return data;
  } catch (error) {
    console.error(`[content] Failed to load ${path}; using bundled data`, error);
    return fallback();
  }
}

export async function fetchProjects(options?: { featured?: boolean }): Promise<Project[]> { const path = options?.featured ? "/api/public/projects?featured=true" : "/api/public/projects"; return publicContent<Project[]>(path, CONTENT_TAGS.projects, () => options?.featured ? cloneProjects(projects.slice(0, 3)) : cloneProjects(projects)); }
export async function fetchSkills(): Promise<SkillGroup[]> { return publicContent<SkillGroup[]>("/api/public/skills", CONTENT_TAGS.skills, () => cloneSkills(skills)); }
export async function fetchProfile(): Promise<Profile> { return publicContent<Profile>("/api/public/profile", CONTENT_TAGS.profile, cloneProfile); }
export async function fetchSettings(): Promise<Settings> { return publicContent<Settings>("/api/public/settings", CONTENT_TAGS.settings, () => ({ ...seedSettings, socialLinks: [], navigationLabels: {} })); }
export async function fetchMessages(): Promise<Message[]> { return messages.map(message => ({ ...message })); }
export async function fetchHomeContent(): Promise<HomeContent> { return { ...homeContent }; }
export async function fetchProjectsContent(): Promise<ProjectsContent> { return { ...projectsContent, filters: projectsContent.filters.map(filter => ({ ...filter })) }; }
export async function fetchAboutContent(): Promise<AboutContent> { return { ...aboutContent, techChips: aboutContent.techChips.map(chip => ({ ...chip })), processWeeks: [...aboutContent.processWeeks], processSteps: aboutContent.processSteps.map(step => ({ ...step })), marqueeWords: [...aboutContent.marqueeWords] }; }
export async function fetchContactContent(): Promise<ContactContent> { return { ...contactContent, socials: contactContent.socials.map(social => ({ ...social })) }; }
export async function sendMessage(input: SendMessageInput): Promise<void> {
  if (input.honeypot?.trim()) throw new Error("Spam submission rejected.");
  if (input.name.trim().length < 2) throw new Error("Please enter your name.");
  if (!/^\S+@\S+\.\S+$/.test(input.email.trim())) throw new Error("Please enter a valid email address.");
  if (input.message.trim().length < 10) throw new Error("Please enter a longer message.");
  const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) });
  if (response.status === 429) throw new Error("You have sent too many messages. Please wait a few minutes and try again.");
  if (!response.ok) {
    const body = await response.json().catch(() => null) as { error?: string } | null;
    throw new Error(body?.error || "We could not send your message. Please try again.");
  }
}

export type { AboutContent, ContactContent, HomeContent, Message, Profile, Project, ProjectsContent, SendMessageInput, Settings, SkillGroup } from "./types";
