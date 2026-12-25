import type { Metadata } from "next";
import { Suspense } from "react";
import { fetchProfile, fetchProjects, fetchProjectsContent, fetchSettings } from "../../lib/content";
import { ProjectsView } from "./projects-view";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await fetchSettings();
  const title = `Projects | ${settings.siteTitle || "Abdullah Al Mamun"}`;
  const description = settings.description || "Selected projects built and shipped by Abdullah Al Mamun, a full-stack developer.";
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function ProjectsPage() {
  const [projects, content, profile, settings] = await Promise.all([fetchProjects(), fetchProjectsContent(), fetchProfile(), fetchSettings()]);
  const viewProfile = settings.contactEmail ? { ...profile, email: settings.contactEmail } : profile;
  return <Suspense fallback={null}><ProjectsView projects={projects} content={content} profile={viewProfile} /></Suspense>;
}
