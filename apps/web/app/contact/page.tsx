import type { Metadata } from "next";
import { fetchContactContent, fetchProfile, fetchSettings } from "../../lib/content";
import ContactView from "./contact-view";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await fetchSettings();
  const title = `Contact | ${settings.siteTitle || "Abdullah Al Mamun"}`;
  const description = settings.description || "Start a conversation with Abdullah Al Mamun about a web project, junior role, or freelance collaboration.";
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

export default async function ContactPage() {
  const [content, profile, settings] = await Promise.all([fetchContactContent(), fetchProfile(), fetchSettings()]);
  const viewProfile = settings.contactEmail ? { ...profile, email: settings.contactEmail } : profile;
  const nav = settings.navigationLabels || {};
  const viewContent = {
    ...content,
    ...(settings.socialLinks.length > 0 ? { socials: settings.socialLinks } : {}),
    ...(nav.projects ? { projectsLabel: nav.projects } : {}),
    ...(nav.about ? { aboutLabel: nav.about } : {}),
    ...(nav.home ? { homeLabel: nav.home } : {}),
  };
  return <ContactView content={viewContent} profile={viewProfile} />;
}
