import { motion } from "framer-motion";
import { metricsCards, metricsSplitContent } from "../../data/stats";
import { SECTION_IDS, scrollToSection } from "../../data/site";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { StatCard } from "../ui/StatCard";

/** Interlocking T-layout stat cards — top card overlaps bottom pair */
function InterlockingStats() {
  const [top, ...bottom] = metricsCards;

  return (
    <div className="relative mx-auto h-[300px] w-full max-w-[340px] sm:max-w-[380px] lg:mx-0 lg:ml-auto">
      <div className="absolute top-0 left-1/2 z-30 w-[58%] -translate-x-1/2">
        <StatCard {...top} variant="border" className="bg-white shadow-sm" />
      </div>
      <div className="absolute bottom-0 left-0 z-20 w-[54%]">
        <StatCard {...bottom[0]} variant="border" className="bg-white shadow-sm" />
      </div>
      <div className="absolute bottom-0 right-0 z-20 w-[54%]">
        <StatCard {...bottom[1]} variant="border" className="bg-white shadow-sm" />
      </div>
    </div>
  );
}

/** Metrics split — testimonials CTA, Latin copy left, interlocking stats right */
export function MetricsSplitSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <Container>
        <div className="mb-12 text-center">
          <Button onClick={() => scrollToSection(SECTION_IDS.testimonials)}>
            View More Client Testimonials
          </Button>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy tracking-tight">
              {metricsSplitContent.headline}
            </h2>
            <p className="mt-4 text-body leading-relaxed">{metricsSplitContent.body}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <InterlockingStats />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
