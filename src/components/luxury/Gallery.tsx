import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import diamond from "@/assets/diamond.jpg";
import polki from "@/assets/polki.jpg";
import bridal from "@/assets/bridal.jpg";
import gold from "@/assets/gold.jpg";
import earrings from "@/assets/earrings.jpg";
import necklace from "@/assets/necklace.jpg";
import ring from "@/assets/ring.jpg";
import bangles from "@/assets/bangles.jpg";
import gems from "@/assets/gems.jpg";

const tiles = [
  { src: bridal, span: "row-span-2" },
  { src: diamond, span: "" },
  { src: polki, span: "" },
  { src: necklace, span: "row-span-2" },
  { src: earrings, span: "" },
  { src: gold, span: "" },
  { src: ring, span: "" },
  { src: bangles, span: "" },
  { src: gems, span: "" },
];

export function Gallery() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="gallery" className="relative py-28 md:py-40 bg-gradient-to-b from-background via-card/30 to-background">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Portfolio"
          title={<>The <span className="italic text-gold-gradient">Gallery</span></>}
          description="An archive of moments — pieces from the house, captured in light."
        />

        <div className="mt-20 grid grid-flow-row-dense auto-rows-[200px] grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[240px]">
          {tiles.map((t, i) => (
            <motion.button
              key={i}
              onClick={() => setOpen(t.src)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className={`group relative overflow-hidden border border-white/5 ${t.span}`}
            >
              <img
                src={t.src}
                alt="Jewellery piece"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/0 transition-all duration-500 group-hover:bg-background/30" />
              <div className="absolute inset-2 border border-gold/0 transition-all duration-500 group-hover:border-gold/40" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-xl p-6"
          >
            <button
              onClick={() => setOpen(null)}
              className="absolute right-6 top-6 rounded-full border border-white/20 p-3 text-white hover:border-gold hover:text-gold"
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <motion.img
              key={open}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.4 }}
              src={open}
              alt="Jewellery piece"
              className="max-h-[88vh] max-w-[92vw] object-contain shadow-[0_30px_80px_-20px_rgba(212,175,55,0.3)]"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}