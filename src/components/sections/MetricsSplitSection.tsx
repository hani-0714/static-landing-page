import { motion } from "framer-motion";
import { metricsCards, metricsSplitContent } from "../../data/stats";
import { Container } from "../ui/Container";
import { StatCard } from "../ui/StatCard";

/** Metrics split — Latin copy left, T-layout stat cards right */
export function MetricsSplitSection() {
  const [top, ...bottom] = metricsCards;

  return (
    <section className="py-16 lg:py-24 bg-[#F8FAFC]">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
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
            className="grid gap-4"
          >
            <StatCard {...top} variant="border" className="text-left sm:text-center" />
            <div className="grid sm:grid-cols-2 gap-4">
              {bottom.map((card) => (
                <StatCard key={card.label} {...card} variant="border" />
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
