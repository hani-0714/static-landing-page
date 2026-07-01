import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ASSETS } from "../../constants/assets";
import { coreModules, coreSectionContent } from "../../data/coreModules";
import { SECTION_IDS } from "../../data/site";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { SidebarTabs } from "../ui/TabPill";

/** MegaHcm Core — sidebar + copy left, laptop mockup right */
export function MegaHcmCoreSection() {
  const [activeId, setActiveId] = useState("talent");
  const active = coreModules.find((m) => m.id === activeId) ?? coreModules[1];

  return (
    <section id={SECTION_IDS.product} className="py-16 lg:py-24 bg-[#E6F4FE]/40">
      <Container>
        <h2 className="mb-8 text-center text-2xl font-bold text-navy sm:text-3xl">
          {coreSectionContent.title}
        </h2>

        <div className="rounded-3xl bg-white p-6 shadow-[var(--shadow-soft)] lg:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
            <SidebarTabs
              items={coreModules.map((m) => ({ id: m.id, label: m.label }))}
              activeId={activeId}
              onChange={setActiveId}
            />

            <div className="grid min-w-0 flex-1 gap-8 lg:grid-cols-2 lg:items-start">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="text-xl font-bold text-navy lg:text-2xl">
                    {coreSectionContent.subheading}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">
                    {active.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button>Explore Now</Button>
                    <Button variant="outline">Get Request</Button>
                  </div>

                  <h4 className="mt-8 text-base font-bold text-navy">
                    {coreSectionContent.subheading}
                  </h4>
                  <ul className="mt-4 grid gap-y-2 sm:grid-cols-2 sm:gap-x-8">
                    {active.bullets.map((b) => (
                      <li key={b} className="flex gap-2 text-sm text-body">
                        <span className="text-primary">—</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-center lg:justify-end">
                <img
                  src={ASSETS.mockups.laptop}
                  alt="Mega HCM laptop dashboard showing leave requests"
                  className="w-full max-w-md rounded-xl shadow-lg lg:max-w-none"
                  width={520}
                  height={360}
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
