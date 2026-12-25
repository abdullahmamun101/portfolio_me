import { ensureIndexes, collections } from "../lib/db";
import { fetchAboutContent, fetchProfile, fetchProjects, fetchSkills } from "../../web/lib/content";

async function main() {
  await ensureIndexes();
  const [projects, skills, profile, about] = await Promise.all([fetchProjects(), fetchSkills(), fetchProfile(), fetchAboutContent()]);
  const { projects: projectCollection, skills: skillCollection, profile: profileCollection, settings } = collections();
  const now = new Date();
  for (const [order, project] of projects.entries()) {
    await projectCollection.updateOne({ slug: project.id }, { $set: { slug: project.id, title: project.name, summary: project.summary, category: project.category, published: true, featured: order < 3, order, tech: project.stack, imageUrl: project.image ?? undefined, liveUrl: project.liveUrl ?? undefined, sourceUrl: project.sourceUrl ?? undefined, updatedAt: now }, $setOnInsert: { createdAt: now } }, { upsert: true });
  }
  for (const [order, skill] of skills.entries()) {
    await skillCollection.updateOne({ name: skill.name }, { $set: { name: skill.name, summary: skill.summary, skills: skill.skills, icon: skill.icon, group: skill.name, order, updatedAt: now } }, { upsert: true });
  }
  await profileCollection.updateOne({ key: "profile" }, { $set: { key: "profile", name: profile.name, role: profile.role, bio: profile.bio, location: profile.location, email: profile.email, education: [{ title: about.educationTitle, school: about.educationSchool }], processSteps: about.processSteps.map((item) => ({ label: item.label, week: item.week, span: item.span, tone: item.tone })), updatedAt: now }, $setOnInsert: { openToWork: false, socialLinks: [] } }, { upsert: true });
  await settings.updateOne({ key: "settings" }, { $set: { key: "settings", siteTitle: profile.name, description: profile.bio, contactEmail: profile.email, updatedAt: now }, $setOnInsert: { openToWork: false, socialLinks: [], navigationLabels: {}, maintenance: false } }, { upsert: true });
  console.log(`Content seed complete: ${projects.length} projects, ${skills.length} skills.`);
}

main().catch((error) => { console.error(error instanceof Error ? error.message : "Content seed failed."); process.exitCode = 1; });
