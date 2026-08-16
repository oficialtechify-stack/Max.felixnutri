import { TRANSFORMATIONS_DATA } from '../data/nutritionData';
import { CheckCircle2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import GlowCard from './GlowCard';

interface TransformationsGalleryProps {
  onCtaClick: () => void;
}

export default function TransformationsGallery({ onCtaClick }: TransformationsGalleryProps) {
  return (
    <section className="w-full bg-white text-black py-20 px-4 sm:px-6 md:px-8 relative z-10 flex flex-col items-center">
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Main Heading */}
        <ScrollReveal direction="up" duration={0.6}>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black mb-6">
            Tudo feito sob medida pra você
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" duration={0.6} delay={0.1}>
          <p className="text-base sm:text-lg text-zinc-700 max-w-3xl leading-relaxed mb-8">
            Nutricionista Clínico e Esportivo com foco em resultados reais e sustentáveis. Atendimento individualizado que respeita sua rotina, suas preferências alimentares e seus horários de trabalho e treino.
          </p>
        </ScrollReveal>

        {/* Highlighted Quote Box */}
        <ScrollReveal direction="up" scale={true} duration={0.7} delay={0.15} className="w-full flex justify-center mb-14">
          <div className="w-full max-w-3xl rounded-2xl border-2 border-zinc-300 bg-zinc-50 p-6 sm:p-8 shadow-sm">
            <p className="text-base sm:text-xl font-medium text-zinc-900 leading-relaxed italic">
              "Com mais de 1.200 pacientes atendidos, me dedico diariamente a ajudar homens e mulheres a saírem da frustração das dietas restritivas e conquistarem um físico magro, definido e saudável para toda a vida."
            </p>
            <div className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-amber-600">
              <span>— Dr. Max Félix (CRN-49736)</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Subheader: RESULTADOS DOS NOSSOS PACIENTES */}
        <ScrollReveal direction="up" duration={0.6} delay={0.2} className="mb-10">
          <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-amber-600 bg-amber-100 px-4 py-1.5 rounded-full">
            CASOS DE SUCESSO COMPROVADOS
          </span>
          <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-black mt-3">
            *RESULTADOS DOS NOSSOS PACIENTES*
          </h3>
        </ScrollReveal>

        {/* Transformation Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mb-12">
          {TRANSFORMATIONS_DATA.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              direction="up"
              duration={0.75}
              delay={0.12 * idx}
              className="w-full flex"
            >
              <GlowCard
                id={`transformation-card-${item.id}`}
                glowColor="rgba(245, 199, 56, 0.16)"
                borderColor="rgba(245, 199, 56, 0.9)"
                className="w-full rounded-3xl bg-zinc-950 text-white border border-zinc-800 p-6 shadow-xl text-left group hover:border-amber-500/60 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer"
              >
                {/* Card Header */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-white flex items-center gap-2">
                        {item.name} <span className="text-xs text-zinc-400 font-normal">({item.age} anos • {item.city})</span>
                      </h4>
                      <span className="inline-block mt-1 text-xs font-semibold text-amber-400 bg-amber-500/15 px-2.5 py-0.5 rounded-full border border-amber-500/30">
                        {item.tag}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-emerald-400 font-black text-lg block leading-none">{item.result}</span>
                      <span className="text-[11px] text-zinc-400 font-medium">em {item.duration}</span>
                    </div>
                  </div>

                  {/* Before & After Visual Badges */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-zinc-900 border border-zinc-800">
                      <img
                        src={item.beforeImg}
                        alt={`Antes ${item.name}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-sm text-zinc-300 text-[10px] font-bold px-2 py-0.5 rounded border border-zinc-700">
                        ANTES
                      </div>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-zinc-900 border-2 border-emerald-500/60 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                      <img
                        src={item.afterImg}
                        alt={`Depois ${item.name}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2 right-2 bg-emerald-500 text-black text-[10px] font-black px-2 py-0.5 rounded shadow">
                        DEPOIS ✓
                      </div>
                    </div>
                  </div>

                  {/* Patient Testimonial Quote */}
                  <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed italic bg-zinc-900/60 p-4 rounded-xl border border-zinc-800/80">
                    "{item.testimonial}"
                  </p>
                </div>

                {/* Verified Badge */}
                <div className="mt-5 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Evolução Comprovada
                  </span>
                  <span className="text-amber-400 font-medium">Método Dr. Max Félix</span>
                </div>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA Button */}
        <ScrollReveal direction="up" duration={0.6} delay={0.2} className="w-full max-w-md">
          <button
            id="btn-transformations-cta"
            onClick={onCtaClick}
            className="w-full py-4 px-8 rounded-xl font-extrabold text-base text-black tracking-wide uppercase transition-all duration-300 shadow-[0_9px_22px_0_rgba(0,0,0,0.34)] hover:shadow-[0_12px_28px_0_rgba(208,174,50,0.5)] hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            style={{
              backgroundImage: 'linear-gradient(90deg, #d0ad32 0%, #cc7e0a 100%)',
            }}
          >
            COMECE AGORA!
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}
