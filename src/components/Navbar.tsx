"use client";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
const links = [["Home","home"],["Hairstyles","hairstyles"],["Our Work","work"],["Pricing","pricing"],["About","about"],["Contact","contact"]];
export default function Navbar() {
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > 20); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return <header className={`fixed inset-x-0 top-0 z-40 transition-colors ${solid || open ? "bg-ink/95 border-b border-gold/20" : ""}`}>
    <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
      <a href="#home" className="font-serif text-2xl text-gold">Braid Studio</a>
      <button className="p-3 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <div className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-1 bg-ink p-5 lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:bg-transparent lg:p-0`}>
        {links.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-2 hover:text-gold">{l}</a>)}
        <a href="#book" onClick={() => setOpen(false)} className="btn">Book Appointment</a>
      </div>
    </nav>
  </header>;
}
