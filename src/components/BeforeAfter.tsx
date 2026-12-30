"use client";
import { useState } from "react";
import { PHOTOS } from "@/lib/data";
import { Photo } from "./ui";
export default function BeforeAfter() {
  const [p, setP] = useState(50);
  return <section id="work" className="wrap">
    <h2 className="h2">Before and after</h2>
    <p className="mb-6 text-beige/70">Sample comparison. Real client photos will appear here.</p>
    <div className="relative mx-auto aspect-[4/5] max-w-xl select-none overflow-hidden md:aspect-[4/3]">
      <Photo src={PHOTOS.after} alt="Sample: after" className="absolute inset-0 h-full w-full bg-coal" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }}><Photo src={PHOTOS.before} alt="Sample: before" className="h-full w-full" /></div>
      <span className="absolute left-3 top-3 bg-ink px-3 py-1">Before</span><span className="absolute right-3 top-3 bg-gold px-3 py-1 text-ink">After</span>
      <div className="absolute inset-y-0 w-0.5 bg-gold" style={{ left: `${p}%` }} />
      <input type="range" min={0} max={100} value={p} onChange={(e) => setP(+e.target.value)} aria-label="Reveal before and after" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" style={{ touchAction: "pan-y" }} />
    </div>
    <p className="mt-3 text-center text-gold">Drag to compare</p>
  </section>;
}
