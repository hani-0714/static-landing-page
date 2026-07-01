import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  testimonialSectionContent,
  testimonials,
} from "../../data/testimonials";
import { SECTION_IDS } from "../../data/site";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

/** Author triangle logo — built in code per plan */
function AuthorLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M16 4L28 26H4L16 4Z" fill="#0091FF" opacity="0.2" />
      <path d="M16 8L24 24H8L16 8Z" fill="#0091FF" />
    </svg>
  );
}

/** Testimonial carousel with quote card and metadata */
export function TestimonialSection() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <section id={SECTION_IDS.testimonials} className="py-16 lg:py-24 bg-white">
      <Container>
        <SectionHeading title={testimonialSectionContent.headline} />

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="mt-12 rounded-3xl bg-gradient-to-br from-[#E6F4FE] to-white p-8 lg:p-12 shadow-[var(--shadow-soft)]"
          >
            <div className="grid lg:grid-cols-[1fr_auto] gap-8">
              <div>
                <h3 className="text-xl font-bold text-navy">{t.quoteTitle}</h3>
                <blockquote className="mt-4 text-body leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <AuthorLogo />
                  <div>
                    <p className="font-semibold text-navy">{t.author}</p>
                    <p className="text-sm text-body">{t.role}</p>
                  </div>
                </div>
              </div>
              <dl className="space-y-4 text-sm lg:text-right lg:min-w-[180px]">
                <div>
                  <dt className="text-body">Source</dt>
                  <dd className="font-semibold text-navy">{t.source}</dd>
                </div>
                <div>
                  <dt className="text-body">Date</dt>
                  <dd className="font-semibold text-navy">{t.date}</dd>
                </div>
                <div>
                  <dt className="text-body">Company Size</dt>
                  <dd className="font-semibold text-navy">{t.companySize}</dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 hover:border-primary transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 hover:border-primary transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </Container>
    </section>
  );
}
