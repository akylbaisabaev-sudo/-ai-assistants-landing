"use client";

import { motion } from "framer-motion";
import { Bot, ShieldCheck, Sparkles, Zap } from "lucide-react";

export default function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.2 }}
      className="relative mx-auto w-full max-w-[440px]"
    >
      <div className="absolute -inset-10 -z-10 rounded-[48px] bg-gradient-to-br from-primary/25 via-cyan/10 to-transparent blur-2xl" />

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="glass-strong gradient-border relative rounded-[28px] p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
      >
        <div className="flex items-center gap-3 border-b border-white/5 pb-4">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-cyan">
            <Bot size={19} className="text-white" />
            <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-[#111827] bg-emerald-400" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">AI Менеджер продаж</p>
            <p className="text-xs text-emerald-400">В сети · отвечает мгновенно</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-5">
          <div className="ml-auto max-w-[78%] rounded-2xl rounded-tr-sm bg-white/10 px-4 py-2.5 text-[13px] text-slate-100">
            Здравствуйте! Хочу узнать про тариф для команды из 10 человек
          </div>
          <div className="mr-auto max-w-[82%] rounded-2xl rounded-tl-sm bg-gradient-to-br from-primary/25 to-cyan/15 px-4 py-2.5 text-[13px] text-white ring-1 ring-white/10">
            Подскажу точно 👋 Для команды от 10 человек действует тариф «Бизнес» — 49 900 ₽/мес с безлимитом диалогов
          </div>
          <div className="mr-auto flex items-center gap-1 rounded-2xl rounded-tl-sm bg-white/5 px-4 py-3 ring-1 ring-white/10">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-1.5 w-1.5 animate-typing rounded-full bg-cyan"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-4">
          <div className="rounded-xl bg-white/5 px-3 py-2.5">
            <p className="text-lg font-semibold text-white">2 сек</p>
            <p className="text-[11px] text-muted">Среднее время ответа</p>
          </div>
          <div className="rounded-xl bg-white/5 px-3 py-2.5">
            <p className="text-lg font-semibold text-white">24/7</p>
            <p className="text-[11px] text-muted">Всегда на связи</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="glass absolute left-0 top-1 z-20 flex -translate-x-[92%] -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-2xl px-3.5 py-2.5 shadow-lg"
      >
        <Zap size={16} className="text-cyan" />
        <span className="text-xs font-medium text-white">-30ч рутины / нед</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="glass absolute right-0 top-1/2 z-20 flex translate-x-[85%] -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-2xl px-3.5 py-2.5 shadow-lg"
      >
        <ShieldCheck size={16} className="text-emerald-400" />
        <span className="text-xs font-medium text-white">Данные защищены</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        className="glass absolute bottom-0 left-10 z-20 flex translate-y-[70%] items-center gap-2 whitespace-nowrap rounded-2xl px-3.5 py-2.5 shadow-lg"
      >
        <Sparkles size={16} className="text-primary" />
        <span className="text-xs font-medium text-white">Внедрение за 3 дня</span>
      </motion.div>
    </motion.div>
  );
}
