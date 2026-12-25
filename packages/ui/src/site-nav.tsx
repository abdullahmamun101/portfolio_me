"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MoonStar, Sun, House, Grid2X2, UserRound, Mail } from "lucide-react";

const links = [
  { href: "/", label: "Home", Icon: House },
  { href: "/projects", label: "Projects", Icon: Grid2X2 },
  { href: "/about", label: "About", Icon: UserRound },
  { href: "/contact", label: "Contact", Icon: Mail },
];

export function SiteNav() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); const onScroll = () => setScrolled(window.scrollY > 80 ? true : window.scrollY < 20 ? false : scrolled); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, [scrolled]);
  const dark = mounted && resolvedTheme === "dark";
  return <motion.nav layout className={`floating-nav ${scrolled ? "floating-nav--bottom" : "floating-nav--top"}`} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }} aria-label="Primary navigation">
    {links.map(({ href, label, Icon }) => { const active = pathname === href; return <a key={href} href={href} className={`nav-item ${active ? "nav-item--active" : ""}`} aria-label={label} aria-current={active ? "page" : undefined} title={label}>{active && <motion.span layoutId="active-nav-pill" className="active-nav-pill" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }} />}<AnimatePresence initial={false}><motion.span key="icon" layout="position" className="nav-icon"><Icon size={20} strokeWidth={1.8} /></motion.span>{active && <motion.span key="label" layoutId="active-nav-label" className="nav-label">{label}</motion.span>}</AnimatePresence></a>; })}
    <span className="nav-divider" aria-hidden="true" />
    <button className="nav-item nav-theme" onClick={() => { const next = dark ? "light" : "dark"; const transition = document.startViewTransition?.(() => setTheme(next)); if (transition) void transition.finished; else setTheme(next); }} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} title="Theme"><motion.span whileHover={reduce ? undefined : { y: -2 }}><AnimatePresence mode="wait" initial={false}>{dark ? <motion.span key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><Sun size={20} /></motion.span> : <motion.span key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><MoonStar size={20} /></motion.span>}</AnimatePresence></motion.span></button>
  </motion.nav>;
}
