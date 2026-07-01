import { motion } from "framer-motion";
import { ctaBannerContent } from "../../data/features";
import { SECTION_IDS } from "../../data/site";
import { Container } from "../ui/Container";
import { EmailCapture } from "../ui/EmailCapture";
import { GradientBanner } from "../ui/GradientBanner";

/** CTA banner — curved top edge, gradient bg, email capture */
export function CTABannerSection() {
  const headlineLines = Array.isArray(ctaBannerContent.headline)
    ? ctaBannerContent.headline
    : [ctaBannerContent.headline];

  return (
    <section id={SECTION_IDS.pricing}>
      <GradientBanner>
        <Container
          id={SECTION_IDS.cta}
          className="scroll-mt-24 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              {headlineLines.map((line, i) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/80 sm:text-lg">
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
