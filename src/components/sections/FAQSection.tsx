import { faqItems } from "../../data/faq";
import { faqSectionContent } from "../../data/features";
import { Container } from "../ui/Container";
import { Accordion } from "../ui/Accordion";
import { SectionHeading } from "../ui/SectionHeading";

/** FAQ — 9 accordion items */
export function FAQSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <Container className="max-w-3xl">
        <SectionHeading
          title={faqSectionContent.headline}
          subtitle={faqSectionContent.body}
        />
        <div className="mt-12">
          <Accordion items={faqItems} />
        </div>
      </Container>
    </section>
  );
}
