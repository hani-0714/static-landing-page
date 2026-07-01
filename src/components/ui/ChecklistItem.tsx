import { Check } from "lucide-react";

interface ChecklistItemProps {
  title: string;
  description: string;
}

/** Green check list item for feature split section */
export function ChecklistItem({ title, description }: ChecklistItemProps) {
  return (
    <div className="flex gap-4">
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-success text-white">
        <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
      </span>
      <div>
        <p className="font-semibold text-navy">{title}</p>
        <p className="mt-1 text-sm text-body">{description}</p>
      </div>
    </div>
  );
}
