import type { Metadata } from "next";
import { fetchContactContent, fetchProfile } from "../../lib/content";
import ContactView from "./contact-view";

export const metadata: Metadata = { title: "Contact | Abdullah Al Mamun", description: "Start a conversation with Abdullah Al Mamun about a web project, junior role, or freelance collaboration.", openGraph: { title: "Contact | Abdullah Al Mamun", description: "Start a conversation about a web project, junior role, or freelance collaboration.", type: "website" } };

export default async function ContactPage() {
  const [content, profile] = await Promise.all([fetchContactContent(), fetchProfile()]);
  return <ContactView content={content} profile={profile} />;
}
