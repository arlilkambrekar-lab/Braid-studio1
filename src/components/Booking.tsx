"use client";
import { useEffect, useState, type FormEvent } from "react";
import { SERVICES, STYLES } from "@/lib/data";
import { buildMessage, waLink, type Enquiry } from "@/lib/whatsapp";
const empty: Enquiry = { name: "", phone: "", style: "", date: "", time: "", notes: "" };
const options = [...new Set([...STYLES.map((s) => s.name), ...SERVICES.map((s) => s.name)])];
export default function Booking() {
  const [f, setF] = useState(empty), [review, setReview] = useState(false), [error, setError] = useState(""), [today, setToday] = useState("");
  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-CA"));
    const pick = (e: Event) => { setF((v) => ({ ...v, style: (e as CustomEvent<string>).detail })); setReview(false); };
    addEventListener("book", pick); return () => removeEventListener("book", pick);
  }, []);
  const set = (k: keyof Enquiry) => ({ id: k, value: f[k], onChange: (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value }), className: "field mt-1" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const bad = !f.style || !f.date || !f.time || !f.name.trim() ? "Fill in hairstyle, date, time and name."
      : f.date < today ? "Choose today or a later date."
      : !/^(\+?91)?[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g, "")) ? "Enter a valid 10-digit mobile number." : "";
    setError(bad); if (!bad) setReview(true);
  };
  return <section id="book" className="bg-coal"><div className="wrap !max-w-2xl">
    <h2 className="h2">Request an appointment</h2>
    <p className="mb-8 text-beige/70">Your appointment is confirmed only after the studio replies on WhatsApp. No online payment.</p>
    {review ? <div>
      <pre className="whitespace-pre-wrap break-words border border-gold/30 p-4 font-sans">{buildMessage(f)}</pre>
      <div className="mt-4 flex flex-wrap gap-3"><a className="btn" href={waLink(buildMessage(f))} target="_blank" rel="noopener noreferrer">Confirm via WhatsApp</a>
        <button className="btn ghost" onClick={() => setReview(false)}>Edit details</button></div>
      <p className="mt-3 text-sm">Press send in WhatsApp to deliver your request.</p>
    </div> : <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <label className="sm:col-span-2">Hairstyle<select {...set("style")}><option value="">Select a style</option>{options.map((o) => <option key={o}>{o}</option>)}</select></label>
      <label>Preferred date<input type="date" min={today} {...set("date")} /></label>
      <label>Preferred time<select {...set("time")}><option value="">Select a time</option>{["Morning","Around noon","Afternoon","Evening"].map((o) => <option key={o}>{o}</option>)}</select></label>
      <label>Name<input autoComplete="name" {...set("name")} /></label>
      <label>Contact number<input type="tel" autoComplete="tel" {...set("phone")} /></label>
      <label className="sm:col-span-2">Additional requirements<textarea rows={3} {...set("notes")} /></label>
      <p role="alert" className="text-red-300 sm:col-span-2">{error}</p>
      <button className="btn sm:col-span-2">Review details</button>
    </form>}
  </div></section>;
}
