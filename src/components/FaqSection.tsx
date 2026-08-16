import { useState } from 'react';
import { FAQ_DATA } from '../data/nutritionData';
import { ChevronRight, HelpCircle } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function FaqSection() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({ '1': true });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="faq" className="w-full bg-[#0d0d0d] text-white py-20 px-4 sm:px-6 md:px-8 relative overflow-hidden flex flex-col items-center">
      {/* Huge Outline Watermark "FAQ" matching reference */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-15 z-0">
        <span
          className="text-[140px] sm:text-[240px] md:text-[320px] font-black tracking-tighter uppercase leading-none"
          style={{
            WebkitTextStroke: '2px #b4b4b4',
            color: 'transparent',
          }}
        >
          FAQ
        </span>
      </div>

      <div className="w-full max-w-3xl mx-auto relative z-10 flex flex-col items-center">
        <ScrollReveal direction="down" duration={0.6}>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-500/10 px-3.5 py-1 rounded-full border border-amber-500/20 mb-3">
            <HelpCircle className="w-4 h-4" />
            Dúvidas Comuns
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" duration={0.6} delay={0.1}>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-10 text-center">
            Perguntas Frequentes
          </h2>
        </ScrollReveal>

        {/* FAQ Accordion List */}
        <div className="w-full space-y-3">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = !!openItems[item.id];
            return (
              <ScrollReveal
                key={item.id}
                direction="up"
                duration={0.6}
                delay={0.08 * idx}
                className="w-full"
              >
                <div
                  id={`faq-item-${item.id}`}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-sm overflow-hidden transition-all duration-200 hover:border-amber-500/30"
                >
                  <button
                    id={`btn-faq-toggle-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-4 px-5 sm:px-6 flex items-center justify-between text-left gap-4 hover:bg-zinc-800/40 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className={`text-sm sm:text-base font-bold transition-colors ${isOpen ? 'text-amber-400' : 'text-zinc-200'}`}>
                      {item.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center bg-zinc-800/80 text-amber-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-90 bg-amber-500 text-black' : ''
                      }`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-zinc-800/60">
                      {item.answer}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
