"use client";

import { motion } from "framer-motion";
import { steps } from "@/data/steps";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding relative">
      <div className="container-xl flex flex-col gap-16">
        <SectionHeading
          eyebrow="Как это работает"
          title="От заявки до работающего ассистента — 4 шага"
          subtitle="Прозрачный процесс без технических сложностей на вашей стороне."
        />

        <div className="relative mx-auto flex w-full max-w-2xl flex-col">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            style={{ originY: 0 }}
            className="absolute left-[27px] top-3 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-primary via-cyan to-transparent sm:block"
          />

          {steps.map((step, i) => (
            <Reveal key={step.title} variant="left" delay={i * 0.12} className="relative flex gap-6 pb-12 last:pb-0">
              <div className="glass-strong relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl">
                <step.icon size={22} className="text-cyan" />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-primary to-cyan text-[11px] font-bold text-white">
                  {i + 1}
                </span>
              </div>
              <div className="pt-1.5">
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
