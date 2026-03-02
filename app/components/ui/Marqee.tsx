
"use client"; // Обязательно, так как есть motion и анимация
import { motion } from 'framer-motion'

interface MarqueeProps {
  items: string[];
  speed?: number;
  direction?: "left" | "right";
}

export function Marquee({ items, speed = 20, direction = "left" }: MarqueeProps) {
  const duplicatedItems = [...items, ...items, ...items];
  const moveValue = direction === "left" ? [0, "-33.33%"] : ["-33.33%", 0];

  return (
    <div className="py-4 border-y border-white/5 bg-black/50 overflow-hidden group">
      <motion.div 
        className="flex whitespace-nowrap gap-16"
        animate={{ x: moveValue }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      >
        {duplicatedItems.map((item, i) => (
          <span key={i} className="text-gray-500"> {item} </span>
        ))}
      </motion.div>
    </div>
  );
}