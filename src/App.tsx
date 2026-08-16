import { useState } from 'react';
import HeaderHero from './components/HeaderHero';
import DeliverablesCarousel from './components/DeliverablesCarousel';
import WarningBanner from './components/WarningBanner';
import AboutDoctor from './components/AboutDoctor';
import InstagramAuthority from './components/InstagramAuthority';
import StatsChannel from './components/StatsChannel';
import TransformationsGallery from './components/TransformationsGallery';
import BonusSection from './components/BonusSection';
import PricingCheckout from './components/PricingCheckout';
import GuaranteeSection from './components/GuaranteeSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import CalorieEstimatorModal from './components/CalorieEstimatorModal';
import LegalModal from './components/LegalModal';
import { Calculator } from 'lucide-react';

export default function App() {
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy' | null>(null);

  const scrollToCheckout = () => {
    const el = document.getElementById('compra');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-[#0d0d0d] text-white flex flex-col items-center selection:bg-amber-500 selection:text-black">
      {/* Floating Quick Action for Metabolic Calculator */}
      <div className="fixed top-5 right-5 z-40 hidden sm:block">
        <button
          id="btn-open-calculator-header"
          onClick={() => setIsCalculatorOpen(true)}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-amber-500/40 text-amber-300 hover:text-white hover:bg-zinc-800 text-xs font-bold shadow-lg backdrop-blur-md transition-all cursor-pointer"
        >
          <Calculator className="w-3.5 h-3.5 text-amber-400" />
          Simulador de Calorias
        </button>
      </div>

      {/* 1. Hero / VSL Section */}
      <HeaderHero onCtaClick={scrollToCheckout} />

      {/* 2. Deliverables Section (White Background Container) */}
      <DeliverablesCarousel onCtaClick={scrollToCheckout} />

      {/* 3. Warning Alert Box */}
      <div className="w-full bg-[#0d0d0d]">
        <WarningBanner />
      </div>

      {/* 4. About Dr. Max Félix (iPhone Mockup + Bio) */}
      <AboutDoctor />

      {/* 5. Instagram Authority Mockup & Press Mentions */}
      <InstagramAuthority />

      {/* 6. Big Stats Counters & Channel */}
      <StatsChannel />

      {/* 7. Transformations Gallery (White Background Container) */}
      <TransformationsGallery onCtaClick={scrollToCheckout} />

      {/* 8. Bonus Section (with BÔNUS watermark) */}
      <BonusSection />

      {/* 9. Offer & Checkout Section */}
      <PricingCheckout />

      {/* 10. Guarantee Section */}
      <GuaranteeSection />

      {/* 11. FAQ Accordion Section */}
      <FaqSection />

      {/* 12. Footer */}
      <Footer
        onOpenTerms={() => setLegalModalType('terms')}
        onOpenPrivacy={() => setLegalModalType('privacy')}
      />

      {/* Floating Elements */}
      <FloatingWhatsApp />

      {/* Interactive Modals */}
      <CalorieEstimatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </main>
  );
}
