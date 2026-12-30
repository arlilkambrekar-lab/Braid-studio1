import { WHATSAPP } from "./data";
export type Enquiry = { name: string; phone: string; style: string; date: string; time: string; notes: string };
export const buildMessage = (e: Enquiry) => `Hello Braid Studio!

I would like to request a hair braiding appointment.

Name: ${e.name.trim()}
Phone: ${e.phone.trim()}
Selected Hairstyle: ${e.style}
Preferred Date: ${e.date.split("-").reverse().join("/")}
Preferred Time: ${e.time}
Additional Requirements: ${e.notes.trim() || "None"}

Please confirm availability and pricing.

Thank you!`;
export const waLink = (text = "Hello Braid Studio!") => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
export const bookStyle = (style: string) => {
  window.dispatchEvent(new CustomEvent("book", { detail: style }));
  document.getElementById("book")?.scrollIntoView();
};
