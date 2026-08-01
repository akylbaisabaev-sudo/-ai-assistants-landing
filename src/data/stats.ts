export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 500, suffix: "+", label: "компаний уже используют наших ассистентов" },
  { value: 1000, suffix: "+", label: "автоматизированных процессов" },
  { value: 95, suffix: "%", label: "довольных клиентов" },
  { value: 24, suffix: "/7", label: "техническая поддержка" },
];
