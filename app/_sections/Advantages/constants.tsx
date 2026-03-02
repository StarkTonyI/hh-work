'use client'
import { Cpu, Globe, ShieldCheck, Zap } from "lucide-react";
import { ReactNode } from "react";

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 }
  }
};
export const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 100 }
  }
};

interface Advantage {
  icon: ReactNode;
  title: string;
  description: string;
}

export const ADVANTAGES: Advantage[] = [
  {
    icon: <Zap className="w-8 h-8 text-amber-400" />,
    title: "Runtime Optimization",
    description: "Наш движок анализирует дерево компонентов в реальном времени, исключая лишние рендеры на 99%."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-emerald-400" />,
    title: "Enterprise Security",
    description: "Протоколы квантового шифрования и автоматический аудит уязвимостей при каждом деплое."
  },
  {
    icon: <Cpu className="w-8 h-8 text-blue-400" />,
    title: "AI-Native Core",
    description: "Встроенные модели обработки естественного языка помогают предсказывать действия пользователя."
  },
  {
    icon: <Globe className="w-8 h-8 text-indigo-400" />,
    title: "Edge Delivery",
    description: "Контент доставляется из ближайшей к пользователю точки присутствия, минимизируя пинг."
  }
];