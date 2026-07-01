import { ASSETS } from "../../constants/assets";
import { logoGridContent } from "../../data/features";
import { SECTION_IDS } from "../../data/site";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

/** Logo grid — ~40 tiles with sparse logos and bottom fade */
export function LogoGridSection() {
  const totalTiles = 40;
  const logoIndices = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <section id={SECTION_IDS.partners} className="py-16 lg:py-24 bg-white">
      <Container>
        <SectionHeading title={logoGridContent.headline} subtitle={logoGridContent.body} />

        <div className="mt-12 logo-grid-fade relative max-h-[480px] overflow-hidden">
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
            {Array.from({ length: totalTiles }, (_, i) => {
              const logoIdx = logoIndices.includes(i % 11) ? i % 11 : null;
              return (
                <div
                  key={i}
                  className="aspect-square rounded-xl bg-gray-100 flex items-center justify-center p-3 hover:bg-gray-50 transition-colors"
                >
                  {logoIdx !== null && i % 4 === 0 ? (
                    <img
                      src={ASSETS.logos[logoIdx]}
                      alt={`Partner logo ${logoIdx + 1}`}
                      className="max-h-8 w-auto opacity-80"
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
