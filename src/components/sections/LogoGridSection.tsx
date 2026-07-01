import { ASSETS } from "../../constants/assets";
import { logoGridContent } from "../../data/features";
import { SECTION_IDS } from "../../data/site";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

/** Logo grid — partner tile mosaic from design export */
export function LogoGridSection() {
  return (
    <section id={SECTION_IDS.partners} className="py-16 lg:py-24 bg-white">
      <Container>
        <SectionHeading title={logoGridContent.headline} subtitle={logoGridContent.body} />

        <div className="mt-12 flex justify-center">
          <img
            src={ASSETS.mockups.logoContainer}
            alt="Integration partners and platforms supported by Mega HCM"
            className="w-full max-w-[87.5rem] h-auto"
            loading="lazy"
            width={2240}
            height={688}
          />
        </div>
      </Container>
    </section>
  );
}
