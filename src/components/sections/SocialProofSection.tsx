import { motion } from "framer-motion";
import { ASSETS } from "../../constants/assets";
import {
  socialProofContent,
  socialProofStats,
} from "../../data/stats";
import { SECTION_IDS, scrollToSection } from "../../data/site";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { StatCard } from "../ui/StatCard";

/** Social proof — stats, client logos, testimonials CTA */
export function SocialProofSection() {
  const logos = ASSETS.logos.slice(0, 7);

  return (
    <section id={SECTION_IDS.about} className="py-16 lg:py-24 bg-white">
      <Container>
        <SectionHeading
          title={socialProofContent.headline}
          subtitle={socialProofContent.subtext}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {socialProofStats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </motion.div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-70">
          {logos.map((logo, i) => (
            <img
              key={logo}
              src={logo}
              alt={`Client logo ${i + 1}`}
              className="h-8 sm:h-10 w-auto grayscale hover:grayscale-0 transition-all"
              width={120}
              height={40}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button onClick={() => scrollToSection(SECTION_IDS.testimonials)}>
            View More Client Testimonials
          </Button>
        </div>
      </Container>
    </section>
  );
}
