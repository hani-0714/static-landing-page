import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ASSETS } from "../../constants/assets";
import { coreModules, coreSectionContent } from "../../data/coreModules";
import { SECTION_IDS } from "../../data/site";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { SidebarTabs } from "../ui/TabPill";

/** MegaHcm Core — sidebar tabs + laptop mockup + bullet list */
export function MegaHcmCoreSection() {
  const [activeId, setActiveId] = useState("talent");
  const active = coreModules.find((m) => m.id === activeId) ?? coreModules[1];

  return (
    <section id={SECTION_IDS.product} className="py-16 lg:py-24 bg-[#E6F4FE]/40">
      <Container>
        <h2 className="text-center text-2xl sm:text-3xl font-bold text-navy mb-8">
          {coreSectionContent.title}
        </h2>

        <div className="rounded-3xl bg-white p-6 lg:p-10 shadow-[var(--shadow-soft)]">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            <SidebarTabs
              items={coreModules.map((m) => ({ id: m.id, label: m.label }))}
              activeId={activeId}
              onChange={setActiveId}
            />

            <div className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="text-xl font-bold text-navy">{active.label}</h3>
                  <p className="mt-3 text-body text-sm leading-relaxed">{active.description}</p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button>Explore Now</Button>
                    <Button variant="outline">Get Request</Button>
                  </div>

                  <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-2">
                    {active.bullets.map((b) => (
                      <li key={b} className="text-sm text-body flex gap-2">
                        <span className="text-primary">—</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10">
                <img
                  src={ASSETS.mockups.laptop}
                  alt="Mega HCM laptop dashboard showing leave requests"
                  className="w-full rounded-xl shadow-lg"
                  width={800}
                  height={500}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
