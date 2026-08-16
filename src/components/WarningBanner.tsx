import { AlertTriangle } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function WarningBanner() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-8 flex justify-center">
      <ScrollReveal direction="up" scale={true} duration={0.7} className="w-full">
        <div className="rounded-2xl border-2 border-black bg-[#feca13] p-6 sm:p-8 shadow-[0_10px_25px_rgba(254,202,19,0.3)] relative overflow-hidden flex flex-col md:flex-row items-center gap-6 text-center md:text-left transition-transform duration-300 hover:scale-[1.01]">
          {/* Warning Icon Emblem */}
          <div className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-black/10 border-2 border-black/20 flex items-center justify-center">
            <AlertTriangle className="w-12 h-12 sm:w-14 sm:h-14 text-black stroke-[2.5]" />
          </div>

          {/* Text Content */}
          <div className="text-black">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight uppercase mb-2 text-black">
              LEIA PARA POUPAR SEU TEMPO E DINHEIRO
            </h3>
            <p className="text-sm sm:text-base font-semibold leading-relaxed text-black/90">
              Você vai ter o acompanhamento de um profissional pós-graduado que já trilhou o caminho da alta performance e passou pelas dúvidas do início. No método do Dr. Max Félix, você descobre o que funciona de verdade para queimar gordura e ganhar massa magra, poupando meses de esforço inútil e dietas frustrantes.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
