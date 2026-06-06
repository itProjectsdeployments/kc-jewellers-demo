import { motion } from "framer-motion";
import { Gem, BadgeCheck, Sparkles, PenTool } from "lucide-react";
import craft from "@/assets/craft.jpg";

const pillars = [
  { icon: Sparkles, title: "Handcrafted Excellence", desc: "Each piece is shaped by hand in our atelier — months of patient artistry." },
  { icon: BadgeCheck, title: "Certified Diamonds", desc: "GIA & IGI certified stones, traceable from rough to setting." },
  { icon: Gem, title: "Premium Gemstones", desc: "Hand-selected Colombian emeralds, Burmese rubies and Kashmir sapphires." },
  { icon: PenTool, title: "Custom Design Services", desc: "From inspiration to heirloom — a private design journey with our masters." },
];

export function Craftsmanship() {
  return (
    <section id="craft" className="relative py-28 md:py-40 bg-gradient-to-b from-background via-card/30 to-background">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative aspect-square overflow-hidden">
            <img src={craft} alt="Master jeweller at work" loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-background/60 via-transparent to-transparent" />
            <div className="absolute inset-4 border border-gold/20" />
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.5em] text-gold">
            <span className="h-px w-8 bg-gold/60" />
            The Craft
          </div>
          <h2 className="mt-6 font-display text-5xl leading-[1.05] text-white md:text-6xl">
            Where Tradition <br />
            <span className="italic text-gold-gradient">Meets Mastery</span>
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group border-t border-white/10 pt-6 transition-colors hover:border-gold/40"
              >
                <p.icon className="h-6 w-6 text-gold transition-transform duration-500 group-hover:scale-110" strokeWidth={1.2} />
                <h3 className="mt-5 font-display text-xl text-white">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}