import type { AboutContent, ContactContent, HomeContent, Message, Profile, Project, ProjectsContent, SendMessageInput, SkillGroup } from "./types";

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
  socials: [{ label: "GitHub", href: null }, { label: "LinkedIn", href: null }], formTitle: "Or send a message", nameLabel: "Name", emailLabel: "Email", messageLabel: "Message", namePlaceholder: "Your name", emailPlaceholder: "you@example.com", messagePlaceholder: "Tell me a little about the project", submitLabel: "Send message", sendingLabel: "Sending…", successMessage: "Thanks — your message is ready to be connected to the admin inbox.", errorMessage: "Please check the form and try again.", ctaLabel: "That’s all for now", ctaTitle: "Got a project in mind? Let’s talk.", ctaLinkLabel: "Back to home",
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

export async function fetchProjects(): Promise<Project[]> { return projects.map(project => ({ ...project, stack: [...project.stack] })); }
export async function fetchSkills(): Promise<SkillGroup[]> { return skills.map(group => ({ ...group, skills: [...group.skills] })); }
export async function fetchProfile(): Promise<Profile> { return { ...profile }; }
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
  await Promise.resolve();
}

export type { AboutContent, ContactContent, HomeContent, Message, Profile, Project, ProjectsContent, SendMessageInput, SkillGroup } from "./types";
