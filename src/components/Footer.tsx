import { useState } from 'react';
import { ShieldCheck, Heart } from 'lucide-react';
import { DOCTOR_INFO } from '../data/nutritionData';

interface FooterProps {
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
}

export default function Footer({ onOpenTerms, onOpenPrivacy }: FooterProps) {
  return (
    <footer className="w-full bg-[#080808] text-zinc-400 py-16 px-4 sm:px-6 border-t border-zinc-900 text-xs">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-6">
        {/* Brand Name / Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-800 bg-zinc-950 text-white text-xs font-bold">
          <span className="text-amber-400 font-extrabold tracking-wider">DR. MAX FÉLIX</span>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-300">CRN-49736</span>
        </div>

        {/* Nutritional & Medical Disclaimer */}
        <p className="text-[11px] leading-relaxed text-zinc-500 max-w-3xl">
          Aviso Legal: Os resultados podem variar de pessoa para pessoa a depender da sua adesão ao plano nutricional, genética, nível de atividade física e histórico de saúde. As informações contidas nesta página não substituem consultas médicas presenciais quando necessárias para diagnóstico de patologias graves. O Dr. Max Félix é nutricionista devidamente habilitado e registrado no Conselho Regional de Nutricionistas (CRN-49736).
        </p>

        <p className="text-[11px] text-zinc-500">
          Atendimento Presencial em Pernambuco (Cabo de Santo Agostinho, Palmares e Recife) e Consultoria Online Global.
        </p>

        {/* Developed by Techify attribution */}
        <div className="flex items-center justify-center gap-1.5 text-zinc-400 text-[11px]">
          <span>Desenvolvido com excelência por</span>
          <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500 tracking-wide">
            Techify
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center justify-center gap-6 text-zinc-400 pt-2 border-t border-zinc-900 w-full">
          <span>Dr. Max Félix Nutrição Ltda.</span>
          <span>•</span>
          <button
            onClick={onOpenTerms}
            className="hover:text-amber-400 underline underline-offset-2 transition-colors cursor-pointer"
          >
            Termos de Uso
          </button>
          <span>•</span>
          <button
            onClick={onOpenPrivacy}
            className="hover:text-amber-400 underline underline-offset-2 transition-colors cursor-pointer"
          >
            Política de Privacidade
          </button>
        </div>
      </div>
    </footer>
  );
}
