"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal, TextReveal } from "@portfolio/ui";
import type { Profile, Project, ProjectsContent } from "../../lib/content";
import styles from "./projects.module.css";

type FilterValue = ProjectsContent["filters"][number]["value"];

function ProjectLinks({ project, content }: { project: Project; content: ProjectsContent }) {
  return <div className={styles.projectLinks} aria-label={`${project.name} links`}>
    {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer" className={styles.projectLink}>{content.liveLabel}<span aria-hidden="true">↗</span></a> : <span className={styles.projectUnavailable}>{content.liveLabel} · {content.unavailableLabel}</span>}
    {project.sourceUrl ? <a href={project.sourceUrl} target="_blank" rel="noreferrer" className={styles.projectLink}>{content.sourceLabel}<span aria-hidden="true">↗</span></a> : <span className={styles.projectUnavailable}>{content.sourceLabel} · {content.unavailableLabel}</span>}
  </div>;
}

function ProjectCard({ project, index, total, content }: { project: Project; index: number; total: number; content: ProjectsContent }) {
  return <motion.article layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className={styles.projectCard}>
    <Link href={project.href} className={styles.projectPreview} aria-label={`Open ${project.name} project`}>
      <div className={styles.browserBar} aria-hidden="true"><i /><i /><i /><span /></div>
      <div className={styles.previewBody}><Image src={project.image} alt={`${project.name} project preview`} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 45vw" /><span className={styles.projectIndex}>{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span></div>
    </Link>
    <div className={styles.projectMeta}>
      <div className={styles.projectTitleRow}><Link href={project.href} className={styles.projectTitle}><span className={styles.projectArrow} aria-hidden="true">→</span>{project.name}</Link></div>
      <p className={styles.projectSummary}>{project.summary}</p>
      <p className={styles.projectStack}>{project.stack.join(" · ")}</p>
      <ProjectLinks project={project} content={content} />
    </div>
  </motion.article>;
}

export function ProjectsView({ projects, content, profile }: { projects: Project[]; content: ProjectsContent; profile: Profile }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const reduce = useReducedMotion();
  const rawFilter = searchParams.get("filter") as FilterValue | null;
  const selectedFilter = content.filters.some(filter => filter.value === rawFilter) ? rawFilter ?? "all" : "all";
  const visibleProjects = selectedFilter === "all" ? projects : projects.filter(project => project.category === selectedFilter);

  function selectFilter(value: FilterValue) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") params.delete("filter");
    else params.set("filter", value);
    router.replace(params.size ? `${pathname}?${params.toString()}` : pathname, { scroll: false });
  }

  return <main className={styles.page}>
    <section className={styles.hero} aria-labelledby="projects-title">
      <div className={styles.container}>
        <Reveal><p className="label">{content.eyebrow}</p><h1 id="projects-title" className={styles.heroTitle}><TextReveal>{content.title}</TextReveal></h1></Reveal>
        <span className={styles.heroRings} aria-hidden="true" />
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {content.filters.map(filter => <button key={filter.value} type="button" className={`${styles.filter} ${selectedFilter === filter.value ? styles.filterActive : ""}`} aria-pressed={selectedFilter === filter.value} onClick={() => selectFilter(filter.value)}>{filter.label}</button>)}
        </div>
      </div>
    </section>
    <section className={`${styles.container} ${styles.projectGrid}`} aria-live="polite" aria-label="Project results">
      <AnimatePresence mode="popLayout" initial={!reduce}>
        {visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} total={visibleProjects.length} content={content} />)}
      </AnimatePresence>
      {visibleProjects.length === 0 ? <motion.div className={styles.emptyState} initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} role="status"><span className={styles.emptyMark} aria-hidden="true">+</span><h2>No projects in this filter yet.</h2><p>Try another category or return to all projects.</p><button type="button" className={styles.outlineButton} onClick={() => selectFilter("all")}>View all projects</button></motion.div> : null}
    </section>
    <section className={`${styles.container} ${styles.cta}`} aria-labelledby="cta-title">
      <span className={styles.ctaRings} aria-hidden="true" />
      <Reveal><p className="label">{content.ctaLabel}</p><h2 id="cta-title" className={styles.ctaTitle}>{content.ctaTitle}</h2></Reveal>
      <Reveal><Link href="/contact" className={styles.ctaButton}>{content.ctaLinkLabel}</Link></Reveal>
      <div className={styles.ctaMeta}><span>Email<strong>{profile.email}</strong></span><span>Location<strong>{profile.location}</strong></span></div>
    </section>
  </main>;
}
