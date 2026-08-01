import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { TelegramIcon, WhatsAppIcon } from "../ui/SocialIcons";
import { assistants } from "@/data/assistants";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_INTL,
  SUPPORT_WHATSAPP_DISPLAY,
  SUPPORT_WHATSAPP_URL,
  TELEGRAM_URL,
  LOCATION,
} from "@/data/contacts";

const SOCIALS = [
  { icon: TelegramIcon, href: TELEGRAM_URL, label: "Telegram" },
  { icon: WhatsAppIcon, href: `https://wa.me/${CONTACT_PHONE_INTL}`, label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="container-xl grid grid-cols-2 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="col-span-2 flex flex-col gap-4 lg:col-span-2">
          <a href="/#top" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-cyan">
              <Sparkles size={17} className="text-white" />
            </span>
            <span className="text-[17px] font-semibold tracking-tight text-white">NeuroStaff</span>
          </a>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Готовые ИИ-ассистенты для бизнеса: продажи, поддержка, бухгалтерия, HR и маркетинг —
            автоматизация, которая окупается с первого месяца.
          </p>
          <div className="flex items-center gap-2.5">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-br hover:from-primary hover:to-cyan hover:text-white"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold text-white">Ассистенты</h4>
          <ul className="flex flex-col gap-2.5">
            {assistants.slice(0, 5).map((a) => (
              <li key={a.slug}>
                <a href="/#assistants" className="text-sm text-muted transition-colors hover:text-cyan">
                  {a.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold text-white">Компания</h4>
          <ul className="flex flex-col gap-2.5">
            <li><a href="/#advantages" className="text-sm text-muted transition-colors hover:text-cyan">Преимущества</a></li>
            <li><a href="/#how-it-works" className="text-sm text-muted transition-colors hover:text-cyan">Как это работает</a></li>
            <li><a href="/#reviews" className="text-sm text-muted transition-colors hover:text-cyan">Отзывы</a></li>
            <li><a href="/#faq" className="text-sm text-muted transition-colors hover:text-cyan">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold text-white">Контакты</h4>
          <ul className="flex flex-col gap-3">
            <li className="flex items-start gap-2.5 text-sm text-muted">
              <MapPin size={15} className="mt-0.5 shrink-0" /> {LOCATION}
            </li>
            <li className="flex items-center gap-2.5 text-sm text-muted">
              <a
                href={`tel:+${CONTACT_PHONE_INTL}`}
                className="flex items-center gap-2.5 transition-colors hover:text-cyan"
              >
                <Phone size={15} className="shrink-0" /> {CONTACT_PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex items-center gap-2.5 text-sm text-muted">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2.5 transition-colors hover:text-cyan"
              >
                <Mail size={15} className="shrink-0" /> {CONTACT_EMAIL}
              </a>
            </li>
            <li className="flex items-start gap-2.5 border-t border-white/5 pt-3 text-sm text-muted">
              <div>
                <a
                  href={SUPPORT_WHATSAPP_URL("Здравствуйте! Нужна помощь техподдержки NeuroStaff.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-cyan"
                >
                  <WhatsAppIcon size={15} className="shrink-0" /> {SUPPORT_WHATSAPP_DISPLAY}
                </a>
                <span className="mt-0.5 block text-xs text-slate-500">Техподдержка в WhatsApp</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-6">
        <div className="container-xl flex flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} NeuroStaff. Все права защищены.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="transition-colors hover:text-cyan">Политика конфиденциальности</a>
            <a href="#" className="transition-colors hover:text-cyan">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
