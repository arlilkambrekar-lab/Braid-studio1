export const WHATSAPP = "919353127173";
export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
/* Replace with real links */
export const INSTAGRAM = "https://www.instagram.com/";
export const MAPS = "https://www.google.com/maps/search/?api=1&query=Hubli%2C+Karnataka";
/* Put photos in /public and set paths, e.g. "/cornrow.jpg". Empty = labelled placeholder. */
export const PHOTOS = { hero: "", artist: "", before: "", after: "", instagram: ["", "", "", "", "", ""] };
export const STYLES = ["Cornrow Braids","Box Braids","Stitch Braids","Fulani Braids","Creative Braids","Men's Braiding","Women's Braiding","Custom Hairstyles"]
  .map((name) => ({ name, image: "" }));
export const SERVICES = [
  { name: "Simple Braids", price: 300 }, { name: "Basic Cornrows", price: 500 },
  { name: "Creative Cornrows", price: 800 }, { name: "Box Braids", price: 1200 },
  { name: "Complex Custom Braids", price: 1500 },
];
export const SAMPLES = ["The parting was neat and the braids felt comfortable.", "I brought a reference photo and we talked it through before starting.", "Booking on WhatsApp was quick and simple."];
