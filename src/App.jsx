import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import WhyChooseSection from './components/WhyChooseSection';
import FintechRailsSection from './components/FintechRailsSection';
import VerificationApisSection from './components/VerificationApisSection';
import EcosystemSection from './components/EcosystemSection';
import ProductsSection from './components/ProductsSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import DetailModal from './components/DetailModal';
import ContactModal from './components/ContactModal';
import LegalModal from './components/LegalModal';

export default function App() {
  const [detailState, setDetailState] = useState({ item: null, type: 'rail' });
  const [contactState, setContactState] = useState({
    open: false,
    mode: 'sales',
    subject: '',
  });
  const [legalKey, setLegalKey] = useState(null);

  const openContact = (mode = 'sales', subject = '') => {
    setContactState({ open: true, mode, subject });
  };

  return (
    <div className="min-h-screen bg-white text-[#172033]">
      <Navbar
        onSelectRail={(rail) => setDetailState({ item: rail, type: 'rail' })}
        onSelectApi={(api) => setDetailState({ item: api, type: 'api' })}
        onOpenContact={openContact}
      />

      <main>
        <HeroSection onOpenContact={openContact} />
        <AboutSection onOpenContact={openContact} />
        <WhyChooseSection />
        <FintechRailsSection
          onSelectRail={(rail) => setDetailState({ item: rail, type: 'rail' })}
          onOpenContact={openContact}
        />
        <VerificationApisSection
          onSelectApi={(api) => setDetailState({ item: api, type: 'api' })}
        />
        <EcosystemSection onOpenContact={openContact} />
        <ProductsSection onOpenContact={openContact} />
        <TestimonialsSection />
        <CTASection onOpenContact={openContact} />
      </main>

      <Footer
        onSelectRail={(rail) => setDetailState({ item: rail, type: 'rail' })}
        onSelectApi={(api) => setDetailState({ item: api, type: 'api' })}
        onOpenContact={openContact}
        onOpenLegal={(key) => setLegalKey(key)}
      />

      <DetailModal
        item={detailState.item}
        type={detailState.type}
        onClose={() => setDetailState({ item: null, type: 'rail' })}
        onOpenContact={openContact}
      />

      <ContactModal
        open={contactState.open}
        mode={contactState.mode}
        prefillSubject={contactState.subject}
        onClose={() => setContactState((prev) => ({ ...prev, open: false }))}
      />

      <LegalModal policyKey={legalKey} onClose={() => setLegalKey(null)} />
    </div>
  );
}
