import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { fetchHomeContent, fetchProfile, fetchProjects, fetchSettings, fetchSkills } from "../lib/content";
import { ImageReveal, Reveal, TextReveal } from "@portfolio/ui";
import styles from "./home.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await fetchSettings();
  const title = `${settings.siteTitle || "Abdullah Al Mamun"} | Full Stack Developer`;
  const description = settings.description || "Abdullah Al Mamun builds full-stack web products from the database to the interface.";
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

type ProjectItem = Awaited<ReturnType<typeof fetchProjects>>[number];

function ProjectCard({ project, index, total }: { project: ProjectItem; index: number; total: number }) {
  return <Reveal>
    <Link href={project.href} className={styles.projectCard} aria-label={`View ${project.name} projects`}>
      <div className={styles.projectMedia}>
        <Image src={project.image} alt={`${project.name} project preview placeholder`} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 45vw" />
        <span className={styles.projectIndex}>{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
      </div>
      <div className={styles.projectMeta}>
        <span className={styles.projectArrow} aria-hidden="true">→</span>
        <div><h3 className={styles.projectName}>{project.name}</h3><p className={styles.projectStack}>{project.stack.join(" · ")}</p></div>
      </div>
    </Link>
  </Reveal>;
}

export default async function HomePage() {
  const [content, profile, projects, skills, settings] = await Promise.all([fetchHomeContent(), fetchProfile(), fetchProjects({ featured: true }), fetchSkills(), fetchSettings()]);
  const ctaEmail = settings.contactEmail || profile.email;
  return <main className={styles.home}>
    <section className={styles.hero} aria-labelledby="home-title">
      <div className={`${styles.container} ${styles.heroInner}`}>
        <div className={styles.heroPortrait}>
          <span className="label">{content.heroLabel}</span>
          <ImageReveal className={styles.portraitFrame}>
            <Image src="/portrait-placeholder.svg" alt={`${profile.name} portrait placeholder`} fill sizes="(max-width: 639px) 110px, 280px" priority />
          </ImageReveal>
        </div>
        <h1 id="home-title" className={styles.heroTitle}><TextReveal>{content.heroTitle}</TextReveal></h1>
        <span className={styles.heroOrnament} aria-hidden="true" />
      </div>
    </section>

    <section className={`${styles.container} ${styles.intro}`} aria-labelledby="intro-title">
      <Reveal><h2 id="intro-title" className="sr-only">{content.introLabel}</h2><p className={styles.introCopy}>{profile.bio} {content.introBody}</p></Reveal>
      <Reveal className={styles.introSide}><p>{content.locationPrefix} {profile.location}. {content.locationBody}</p><Link href="/about" className={styles.roundLink}>{content.introLinkLabel}<span aria-hidden="true">→</span></Link></Reveal>
    </section>

    <section className={`${styles.container} ${styles.section}`} aria-labelledby="work-title">
      <span className={styles.rings} aria-hidden="true" />
      <Reveal className={styles.sectionHeading}><div><p className={`label ${styles.sectionLabel}`}>{content.selectedWorkLabel}</p><h2 id="work-title" className={styles.sectionTitle}>{content.selectedWorkTitle}</h2><div className={styles.rule} aria-hidden="true" /></div></Reveal>
      <div className={styles.projectsGrid}>{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} total={projects.length} />)}</div>
      <div className={styles.centerLink}><Link href="/projects" className={styles.outlineButton}>{content.selectedWorkLinkLabel}</Link></div>
    </section>

    <section className={styles.skillsSection} aria-labelledby="skills-title">
      <div className={styles.container}>
        <Reveal className={styles.skillsHeading}><p className={`label ${styles.sectionLabel}`}>• {content.skillsLabel}</p><h2 id="skills-title" className={styles.sectionTitle}>{content.skillsTitle}</h2><p className={styles.skillsIntro}>{content.skillsIntro}</p></Reveal>
        <div className={styles.skillGrid}>{skills.map((skill, index) => <Reveal key={skill.id} className={styles.skillCard}><span className={styles.skillIndex}>{String(index + 1).padStart(2, "0")}</span><span className={styles.skillBadge} aria-hidden="true">{skill.icon}</span><h3 className={styles.skillName}>{skill.name}</h3><p className={styles.skillSummary}>{skill.summary}</p><div className={styles.skillChips}>{skill.skills.map(item => <span key={item} className={styles.skillChip}>{item}</span>)}</div></Reveal>)}</div>
      </div>
    </section>

    <section className={`${styles.container} ${styles.cta}`} aria-labelledby="cta-title">
      <span className={styles.rings} aria-hidden="true" />
      <div className={styles.ctaInner}><Reveal><p className="label">{content.ctaLabel}</p><h2 id="cta-title" className={styles.ctaTitle}>{content.ctaTitle}</h2></Reveal><Reveal><Link href="/contact" className={styles.ctaButton}>{content.ctaLinkLabel}</Link></Reveal></div>
      <div className={styles.ctaMeta}><span>Email<strong>{ctaEmail}</strong></span><span>Location<strong>{profile.location}</strong></span></div>
    </section>
  </main>;
}
