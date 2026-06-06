import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import diamond from "@/assets/diamond.jpg";
import polki from "@/assets/polki.jpg";
import bridal from "@/assets/bridal.jpg";
import gold from "@/assets/gold.jpg";
import earrings from "@/assets/earrings.jpg";
import necklace from "@/assets/necklace.jpg";

const items = [
  { title: "Diamond Collection", tag: "Brilliant Cut", img: diamond },
  { title: "Polki Collection", tag: "Heritage Uncut", img: polki },
  { title: "Bridal Collection", tag: "Ceremonial", img: bridal },
  { title: "Gold Collection", tag: "22K Designer", img: gold },
  { title: "Luxury Earrings", tag: "Statement", img: earrings },
  { title: "Statement Necklaces", tag: "Iconic", img: necklace },
];

export function Collections() {
  return (
    <section id="collections" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="The House"
          title={<>Featured <span className="italic text-gold-gradient">Collections</span></>}
          description="Six worlds of craftsmanship — each piece a singular conversation between metal, stone and light."
        />

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((c, i) => (
            <motion.a
              key={c.title}
              href="#masterpieces"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
              className="group relative block overflow-hidden border border-white/5 bg-card"
            >
              <div className="relative h-[480px] overflow-hidden">
                <img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <div className="text-[10px] uppercase tracking-[0.4em] text-gold">
                    {c.tag}
                  </div>
                  <h3 className="mt-3 font-display text-3xl text-white">{c.title}</h3>
                  <div className="mt-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-white/80 opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    Discover
                    <span className="h-px w-8 bg-gold transition-all duration-500 group-hover:w-14" />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}