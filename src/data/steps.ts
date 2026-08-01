import type { LucideIcon } from "lucide-react";
import { PackageCheck, Settings2, Plug, Sparkles } from "lucide-react";

export interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const steps: Step[] = [
  {
    icon: PackageCheck,
    title: "Получаете ассистента",
    description: "Выбираете подходящего AI-ассистента из каталога или заказываете под задачу.",
  },
  {
    icon: Settings2,
    title: "Настраиваем под ваш бизнес",
    description: "Обучаем модель на данных компании: тон общения, услуги, цены, сценарии.",
  },
  {
    icon: Plug,
    title: "Подключаем Telegram или сайт",
    description: "Интегрируем ассистента в ваши каналы: сайт, Telegram, WhatsApp, CRM.",
  },
  {
    icon: Sparkles,
    title: "Ассистент начинает работать",
    description: "Он отвечает клиентам, оформляет заявки и экономит время команды с первого дня.",
  },
];
