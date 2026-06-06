import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";

function Particles() {
  const particles = Array.from({ length: 18 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((_, i) => {
        const left = (i * 53) % 100;
        const delay = (i * 0.7) % 8;
        const duration = 14 + ((i * 3) % 12);
        const size = 1 + (i % 3);
        return (
          <span
            key={i}
            className="absolute block rounded-full bg-gold/70"
            style={{
              left: `${left}%`,
              bottom: `-10px`,
              width: size,
              height: size,
              filter: "blur(0.5px)",
              animation: `float-up ${duration}s linear ${delay}s infinite`,
              boxShadow: "0 0 8px rgba(212,175,55,0.6)",
            }}
          />
        );
      })}
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <img
        src={hero}
        alt="Diamond bridal necklace"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/55 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(11,11,11,0.7)_70%)]" />
      <Particles />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.5em] text-gold"
        >
          <span className="h-px w-10 bg-gold/60" />
          Est. 1995 · India
          <span className="h-px w-10 bg-gold/60" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[15vw] leading-[0.95] tracking-tight text-white md:text-[8vw] lg:text-[7rem]"
        >
          Crafted For <br />
          <span className="italic text-gold-gradient">Generations</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base"
        >
          Designer gold, diamond and polki jewellery created for modern royalty —
          a heritage of artistry, set stone by stone.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#collections"
            className="group inline-flex items-center justify-center gap-3 bg-gold-grad px-8 py-4 text-[11px] uppercase tracking-[0.3em] text-primary-foreground transition-all hover:shadow-[0_0_40px_-10px_rgba(212,175,55,0.6)]"
          >
            Explore Collections
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#appointment"
            className="inline-flex items-center justify-center border border-white/30 px-8 py-4 text-[11px] uppercase tracking-[0.3em] text-white transition-all hover:border-gold hover:text-gold"
          >
            Book Appointment
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1.8 }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
      >
        <span className="block h-12 w-px bg-gradient-to-b from-transparent via-gold/60 to-transparent mx-auto mb-3" />
        Scroll
      </motion.div>
    </section>
  );
}