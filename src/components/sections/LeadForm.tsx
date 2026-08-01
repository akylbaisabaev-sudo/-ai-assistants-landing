"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, MessageSquareText } from "lucide-react";
import { LEADS_WHATSAPP_URL } from "@/data/contacts";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [need, setNeed] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, need }),
      });
    } catch {
      // Persisting the lead is best-effort — the WhatsApp message below is
      // the guaranteed delivery channel even if the request fails.
    }

    const text = [
      "Здравствуйте! Хочу оставить заявку с сайта NeuroStaff.",
      `Имя: ${name}`,
      `Контакт: ${contact}`,
      `Что нужно: ${need}`,
    ].join("\n");

    window.open(LEADS_WHATSAPP_URL(text), "_blank", "noopener,noreferrer");
    setSubmitting(false);
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-3 py-4 text-center">
        <CheckCircle2 size={40} className="text-emerald-400" />
        <h3 className="text-lg font-semibold text-white">Заявка сформирована</h3>
        <p className="max-w-sm text-sm text-muted">
          Мы открыли WhatsApp с готовым сообщением — просто нажмите «Отправить» в чате. Заявка
          также сохранена в панели управления и видна только нам.
        </p>
        <button
          onClick={() => {
            setSent(false);
            setName("");
            setContact("");
            setNeed("");
          }}
          className="btn-secondary mt-2 px-5 py-2 text-xs"
        >
          Отправить ещё одну заявку
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-2.5">
        <span className="glass flex h-10 w-10 items-center justify-center rounded-xl text-cyan">
          <MessageSquareText size={18} />
        </span>
        <div>
          <h3 className="text-lg font-semibold text-white">Оставить заявку</h3>
          <p className="text-xs text-muted">Заявку видим только мы — в WhatsApp и в панели управления</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ваше имя"
          className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-primary/60"
        />
        <input
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="Телефон или Telegram для связи"
          className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-primary/60"
        />
        <textarea
          required
          rows={3}
          value={need}
          onChange={(e) => setNeed(e.target.value)}
          placeholder="Что вам нужно? Например: AI-ассистент для отдела продаж"
          className="resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-primary/60"
        />
        <button type="submit" disabled={submitting} className="btn-primary group mt-1 w-full">
          {submitting ? "Отправляем..." : "Отправить заявку"}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </button>
      </form>
    </div>
  );
}
