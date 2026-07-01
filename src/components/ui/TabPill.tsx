import { cn } from "../../lib/cn";

interface TabPillProps {
  items: { id: string; label: string }[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
  layoutId?: string;
}

/** Pill tab switcher for module tabs and sidebar */
export function TabPill({
  items,
  activeId,
  onChange,
  className,
}: TabPillProps) {
  return (
    <div
      role="tablist"
      className={cn(
        "flex flex-wrap gap-1 rounded-full bg-white p-1 shadow-[var(--shadow-soft)]",
        className,
      )}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            role="tab"
            aria-selected={active}
            type="button"
            onClick={() => onChange(item.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-all whitespace-nowrap",
              active
                ? "bg-primary text-white shadow-sm"
                : "text-body hover:text-navy",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/** Vertical sidebar tabs for MegaHcm Core */
export function SidebarTabs({
  items,
  activeId,
  onChange,
}: TabPillProps) {
  return (
    <nav className="flex flex-col gap-1 min-w-[200px]" aria-label="Core modules">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={cn(
              "rounded-full px-4 py-2.5 text-left text-sm font-medium transition-all",
              active
                ? "bg-primary text-white"
                : "text-body hover:text-navy hover:bg-gray-50",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
