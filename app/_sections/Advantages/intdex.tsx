'use client'
import { motion } from "framer-motion"
import { ADVANTAGES, containerVariants, itemVariants } from "./constants"
export default function AdvantagesCards(){
  
  return   <section className="py-20 md:py-32 relative overflow-hidden">
        {/* Фоновый акцент, чтобы секция не была плоской */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-360 mx-auto px-6 md:px-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8"
          >
            <div className="max-w-2xl">
              <motion.span 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="px-4 py-1.5 rounded-full border border-indigo-500/40 bg-indigo-500/10 text-indigo-300 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 inline-block"
              >
                Advantages
              </motion.span>
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter leading-[1.1]">
                Технологическое <br /> 
                <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 via-cyan-400 to-blue-500">
                  превосходство
                </span>
              </h2>
            </div>
            <p className="text-neutral-400 text-sm md:text-base md:text-right max-w-xs italic border-l-2 md:border-l-0 md:border-r-2 border-indigo-500/50 pl-4 md:pl-0 md:pr-4">
              Мы пересмотрели каждый аспект разработки, чтобы вы могли сосредоточиться на главном.
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {ADVANTAGES.map((adv, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ 
                  y: -8,
                  backgroundColor: "rgba(23, 23, 23, 0.6)",
                  borderColor: "rgba(129, 140, 248, 0.4)" 
                }}
                className="p-8 md:p-10 rounded-4xl bg-[#0f0f0f] border border-white/6 transition-all duration-300 group cursor-default"
              >
                <div className="mb-8 p-4 bg-black rounded-2xl w-fit group-hover:scale-110 group-hover:bg-indigo-600/10 transition-all duration-500 border border-white/5">
                  {/* Иконка с легким свечением при ховере */}
                  <div className="text-indigo-400 group-hover:text-indigo-300 transition-colors">
                    {adv.icon}
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-neutral-100 group-hover:text-white transition-colors">
                  {adv.title}
                </h3>
                <p className="text-neutral-500 group-hover:text-neutral-400 leading-relaxed text-sm transition-colors">
                  {adv.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
}
