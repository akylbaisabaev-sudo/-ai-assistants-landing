import { ArrowRight, Check } from "lucide-react";
import type { Assistant } from "@/data/assistants";

export default function AssistantDetails({ assistant }: { assistant: Assistant }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${assistant.accent}`}
        >
          <assistant.icon size={26} className="text-white" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">{assistant.name}</h3>
          <p className="text-sm font-medium text-cyan">{assistant.tagline}</p>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-slate-300">{assistant.description}</p>

      <div className="glass rounded-2xl p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">Что умеет</p>
        <ul className="flex flex-col gap-3">
          {assistant.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-200">
              <Check size={16} className="mt-0.5 shrink-0 text-emerald-400" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-white/5 px-5 py-4">
        <div>
          <span className="text-2xl font-semibold text-white">{assistant.price}</span>
          <span className="text-sm text-muted">{assistant.period}</span>
        </div>
        <a href="#cta" className="btn-primary px-5 py-2.5 text-[13px]">
          Купить
          <ArrowRight size={14} />
        </a>
      </div>
    </div>
  );
}
