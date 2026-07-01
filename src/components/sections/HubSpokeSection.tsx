import { motion } from "framer-motion";
import { ASSETS } from "../../constants/assets";
import { hubFeatures, hubSpokeContent } from "../../data/features";
import { Container } from "../ui/Container";
import { FeatureIcon } from "../ui/FeatureIcon";
import { SectionHeading } from "../ui/SectionHeading";

const FEATURE_COUNT = 7;
/** Evenly spaced from top, clockwise */
const START_ANGLE = -Math.PI / 2;
const FEATURE_RADIUS = 38;
const LINE_INNER = 14;
const LINE_OUTER = 47;

function hubAngle(index: number, offset = 0) {
  return START_ANGLE + ((index + offset) / FEATURE_COUNT) * 2 * Math.PI;
}

function hubPoint(radius: number, angle: number) {
  return {
    x: 50 + radius * Math.cos(angle),
    y: 50 + radius * Math.sin(angle),
  };
}

/** Hub-and-spoke — radial features on desktop, vertical list on mobile */
export function HubSpokeSection() {
  return (
    <section className="py-16 lg:py-24 bg-[#F8FAFC] overflow-hidden">
      <Container>
        <SectionHeading title={hubSpokeContent.headline} subtitle={hubSpokeContent.body} />

        {/* Desktop radial layout */}
        <div className="relative mx-auto mt-16 hidden h-[520px] max-w-4xl lg:block">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid meet"
            className="absolute inset-0 h-full w-full pointer-events-none"
            aria-hidden
          >
            {Array.from({ length: FEATURE_COUNT }).map((_, i) => {
              const angle = hubAngle(i, 0.5);
              const inner = hubPoint(LINE_INNER, angle);
              const outer = hubPoint(LINE_OUTER, angle);
              return (
                <line
                  key={i}
                  x1={inner.x}
                  y1={inner.y}
                  x2={outer.x}
                  y2={outer.y}
                  stroke="#CBD5E1"
                  strokeWidth="0.2"
                  strokeDasharray="1.4 1"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>

          <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-[var(--shadow-soft)]">
              <img src={ASSETS.favicon} alt="Mega HCM" className="h-14 w-14 object-contain" />
            </div>
          </div>

          {hubFeatures.map((feat, i) => {
            const { x, y } = hubPoint(FEATURE_RADIUS, hubAngle(i));
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="absolute z-10 w-40 -translate-x-1/2 -translate-y-1/2 text-center sm:w-44"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <FeatureIcon className="mx-auto mb-2" />
                <p className="text-sm font-semibold text-navy">{feat.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-body">{feat.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile vertical list */}
        <ul className="mt-12 space-y-6 lg:hidden">
          {hubFeatures.map((feat, i) => (
            <motion.li
              key={feat.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-4"
            >
              <FeatureIcon className="shrink-0" />
              <div>
                <p className="font-semibold text-navy">{feat.title}</p>
                <p className="mt-1 text-sm text-body">{feat.description}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
