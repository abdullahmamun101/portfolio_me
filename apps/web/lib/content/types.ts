export type Project = {
  id: string;
  name: string;
  summary: string;
  stack: string[];
  category: "full-stack" | "frontend";
  href: string;
  image: string;
  liveUrl: string | null;
  sourceUrl: string | null;
};

export type SkillGroup = {
  id: string;
  icon: string;
  name: string;
  summary: string;
  skills: string[];
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  bio: string;
  email: string;
  socialLinks?: { label: string; href: string }[];
  portraitUrl?: string | null;
  cvUrl?: string | null;
  education?: { title: string; school: string }[];
  processSteps?: { label: string; week: number; span: number; tone: string }[];
  openToWork?: boolean;
};

export type Settings = {
  siteTitle: string;
  description: string;
  contactEmail: string;
  openToWork: boolean;
  socialLinks: { label: string; href: string }[];
  navigationLabels: Record<string, string>;
};

export type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  createdAt: string;
  read: boolean;
};

export type HomeContent = {
  heroLabel: string;
  heroTitle: string;
  introLabel: string;
  introLinkLabel: string;
  introBody: string;
  locationPrefix: string;
  locationBody: string;
  selectedWorkLabel: string;
  selectedWorkTitle: string;
  selectedWorkLinkLabel: string;
  skillsLabel: string;
  skillsTitle: string;
  skillsIntro: string;
  ctaLabel: string;
  ctaTitle: string;
  ctaLinkLabel: string;
};

export type ProjectsContent = {
  eyebrow: string;
  title: string;
  filters: { label: string; value: "all" | Project["category"] }[];
  liveLabel: string;
  sourceLabel: string;
  unavailableLabel: string;
  ctaLabel: string;
  ctaTitle: string;
  ctaLinkLabel: string;
};

export type ContactSocial = { label: string; href: string | null };
export type ContactContent = {
  eyebrow: string; intro: string; emailUnavailable: string; copyLabel: string; copiedLabel: string;
  getStartedLabel: string; getStartedLinkLabel: string; projectsLabel: string; aboutLabel: string; homeLabel: string;
  locationLabel: string; availability: string; socialLabel: string; socials: ContactSocial[];
  formTitle: string; nameLabel: string; emailLabel: string; messageLabel: string; namePlaceholder: string;
  emailPlaceholder: string; messagePlaceholder: string; submitLabel: string; sendingLabel: string;
  successMessage: string; errorMessage: string; ctaLabel: string; ctaTitle: string; ctaLinkLabel: string;
};
export type SendMessageInput = { name: string; email: string; message: string; honeypot?: string };

export type AboutTechChip = {
  label: string;
  icon: string;
  tone: "lime" | "light" | "muted";
};

export type AboutProcessStep = {
  label: string;
  week: number;
  span: number;
  tone: "lime" | "dark" | "light" | "muted";
};

export type AboutContent = {
  heroKicker: string;
  heroTitle: string;
  heroBody: string;
  techChips: AboutTechChip[];
  introEyebrow: string;
  introTitle: string;
  introLead: string;
  introBody: string;
  cvLabel: string;
  educationEyebrow: string;
  educationTitle: string;
  educationSchool: string;
  posterEyebrow: string;
  posterHeadline: string;
  posterAccent: string;
  posterBody: string;
  posterLinkLabel: string;
  processEyebrow: string;
  processTitle: string;
  processIntro: string;
  processWeeks: string[];
  processSteps: AboutProcessStep[];
  marqueeWords: string[];
  ctaLabel: string;
  ctaTitle: string;
  ctaLinkLabel: string;
};
