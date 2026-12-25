"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export function TextReveal({ children, className }: { children: string; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{children}</span>;
  return <span className={className} aria-label={children}>{children.split(" ").map((word, index, words) => <span key={`${word}-${index}`} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}><motion.span initial={{ y: "100%" }} whileInView={{ y: "0%" }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }} style={{ display: "inline-block" }}>{word}</motion.span>{index < words.length - 1 ? " " : null}</span>)}</span>;
}

export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return <motion.div className={className} initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }} whileInView={reduce ? undefined : { clipPath: "inset(0% 0 0 0)" }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
