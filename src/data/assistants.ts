import type { LucideIcon } from "lucide-react";
import {
  Calculator,
  Send,
  MessageCircleQuestion,
  Megaphone,
  Users,
  LifeBuoy,
  PenLine,
  Handshake,
} from "lucide-react";

export interface Assistant {
  slug: string;
  icon: LucideIcon;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  price: string;
  period: string;
  badge?: string;
  accent: string;
}

export const assistants: Assistant[] = [
  {
    slug: "sales-manager",
    icon: Handshake,
    name: "AI Менеджер продаж",
    tagline: "Продаёт, пока вы спите",
    description: "Ведёт диалог с клиентом от первого сообщения до закрытой сделки.",
    features: [
      "Квалифицирует входящие лиды",
      "Ведёт переписку до сделки",
      "Интегрируется с вашей CRM",
      "Напоминает о брошенных заявках",
    ],
    price: "49 900 ₽",
    period: "/мес",
    badge: "Хит продаж",
    accent: "from-blue-500 to-cyan-400",
  },
  {
    slug: "telegram-manager",
    icon: Send,
    name: "AI Telegram Менеджер",
    tagline: "Ваш магазин в Telegram, 24/7",
    description: "Отвечает клиентам в Telegram и доводит их до оформленного заказа.",
    features: [
      "Отвечает клиентам мгновенно",
      "Оформляет заказы в чате",
      "Консультирует по товарам",
      "Принимает заявки и предоплату",
    ],
    price: "34 900 ₽",
    period: "/мес",
    badge: "Популярный",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    slug: "accountant",
    icon: Calculator,
    name: "AI Бухгалтер",
    tagline: "Порядок в цифрах без нервов",
    description: "Считает расходы, ведёт учёт и готовит отчёты, пока вы занимаетесь делом.",
    features: [
      "Считает расходы и доходы",
      "Ведёт финансовый учёт",
      "Формирует готовые отчёты",
      "Отвечает на вопросы по цифрам",
    ],
    price: "39 900 ₽",
    period: "/мес",
    accent: "from-indigo-500 to-blue-500",
  },
  {
    slug: "consultant",
    icon: MessageCircleQuestion,
    name: "AI Консультант",
    tagline: "Экспертный ответ за 2 секунды",
    description: "Знает всё о вашей компании и мгновенно консультирует клиентов на сайте.",
    features: [
      "Отвечает на любые вопросы",
      "Знает информацию о компании",
      "Работает круглосуточно",
      "Говорит голосом вашего бренда",
    ],
    price: "29 900 ₽",
    period: "/мес",
    accent: "from-blue-500 to-indigo-400",
  },
  {
    slug: "marketer",
    icon: Megaphone,
    name: "AI Маркетолог",
    tagline: "Идеи и тексты за минуты",
    description: "Генерирует рекламные кампании и анализирует конкурентов быстрее агентства.",
    features: [
      "Пишет рекламные тексты",
      "Генерирует идеи кампаний",
      "Анализирует конкурентов",
      "Готовит контент-план",
    ],
    price: "44 900 ₽",
    period: "/мес",
    accent: "from-cyan-400 to-indigo-400",
  },
  {
    slug: "hr",
    icon: Users,
    name: "AI HR Ассистент",
    tagline: "Наём без рутины",
    description: "Проводит первичный отбор кандидатов и закрывает вакансии быстрее.",
    features: [
      "Проводит первичный отбор",
      "Отвечает кандидатам в чате",
      "Помогает составлять вакансии",
      "Формирует шорт-лист резюме",
    ],
    price: "37 900 ₽",
    period: "/мес",
    accent: "from-blue-500 to-cyan-500",
  },
  {
    slug: "support",
    icon: LifeBuoy,
    name: "AI Поддержка клиентов",
    tagline: "Довольные клиенты без очередей",
    description: "Мгновенно закрывает частые вопросы и передаёт сложные кейсы оператору.",
    features: [
      "Решает частые вопросы сам",
      "Эскалирует сложные случаи",
      "Работает в чате, почте, соцсетях",
      "Снижает нагрузку на поддержку",
    ],
    price: "32 900 ₽",
    period: "/мес",
    accent: "from-indigo-400 to-cyan-400",
  },
  {
    slug: "copywriter",
    icon: PenLine,
    name: "AI Копирайтер",
    tagline: "Тексты, которые продают",
    description: "Пишет тексты для сайта, соцсетей и рассылок в стиле вашего бренда.",
    features: [
      "Пишет тексты для сайта и соцсетей",
      "Адаптирует стиль под бренд",
      "Генерирует цепляющие заголовки",
      "Готовит серии постов заранее",
    ],
    price: "27 900 ₽",
    period: "/мес",
    accent: "from-cyan-500 to-blue-400",
  },
];
