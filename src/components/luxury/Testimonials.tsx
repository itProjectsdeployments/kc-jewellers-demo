import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const reviews = [
  { name: "Anaisha Kapoor", role: "Bride, Udaipur", text: "From the very first sketch, K C Jewellers understood the heirloom I wanted to wear. The polki choker is beyond anything I imagined." },
  { name: "Vikram Sethi", role: "Client, Mumbai", text: "An atelier where time is taken seriously. The diamond solitaire we commissioned is a work of quiet, exacting beauty." },
  { name: "Tara Mehrotra", role: "Bride, Delhi", text: "The bridal suite experience felt private and personal — never transactional. Every stone told a story." },
  { name: "Rohan Malhotra", role: "Connoisseur, London", text: "Few houses still craft jewellery at this level. K C is one of them — heritage with a modern soul." },
  { name: "Saira Bedi", role: "Bride, Jaipur", text: "The emerald and diamond set is now an heirloom for my daughters. Thank you for the craft." },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % reviews.length), 6000);
    return () => clearInterval(t);
  }, []);

  const r = reviews[i];

  return (
    <section className="relative py-28 md:py-40">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          eyebrow="Voices"
          title={<>Worn With <span className="italic text-gold-gradient">Reverence</span></>}
        />

        <div className="relative mt-20 min-h-[280px]">
          <Quote className="absolute -top-6 left-1/2 h-16 w-16 -translate-x-1/2 text-gold/20" strokeWidth={1} />
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="font-display text-2xl italic leading-relaxed text-white md:text-4xl">
                “{r.text}”
              </p>
              <footer className="mt-10">
                <div className="font-display text-lg text-gold-gradient">{r.name}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
                  {r.role}
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-14 flex justify-center gap-2">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Review ${idx + 1}`}
              className={`h-px transition-all duration-500 ${
                i === idx ? "w-12 bg-gold" : "w-6 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}