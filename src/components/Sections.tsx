"use client";
import { useState } from "react";
import { INSTAGRAM, MAPS, PHOTOS, SAMPLES, SERVICES } from "@/lib/data";
import { bookStyle, waLink } from "@/lib/whatsapp";
import { Photo } from "./ui";
const ext = { target: "_blank", rel: "noopener noreferrer" };
export function Pricing() {
  return <section id="pricing" className="wrap"><h2 className="h2">Services and pricing</h2>
    <ul>{SERVICES.map((s) => <li key={s.name} className="flex flex-col gap-3 border-t border-gold/25 py-5 sm:flex-row sm:items-center">
      <h3 className="flex-1 text-2xl">{s.name}</h3><p className="text-gold">Starting at ₹{s.price.toLocaleString("en-IN")}</p>
      <button className="btn ghost" onClick={() => bookStyle(s.name)}>Book This Style</button></li>)}</ul>
    <p className="mt-4 text-sm text-beige/70">Sample prices. The final price depends on hair length, complexity and materials.</p></section>;
}
export function About() {
  return <section id="about" className="wrap grid items-center gap-10 md:grid-cols-2">
    <Photo src={PHOTOS.artist} alt="Artist portrait" className="aspect-[4/5] w-full" />
    <div><h2 className="h2">Passion for Braids. Attention to Every Detail.</h2>
      <p className="text-lg leading-relaxed text-beige/80">Braid Studio focuses on creative hairstyles and careful braiding, shaped around you. Share your idea, hair length and preferences, and we plan the style together. Visits are by appointment only.</p>
      <p className="mt-4 text-beige/70">Hair braiding in Hubli, from everyday cornrows to custom designs. Looking for creative hairstyles in Dharwad? Our Hubli studio welcomes you, and Dharwad is next on our plans.</p></div>
  </section>;
}
export function Testimonials() {
  const [i, setI] = useState(0);
  return <section className="wrap text-center"><h2 className="h2">Client words</h2><p className="text-gold">Sample testimonial, not a real review</p>
    <blockquote aria-live="polite" className="mx-auto my-6 min-h-28 max-w-2xl font-serif text-2xl md:text-4xl">{SAMPLES[i]}</blockquote>
    <div className="flex justify-center gap-3">{["Previous", "Next"].map((l, d) => <button key={l} className="btn ghost" onClick={() => setI((i + (d ? 1 : SAMPLES.length - 1)) % SAMPLES.length)}>{l}</button>)}</div></section>;
}
export function Instagram() {
  return <section className="wrap"><h2 className="h2">Follow the studio</h2>
    <div className="grid grid-cols-3 gap-1">{PHOTOS.instagram.map((s, i) => <Photo key={i} src={s} alt={`Gallery ${i + 1}`} className="aspect-square w-full" />)}</div>
    <a className="btn mt-6" href={INSTAGRAM} {...ext}>Visit Instagram</a></section>;
}
export function Contact() {
  return <footer id="contact" className="border-t border-gold/25"><div className="wrap"><h2 className="h2">Visit by appointment</h2>
    <p>Hubli, Karnataka</p><p>Business hours: to be announced</p><p>Please book before visiting.</p>
    <div className="mt-6 flex flex-wrap gap-3"><a className="btn" href={waLink()} {...ext}>WhatsApp +91 93531 27173</a>
      <a className="btn ghost" href={INSTAGRAM} {...ext}>Instagram</a><a className="btn ghost" href={MAPS} {...ext}>Google Maps</a></div>
    <p className="mt-10 text-sm text-beige/60">© Braid Studio</p></div></footer>;
}
