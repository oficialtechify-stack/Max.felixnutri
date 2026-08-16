import { ShieldCheck, Award, MapPin, Activity, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import drMaxImg from '../assets/images/dr_max_portrait_1786882014472.jpg';
import ScrollReveal from './ScrollReveal';

export default function AboutDoctor() {
  return (
    <motion.section
      id="sobre"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="w-full bg-[#0d0d0d] text-white py-16 px-4 sm:px-6 md:px-8 relative overflow-hidden flex flex-col items-center"
    >
      {/* Radial Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
        {/* Left Side: Realistic iPhone Mockup Frame */}
        <ScrollReveal direction="right" duration={0.8} className="w-full max-w-sm sm:max-w-md lg:w-1/2 flex justify-center">
          <div className="relative w-[280px] sm:w-[320px] aspect-[9/18.5] bg-zinc-900 rounded-[50px] p-3 border-4 border-zinc-800 shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_20px_rgba(208,172,50,0.15)] ring-1 ring-zinc-700 hover:scale-[1.02] transition-transform duration-300">
            {/* Dynamic Island / Speaker Notch */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-30 flex items-center justify-between px-3">
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-800" />
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            {/* Screen Inner Container */}
            <div className="w-full h-full rounded-[40px] overflow-hidden relative bg-black border border-zinc-800">
              <img
                src={drMaxImg}
                alt="Dr. Max Félix Nutricionista Esportivo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />

              {/* Gradient overlay inside phone */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              {/* Floating Badge in Phone */}
              <div className="absolute bottom-6 left-4 right-4 p-4 rounded-2xl bg-black/80 backdrop-blur-md border border-amber-500/40 text-left">
                <div className="flex items-center gap-2 mb-1">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                    CRN-49736
                  </span>
                </div>
                <h4 className="text-sm font-extrabold text-white">Dr. Max Félix</h4>
                <p className="text-[11px] text-zinc-300">Pós-Graduado em Nutrição Esportiva</p>
                <div className="mt-2 flex items-center gap-2 text-[10px] text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Atendimento Online & Presencial (PE)
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Right Side: Bio Text Content */}
        <ScrollReveal direction="left" duration={0.8} delay={0.2} className="w-full lg:w-1/2 flex flex-col text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider w-fit mb-4">
            <Activity className="w-3.5 h-3.5" />
            Especialista em Emagrecimento & Hipertrofia
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-white">
            Prazer, <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">Dr. Max Félix.</span>
          </h2>

          <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
            <p>
              Nutricionista Clínico e Esportivo devidamente registrado no Conselho Regional de Nutricionistas sob o <strong className="text-white">CRN-49736</strong> e pós-graduado em Nutrição Esportiva de Alta Performance.
            </p>
            <p>
              Com atendimento presencial nas cidades de <strong className="text-amber-300">Cabo de Santo Agostinho, Palmares e Recife – PE</strong>, além de centenas de pacientes acompanhados no Brasil e no exterior via consultoria online personalizada.
            </p>
            <p>
              Minha missão é simples: provar que você não precisa de dietas restritivas, passar fome ou viver comendo apenas frango com batata doce para ter um corpo magro, forte e definido.
            </p>
            <p>
              Desenvolvi um método prático e 100% individualizado, focado na sua rotina, para acelerar sua queima de gordura e aumentar sua massa muscular com saúde e sustentabilidade.
            </p>
          </div>

          {/* Core Credentials Pills */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-amber-500/40 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-zinc-200">Pós-Graduação em Nutrição Esportiva</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-amber-500/40 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-zinc-200">+1.200 Pacientes Acompanhados</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-amber-500/40 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-zinc-200">Suporte Direto via WhatsApp</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-amber-500/40 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-zinc-200">Protocolos Baseados em Evidências</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </motion.section>
  );
}
