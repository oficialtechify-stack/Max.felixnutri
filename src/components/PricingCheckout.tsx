import { Lock, Sparkles, Check, MessageCircle } from 'lucide-react';
import { DOCTOR_INFO } from '../data/nutritionData';
import ScrollReveal from './ScrollReveal';

interface PricingCheckoutProps {
  onSelectPlan?: (planId: string) => void;
}

export default function PricingCheckout({ onSelectPlan }: PricingCheckoutProps) {
  return (
    <section id="compra" className="w-full bg-[#0d0d0d] text-white py-20 px-4 sm:px-6 md:px-8 relative overflow-hidden flex flex-col items-center">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[600px] bg-gradient-to-b from-amber-500/10 via-emerald-500/5 to-transparent blur-3xl pointer-events-none -z-0" />

      <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
        {/* Left Side Urgency Text */}
        <ScrollReveal direction="right" duration={0.8} className="w-full lg:w-1/4 text-center lg:text-left">
          <p className="text-lg sm:text-xl font-medium text-zinc-300 leading-snug mb-2">
            O tempo está passando e você vai continuar adiando a sua saúde e seu corpo dos sonhos?
          </p>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#f9a702] to-[#ffc913] tracking-tight">
            Entre agora!
          </h3>
        </ScrollReveal>

        {/* Center Pricing Card */}
        <ScrollReveal direction="up" scale={true} duration={0.8} delay={0.15} className="w-full max-w-lg flex justify-center">
          <div className="w-full rounded-[28px] border border-zinc-700 bg-zinc-900/80 backdrop-blur-xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden flex flex-col items-center text-center transition-all duration-300 hover:border-amber-500/40">
            {/* Top Gold Glowing Accent Bar */}
            <div className="absolute top-0 left-8 right-8 h-1.5 bg-gradient-to-r from-[#edc679] to-[#e9a41f] shadow-[0_5px_20px_#e9a41f]" />

            {/* Card Top Brand Badge */}
            <div className="mb-4 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-xs font-bold text-amber-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              CONSULTORIA DR. MAX FÉLIX • CRN-49736
            </div>

            {/* Anchor headline */}
            <h4 className="text-base sm:text-lg font-bold text-zinc-200 uppercase tracking-tight mb-2">
              AGENDE SEU ATENDIMENTO INDIVIDUALIZADO
            </h4>

            <p className="text-xs sm:text-sm text-zinc-400 max-w-sm mb-6 leading-relaxed">
              Converse diretamente com o <strong className="text-amber-400">Dr. Max Félix</strong> para avaliar seus objetivos, tirar dúvidas e receber seu protocolo 100% sob medida.
            </p>

            {/* Status Live Strip */}
            <div className="w-full py-2.5 px-4 rounded-xl bg-black/60 border border-zinc-800 flex items-center justify-center gap-2 text-xs text-zinc-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
              <span className="font-semibold text-emerald-400">Atendimento Disponível:</span>
              <span className="text-zinc-400">Online & Presencial (PE)</span>
            </div>

            {/* Primary High-Conversion WhatsApp CTA Button */}
            <a
              id="btn-checkout-primary-cta"
              href={DOCTOR_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 sm:py-5 px-6 rounded-2xl font-black text-base sm:text-lg text-black tracking-wide uppercase transition-all duration-300 shadow-[0_10px_35px_rgba(37,211,102,0.45)] hover:shadow-[0_15px_45px_rgba(37,211,102,0.7)] hover:scale-[1.03] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2.5 mb-4 group"
              style={{
                backgroundImage: 'linear-gradient(279deg, #25D366 0%, #68ed75 100%)',
              }}
            >
              <MessageCircle className="w-6 h-6 fill-black shrink-0 group-hover:rotate-12 transition-transform" />
              <span>FALAR COM DR. MAX NO WHATSAPP</span>
            </a>

            {/* Direct Support Advice */}
            <p className="text-xs text-amber-300 font-semibold mb-4 flex items-center justify-center gap-1.5">
              <span>⚡ Resposta rápida e direta no WhatsApp</span>
            </p>

            {/* Security & Guarantee Trust Mark */}
            <div className="flex items-center justify-center gap-2 text-xs text-zinc-400 font-medium">
              <Lock className="w-3.5 h-3.5 text-zinc-400" />
              <span>Pagamento Seguro com Criptografia SSL</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Right Side Benefits List */}
        <ScrollReveal direction="left" duration={0.8} delay={0.25} className="w-full lg:w-1/3 flex flex-col space-y-4 text-left">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/40 transition-colors">
            <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3]" />
            </div>
            <span className="text-sm font-semibold text-zinc-200">
              Acompanhamento Pessoal com Dr. Max Félix
            </span>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/40 transition-colors">
            <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3]" />
            </div>
            <span className="text-sm font-semibold text-zinc-200">
              Plano Alimentar 100% Individualizado
            </span>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/40 transition-colors">
            <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3]" />
            </div>
            <span className="text-sm font-semibold text-zinc-200">
              Protocolo de Suplementação Científica
            </span>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/40 transition-colors">
            <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3]" />
            </div>
            <span className="text-sm font-semibold text-zinc-200">
              Suporte Direto via WhatsApp VIP
            </span>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/40 transition-colors">
            <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3]" />
            </div>
            <span className="text-sm font-semibold text-zinc-200">
              E-book de 60 Receitas & Guia de Festas
            </span>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/40 transition-colors">
            <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3]" />
            </div>
            <span className="text-sm font-semibold text-zinc-200">
              Do Iniciante ao Avançado
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
