import { UserPlus, Send, ExternalLink } from 'lucide-react';
import drMaxImg from '../assets/images/dr_max_portrait_1786882014472.jpg';
import { DOCTOR_INFO, PRESS_ARTICLES } from '../data/nutritionData';
import ScrollReveal from './ScrollReveal';

export default function InstagramAuthority() {
  return (
    <section className="w-full bg-[#0d0d0d] text-white py-16 px-4 sm:px-6 md:px-8 relative overflow-hidden flex flex-col items-center">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Section Header: Autoridade Reconhecida with Blue Check */}
        <ScrollReveal direction="up" duration={0.6}>
          <div className="flex items-center justify-center gap-2 mb-8">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Autoridade Reconhecida
            </h2>
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 65 65" fill="none" className="shrink-0">
              <path
                d="M23.2843 64.6293C22.8138 64.8395 22.2605 64.6577 22.0064 64.2093L17.0571 55.4767C16.9193 55.2336 16.6861 55.0592 16.4139 54.9958L7.052 52.8163C6.56612 52.7032 6.23793 52.2493 6.28279 51.7525L7.20136 41.5795C7.22523 41.3152 7.14305 41.0522 6.97292 40.8485L0.535415 33.141C0.225423 32.7699 0.225424 32.2301 0.535416 31.859L6.97292 24.1515C7.14305 23.9478 7.22523 23.6848 7.20136 23.4205L6.28279 13.2475C6.23793 12.7507 6.56612 12.2968 7.052 12.1837L16.4139 10.0042C16.6861 9.94081 16.9193 9.76643 17.0571 9.5233L22.0064 0.790673C22.2605 0.34231 22.8138 0.160501 23.2843 0.370729L32.0921 4.30585C32.3517 4.42182 32.6483 4.42182 32.9079 4.30585L41.7157 0.370728C42.1862 0.160501 42.7395 0.34231 42.9936 0.790673L47.9429 9.5233C48.0807 9.76643 48.3139 9.94081 48.5861 10.0042L57.948 12.1837C58.4339 12.2968 58.7621 12.7507 58.7172 13.2475L57.7986 23.4205C57.7748 23.6848 57.857 23.9478 58.0271 24.1515L64.4646 31.859C64.7746 32.2301 64.7746 32.7699 64.4646 33.141L58.0271 40.8485C57.857 41.0522 57.7748 41.3152 57.7986 41.5795L58.7172 51.7525C58.7621 52.2493 58.4339 52.7032 57.948 52.8163L48.5861 54.9958C48.3139 55.0592 48.0807 55.2336 47.9429 55.4767L42.9936 64.2093C42.7395 64.6577 42.1862 64.8395 41.7157 64.6293L32.9079 60.6942C32.6483 60.5782 32.3517 60.5782 32.0921 60.6942L23.2843 64.6293ZM28.6744 42.7303C29.0683 43.143 29.7271 43.143 30.1211 42.7303L45.4433 26.6785C45.8075 26.2969 45.8127 25.6981 45.4553 25.3103L42.6771 22.2959C42.2857 21.8713 41.6171 21.8654 41.2184 22.2831L30.1126 33.9177C29.7219 34.3271 29.0696 34.3309 28.6741 33.9262L23.7691 28.9071C23.3736 28.5024 22.7213 28.5063 22.3306 28.9156L19.5682 31.8095C19.1993 32.1959 19.1993 32.8041 19.5682 33.1905L28.6744 42.7303Z"
                fill="#3897F0"
              />
            </svg>
          </div>
        </ScrollReveal>

        {/* Replica of the User's Real Instagram Card */}
        <ScrollReveal direction="up" scale={true} duration={0.7} delay={0.15} className="w-full flex justify-center">
          <div className="w-full max-w-2xl bg-black/90 border border-zinc-700/80 rounded-3xl p-6 sm:p-8 shadow-[0_15px_40px_rgba(0,0,0,0.8)] text-left mb-12 relative overflow-hidden transition-all duration-300 hover:border-amber-500/40">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-6 border-b border-zinc-800">
              {/* Avatar with IG Story gradient ring */}
              <div className="relative p-1 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-black">
                  <img
                    src={drMaxImg}
                    alt="maxfelixnutri avatar"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Profile Info Header */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    maxfelixnutri
                  </span>
                  <span className="w-5 h-5 rounded-full bg-[#3897f0] text-white flex items-center justify-center text-xs font-bold">
                    ✓
                  </span>

                  <div className="flex items-center gap-2 ml-auto">
                    <a
                      id="link-instagram-follow"
                      href={DOCTOR_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-1.5 rounded-lg bg-[#0095f6] hover:bg-[#1877f2] text-white text-xs font-bold transition-all hover:scale-105 flex items-center gap-1.5"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      Seguir
                    </a>
                    <a
                      id="link-instagram-msg"
                      href={DOCTOR_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold transition-all hover:scale-105 flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Mensagem
                    </a>
                  </div>
                </div>

                {/* Counts */}
                <div className="flex items-center gap-6 text-sm text-zinc-300">
                  <div>
                    <strong className="text-white font-bold">{DOCTOR_INFO.postsCount}</strong> publicações
                  </div>
                  <div>
                    <strong className="text-white font-bold">{DOCTOR_INFO.followersCount}</strong> seguidores
                  </div>
                  <div>
                    <strong className="text-white font-bold">{DOCTOR_INFO.followingCount}</strong> seguindo
                  </div>
                </div>
              </div>
            </div>

            {/* Bio text from image */}
            <div className="pt-5 text-sm sm:text-base space-y-1 text-zinc-200">
              <p className="font-bold text-white text-base">
                Dr. Max Félix | Emagrecimento & Hipertrofia | CRN-49736
              </p>
              <p className="text-zinc-300">💪 Emagrecimento & Hipertrofia muscular</p>
              <p className="text-zinc-300">⚖️ Pós-grad. Nutrição Esportiva</p>
              <p className="text-zinc-300">📍 Cabo | Palmares | Recife – PE</p>
              <p className="text-zinc-300">💬 Agende sua consulta individualizada</p>
              <p className="pt-2">
                <a
                  id="link-instagram-wa-bio"
                  href={DOCTOR_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3897f0] font-semibold hover:underline inline-flex items-center gap-1"
                >
                  🔗 wa.me/558196872049
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Media Coverage / Portais de Notícias Title */}
        <ScrollReveal direction="up" duration={0.6} delay={0.2} className="max-w-2xl mb-8">
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            O que dizem os principais portais de notícias e saúde sobre o método e crescimento do{' '}
            <strong className="text-white font-bold">Dr. Max Félix na Nutrição Esportiva:</strong>
          </p>
        </ScrollReveal>

        {/* Media Portals 3-Column Grid */}
        <ScrollReveal direction="up" duration={0.7} delay={0.25} className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {PRESS_ARTICLES.map((article) => (
              <div
                key={article.id}
                id={`press-article-${article.id}`}
                className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-6 flex flex-col justify-between text-left hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1.5 shadow-lg group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-extrabold text-lg sm:text-xl tracking-tighter text-zinc-300 group-hover:text-amber-400 transition-colors">
                      {article.portal === 'R7' ? 'portal R7' : article.portal === 'FOLHA' ? 'FOLHA PE' : 'EXTRA GLOBO'}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      {article.badge}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-zinc-200 leading-snug mb-4">
                    "{article.headline}"
                  </h4>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                  <span>Portal Verificado</span>
                  <span className="text-amber-400 font-semibold flex items-center gap-1 group-hover:underline">
                    Ler matéria completa →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
