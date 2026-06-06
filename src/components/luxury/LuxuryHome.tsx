import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Collections } from "./Collections";
import { About } from "./About";
import { Masterpieces } from "./Masterpieces";
import { Bridal } from "./Bridal";
import { Craftsmanship } from "./Craftsmanship";
import { Testimonials } from "./Testimonials";
import { Gallery } from "./Gallery";
import { Appointment } from "./Appointment";
import { Newsletter } from "./Newsletter";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";
import { Toaster } from "@/components/ui/sonner";

export function LuxuryHome() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Collections />
        <About />
        <Masterpieces />
        <Bridal />
        <Craftsmanship />
        <Testimonials />
        <Gallery />
        <Appointment />
        <Newsletter />
      </main>
      <Footer />
      <WhatsAppFab />
      <Toaster theme="dark" position="bottom-center" />
    </div>
  );
}