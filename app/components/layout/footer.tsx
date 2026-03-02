'use client'
import { motion } from 'framer-motion';
import FooterColumn from '../ui/FooterColumn';
import {  Twitter, Github, Mail, ArrowRight } from 'lucide-react';

export default function Footer(){
    return <footer className="bg-[#020202] pt-24 md:pt-32 pb-12 border-t border-white/5">
        <div className="max-w-360 mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20">
            <div className="lg:col-span-5">
              <motion.a 
                whileHover={{ scale: 1.02 }}
                href="#" 
                className="text-3xl md:text-4xl font-black tracking-tighter flex items-center gap-3 mb-8"
              >
                <div className="w-10 h-10 bg-indigo-600 rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.4)]" /> 
                NEXTGEN
              </motion.a>
              <p className="text-neutral-400 text-base md:text-lg leading-relaxed mb-8 max-w-md">
                Создаем инфраструктуру для цифрового будущего. Нас выбирают компании, которые не боятся перемен.
              </p>
              <div className="flex gap-5">
                {[Twitter, Github, Mail].map((Icon, i) => (
                  <motion.a key={i} whileHover={{ y: -3, color: '#fff' }} className="text-neutral-600 cursor-pointer">
                    <Icon size={24} />
                  </motion.a>
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10">
              <FooterColumn title="Продукт" links={['Функции', 'Безопасность', 'Цены']} />
              <div className="sm:col-span-2 bg-white/2 p-8 md:p-10 rounded-[2.5rem] border border-white/5">
                <h4 className="text-xl font-bold mb-4">Подпишитесь</h4>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input 
                    className="bg-black/40 border border-white/10 rounded-2xl px-6 py-4 w-full focus:outline-none focus:border-indigo-500/50 transition-all text-sm" 
                    placeholder="Email address" 
                  />
                  <button className="bg-indigo-600 hover:bg-indigo-500 px-8 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group">
                    Send <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] tracking-[0.2em] text-neutral-600 font-mono">
            <span>© 2026 NEXTGEN SYSTEMS INC. ALL RIGHTS RESERVED.</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors uppercase">Privacy</a>
              <a href="#" className="hover:text-white transition-colors uppercase">Terms</a>
            </div>
          </div>
        </div>
      </footer>
}

