import { useRef } from 'react';
import { DELIVERABLES_DATA } from '../data/nutritionData';
import {
  UtensilsCrossed,
  Pill,
  Flame,
  MessageSquare,
  BookOpen,
  Wine,
  ArrowLeftRight,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import GlowCard from './GlowCard';

interface DeliverablesCarouselProps {
  onCtaClick: () => void;
}

export default function DeliverablesCarousel({ onCtaClick }: DeliverablesCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const getIcon = (iconName: string) => {
    const props = { className: 'w-8 h-8 text-[#d0ac32]' };
    switch (iconName) {
      case 'UtensilsCrossed':
        return <UtensilsCrossed {...props} />;
      case 'Pill':
        return <Pill {...props} />;
      case 'Flame':
        return <Flame {...props} />;
      case 'MessageSquare':
        return <MessageSquare {...props} />;
      case 'BookOpen':
        return <BookOpen {...props} />;
      case 'Wine':
        return <Wine {...props} />;
      case 'ArrowLeftRight':
        return <ArrowLeftRight {...props} />;
      case 'TrendingUp':
        return <TrendingUp {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  const handleNext = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full bg-white text-black pt-16 pb-20 px-4 sm:px-6 md:px-8 relative z-10 flex flex-col items-center">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <ScrollReveal direction="up" duration={0.6}>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-center tracking-tight text-black mb-3">
            Aqui está tudo o que você vai receber na Consultoria
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" duration={0.6} delay={0.1}>
          <p className="text-zinc-600 text-center text-sm sm:text-base max-w-2xl mb-10">
            Um método validado com suporte contínuo para transformar sua saúde, seu percentual de gordura e sua autoestima.
          </p>
        </ScrollReveal>

        {/* Carousel / Grid of Deliverable Cards */}
        <ScrollReveal direction="up" duration={0.7} delay={0.15} className="w-full relative mb-10">
          {/* Nav arrows for desktop */}
          <button
            id="btn-carousel-prev"
            onClick={handlePrev}
            className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-zinc-900 text-amber-400 border border-amber-500/40 items-center justify-center shadow-lg hover:bg-black hover:scale-110 active:scale-95 transition-all cursor-pointer"
            aria-label="Item anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            id="btn-carousel-next"
            onClick={handleNext}
            className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-zinc-900 text-amber-400 border border-amber-500/40 items-center justify-center shadow-lg hover:bg-black hover:scale-110 active:scale-95 transition-all cursor-pointer"
            aria-label="Próximo item"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Scrollable Container */}
          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto pb-4 pt-2 px-1 snap-x snap-mandatory scrollbar-none justify-start lg:justify-center"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {DELIVERABLES_DATA.map((item, index) => (
              <GlowCard
                key={item.id}
                id={`deliverable-card-${item.id}`}
                glowColor="rgba(245, 199, 56, 0.18)"
                borderColor="rgba(245, 199, 56, 0.85)"
                className="flex-shrink-0 w-[270px] sm:w-[290px] rounded-2xl bg-[#0e0e0e] border border-amber-500/30 p-6 shadow-[0_12px_30px_rgba(0,0,0,0.35)] group hover:border-amber-400/80 transition-all duration-300 hover:-translate-y-1.5 snap-start cursor-pointer"
              >
                {/* Glowing Card Top Stripe */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 opacity-60 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Badge & Number */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 tracking-wider">
                      {item.tag}
                    </span>
                    <span className="font-mono text-zinc-600 text-xs font-bold">0{index + 1}</span>
                  </div>

                  {/* 3D Icon Graphic Frame */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-zinc-900 to-black border border-amber-500/30 flex items-center justify-center mb-5 shadow-inner group-hover:scale-105 transition-transform">
                    {getIcon(item.iconName)}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-white text-base font-bold tracking-tight leading-snug">
                    {item.title}
                  </h3>
                  <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500 text-sm font-extrabold tracking-wide mb-3 uppercase">
                    {item.subtitle}
                  </h4>

                  {/* Description */}
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-amber-400/80 font-medium">
                  <span>Acesso Imediato</span>
                  <span className="text-emerald-400 flex items-center gap-1 font-bold">
                    ✓ Incluso
                  </span>
                </div>
              </GlowCard>
            ))}
          </div>
        </ScrollReveal>

        {/* Action Button */}
        <ScrollReveal direction="up" duration={0.6} delay={0.2} className="w-full max-w-md">
          <button
            id="btn-deliverables-cta"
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
