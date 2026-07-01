import { ArrowUpRight } from "lucide-react";
import { ASSETS } from "../../constants/assets";
import { footerColumns, footerContent } from "../../data/footerLinks";
import { scrollToSection } from "../../data/site";
import { Container } from "../ui/Container";

const socialLinks = [
  { icon: ASSETS.social.instagram, label: "Instagram", href: "#" },
  { icon: ASSETS.social.facebook, label: "Facebook", href: "#" },
  { icon: ASSETS.social.linkedin, label: "LinkedIn", href: "#" },
  { icon: ASSETS.social.twitterX, label: "X", href: "#" },
  { icon: ASSETS.social.youtube, label: "YouTube", href: "#" },
  { icon: ASSETS.social.tiktok, label: "TikTok", href: "#" },
];

/** Dark footer with CTA cards, link columns, badges, and social icons */
export function Footer() {
  return (
    <footer className="bg-navy-footer text-white pt-16 pb-8">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-12">
          <div className="max-w-md">
            <a href="#" className="flex items-center gap-2 mb-4">
              <img src={ASSETS.logo} alt="" width={36} height={36} className="h-9 w-9 brightness-0 invert" />
              <span className="text-xl font-bold">
                Mega <span className="text-primary">HCM</span>
              </span>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed">
              <span className="text-primary">{footerContent.taglineHighlight}</span>{" "}
              {footerContent.taglineRest}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 flex-1 max-w-xl">
            {footerContent.ctaCards.map((card, i) => (
              <button
                key={card.title}
                type="button"
                onClick={() => scrollToSection(card.href.replace("#", ""))}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/80 to-primary p-6 text-left min-h-[140px] flex flex-col justify-between"
              >
                {i === 0 && (
                  <div className="absolute inset-0 pointer-events-none" aria-hidden>
                    <span className="absolute -top-4 -left-4 h-24 w-24 rounded-full bg-white/10" />
                    <span className="absolute bottom-2 right-8 h-16 w-16 rounded-full bg-white/10" />
                    <span className="absolute top-1/2 right-4 h-10 w-10 rounded-full bg-white/5" />
                  </div>
                )}
                {i === 1 && (
                  <img
                    src={ASSETS.mockups.laptop}
                    alt=""
                    aria-hidden
                    className="absolute bottom-0 right-0 w-32 opacity-80 object-contain object-bottom"
                  />
                )}
                <span className="relative text-lg font-semibold">{card.title}</span>
                <span className="relative mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary group-hover:scale-110 transition-transform">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 border-t border-white/10 pt-12">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold mb-4">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/10 pt-8">
          <div className="flex gap-3">
            <a href="#" aria-label="Download on the App Store">
              <img src={ASSETS.badges.appStore} alt="Download on the App Store" className="h-10" />
            </a>
            <a href="#" aria-label="Get it on Google Play">
              <img src={ASSETS.badges.googlePlay} alt="Get it on Google Play" className="h-10" />
            </a>
          </div>
          <div className="flex gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <img src={s.icon} alt="" className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Mega HCM. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
