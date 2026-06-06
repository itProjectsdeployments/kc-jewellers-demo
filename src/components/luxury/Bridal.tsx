import { motion } from "framer-motion";
import bridal from "@/assets/bridal.jpg";
import { ArrowRight } from "lucide-react";

export function Bridal() {
  return (
    <section id="bridal" className="relative py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={bridal}
              alt="Bridal jewellery collection"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden glass-card p-6 lg:block">
            <div className="text-[10px] uppercase tracking-[0.4em] text-gold">Exclusive</div>
            <div className="mt-2 font-display text-xl text-white">By Private Appointment</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.5em] text-gold">
            <span className="h-px w-8 bg-gold/60" />
            The Bride
          </div>
          <h2 className="mt-6 font-display text-5xl leading-[1.05] text-white md:text-7xl">
            The Bridal <br />
            <span className="italic text-gold-gradient">Collection</span>
          </h2>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
            An heirloom in the making. From maang tikkas to chokers, each bridal ensemble
            is composed over months — a quiet collaboration between our master karigars and
            the bride who will wear it.
          </p>

          <ul className="mt-10 space-y-4">
            {[
              "Private bridal styling suite",
              "Bespoke design from sketch to set",
              "Hand-selected polki & certified diamonds",
            ].map((item) => (
              <li key={item} className="flex items-center gap-4 text-sm text-white/90">
                <span className="h-px w-8 bg-gold" />
                {item}
              </li>
            ))}
          </ul>

          <a
            href="#appointment"
            className="group mt-12 inline-flex items-center gap-3 bg-gold-grad px-8 py-4 text-[11px] uppercase tracking-[0.3em] text-primary-foreground transition-all hover:shadow-[0_0_40px_-10px_rgba(212,175,55,0.6)]"
          >
            Book Bridal Consultation
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}