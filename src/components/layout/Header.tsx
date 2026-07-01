import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ASSETS } from "../../constants/assets";
import { navigation } from "../../data/navigation";
import { SECTION_IDS, scrollToSection } from "../../data/site";
import { useScrolled } from "../../hooks/useScrollReveal";
import { cn } from "../../lib/cn";
import { Button } from "../ui/Button";
import { MobileNav } from "./MobileNav";

/** Sticky header — logo left, centered nav, CTA right */
export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled();

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    scrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-2" aria-label="Mega HCM home">
            <img src={ASSETS.logo} alt="" width={32} height={32} className="h-8 w-8" />
            <span className="text-lg font-bold text-navy">
              Mega <span className="text-primary">HCM</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {navigation.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="text-sm font-medium text-body hover:text-navy transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-3">
            <Button
              size="sm"
              className="hidden lg:inline-flex"
              onClick={() => scrollToSection(SECTION_IDS.cta)}
            >
              Get a free Demo
            </Button>
            <button
              type="button"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-navy"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onNavigate={handleNavClick}
      />
    </>
  );
}
