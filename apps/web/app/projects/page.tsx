import type { Metadata } from "next";
import { Suspense } from "react";
import { fetchProfile, fetchProjects, fetchProjectsContent } from "../../lib/content";
import { ProjectsView } from "./projects-view";

export const metadata: Metadata = {
  title: "Projects | Abdullah Al Mamun",
  description: "Selected projects built and shipped by Abdullah Al Mamun, a full-stack developer.",
  openGraph: {
    title: "Projects | Abdullah Al Mamun",
    description: "Selected projects built and shipped by Abdullah Al Mamun.",
    type: "website",
  },
};

export default async function ProjectsPage() {
  const [projects, content, profile] = await Promise.all([fetchProjects(), fetchProjectsContent(), fetchProfile()]);
  return <Suspense fallback={null}><ProjectsView projects={projects} content={content} profile={profile} /></Suspense>;
}
