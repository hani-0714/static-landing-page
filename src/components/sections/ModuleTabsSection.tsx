import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ASSETS } from "../../constants/assets";
import { moduleTabs, moduleTabsSection } from "../../data/moduleTabs";
import { SECTION_IDS } from "../../data/site";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { TabPill } from "../ui/TabPill";

/** Module tabs — pills, two-col copy, bento dashboard mockup */
export function ModuleTabsSection() {
  const [activeId, setActiveId] = useState(moduleTabs[0].id);
  const active = moduleTabs.find((t) => t.id === activeId) ?? moduleTabs[0];

  return (
    <section id={SECTION_IDS.solutions} className="py-16 lg:py-24 bg-[#E6F4FE]/30">
      <Container>
        <SectionHeading title={moduleTabsSection.headline} subtitle={moduleTabsSection.intro} />

        <div className="mt-10 flex justify-center">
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
            className="mt-10 grid lg:grid-cols-2 gap-8 items-start"
          >
            <div>
              <h3 className="text-xl font-bold text-navy">{active.headline}</h3>
              <p className="mt-4 text-body leading-relaxed">{active.body}</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-navy">{active.headline}</h3>
              <p className="mt-4 text-body leading-relaxed">{active.body}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 relative">
          <img
            src={ASSETS.mockups.dashboardMain}
            alt="Mega HCM analytics dashboard with charts and KPIs"
            className="w-full rounded-2xl shadow-[var(--shadow-soft)]"
            width={1200}
            height={700}
            loading="lazy"
          />
          <img
            src={ASSETS.mockups.dashboardComponent1}
            alt=""
            aria-hidden
            className="absolute top-[8%] left-[4%] w-[28%] rounded-lg shadow-md hidden md:block"
          />
          <img
            src={ASSETS.mockups.dashboardComponent2}
            alt=""
            aria-hidden
            className="absolute top-[35%] right-[6%] w-[22%] rounded-lg shadow-md hidden md:block"
          />
          <img
            src={ASSETS.mockups.dashboardComponent3}
            alt=""
            aria-hidden
            className="absolute bottom-[10%] left-[30%] w-[24%] rounded-lg shadow-md hidden lg:block"
          />
        </div>
      </Container>
    </section>
  );
}
