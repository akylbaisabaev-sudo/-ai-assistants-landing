import { stats } from "@/data/stats";
import SectionHeading from "../ui/SectionHeading";
import AnimatedCounter from "../ui/AnimatedCounter";
import Reveal from "../ui/Reveal";
import GlowBackground from "../ui/GlowBackground";

export default function WhyUs() {
  return (
    <section className="section-padding relative overflow-hidden">
      <GlowBackground variant="section" />
      <div className="container-xl relative flex flex-col gap-14">
        <SectionHeading
          eyebrow="Почему выбирают нас"
          title="Цифры, которым доверяют"
          subtitle="Мы строим долгосрочные партнёрства, а не разовые внедрения."
        />

        <div className="glass-strong grid grid-cols-2 gap-8 rounded-3xl p-8 sm:p-12 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} variant="scale" delay={i * 0.1} className="flex flex-col items-center gap-2 text-center">
              <p className="gradient-text text-4xl font-bold tracking-tight sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              </p>
              <p className="max-w-[160px] text-sm leading-snug text-muted">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
