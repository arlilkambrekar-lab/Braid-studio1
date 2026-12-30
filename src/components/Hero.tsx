"use client";
import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import { Component, useEffect, useState, type ReactNode } from "react";
import { PHOTOS } from "@/lib/data";
import { Move, Photo } from "./ui";
const Braid3D = dynamic(() => import("./Braid3D"), { ssr: false });
class Safe extends Component<{ children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  render() { return this.state.bad ? null : this.props.children; }
}
export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 90]);
  const [three, setThree] = useState(false);
  useEffect(() => setThree(matchMedia("(min-width:768px) and (prefers-reduced-motion:no-preference)").matches), []);
  return <section id="home" className="mx-auto grid min-h-svh max-w-6xl items-center gap-8 px-5 pb-12 pt-24 md:grid-cols-2">
    <div>
      <p className="mb-6 flex items-center gap-2 text-gold"><MapPin size={16} />Hubli, Karnataka</p>
      <h1 className="text-5xl leading-[1.05] md:text-7xl">{"Where Every Braid Tells a Story.".split(" ").map((w, i) =>
        <motion.span key={i} className="mr-[.25em] inline-block" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>{w}</motion.span>)}</h1>
      <p className="my-6 text-lg text-beige/75">Creative braiding. Beautiful details. Unforgettable style.</p>
      <div className="flex flex-wrap gap-3"><Move magnet><a className="btn" href="#book">Book Appointment</a></Move><a className="btn ghost" href="#hairstyles">Explore Hairstyles</a></div>
    </div>
    <motion.div style={{ y }} className="relative h-[55vh] md:h-[75vh]">
      {PHOTOS.hero ? <Photo src={PHOTOS.hero} alt="Braided hairstyle" className="h-full w-full" /> :
        <div className="h-full border border-gold/20 bg-coal">{three ? <Safe><Braid3D /></Safe> :
          <p className="grid h-full place-items-center font-serif text-3xl text-gold">Braid Studio</p>}</div>}
    </motion.div>
  </section>;
}
