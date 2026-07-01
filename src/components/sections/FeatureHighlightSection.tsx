import { motion } from "framer-motion";
import {
  featureHighlightBottom,
  featureHighlightCards,
} from "../../data/features";
import { SECTION_IDS } from "../../data/site";
import { Container } from "../ui/Container";
import { FeatureIcon } from "../ui/FeatureIcon";
import { SectionHeading } from "../ui/SectionHeading";

/** Feature highlight — 3 icon cards + centered copy below */
export function FeatureHighlightSection() {
  return (
    <section id={SECTION_IDS.resources} className="py-16 lg:py-24 bg-white">
      <Container>
        <div className="grid md:grid-cols-3 gap-6">
          {featureHighlightCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-primary/20 bg-[#E6F4FE]/30 p-6 lg:p-8"
            >
              <FeatureIcon className="mb-4" />
              <h3 className="text-lg font-bold text-navy">{card.title}</h3>
              <p className="mt-2 text-sm text-body leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <SectionHeading
            title={featureHighlightBottom.headline}
            subtitle={featureHighlightBottom.body}
          />
        </div>
      </Container>
    </section>
  );
}
