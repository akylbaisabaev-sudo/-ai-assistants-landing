"use client";

import { motion } from "framer-motion";
import { advantages } from "@/data/advantages";
import SectionHeading from "../ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "../ui/Reveal";

export default function Advantages() {
  return (
    <section id="advantages" className="section-padding relative">
      <div className="container-xl flex flex-col gap-14">
        <SectionHeading
          eyebrow="Преимущества"
          title="Почему бизнес выбирает ИИ-ассистентов"
          subtitle="Один ассистент закрывает задачи, на которые команда тратит десятки часов каждую неделю."
        />

        <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {advantages.map((item) => (
            <StaggerItem key={item.title} variant="up">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group glass relative h-full overflow-hidden rounded-2xl p-6 transition-colors duration-300 hover:border-white/20"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/0 blur-2xl transition-all duration-500 group-hover:bg-primary/20" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-cyan/10 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110">
                  <item.icon size={22} className="text-cyan" />
                </div>
                <h3 className="relative mt-5 text-lg font-semibold text-white">{item.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
