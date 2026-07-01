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
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10 xl:gap-14">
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
            className="relative w-full min-w-0 overflow-visible rounded-3xl bg-[#E6F4FE]/55 px-2 py-4 sm:px-3 sm:py-5 lg:px-4 lg:py-6"
          >
            <div className="relative w-full">
              <img
                src={ASSETS.mockups.dashboardAttendance}
                alt="Attendance tracking dashboard"
                className="relative z-10 mx-auto block h-auto w-full max-w-[550px] rounded-xl shadow-lg"
                width={550}
                height={601}
                loading="lazy"
                decoding="async"
              />
              <img
                src={ASSETS.mockups.dashboardFloatLeft1}
                alt=""
                aria-hidden
                className="absolute top-[4%] -left-2 z-20 hidden w-[28%] max-w-[160px] rounded-lg shadow-md sm:block lg:-left-4 lg:max-w-[190px]"
              />
              <img
                src={ASSETS.mockups.dashboardFloatLeft2}
                alt=""
                aria-hidden
                className="absolute bottom-[10%] -left-1 z-20 hidden w-[24%] max-w-[140px] rounded-lg shadow-md sm:block lg:-left-3"
              />
              <img
                src={ASSETS.mockups.dashboardFloatRight1}
                alt=""
                aria-hidden
                className="absolute top-[10%] -right-2 z-20 hidden w-[26%] max-w-[150px] rounded-lg shadow-md sm:block lg:-right-4 lg:max-w-[180px]"
              />
              <img
                src={ASSETS.mockups.dashboardFloatRight2}
                alt=""
                aria-hidden
                className="absolute bottom-[6%] -right-1 z-20 hidden w-[22%] max-w-[130px] rounded-lg shadow-md sm:block lg:-right-3"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
