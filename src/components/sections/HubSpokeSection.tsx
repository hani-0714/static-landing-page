import { motion } from "framer-motion";
import { ASSETS } from "../../constants/assets";
import { hubFeatures, hubSpokeContent } from "../../data/features";
import { Container } from "../ui/Container";
import { FeatureIcon } from "../ui/FeatureIcon";
import { SectionHeading } from "../ui/SectionHeading";

/** Hub-and-spoke — radial features on desktop, vertical list on mobile */
export function HubSpokeSection() {
  const positions = [
    "top-0 left-1/2 -translate-x-1/2",
    "top-[12%] right-0",
    "top-1/2 right-0 translate-y-[-50%]",
    "bottom-[12%] right-0",
    "bottom-0 left-1/2 -translate-x-1/2",
    "bottom-[12%] left-0",
    "top-1/2 left-0 translate-y-[-50%]",
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#F8FAFC] overflow-hidden">
      <Container>
        <SectionHeading title={hubSpokeContent.headline} subtitle={hubSpokeContent.body} />

        {/* Desktop radial layout */}
        <div className="hidden lg:block relative mx-auto mt-16 h-[520px] max-w-4xl">
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden
          >
            {hubFeatures.map((_, i) => {
              const angle = (i / hubFeatures.length) * 2 * Math.PI - Math.PI / 2;
              const cx = 50 + 38 * Math.cos(angle);
              const cy = 50 + 38 * Math.sin(angle);
              return (
                <line
                  key={i}
                  x1="50%"
                  y1="50%"
                  x2={`${cx}%`}
                  y2={`${cy}%`}
                  stroke="#0091FF"
                  strokeWidth="1"
                  strokeDasharray="6 4"
                  opacity="0.4"
                />
              );
            })}
          </svg>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary shadow-lg">
              <img src={ASSETS.logo} alt="Mega HCM" className="h-12 w-12 brightness-0 invert" />
            </div>
          </div>

          {hubFeatures.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`absolute w-44 text-center ${positions[i]}`}
            >
              <FeatureIcon className="mx-auto mb-2" />
              <p className="text-sm font-semibold text-navy">{feat.title}</p>
              <p className="mt-1 text-xs text-body line-clamp-2">{feat.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile vertical list */}
        <ul className="lg:hidden mt-12 space-y-6">
          {hubFeatures.map((feat, i) => (
            <motion.li
              key={feat.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex gap-4 items-start"
            >
              <FeatureIcon className="shrink-0" />
              <div>
                <p className="font-semibold text-navy">{feat.title}</p>
                <p className="text-sm text-body mt-1">{feat.description}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
