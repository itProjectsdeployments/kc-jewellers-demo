import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import diamond from "@/assets/diamond.jpg";
import polki from "@/assets/polki.jpg";
import earrings from "@/assets/earrings.jpg";
import necklace from "@/assets/necklace.jpg";
import ring from "@/assets/ring.jpg";
import bangles from "@/assets/bangles.jpg";

const pieces = [
  { name: "Aurelia Diamond Solitaire", desc: "A flawless brilliant cut suspended in pavé-set white gold.", img: diamond },
  { name: "Maharani Polki Choker", desc: "Uncut diamonds laid in 22K gold with emerald and pearl drops.", img: polki },
  { name: "Celeste Chandelier Drops", desc: "Cascading pear cuts framed in micro-pavé brilliance.", img: earrings },
  { name: "Verdant Emerald Cascade", desc: "Colombian emeralds set against a diamond bib of light.", img: necklace },
  { name: "Soleil Halo Ring", desc: "A radiant centre stone crowned by a sun-burst of diamonds.", img: ring },
  { name: "Heritage Diamond Bangles", desc: "Eternity-set diamonds in warm 22K yellow gold.", img: bangles },
];

export function Masterpieces() {
  return (
    <section id="masterpieces" className="relative py-28 md:py-40 bg-gradient-to-b from-background via-card/40 to-background">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Atelier"
          title={<>Signature <span className="italic text-gold-gradient">Masterpieces</span></>}
          description="Six rare creations from the K C Jewellers atelier — available by private viewing."
        />

        <div className="mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {pieces.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-card">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60" />
                <div className="pointer-events-none absolute inset-2 border border-gold/0 transition-all duration-700 group-hover:border-gold/30" />
              </div>
              <div className="mt-6 flex items-end justify-between gap-6">
                <div>
                  <h3 className="font-display text-2xl text-white">{p.name}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    {p.desc}
                  </p>
                </div>
                <a
                  href="#appointment"
                  className="shrink-0 border-b border-gold/60 pb-1 text-[10px] uppercase tracking-[0.3em] text-gold transition-all hover:border-gold hover:text-white"
                >
                  Enquire
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}