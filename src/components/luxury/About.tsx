import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const stats = [
  { value: "30+", label: "Years Heritage" },
  { value: "10K+", label: "Happy Clients" },
  { value: "500+", label: "Exclusive Designs" },
  { value: "100%", label: "Certified Jewellery" },
];

export function About() {
  return (
    <section className="relative py-28 md:py-40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.07),transparent_50%)]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Our Story"
          title={<>A Legacy Of <span className="italic text-gold-gradient">Elegance</span></>}
          description="K C Jewellers creates timeless jewellery that celebrates heritage, craftsmanship and luxury — designed in India, treasured across generations."
        />

        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card group relative overflow-hidden p-8 text-center transition-all hover:border-gold/40"
            >
              <div className="absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[linear-gradient(135deg,rgba(212,175,55,0.12),transparent_60%)]" />
              <div className="relative">
                <div className="font-display text-5xl text-gold-gradient md:text-6xl">
                  {s.value}
                </div>
                <div className="mt-4 text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
                  {s.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}