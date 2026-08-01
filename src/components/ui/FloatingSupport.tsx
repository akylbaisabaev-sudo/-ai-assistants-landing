"use client";

import { motion } from "framer-motion";
import { WhatsAppIcon } from "./SocialIcons";
import { SUPPORT_WHATSAPP_URL } from "@/data/contacts";

export default function FloatingSupport() {
  return (
    <motion.a
      href={SUPPORT_WHATSAPP_URL("Здравствуйте! Нужна помощь техподдержки NeuroStaff.")}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      aria-label="Техподдержка в WhatsApp"
      className="glass-strong fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full py-3 pl-3.5 pr-4 shadow-[0_10px_40px_-10px_rgba(6,182,212,0.5)] sm:bottom-7 sm:right-7"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
        <WhatsAppIcon size={16} />
      </span>
      <span className="hidden text-xs font-semibold text-white sm:inline">Техподдержка</span>
    </motion.a>
  );
}
