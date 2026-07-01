import { motion } from "framer-motion";
import { ASSETS } from "../../constants/assets";
import { mobileShowcaseContent } from "../../data/features";
import { SECTION_IDS, scrollToSection } from "../../data/site";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

/** Mobile showcase — 3 phones + copy column */
export function MobileShowcaseSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <Container>
        <div className="rounded-3xl bg-[#E6F4FE]/40 p-6 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Phones — composite on mobile, 3 separate on desktop */}
            <div className="relative flex items-end justify-center gap-2 sm:gap-4 min-h-[320px]">
              <img
                src={ASSETS.mockups.phonesComposite}
                alt="Mega HCM mobile app screens"
                className="w-full max-w-sm mx-auto sm:hidden"
                loading="lazy"
              />
              <img
                src={ASSETS.mockups.mobileLeft}
                alt="Mobile app left screen"
                className="hidden sm:block w-[28%] rounded-2xl shadow-lg self-end"
                loading="lazy"
              />
              <img
                src={ASSETS.mockups.mobileCenter}
                alt="Mobile app center screen"
                className="hidden sm:block w-[34%] rounded-2xl shadow-xl -mt-8 z-10"
                loading="lazy"
              />
              <img
                src={ASSETS.mockups.mobileRight}
                alt="Mobile app right screen"
                className="hidden sm:block w-[28%] rounded-2xl shadow-lg self-end"
                loading="lazy"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight">
                {mobileShowcaseContent.headline}
              </h2>
              {mobileShowcaseContent.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 text-body leading-relaxed">
                  {p}
                </p>
              ))}
              <div className="mt-8">
                <Button onClick={() => scrollToSection(SECTION_IDS.cta)}>
                  Get Request for Access
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
