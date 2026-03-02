'use client'
import { motion } from "framer-motion"
import { Cpu, Globe, ShieldCheck, Star, Zap } from "lucide-react";
import { REVIEWS } from "./constants";
export default function Reviews(){
  
  return <section className="py-20 md:py-32 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-blue-600/5 rounded-full blur-[160px] -z-10" />
        
        <div className="max-w-360 mx-auto px-6 md:px-10">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-black mb-16 md:mb-24 text-center tracking-tighter"
          >
            Доверие экспертов
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {REVIEWS.map((review, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="relative p-8 md:p-12 rounded-[2.5rem] bg-white/3 border border-white/8 backdrop-blur-xl hover:border-indigo-500/40 transition-all group"
              >
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-indigo-500 text-indigo-500" />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-neutral-300 mb-10 leading-relaxed font-medium italic">
                  “{review.text}”
                </p>
                <div className="flex items-center gap-4 border-t border-white/5 pt-8">
                  <div className="relative">
                    <img 
                      src={review.avatar} 
                      alt={review.author} 
                      className="w-12 h-12 md:w-14 md:h-14 rounded-full grayscale group-hover:grayscale-0 transition-all duration-500 object-cover border-2 border-white/10 group-hover:border-indigo-500/50" 
                    />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-xs md:text-sm tracking-widest text-white">{review.author}</h4>
                    <p className="text-[10px] md:text-xs text-indigo-400 mt-1 font-mono">{review.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

}

