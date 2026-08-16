import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DOCTOR_INFO } from '../data/nutritionData';
import drMaxImg from '../assets/images/dr_max_portrait_1786882014472.jpg';

export default function FloatingWhatsApp() {
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBubble(true);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 80, y: 80, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      transition={{
        duration: 0.9,
        delay: 0.4,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3"
    >
      {/* Speech Prompt Bubble with Entrance Animation */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative bg-zinc-950/95 backdrop-blur-md border border-amber-500/40 text-white rounded-2xl p-4 shadow-[0_15px_35px_rgba(0,0,0,0.85)] max-w-[280px] sm:max-w-xs text-xs"
          >
            {/* Close bubble button */}
            <button
              onClick={() => setShowBubble(false)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-zinc-800 text-zinc-400 hover:text-white rounded-full flex items-center justify-center border border-zinc-700 hover:bg-zinc-700 transition-colors cursor-pointer shadow-md"
              aria-label="Fechar mensagem de ajuda"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Bubble Header */}
            <div className="flex items-center gap-2.5 mb-2">
              <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-emerald-400 shrink-0">
                <img
                  src={drMaxImg}
                  alt="Dr. Max Félix"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border border-black rounded-full" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-white text-xs">Dr. Max Félix</span>
                  <span className="text-[10px] text-emerald-400 font-semibold">• Online</span>
                </div>
                <p className="text-[10px] text-amber-400 font-medium">Nutrição Esportiva (CRN-49736)</p>
              </div>
            </div>

            {/* Bubble Message Body */}
            <p className="text-zinc-200 text-xs leading-relaxed">
              "Olá! Ficou com alguma dúvida sobre o seu plano ou quer começar hoje? <strong>Me chame no WhatsApp agora!</strong>"
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button with Reveal + Scale Hover 1.10 */}
      <a
        id="btn-floating-whatsapp"
        href={DOCTOR_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group flex items-center gap-3 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-gradient-to-r from-[#25D366] to-[#1ebe5d] text-black font-black text-xs sm:text-sm tracking-wide uppercase shadow-[0_10px_35px_rgba(37,211,102,0.55)] transform transition-all duration-300 ease-out hover:scale-[1.10] active:scale-95 hover:shadow-[0_18px_50px_rgba(37,211,102,0.8)] cursor-pointer"
        aria-label="Falar com Dr. Max Félix no WhatsApp"
      >
        {/* Glow ambient background ring */}
        <div className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 blur-lg group-hover:opacity-80 transition-opacity -z-10 animate-pulse" />
        
        {/* Notification Ping Badge */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-red-600 border-2 border-zinc-950 text-[9px] font-bold text-white items-center justify-center">1</span>
        </span>
        
        {/* WhatsApp Official Vector Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="black"
          className="shrink-0 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
        >
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.21 8.21 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.71 4.3 3.8.6.26 1.07.41 1.44.53.61.19 1.16.16 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.17-.48-.29z"/>
        </svg>

        <span className="font-black tracking-wide text-xs sm:text-sm">
          Chamar no WhatsApp
        </span>
      </a>
    </motion.div>
  );
}
