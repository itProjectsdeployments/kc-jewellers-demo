import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { SectionHeader } from "./SectionHeader";

export function Appointment() {
  const [loading, setLoading] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Your appointment request has been received. Our atelier will be in touch shortly.");
      (e.target as HTMLFormElement).reset();
    }, 900);
  }

  const inputCls =
    "w-full bg-transparent border-b border-white/20 px-0 py-4 text-sm text-white placeholder:text-muted-foreground/70 focus:border-gold focus:outline-none transition-colors";

  return (
    <section id="appointment" className="relative py-28 md:py-40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(212,175,55,0.06),transparent_50%)]" />
      <div className="relative mx-auto max-w-5xl px-6">
        <SectionHeader
          eyebrow="Private Visit"
          title={<>Book An <span className="italic text-gold-gradient">Appointment</span></>}
          description="Reserve a private viewing at our atelier — discover heritage, bespoke design and bridal consultations."
        />

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="mt-16 grid gap-x-10 gap-y-2 md:grid-cols-2"
        >
          <div>
            <label className="block text-[10px] uppercase tracking-[0.3em] text-gold/80">Name</label>
            <input required name="name" placeholder="Your full name" className={inputCls} />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.3em] text-gold/80">Phone</label>
            <input required name="phone" type="tel" placeholder="+91 98xxxxxxxx" className={inputCls} />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.3em] text-gold/80">Email</label>
            <input required name="email" type="email" placeholder="you@example.com" className={inputCls} />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.3em] text-gold/80">Preferred Date</label>
            <input required name="date" type="date" className={`${inputCls} appearance-none`} style={{ colorScheme: "dark" }} />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[10px] uppercase tracking-[0.3em] text-gold/80">Message</label>
            <textarea name="message" rows={3} placeholder="Tell us about the occasion or piece you have in mind" className={`${inputCls} resize-none`} />
          </div>

          <div className="md:col-span-2 mt-10">
            <button
              type="submit"
              disabled={loading}
              className="group inline-flex items-center justify-center bg-gold-grad px-12 py-4 text-[11px] uppercase tracking-[0.3em] text-primary-foreground transition-all hover:shadow-[0_0_40px_-10px_rgba(212,175,55,0.6)] disabled:opacity-60"
            >
              {loading ? "Reserving…" : "Request Appointment"}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}