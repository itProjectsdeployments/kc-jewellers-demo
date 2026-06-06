import { Instagram, Facebook, Mail, Phone, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-card/40 pt-20 pb-10">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold-gradient font-display text-xl">KC</div>
            <div>
              <div className="font-display text-lg tracking-[0.3em] text-white">K C</div>
              <div className="text-[10px] tracking-[0.4em] text-muted-foreground">JEWELLERS</div>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Crafted for generations. Designer gold, diamond and polki jewellery from the K C atelier.
          </p>
        </div>

        <div>
          <div className="text-[10px] uppercase tracking-[0.4em] text-gold">Quick Links</div>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            {[
              ["Collections", "#collections"],
              ["Bridal", "#bridal"],
              ["Craftsmanship", "#craft"],
              ["Gallery", "#gallery"],
              ["Appointment", "#appointment"],
            ].map(([l, h]) => (
              <li key={l}><a href={h} className="hover:text-gold">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] uppercase tracking-[0.4em] text-gold">Collections</div>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            {["Diamond", "Polki", "Bridal", "Gold", "Earrings", "Necklaces"].map((l) => (
              <li key={l}><a href="#collections" className="hover:text-gold">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] uppercase tracking-[0.4em] text-gold">Contact</div>
          <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
            <li className="flex items-center gap-3"><Phone size={14} className="text-gold" /> +91 98xxxxxxxx</li>
            <li className="flex items-center gap-3"><Mail size={14} className="text-gold" /> atelier@kcjewellers.in</li>
            <li className="flex items-center gap-3"><MessageCircle size={14} className="text-gold" /> WhatsApp Concierge</li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a href="#" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center border border-white/15 text-muted-foreground transition-all hover:border-gold hover:text-gold">
              <Instagram size={15} />
            </a>
            <a href="#" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center border border-white/15 text-muted-foreground transition-all hover:border-gold hover:text-gold">
              <Facebook size={15} />
            </a>
            <a href="#" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center border border-white/15 text-muted-foreground transition-all hover:border-gold hover:text-gold">
              <MessageCircle size={15} />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/5 px-6 pt-8 text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:flex-row">
        <div>© {new Date().getFullYear()} K C Jewellers. All rights reserved.</div>
        <div>Crafted with reverence in India</div>
      </div>
    </footer>
  );
}