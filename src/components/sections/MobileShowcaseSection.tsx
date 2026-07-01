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
            {/* Phones — composite on mobile, overlapping trio on sm+ */}
            <div className="relative flex items-center justify-center py-4 sm:py-6 min-h-[360px] sm:min-h-[420px] lg:min-h-[480px]">
              <img
                src={ASSETS.mockups.phonesComposite}
                alt="Mega HCM mobile app screens"
                className="w-full max-w-md mx-auto sm:hidden drop-shadow-xl"
                loading="lazy"
              />
              <div className="hidden sm:flex items-center justify-center w-full max-w-[34rem] lg:max-w-[38rem] xl:max-w-[42rem] mx-auto">
                <img
                  src={ASSETS.mockups.mobileLeft}
                  alt="Mobile app left screen"
                  className="relative z-0 h-[17.5rem] sm:h-[19rem] lg:h-[21rem] xl:h-[23rem] w-auto shrink-0 -mr-[3.25rem] sm:-mr-[3.75rem] lg:-mr-[4.5rem] drop-shadow-lg"
                  loading="lazy"
                />
                <img
                  src={ASSETS.mockups.mobileCenter}
                  alt="Mobile app center screen"
                  className="relative z-10 h-[22rem] sm:h-[24rem] lg:h-[27rem] xl:h-[29.5rem] w-auto shrink-0 drop-shadow-2xl"
                  loading="lazy"
                />
                <img
                  src={ASSETS.mockups.mobileRight}
                  alt="Mobile app right screen"
                  className="relative z-0 h-[17.5rem] sm:h-[19rem] lg:h-[21rem] xl:h-[23rem] w-auto shrink-0 -ml-[3.25rem] sm:-ml-[3.75rem] lg:-ml-[4.5rem] drop-shadow-lg"
                  loading="lazy"
                />
              </div>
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
