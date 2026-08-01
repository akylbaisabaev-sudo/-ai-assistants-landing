"use client";

import { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import GlowBackground from "../ui/GlowBackground";
import Reveal from "../ui/Reveal";
import Modal from "../ui/Modal";
import LeadForm from "./LeadForm";
import { TELEGRAM_URL } from "@/data/contacts";

export default function CtaSection() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <section id="cta" className="relative overflow-hidden py-24 sm:py-32">
      <GlowBackground variant="cta" />
      <div className="container-xl relative">
        <div className="glass-strong gradient-border relative mx-auto flex max-w-4xl flex-col items-center gap-7 rounded-[32px] px-6 py-16 text-center sm:px-16">
          <Reveal variant="fade">
            <span className="glass inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan">
              Начните за 3 дня
            </span>
          </Reveal>

          <Reveal variant="up" delay={0.08}>
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Начните использовать <span className="gradient-text">ИИ уже сегодня</span>
            </h2>
          </Reveal>

          <Reveal variant="up" delay={0.14}>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Оставьте заявку — мы подберём подходящего ассистента под ваш бизнес и запустим его
              за 3 рабочих дня. Первая консультация бесплатна.
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.2} className="flex flex-col gap-3 sm:flex-row">
            <button onClick={() => setFormOpen(true)} className="btn-primary group">
              Оставить заявку
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <MessageCircle size={16} />
              Написать в Telegram
            </a>
          </Reveal>
        </div>
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)}>
        <LeadForm />
      </Modal>
    </section>
  );
}
