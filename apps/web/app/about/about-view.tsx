"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ImageReveal, Reveal } from "@portfolio/ui";
import type { AboutContent, Profile } from "../../lib/content";
import styles from "./about.module.css";

function TechChip({ label, icon, tone }: AboutContent["techChips"][number]) {
  return <span className={`${styles.techChip} ${styles[`chip${tone[0].toUpperCase()}${tone.slice(1)}`]}`}><b aria-hidden="true">{icon}</b>{label}</span>;
}

function Marquee({ words, reduce }: { words: string[]; reduce: boolean }) {
  const content = [...words, ...words];
  if (reduce) return <div className={styles.marqueeStatic}>{words.map(word => <span key={word}>{word}</span>)}</div>;
  return <div className={styles.marqueeViewport} aria-label={words.join(", ")}><div className={styles.marqueeTrack}>{content.map((word, index) => <span key={`${word}-${index}`}>{word}<i aria-hidden="true">•</i></span>)}</div></div>;
}

export function AboutView({ content, profile }: { content: AboutContent; profile: Profile }) {
  const reduce = useReducedMotion() ?? false;
  return <main className={styles.page}>
    <section className={styles.hero} aria-labelledby="about-title">
      <div className={styles.heroTop}><span>{profile.name.toUpperCase()}</span><span>{content.heroKicker.toUpperCase()}</span><span>02</span></div>
      <div className={styles.container}>
        <div className={styles.chips}>{content.techChips.map(chip => <TechChip key={chip.label} {...chip} />)}</div>
        <Reveal><h1 id="about-title" className={styles.heroTitle}><span>Ab</span><span className={styles.heroPortrait}><Image src="/portrait-placeholder.svg" alt={`${profile.name} portrait placeholder`} fill sizes="(max-width: 639px) 110px, 150px" priority /></span><span>ut</span></h1><p className={styles.heroBody}>{content.heroBody}</p></Reveal>
      </div>
    </section>

    <section className={`${styles.container} ${styles.intro}`} aria-labelledby="hello-title">
      <ImageReveal className={styles.introPortrait}><Image src="/portrait-placeholder.svg" alt={`${profile.name} portrait placeholder`} fill sizes="(max-width: 639px) 100vw, 42vw" /></ImageReveal>
      <Reveal className={styles.introCopy}><p className="label">{content.introEyebrow}</p><h2 id="hello-title">{content.introTitle}</h2><p>{content.introLead}</p><p>{content.introBody}</p><span className={styles.cvButton} aria-disabled="true">{content.cvLabel}</span><div className={styles.education}><p className="label">{content.educationEyebrow}</p><h3>{content.educationTitle}</h3><p>{content.educationSchool}</p></div></Reveal>
    </section>

    <section className={`${styles.container} ${styles.posterSection}`} aria-labelledby="poster-title">
      <Reveal className={styles.poster}>
        <div className={styles.posterHeader}><span>{profile.name}</span><span>{profile.role}</span><span className={styles.posterRings} aria-hidden="true" /></div>
        <p className={styles.posterEyebrow}>{content.posterEyebrow}</p><h2 id="poster-title">{content.posterHeadline}<em>{content.posterAccent}</em></h2><p className={styles.posterBody}>{content.posterBody} <strong>{content.posterLinkLabel}</strong><br /><span>from the database to the interface.</span></p>
        <span className={styles.posterCv} aria-disabled="true">{content.cvLabel}</span><Link href="/contact" className={styles.posterContact}>Say hello <span aria-hidden="true">↗</span></Link>
      </Reveal>
    </section>

    <section className={`${styles.container} ${styles.process}`} aria-labelledby="process-title">
      <Reveal><p className={styles.processEyebrow}>{content.processEyebrow} <span>{content.processTitle}</span></p><p className={styles.processIntro}>{content.processIntro}</p></Reveal>
      <div className={styles.timeline}>
        <div className={styles.weekRow}>{content.processWeeks.map(week => <span key={week}>{week}</span>)}</div>
        {content.processSteps.map(step => <motion.div key={step.label} className={`${styles.processStep} ${styles[`step${step.tone[0].toUpperCase()}${step.tone.slice(1)}`]}`} style={{ gridColumn: `${step.week} / span ${step.span}` }} initial={reduce ? false : { opacity: 0, scaleX: .75, x: -24 }} whileInView={reduce ? undefined : { opacity: 1, scaleX: 1, x: 0 }} viewport={{ once: true, amount: .4 }} transition={{ duration: .65, ease: [0.22, 1, 0.36, 1] }}>{step.label}<span aria-hidden="true">○</span></motion.div>)}
      </div>
      <span className={styles.processLine} aria-hidden="true" />
    </section>

    <section className={styles.marquee} aria-label="Technologies"><Marquee words={content.marqueeWords} reduce={reduce} /></section>

    <section className={`${styles.container} ${styles.cta}`} aria-labelledby="cta-title"><span className={styles.ctaRings} aria-hidden="true" /><Reveal><p className="label">{content.ctaLabel}</p><h2 id="cta-title">{content.ctaTitle}</h2></Reveal><Reveal><Link href="/contact" className={styles.ctaButton}>{content.ctaLinkLabel}</Link></Reveal><div className={styles.ctaMeta}><span>Email<strong>{profile.email}</strong></span><span>Location<strong>{profile.location}</strong></span></div></section>
  </main>;
}
