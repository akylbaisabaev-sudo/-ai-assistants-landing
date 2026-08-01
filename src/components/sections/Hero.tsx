"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import GlowBackground from "../ui/GlowBackground";
import HeroVisual from "./HeroVisual";

const TRUST_POINTS = [
  { icon: Sparkles, label: "Внедрение за 3 дня" },
  { icon: ShieldCheck, label: "Данные под защитой" },
  { icon: MessageCircle, label: "Поддержка 24/7" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
      <GlowBackground variant="hero" />

      <div className="container-xl relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="flex flex-col items-start gap-7">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-slate-200"
          >
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-emerald-400" />
            Уже автоматизировали 500+ компаний
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            ИИ-ассистенты, которые<br className="hidden sm:block" />{" "}
            <span className="gradient-text">работают вместо сотрудников</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Автоматизируйте продажи, бухгалтерию, поддержку клиентов и рутинные задачи с помощью
            искусственного интеллекта. Готовые ассистенты, которые начинают работать за 3 дня.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <a href="#assistants" className="btn-primary group">
              Смотреть ассистентов
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#cta" className="btn-secondary">
              Получить консультацию
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {TRUST_POINTS.map((point) => (
              <div key={point.label} className="flex items-center gap-2 text-sm text-slate-400">
                <point.icon size={16} className="text-cyan" />
                {point.label}
              </div>
            ))}
          </motion.div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
