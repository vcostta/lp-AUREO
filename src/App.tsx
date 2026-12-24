import { useCallback, useState } from 'react';
import { SITE_CONFIG } from './config/site';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { FinancialImpactSection } from './components/FinancialImpactSection';
import { ComparisonSection } from './components/ComparisonSection';
import { SolutionsSection } from './components/SolutionsSection';
import { ProductShowcase } from './components/ProductShowcase';
import { ComplementaryFeatures } from './components/ComplementaryFeatures';
import { StorySection } from './components/StorySection';
import { PrivacySection } from './components/PrivacySection';
import { MigrationSection } from './components/MigrationSection';
import { PricingSection } from './components/PricingSection';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { SignupActionModal } from './components/SignupActionModal';

type SignupContext = 'general' | 'monthly' | 'annual';

export default function App() {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    context: SignupContext;
  }>({
    isOpen: false,
    context: 'general',
  });

  const handleSignupClick = useCallback((context: SignupContext) => {
    const signupUrl = SITE_CONFIG.APP_SIGNUP_URL.trim();
    if (signupUrl) {
      window.location.href = signupUrl;
      return;
    }
    setModalState({ isOpen: true, context });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <div className="min-h-screen bg-[#090A0B] text-[#F4F3EF]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#B89552] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#090A0B]"
      >
        Ir para o conteúdo principal
      </a>

      <Navbar onSignupClick={handleSignupClick} />

      <main id="conteudo-principal" className="relative z-10 bg-[#090A0B]">
        <Hero onSignupClick={handleSignupClick} />
        <ProblemSection />
        <FinancialImpactSection onSignupClick={handleSignupClick} />
        <ComparisonSection />
        <SolutionsSection />
        <ProductShowcase />
        <ComplementaryFeatures />
        <StorySection />
        <PrivacySection />
        <MigrationSection />
        <PricingSection onSignupClick={handleSignupClick} />
        <FAQSection />
        <FinalCTA onSignupClick={handleSignupClick} />
      </main>

      <Footer onSignupClick={handleSignupClick} />

      <SignupActionModal
        isOpen={modalState.isOpen}
        planContext={modalState.context}
        onClose={handleCloseModal}
      />
    </div>
  );
}
