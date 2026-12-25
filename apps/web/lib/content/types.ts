export type Project = {
  id: string;
  name: string;
  summary: string;
  stack: string[];
  href: string;
};

export type SkillGroup = {
  id: string;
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
