import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export function WhatsAppFab() {
  return (
    <motion.a
      href="https://wa.me/919999999999"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200, damping: 16 }}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold-grad text-primary-foreground shadow-[0_10px_30px_-5px_rgba(212,175,55,0.5)] transition-transform hover:scale-110"
    >
      <span className="absolute inset-0 rounded-full bg-gold/40 animate-ping opacity-60" />
      <MessageCircle className="relative" size={22} strokeWidth={1.8} />
    </motion.a>
  );
}