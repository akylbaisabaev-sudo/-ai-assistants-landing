"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Inbox } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function FloatingAdminButton() {
  const { user } = useAuth();
  const [newCount, setNewCount] = useState(0);
  const canView = user && (user.role === "owner" || user.role === "admin");

  useEffect(() => {
    if (!canView) return;
    let cancelled = false;

    async function loadCount() {
      const res = await fetch("/api/leads");
      if (!res.ok || cancelled) return;
      const data = await res.json();
      const count = (data.leads as { status: string }[]).filter((l) => l.status === "new").length;
      if (!cancelled) setNewCount(count);
    }

    loadCount();
    const onFocus = () => loadCount();
    window.addEventListener("focus", onFocus);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", onFocus);
    };
  }, [canView]);

  if (!canView) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.4, ease: "easeOut" }}
    >
      <Link
        href="/admin"
        aria-label="Заявки с сайта"
        className="glass-strong fixed bottom-5 left-5 z-40 flex items-center gap-2.5 rounded-full py-3 pl-3.5 pr-4 shadow-[0_10px_40px_-10px_rgba(59,130,246,0.5)] transition-transform hover:-translate-y-0.5 sm:bottom-7 sm:left-7"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-cyan text-white">
          <Inbox size={16} />
          {newCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
              {newCount}
            </span>
          )}
        </span>
        <span className="hidden text-xs font-semibold text-white sm:inline">Заявки</span>
      </Link>
    </motion.div>
  );
}
