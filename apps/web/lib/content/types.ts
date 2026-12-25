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
