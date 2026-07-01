import { motion } from "framer-motion";
import { ASSETS } from "../../constants/assets";
import {
  featureSplitChecklist,
  featureSplitContent,
} from "../../data/features";
import { SECTION_IDS, scrollToSection } from "../../data/site";
import { Button } from "../ui/Button";
import { ChecklistItem } from "../ui/ChecklistItem";
import { Container } from "../ui/Container";

/** Feature split — checklist left, attendance dashboard right */
export function FeatureSplitSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy tracking-tight">
              {featureSplitContent.headline}
            </h2>
            <p className="mt-4 text-body leading-relaxed">{featureSplitContent.body}</p>

            <div className="mt-8 space-y-6">
              {featureSplitChecklist.map((item) => (
                <ChecklistItem key={item.title} {...item} />
              ))}
            </div>

            <div className="mt-8">
              <Button onClick={() => scrollToSection(SECTION_IDS.cta)}>
                Get Request for Access
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl bg-[#E6F4FE]/50 p-6 lg:p-8"
          >
            <img
              src={ASSETS.mockups.dashboardAttendance}
              alt="Attendance tracking dashboard"
              className="w-full rounded-xl shadow-lg relative z-10"
              loading="lazy"
            />
            <img
              src={ASSETS.mockups.dashboardFloatLeft1}
              alt=""
              aria-hidden
              className="absolute top-4 -left-4 w-[35%] rounded-lg shadow-md z-20 hidden sm:block"
            />
            <img
              src={ASSETS.mockups.dashboardFloatLeft2}
              alt=""
              aria-hidden
              className="absolute bottom-8 -left-2 w-[30%] rounded-lg shadow-md z-20 hidden sm:block"
            />
            <img
              src={ASSETS.mockups.dashboardFloatRight1}
              alt=""
              aria-hidden
              className="absolute top-12 -right-4 w-[32%] rounded-lg shadow-md z-20 hidden sm:block"
            />
            <img
              src={ASSETS.mockups.dashboardFloatRight2}
              alt=""
              aria-hidden
              className="absolute bottom-4 -right-2 w-[28%] rounded-lg shadow-md z-20 hidden sm:block"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
