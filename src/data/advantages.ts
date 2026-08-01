import type { LucideIcon } from "lucide-react";
import { Zap, Bot, DollarSign, TrendingUp, ShieldCheck, Rocket } from "lucide-react";

export interface Advantage {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const advantages: Advantage[] = [
  {
    icon: Zap,
    title: "Экономия времени",
    description: "Ассистент забирает рутинные задачи, освобождая до 30 часов в неделю на команду.",
  },
  {
    icon: Bot,
    title: "Работает 24/7",
    description: "Не болеет, не устаёт и не уходит в отпуск — отвечает клиентам в любое время суток.",
  },
  {
    icon: DollarSign,
    title: "Снижение расходов",
    description: "Один ассистент заменяет часть работы сотрудника и стоит в разы дешевле найма.",
  },
  {
    icon: TrendingUp,
    title: "Рост продаж",
    description: "Мгновенные ответы и персональные предложения повышают конверсию в заявку.",
  },
  {
    icon: ShieldCheck,
    title: "Безопасность",
    description: "Данные вашей компании шифруются и не используются для обучения сторонних моделей.",
  },
  {
    icon: Rocket,
    title: "Быстрое внедрение",
    description: "Настраиваем и подключаем ассистента к вашим каналам за 3 рабочих дня.",
  },
];
