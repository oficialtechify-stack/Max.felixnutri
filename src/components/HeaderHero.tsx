import { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, ShieldCheck, Sparkles } from 'lucide-react';
import drMaxImg from '../assets/images/dr_max_portrait_1786882014472.jpg';
import ScrollReveal from './ScrollReveal';

interface HeaderHeroProps {
  onCtaClick: () => void;
}

export default function HeaderHero({ onCtaClick }: HeaderHeroProps) {
  const [viewerCount, setViewerCount] = useState(684);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    const interval = setInterval(() => {
      const delta = Math.floor(Math.random() * 9) - 4;
      setViewerCount((prev) => Math.min(820, Math.max(630, prev + delta)));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
      }, 300);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <section id="hero" className="relative w-full bg-[#0d0d0d] text-white pt-8 pb-20 px-4 sm:px-6 md:px-8 overflow-hidden flex flex-col items-center">
      {/* Subtle Background Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[450px] bg-gradient-to-b from-[#d0ac32]/15 via-[#cd830e]/5 to-transparent blur-3xl pointer-events-none -z-0" />
      <div className="absolute -top-24 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
        {/* Top Logo / Brand Badge */}
        <ScrollReveal direction="down" duration={0.6} delay={0.1}>
          <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-black/60 backdrop-blur-md shadow-lg shadow-amber-950/20">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500">
              DR. MAX FÉLIX | NUTRIÇÃO ESPORTIVA & CLÍNICA
            </span>
            <span className="text-[10px] text-zinc-400 font-mono px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700">
              CRN-49736
            </span>
          </div>
        </ScrollReveal>

        {/* Catchy Main Headline */}
        <ScrollReveal direction="up" duration={0.7} delay={0.2}>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight sm:leading-tight mb-6 max-w-3xl">
            Vou transformar o seu corpo e sua saúde!{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e7c52a] via-[#f5b82e] to-[#cc7e0a]">
              Emagreça comendo o que gosta
            </span>{' '}
            ou tenha 100% do seu dinheiro de volta.
          </h1>
        </ScrollReveal>

        <ScrollReveal direction="up" duration={0.7} delay={0.3}>
          <p className="text-sm sm:text-base md:text-lg text-zinc-300 max-w-2xl mb-8 leading-relaxed">
            Sem dietas malucas, sem passar fome e sem gastar fortunas com suplementos inúteis. Protocolo individualizado para a sua rotina.
          </p>
        </ScrollReveal>

        {/* Video / VSL Player Container */}
        <ScrollReveal direction="up" scale={true} duration={0.8} delay={0.35} className="w-full flex justify-center">
          <div className="w-full max-w-3xl rounded-2xl overflow-hidden border border-zinc-800/90 bg-zinc-950/80 shadow-[0_20px_50px_rgba(0,0,0,0.85)] relative group mb-6 transition-all duration-300 hover:border-amber-500/40">
            <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
              {/* Video Background / Preview Frame */}
              <img
                src={drMaxImg}
                alt="Dr. Max Félix Apresentação da Consultoria"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-700 ${isPlaying ? 'scale-105 filter brightness-90' : 'filter brightness-75'}`}
              />

              {/* Dark overlay with subtle scanline texture */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/60 pointer-events-none" />

              {/* Top Doctor Stamp in Video */}
              <div className="absolute top-4 left-4 flex items-center gap-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-zinc-700/60 z-20">
                <div className="w-8 h-8 rounded-full border border-amber-400 overflow-hidden">
                  <img src={drMaxImg} alt="Dr Max" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white leading-none">Dr. Max Félix</p>
                  <p className="text-[10px] text-amber-400 font-medium leading-tight">Método Emagrecimento & Hipertrofia</p>
                </div>
              </div>

              {/* Big Center Play Button Overlay */}
              {!isPlaying ? (
                <button
                  id="btn-hero-play-video"
                  onClick={() => setIsPlaying(true)}
                  className="absolute z-20 flex flex-col items-center gap-3 group/btn focus:outline-none cursor-pointer"
                  aria-label="Assistir apresentação do Dr. Max Félix"
                >
                  <div className="relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-[#d0ac32] to-[#f5c738] text-black shadow-[0_0_40px_rgba(208,172,50,0.6)] transform transition-transform group-hover/btn:scale-110 active:scale-95">
                    <div className="absolute inset-0 rounded-full border-2 border-white/60 animate-ping opacity-35" />
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-black translate-x-0.5" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold tracking-wide text-zinc-200 bg-black/80 px-3 py-1 rounded-full border border-zinc-700 backdrop-blur-sm shadow-md">
                    CLIQUE PARA OUVIR A EXPLICAÇÃO
                  </span>
                </button>
              ) : (
                /* Simulated Playing State with sound waves */
                <div className="absolute inset-0 z-20 flex flex-col justify-between p-4 pointer-events-none">
                  <div className="self-end bg-emerald-500/90 text-black text-[11px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow">
                    <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                    TRANSMISSÃO AO VIVO
                  </div>
                  <div className="bg-black/80 backdrop-blur-md p-3 rounded-xl border border-zinc-800 flex items-center justify-between pointer-events-auto">
                    <div className="flex items-center gap-3">
                      <button
                        id="btn-video-pause"
                        onClick={() => setIsPlaying(false)}
                        className="p-2 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 cursor-pointer"
                      >
                        <Pause className="w-4 h-4" />
                      </button>
                      <button
                        id="btn-video-sound"
                        onClick={() => setIsMuted(!isMuted)}
                        className="p-2 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 cursor-pointer"
                      >
                        {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                      </button>
                      <span className="text-xs font-mono text-zinc-300">01:48 / 05:30</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-amber-400 font-semibold hidden sm:inline">Alta Definição (1080p)</span>
                      <button
                        id="btn-video-fullscreen"
                        className="p-2 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 cursor-pointer"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Video Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-zinc-800 z-30">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Live Viewers Indicator */}
        <ScrollReveal direction="up" duration={0.6} delay={0.4}>
          <div className="flex items-center justify-center gap-2 text-zinc-300 text-sm sm:text-base font-medium mb-7">
            <div className="flex items-center gap-1.5 text-amber-400 font-bold bg-zinc-900/90 px-3 py-1.5 rounded-full border border-zinc-800 shadow-inner">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="16" viewBox="0 0 29 22" fill="none" className="shrink-0">
                <path
                  d="M25.7203 9.69622C26.3156 10.4749 26.3156 11.5262 25.7203 12.3036C23.8451 14.7516 19.3462 19.7919 14.0936 19.7919C8.84105 19.7919 4.3421 14.7516 2.46691 12.3036C2.17726 11.9308 2.02002 11.4721 2.02002 10.9999C2.02002 10.5278 2.17726 10.0691 2.46691 9.69622C4.3421 7.2483 8.84105 2.20801 14.0936 2.20801C19.3462 2.20801 23.8451 7.2483 25.7203 9.69622Z"
                  stroke="#fff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.0937 14.7679C16.1746 14.7679 17.8616 13.0809 17.8616 10.9999C17.8616 8.91891 16.1746 7.23193 14.0937 7.23193C12.0127 7.23193 10.3257 8.91891 10.3257 10.9999C10.3257 13.0809 12.0127 14.7679 14.0937 14.7679Z"
                  stroke="#FAAC05"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span id="numberViewer" className="text-white font-mono">{viewerCount}</span>
              <span className="text-[#faac05] font-semibold text-xs sm:text-sm">pessoas assistindo agora</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Primary CTA Gold Button */}
        <ScrollReveal direction="up" duration={0.6} delay={0.45} className="w-full max-w-md flex flex-col items-center">
          <button
            id="btn-hero-cta-main"
            onClick={onCtaClick}
            className="w-full py-4 sm:py-5 px-8 rounded-xl font-extrabold text-base sm:text-lg text-black tracking-wide uppercase transition-all duration-300 shadow-[0_10px_30px_rgba(208,174,50,0.38)] hover:shadow-[0_15px_40px_rgba(208,174,50,0.55)] hover:scale-[1.03] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 relative overflow-hidden group"
            style={{
              backgroundImage: 'linear-gradient(90deg, #d0ad32 0%, #f5c738 50%, #cc7e0a 100%)',
            }}
          >
            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            <Sparkles className="w-5 h-5 text-black animate-spin" style={{ animationDuration: '6s' }} />
            <span>COMECE AGORA SUA TRANSFORMAÇÃO!</span>
          </button>

          <p className="mt-3 text-xs text-zinc-400 flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Vagas limitadas por mês para garantir acompanhamento de excelência.
          </p>
        </ScrollReveal>
      </div>

      {/* Downward Notch Notch / Arrow Element */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20 flex flex-col items-center pointer-events-none">
        <div className="relative">
          <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#d0ad32] to-[#cd830e] flex items-center justify-center shadow-lg shadow-black/80 border-2 border-black">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-black animate-bounce">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
