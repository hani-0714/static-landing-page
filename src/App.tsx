import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import {
  HeroSection,
  SocialProofSection,
  MetricsSplitSection,
  MegaHcmCoreSection,
  ModuleTabsSection,
  FeatureHighlightSection,
  HubSpokeSection,
  FeatureSplitSection,
  BuiltForRolesSection,
  IntegrationsHubSection,
  MobileShowcaseSection,
  TestimonialSection,
  LogoGridSection,
  CTABannerSection,
  FAQSection,
} from "./components/sections";

/** Mega HCM landing page — composes all sections top to bottom */
function App() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroSection />
        <SocialProofSection />
        <MetricsSplitSection />
        <MegaHcmCoreSection />
        <ModuleTabsSection />
        <FeatureHighlightSection />
        <HubSpokeSection />
        <FeatureSplitSection />
        <BuiltForRolesSection />
        <IntegrationsHubSection />
        <MobileShowcaseSection />
        <TestimonialSection />
        <LogoGridSection />
        <CTABannerSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
