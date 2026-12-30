"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

export function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
  return <div role="img" aria-label={`${alt} (placeholder)`} className={`grid place-items-center p-3 text-center text-sm text-beige/60 ${className}`}
    style={{ background: "repeating-linear-gradient(60deg,#191513 0 14px,#221c18 14px 28px)" }}>{alt}<br />Photo coming soon</div>;
}
export function Reveal({ children }: { children: ReactNode }) {
  return <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>{children}</motion.div>;
}
/* Mouse-only 3D tilt or magnetic pull */
export function Move({ children, magnet = false }: { children: ReactNode; magnet?: boolean }) {
  const reduce = useReducedMotion();
  const a = useSpring(useMotionValue(0)), b = useSpring(useMotionValue(0));
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    a.set(magnet ? x * 12 : x * 10); b.set(magnet ? y * 12 : y * -10);
  };
  return <motion.div onPointerMove={move} onPointerLeave={() => { a.set(0); b.set(0); }}
    style={magnet ? { x: a, y: b } : { rotateY: a, rotateX: b, transformPerspective: 800 }}>{children}</motion.div>;
}
