import { useRef } from "react";
import { navigation } from "../../data/navigation";
import { SECTION_IDS, scrollToSection } from "../../data/site";
import { useBodyScrollLock, useFocusTrap } from "../../hooks/useBodyScrollLock";
import { Button } from "../ui/Button";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

/** Mobile hamburger drawer with scroll lock and focus trap */
export function MobileNav({ open, onClose, onNavigate }: MobileNavProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useBodyScrollLock(open);
  useFocusTrap(open, panelRef);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <button
        type="button"
        className="absolute inset-0 bg-navy/40"
        aria-label="Close menu"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        className="absolute right-0 top-0 z-[70] flex h-full w-[min(320px,85vw)] flex-col bg-white p-6 shadow-xl"
      >
        <nav className="flex flex-col gap-1 mt-8" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.href)}
              className="rounded-lg px-4 py-3 text-left text-base font-medium text-navy hover:bg-gray-50"
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="mt-auto pt-6">
          <Button
            className="w-full"
            onClick={() => {
              scrollToSection(SECTION_IDS.cta);
              onClose();
            }}
          >
            Get a free Demo
          </Button>
        </div>
      </div>
    </div>
  );
}
