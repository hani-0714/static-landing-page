import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ASSETS } from "../../constants/assets";
import { moduleTabs, moduleTabsSection } from "../../data/moduleTabs";
import { SECTION_IDS } from "../../data/site";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { TabPill } from "../ui/TabPill";

/** Module tabs — pills, headline/body split, bento dashboard mockup */
export function ModuleTabsSection() {
  const [activeId, setActiveId] = useState(moduleTabs[0].id);
  const active = moduleTabs.find((t) => t.id === activeId) ?? moduleTabs[0];

  return (
    <section id={SECTION_IDS.solutions} className="py-16 lg:py-24 bg-[#E6F4FE]/30">
      <Container>
        <SectionHeading title={moduleTabsSection.headline} subtitle={moduleTabsSection.intro} />

        <div className="mt-10 flex justify-center overflow-x-auto pb-2">
          <TabPill
            items={moduleTabs.map((t) => ({ id: t.id, label: t.label }))}
            activeId={activeId}
            onChange={setActiveId}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-12"
          >
            <h3 className="text-xl font-bold text-navy lg:text-2xl">{active.headline}</h3>
            <p className="text-body leading-relaxed">{active.body}</p>
          </motion.div>
        </AnimatePresence>

        {/* Bento dashboard — full-width recruitment mockup with floating overlays */}
        <div className="relative mt-10 w-full overflow-visible rounded-3xl bg-[#E6F4FE]/55 px-3 py-6 sm:px-5 sm:py-8 lg:px-6 lg:py-10">
          <div className="relative w-full">
            <img
              src={ASSETS.mockups.dashboardMain}
              alt="Mega HCM recruitment analytics dashboard"
              className="relative z-10 mx-auto block h-auto w-full max-w-[1042px] rounded-2xl shadow-[var(--shadow-soft)]"
              width={1042}
              height={694}
              loading="lazy"
              decoding="async"
            />
            <img
              src={ASSETS.mockups.dashboardComponent1}
              alt=""
              aria-hidden
              className="absolute -left-1 top-[5%] z-20 hidden w-[26%] max-w-[280px] rounded-xl shadow-lg md:block lg:-left-3"
            />
            <img
              src={ASSETS.mockups.dashboardComponent2}
              alt=""
              aria-hidden
              className="absolute -right-1 top-[16%] z-20 hidden w-[24%] max-w-[260px] rounded-xl shadow-lg md:block lg:-right-3"
            />
            <img
              src={ASSETS.mockups.dashboardComponent3}
              alt=""
              aria-hidden
              className="absolute bottom-[2%] left-[20%] z-20 hidden w-[22%] max-w-[240px] rounded-xl shadow-lg lg:block"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
