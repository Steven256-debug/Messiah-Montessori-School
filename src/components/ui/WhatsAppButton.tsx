"use client";

import { motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/SocialIcons";

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello Messiah Montessori! I would like to make an inquiry."
  );
  const phoneNumber = "233243763525";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.6 }}
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_10px_28px_rgba(37,211,102,0.38)] ring-2 ring-white/80 hover:bg-[#20bd5a] transition-colors duration-200 group"
      aria-label="Chat on WhatsApp"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping opacity-40 pointer-events-none"
      />
      <WhatsAppIcon className="w-7 h-7 relative z-10" />
      <span className="glass-surface absolute right-full mr-3.5 text-primary text-xs font-semibold py-1.5 px-3.5 rounded-full opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap hidden sm:block">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}
