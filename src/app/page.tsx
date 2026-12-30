import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HairstyleGallery from "@/components/HairstyleGallery";
import BeforeAfter from "@/components/BeforeAfter";
import Booking from "@/components/Booking";
import { About, Contact, Instagram, Pricing, Testimonials } from "@/components/Sections";
import { Reveal } from "@/components/ui";
export default function Page() {
  return <><Navbar /><main><Hero /><HairstyleGallery /><Reveal><BeforeAfter /></Reveal><Reveal><Pricing /></Reveal><Booking />
    <Reveal><About /></Reveal><Testimonials /><Instagram /></main><Contact /></>;
}
