import { motion } from "framer-motion";
import { ASSETS } from "../../constants/assets";
import {
  INTEGRATION_HUB,
  integrationApps,
  integrationsContent,
} from "../../data/integrations";
import { Container } from "../ui/Container";

/** Integrations hub — left-aligned copy + cross-hair grid graphic */
export function IntegrationsHubSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-md"
          >
            <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {integrationsContent.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
              {integrationsContent.subtext}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mx-auto w-full max-w-xl lg:max-w-none lg:justify-self-end"
          >
            <div className="relative grid min-h-[280px] grid-cols-5 grid-rows-3 gap-x-4 gap-y-10 py-6 sm:min-h-[320px] sm:gap-x-6 sm:gap-y-12 sm:py-8">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden
              >
                <line
                  x1="50%"
                  y1="0"
                  x2="50%"
                  y2="100%"
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                  strokeDasharray="8 6"
                />
                <line
                  x1="0"
                  y1="50%"
                  x2="100%"
                  y2="50%"
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                  strokeDasharray="8 6"
                />
              </svg>

              <div
                className="relative z-10 flex items-center justify-center"
                style={{
                  gridColumn: INTEGRATION_HUB.col,
                  gridRow: INTEGRATION_HUB.row,
                }}
              >
                <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-white shadow-[var(--shadow-soft)] sm:h-20 sm:w-20">
                  <img
                    src={ASSETS.favicon}
                    alt="Mega HCM"
                    className="h-11 w-11 object-contain sm:h-12 sm:w-12"
                  />
                </div>
              </div>

              {integrationApps.map((app, i) => (
                <motion.div
                  key={app.name}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="relative z-10 flex items-center justify-center"
                  style={{ gridColumn: app.col, gridRow: app.row }}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white p-2 shadow-[var(--shadow-soft)] sm:h-[4.25rem] sm:w-[4.25rem] sm:p-2.5">
                    <img
                      src={app.icon}
                      alt={app.name}
                      className="h-9 w-9 object-contain sm:h-10 sm:w-10"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
