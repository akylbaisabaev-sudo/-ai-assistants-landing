"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import type { Assistant } from "@/data/assistants";

interface AssistantCardProps {
  assistant: Assistant;
  onDetails: () => void;
}

export default function AssistantCard({ assistant, onDetails }: AssistantCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group glass relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-colors duration-300 hover:border-white/20 sm:p-7"
    >
      <div
        className={`absolute inset-x-0 top-0 h-[3px] scale-x-0 bg-gradient-to-r ${assistant.accent} transition-transform duration-500 group-hover:scale-x-100`}
      />
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/0 blur-3xl transition-all duration-500 group-hover:bg-primary/15" />

      {assistant.badge && (
        <span className="glass absolute right-6 top-6 rounded-full px-3 py-1 text-[11px] font-semibold text-cyan">
          {assistant.badge}
        </span>
      )}

      <div
        className={`relative flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-gradient-to-br ${assistant.accent} shadow-[0_8px_24px_-6px_rgba(59,130,246,0.5)]`}
      >
        <assistant.icon size={24} className="text-white" />
      </div>

      <h3 className="relative mt-5 text-xl font-semibold text-white">{assistant.name}</h3>
      <p className="relative mt-1 text-sm font-medium text-cyan">{assistant.tagline}</p>
      <p className="relative mt-3 text-sm leading-relaxed text-muted">{assistant.description}</p>

      <ul className="relative mt-5 flex flex-col gap-2.5">
        {assistant.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-[13.5px] text-slate-300">
            <Check size={15} className="mt-0.5 shrink-0 text-emerald-400" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="relative mt-6 flex items-end justify-between border-t border-white/5 pt-5">
        <div>
          <span className="text-2xl font-semibold text-white">{assistant.price}</span>
          <span className="text-sm text-muted">{assistant.period}</span>
        </div>
      </div>

      <div className="relative mt-5 flex gap-2.5">
        <button onClick={onDetails} className="btn-secondary flex-1 px-4 py-2.5 text-[13px]">
          Подробнее
        </button>
        <a href="#cta" className="btn-primary flex-1 px-4 py-2.5 text-[13px]">
          Купить
          <ArrowRight size={14} />
        </a>
      </div>
    </motion.div>
  );
}
