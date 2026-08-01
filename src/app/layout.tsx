import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const siteUrl = "https://neurostaff.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NeuroStaff — ИИ-ассистенты, которые работают вместо сотрудников",
    template: "%s — NeuroStaff",
  },
  description:
    "Готовые ИИ-ассистенты для бизнеса: продажи, бухгалтерия, поддержка клиентов, HR и маркетинг. Внедрение за 3 дня, работа 24/7, окупаемость с первого месяца.",
  keywords: [
    "ИИ ассистент",
    "AI бот для бизнеса",
    "AI Telegram бот",
    "автоматизация бизнеса",
    "нейросеть для компании",
    "AI бухгалтер",
    "AI менеджер продаж",
  ],
  authors: [{ name: "NeuroStaff" }],
  openGraph: {
    title: "NeuroStaff — ИИ-ассистенты, которые работают вместо сотрудников",
    description:
      "Автоматизируйте продажи, бухгалтерию, поддержку клиентов и рутинные задачи с помощью ИИ-ассистентов, готовых к работе за 3 дня.",
    url: siteUrl,
    siteName: "NeuroStaff",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuroStaff — ИИ-ассистенты для бизнеса",
    description: "Готовые ИИ-ассистенты, которые экономят десятки часов в неделю.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-bg text-white selection:bg-primary/30">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
