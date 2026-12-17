import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ProblemsSection } from "./components/ProblemsSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { AudienceSection } from "./components/AudienceSection";
import { PricingSection } from "./components/PricingSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { PerksSection } from "./components/PerksSection";
import { TrustedSection } from "./components/TrustedSection";
import { FAQSection } from "./components/FAQSection";
import { FinalCTASection } from "./components/FinalCTASection";
import { Footer } from "./components/Footer";
import { useEffect, useState } from "react";

/** Документы — единые тексты на bilimtrack.com; старые адреса лендинга ведут туда. */
const LEGAL_REDIRECTS: Record<string, string> = {
  "/terms": "https://bilimtrack.com/terms-of-service",
  "/privacy": "https://bilimtrack.com/privacy-policy",
  // Сведения о cookie — в разделе 1 Политики конфиденциальности.
  "/cookies": "https://bilimtrack.com/privacy-policy",
};

function getPage() {
  return window.location.pathname;
}

export default function App() {
  const [page, setPage] = useState(getPage());

  useEffect(() => {
    const handlePopState = () => setPage(getPage());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const legalRedirect = LEGAL_REDIRECTS[page.replace(/\/+$/, "")];

  useEffect(() => {
    if (legalRedirect) window.location.replace(legalRedirect);
  }, [legalRedirect]);

  if (legalRedirect) return null;

  // Landing page
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ProblemsSection />
        <TrustedSection />
        <TestimonialsSection />
        <PricingSection />
        <FinalCTASection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}