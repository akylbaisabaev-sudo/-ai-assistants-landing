"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import SectionHeading from "../ui/SectionHeading";
import StarRating from "../ui/StarRating";
import { StaggerGroup, StaggerItem } from "../ui/Reveal";

export default function Testimonials() {
  return (
    <section id="reviews" className="section-padding relative">
      <div className="container-xl flex flex-col gap-14">
        <SectionHeading
          eyebrow="Отзывы"
          title="Что говорят наши клиенты"
          subtitle="Реальные результаты компаний, которые уже внедрили ИИ-ассистентов."
        />

        <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {testimonials.map((t) => (
            <StaggerItem key={t.name} variant="up" className={t.name === testimonials[3].name ? "sm:col-span-2 lg:col-span-1" : ""}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="glass flex h-full flex-col gap-4 rounded-2xl p-6"
              >
                <Quote size={22} className="text-primary/40" />
                <p className="flex-1 text-sm leading-relaxed text-slate-200">{t.text}</p>
                <StarRating rating={t.rating} />
                <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${t.avatarColor} text-sm font-semibold text-white`}
                  >
                    {t.name[0]}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
