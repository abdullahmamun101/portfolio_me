import type { Metadata } from "next";
import { fetchAboutContent, fetchProfile, fetchSettings } from "../../lib/content";
import { AboutView } from "./about-view";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await fetchSettings();
  const title = `About | ${settings.siteTitle || "Abdullah Al Mamun"}`;
  const description = settings.description || "Learn about Abdullah Al Mamun, a full-stack developer and EEE student from Dhaka.";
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

export default async function AboutPage() {
  const [content, profile, settings] = await Promise.all([fetchAboutContent(), fetchProfile(), fetchSettings()]);
  const viewProfile = settings.contactEmail ? { ...profile, email: settings.contactEmail } : profile;
  return <AboutView content={content} profile={viewProfile} />;
}
