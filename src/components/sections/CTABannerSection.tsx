import { motion } from "framer-motion";
import { ctaBannerContent } from "../../data/features";
import { SECTION_IDS } from "../../data/site";
import { Container } from "../ui/Container";
import { EmailCapture } from "../ui/EmailCapture";
import { GradientBanner } from "../ui/GradientBanner";

/** CTA banner — curved top edge, gradient bg, email capture */
export function CTABannerSection() {
  return (
    <section id={SECTION_IDS.pricing}>
      <GradientBanner>
        <Container id={SECTION_IDS.cta} className="text-center py-8 lg:py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight max-w-2xl mx-auto">
              {ctaBannerContent.headline}
            </h2>
            <p className="mt-4 text-white/80 text-base sm:text-lg max-w-xl mx-auto">
              {ctaBannerContent.subtext}
            </p>
            <div className="mt-8">
              <EmailCapture buttonText="Start for free" />
            </div>
          </motion.div>
        </Container>
      </GradientBanner>
    </section>
  );
}
