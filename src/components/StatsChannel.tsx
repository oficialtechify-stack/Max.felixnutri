import { Instagram, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { DOCTOR_INFO } from '../data/nutritionData';
import ScrollReveal from './ScrollReveal';

export default function StatsChannel() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="w-full bg-[#0d0d0d] text-white py-16 px-4 sm:px-6 md:px-8 relative overflow-hidden flex flex-col items-center"
    >
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Giant Highlight Numbers */}
        <ScrollReveal direction="up" scale={true} duration={0.7}>
          <div className="relative mb-8">
            <h2 className="text-6xl sm:text-8xl md:text-9xl font-black tracking-tight text-white/95 drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
              +13 MIL
            </h2>
            <div className="flex items-center justify-center gap-2 mt-[-10px] text-zinc-400 uppercase tracking-widest text-xs sm:text-sm font-bold">
              <Instagram className="w-5 h-5 text-rose-500" />
              <span>SEGUIDORES E COMUNIDADE ATIVA</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Social Channel Banner Showcase */}
        <ScrollReveal direction="up" duration={0.7} delay={0.15} className="w-full flex justify-center">
          <div className="w-full max-w-2xl bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl transition-all duration-300 hover:border-amber-500/40">
            <div className="flex items-center gap-4 text-left">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-500 flex items-center justify-center text-black font-black text-2xl shadow-lg shrink-0">
                MF
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-lg text-white">Dr. Max Félix Nutri</h3>
                  <span className="w-4 h-4 rounded-full bg-[#3897f0] text-white flex items-center justify-center text-[10px] font-bold">
                    ✓
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">Dicas diárias de dieta, treinos e receitas</p>
                <p className="text-xs text-amber-400 font-semibold mt-1">@maxfelixnutri • CRN-49736</p>
              </div>
            </div>

            <a
              id="btn-stats-instagram-link"
              href={DOCTOR_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold text-sm tracking-wide transition-all shadow-md shrink-0 flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
            >
              <Instagram className="w-4 h-4" />
              Acompanhar no Insta
            </a>
          </div>
        </ScrollReveal>

        {/* Second Stat Counter */}
        <ScrollReveal direction="up" scale={true} duration={0.7} delay={0.25} className="mt-16 text-center">
          <h2 className="text-6xl sm:text-8xl font-black tracking-tight text-white/95">
            +1.200
          </h2>
          <div className="flex items-center justify-center gap-2 mt-[-5px] text-zinc-400 uppercase tracking-widest text-xs sm:text-sm font-bold">
            <Users className="w-5 h-5 text-amber-400" />
            <span>PACIENTES TRANSFORMADOS COM SUCESSO!</span>
          </div>
        </ScrollReveal>
      </div>
    </motion.section>
  );
}
