import type { Metadata } from "next";
import { fetchAboutContent, fetchProfile } from "../../lib/content";
import { AboutView } from "./about-view";

export const metadata: Metadata = {
  title: "About | Abdullah Al Mamun",
  description: "Learn about Abdullah Al Mamun, a full-stack developer and EEE student from Dhaka.",
  openGraph: {
    title: "About | Abdullah Al Mamun",
    description: "A full-stack developer and EEE student turning ideas into working products.",
    type: "website",
  },
};

export default async function AboutPage() {
  const [content, profile] = await Promise.all([fetchAboutContent(), fetchProfile()]);
  return <AboutView content={content} profile={profile} />;
}
