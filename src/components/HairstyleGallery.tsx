"use client";
import { useRef, useState } from "react";
import { STYLES } from "@/lib/data";
import { bookStyle } from "@/lib/whatsapp";
import { Move, Photo } from "./ui";
export default function HairstyleGallery() {
  const [filter, setFilter] = useState("All"), [view, setView] = useState(STYLES[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  return <section id="hairstyles" className="wrap">
    <h2 className="h2">The collection</h2>
    <div className="mb-8 flex flex-wrap gap-2">{["All", ...STYLES.map((s) => s.name)].map((n) =>
      <button key={n} aria-pressed={filter === n} onClick={() => setFilter(n)} className={`min-h-11 border px-4 ${filter === n ? "bg-gold text-ink border-gold" : "border-beige/20"}`}>{n}</button>)}</div>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{STYLES.filter((s) => filter === "All" || s.name === filter).map((s) =>
      <Move key={s.name}><button className="group w-full overflow-hidden text-left" onClick={() => { setView(s); dialog.current?.showModal(); }}>
        <Photo src={s.image} alt={s.name} className="aspect-[3/4] w-full transition-transform duration-500 group-hover:scale-105" />
        <span className="block py-3 font-serif text-lg">{s.name}</span></button></Move>)}</div>
    <dialog ref={dialog} className="h-dvh max-h-none w-screen max-w-none bg-ink p-5 text-beige">
      <div className="mx-auto flex h-full max-w-xl flex-col gap-4">
        <Photo src={view.image} alt={view.name} className="min-h-0 flex-1 !object-contain" />
        <div className="flex gap-3"><button className="btn" onClick={() => { dialog.current?.close(); bookStyle(view.name); }}>Book This Style</button>
          <button className="btn ghost" onClick={() => dialog.current?.close()}>Close</button></div>
      </div>
    </dialog>
  </section>;
}
