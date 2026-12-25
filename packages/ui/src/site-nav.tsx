"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { usePathname } from "next/navigation";

type IconProps = { size?: number };

function OutlineIcon({ children, size = 20 }: IconProps & { children: ReactNode }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
}

function HomeIcon(props: IconProps) { return <OutlineIcon {...props}><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9" /><path d="M9 20v-6h6v6" /></OutlineIcon>; }
function ProjectsIcon(props: IconProps) { return <OutlineIcon {...props}><rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><rect x="14" y="14" width="6" height="6" /></OutlineIcon>; }
function AboutIcon(props: IconProps) { return <OutlineIcon {...props}><circle cx="12" cy="8" r="3" /><path d="M4 20c.8-3.4 3.3-5 8-5s7.2 1.6 8 5" /></OutlineIcon>; }
function ContactIcon(props: IconProps) { return <OutlineIcon {...props}><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></OutlineIcon>; }
function MoonIcon(props: IconProps) { return <OutlineIcon {...props}><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" /><path d="M17 4v3M15.5 5.5h3" /></OutlineIcon>; }
function SunIcon(props: IconProps) { return <OutlineIcon {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></OutlineIcon>; }

const links = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/projects", label: "Projects", Icon: ProjectsIcon },
  { href: "/about", label: "About", Icon: AboutIcon },
  { href: "/contact", label: "Contact", Icon: ContactIcon },
];

function switchTheme(next: "light" | "dark", event: MouseEvent<HTMLButtonElement>, setTheme: (theme: string) => void) {
  const x = event.clientX || window.innerWidth / 2;
  const y = event.clientY || window.innerHeight / 2;
  document.documentElement.style.setProperty("--theme-x", `${x}px`);
  document.documentElement.style.setProperty("--theme-y", `${y}px`);
  if (!document.startViewTransition) {
    setTheme(next);
    return;
  }
  document.documentElement.classList.add("theme-transitioning");
  const transition = document.startViewTransition(() => setTheme(next));
  void transition.finished.finally(() => document.documentElement.classList.remove("theme-transitioning"));
}

export function SiteNav({ labels }: { labels?: Record<string, string> } = {}) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); const onScroll = () => setScrolled(current => window.scrollY > 80 ? true : window.scrollY < 20 ? false : current); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  const dark = mounted && resolvedTheme === "dark";
  return <motion.nav layout={reduce ? false : true} className={`floating-nav ${scrolled ? "floating-nav--bottom" : "floating-nav--top"}`} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }} aria-label="Primary navigation">
    {links.map(({ href, label: defaultLabel, Icon }) => { const label = labels?.[defaultLabel.toLowerCase()] || labels?.[href] || defaultLabel; const active = pathname === href; return <a key={href} href={href} className={`nav-item ${active ? "nav-item--active" : ""}`} aria-label={label} aria-current={active ? "page" : undefined} data-tooltip={label}>{active && <motion.span layout={reduce ? false : true} layoutId="active-nav-pill" className="active-nav-pill" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }} />}<span className="nav-icon"><Icon size={20} /></span>{active && <motion.span layout={reduce ? false : true} layoutId="active-nav-label" className="nav-label" transition={reduce ? { duration: 0 } : undefined}>{label}</motion.span>}</a>; })}
    <span className="nav-divider" aria-hidden="true" />
    <button className="nav-item nav-theme" onClick={(event) => switchTheme(dark ? "light" : "dark", event, setTheme)} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} data-tooltip="Theme"><span className="nav-icon"><AnimatePresence mode="wait" initial={false}>{dark ? <motion.span key="sun" initial={reduce ? false : { rotate: -90, opacity: 0 }} animate={reduce ? {} : { rotate: 0, opacity: 1 }} exit={reduce ? {} : { rotate: 90, opacity: 0 }}><SunIcon /></motion.span> : <motion.span key="moon" initial={reduce ? false : { rotate: 90, opacity: 0 }} animate={reduce ? {} : { rotate: 0, opacity: 1 }} exit={reduce ? {} : { rotate: -90, opacity: 0 }}><MoonIcon /></motion.span>}</AnimatePresence></span></button>
  </motion.nav>;
}
