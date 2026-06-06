import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";

export function Newsletter() {
  return (
    <section className="relative border-t border-white/5 py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.08),transparent_60%)]" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <div className="text-[10px] uppercase tracking-[0.5em] text-gold">The Letter</div>
        <h3 className="mt-6 font-display text-4xl leading-tight text-white md:text-5xl">
          Stay Connected With <span className="italic text-gold-gradient">Luxury</span>
        </h3>
        <p className="mx-auto mt-5 max-w-lg text-sm text-muted-foreground">
          Private previews, atelier openings and the quiet world of K C — delivered occasionally.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Welcome to the house — please check your inbox.");
            (e.target as HTMLFormElement).reset();
          }}
          className="mx-auto mt-10 flex max-w-md items-center border-b border-white/20 focus-within:border-gold"
        >
          <input
            required
            type="email"
            placeholder="your@email.com"
            className="flex-1 bg-transparent py-4 text-sm text-white placeholder:text-muted-foreground/70 focus:outline-none"
          />
          <button type="submit" className="ml-3 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold hover:text-white">
            Subscribe <ArrowRight size={14} />
          </button>
        </form>
      </motion.div>
    </section>
  );
}