import { notFound } from "next/navigation";
import styles from "../protected.module.css";
const labels: Record<string, string> = { projects: "Projects", skills: "Skills", profile: "Profile", messages: "Messages", settings: "Site settings" };
export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) { const { section } = await params; const title = labels[section]; if (!title) notFound(); return <main className={styles.content}><div className={styles.pageHeader}><div><p className="label">Admin workspace</p><h1>{title}</h1><div className={styles.technicalLine} /></div></div><section className={`${styles.card} ${styles.placeholderCard}`}><h2>{title}</h2><p>This screen is ready for its data-backed editor in the next phase.</p></section></main>; }
