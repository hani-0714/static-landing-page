import { motion } from "framer-motion";
import { heroContent } from "../../data/hero";
import { AIBadge } from "../ui/AIBadge";
import { Container } from "../ui/Container";
import { EmailCapture } from "../ui/EmailCapture";
import { HeroCarousel } from "../ui/Carousel";

/** Hero — headline, AI badge, email capture, feature carousel */
export function HeroSection() {
  return (
    <section className="gradient-hero pb-16 pt-8 sm:pt-12 lg:pb-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight leading-tight">
            {heroContent.headline}
          </h1>
          <p className="mt-4 text-body text-base sm:text-lg">{heroContent.subtext}</p>
          <div className="mt-6 flex justify-center">
            <AIBadge />
          </div>
          <div className="mt-8">
            <EmailCapture />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 lg:mt-16"
        >
          <HeroCarousel slides={heroContent.carousel} />
        </motion.div>
      </Container>
    </section>
  );
}
