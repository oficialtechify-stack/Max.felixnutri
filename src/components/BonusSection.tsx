import { Gift } from 'lucide-react';
import { motion } from 'motion/react';
import ScrollReveal from './ScrollReveal';

export default function BonusSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="w-full bg-[#0d0d0d] text-white py-20 px-4 sm:px-6 md:px-8 relative overflow-hidden flex flex-col items-center"
    >
      {/* Huge Outlined Background Watermark "BÔNUS" matching the reference design */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-20 z-0">
        <span
          className="text-[120px] sm:text-[220px] md:text-[280px] font-black tracking-tighter uppercase leading-none"
          style={{
            WebkitTextStroke: '2px #CDA72E',
            color: 'transparent',
          }}
        >
          BÔNUS
        </span>
      </div>

      <div className="w-full max-w-4xl mx-auto relative z-10 flex flex-col items-center text-center">
        {/* Top Gold Badge */}
        <ScrollReveal direction="down" duration={0.6}>
          <div className="mb-6 px-6 py-2 rounded-full bg-[#d0ad32] text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-amber-500/20 inline-flex items-center gap-2">
            <Gift className="w-4 h-4 text-black" />
            + BÔNUS INCRÍVEL INCLUSO
          </div>
        </ScrollReveal>

        {/* Bonus Main Title */}
        <ScrollReveal direction="up" duration={0.7} delay={0.1}>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 uppercase max-w-3xl">
            GUIA COMPLETO DE SUPLEMENTAÇÃO & MANIPULADOS ESTRATÉGICOS
          </h2>
        </ScrollReveal>

        {/* Bonus Description */}
        <ScrollReveal direction="up" duration={0.7} delay={0.2}>
          <p className="text-zinc-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-6">
            Desenvolvido pessoalmente pelo <strong className="text-amber-400">Dr. Max Félix</strong>: o manual prático para você saber exatamente o que tomar, quando tomar e as dosagens corretas de Creatina, Whey, Fitoterápicos e Vitaminas para acelerar a queima de gordura sem jogar dinheiro fora.
          </p>
        </ScrollReveal>

        {/* Valor Imensurável with decorative strike effect */}
        <ScrollReveal direction="up" scale={true} duration={0.7} delay={0.3} className="relative inline-block mb-4">
          <span className="text-2xl sm:text-4xl font-extrabold text-[#cda72e] tracking-tight">
            Valor Imensurável
          </span>
          <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#cda72e] to-transparent absolute top-1/2 left-0 -translate-y-1/2" />
        </ScrollReveal>

        <ScrollReveal direction="up" duration={0.6} delay={0.35}>
          <p className="text-xs sm:text-sm font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20">
            GRÁTIS AO ENTRAR HOJE NA CONSULTORIA
          </p>
        </ScrollReveal>
      </div>
    </motion.section>
  );
}
