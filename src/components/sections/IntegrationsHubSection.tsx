import { motion } from "framer-motion";
import { ASSETS } from "../../constants/assets";
import { integrationApps, integrationsContent } from "../../data/integrations";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

/** Integrations hub — center logo with dashed cross-hair grid */
export function IntegrationsHubSection() {
  return (
    <section className="py-16 lg:py-24 bg-[#F8FAFC]">
      <Container>
        <SectionHeading
          title={integrationsContent.headline}
          subtitle={integrationsContent.subtext}
        />

        <div className="relative mx-auto mt-12 aspect-square max-w-lg">
          <svg className="absolute inset-0 w-full h-full" aria-hidden>
            <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="8 6" />
            <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="8 6" />
            {integrationApps.map((app) => (
              <line
                key={app.name}
                x1="50%"
                y1="50%"
                x2={`${app.position.x}%`}
                y2={`${app.position.y}%`}
                stroke="#0091FF"
                strokeWidth="1"
                strokeDasharray="4 4"
                opacity="0.35"
              />
            ))}
          </svg>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary shadow-lg">
              <img src={ASSETS.logo} alt="Mega HCM" className="h-10 w-10 brightness-0 invert" />
            </div>
          </motion.div>

          {integrationApps.map((app, i) => (
            <motion.div
              key={app.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${app.position.x}%`, top: `${app.position.y}%` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-[var(--shadow-soft)] p-2">
                <img src={app.icon} alt={app.name} className="h-full w-full object-contain" />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
