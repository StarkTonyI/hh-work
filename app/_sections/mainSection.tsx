'use client'
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

function Badge({ text }: { text: string }) {
  return (
    <div className="inline-block px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-full text-sm text-white font-medium mb-6">
      {text}
    </div>
  );
}

export default function MainSection(){
    return    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.1),transparent_50%)]" />
        <div className="max-w-360 mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge text="Release 2.0 is out" />
            <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter italic">
              BUILD FAST.<br /> 
              <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500">
                SCALE FASTER.
              </span>
            </h1>
            <p className="text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              Инструментарий, который убирает все преграды между вашей идеей и готовым продуктом. 
              Производительность без компромиссов.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 group">
                Начать бесплатно <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-neutral-900 border border-neutral-800 text-white font-bold rounded-full hover:bg-neutral-800 transition-all">
                Посмотреть демо
              </button>
            </div>
          </motion.div>
        </div>
      </section>
}