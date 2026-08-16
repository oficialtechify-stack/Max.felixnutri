import ScrollReveal from './ScrollReveal';

export default function GuaranteeSection() {
  return (
    <section className="w-full bg-[#0d0d0d] text-white py-12 px-4 sm:px-6 md:px-8 relative border-t border-b border-zinc-900 flex flex-col items-center">
      <div className="w-full max-w-4xl mx-auto flex justify-center">
        <ScrollReveal direction="up" scale={true} duration={0.7} className="w-full">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6 sm:p-8 hover:border-amber-500/30 transition-all duration-300">
            {/* Big Yellow Circle "7" Badge */}
            <div className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#f5c738] to-[#d0ad32] flex items-center justify-center shadow-lg shadow-amber-500/20 border-2 border-black">
              <span className="text-4xl sm:text-5xl font-black text-black leading-none">
                7
              </span>
            </div>

            {/* Text Content */}
            <div className="text-center sm:text-left text-zinc-300 text-sm sm:text-base leading-relaxed">
              <p className="mb-2">
                Você tem <strong className="text-white font-bold">7 dias de garantia incondicional</strong> para avaliar todo o protocolo, a dieta e a estrutura do acompanhamento com o Dr. Max Félix.
              </p>
              <p className="text-zinc-400 text-xs sm:text-sm">
                Caso você sinta que o método não é para você, basta solicitar o reembolso com um único clique que devolveremos 100% do seu investimento, de forma imediata e sem questionamentos!
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
