import { Sparkles } from "lucide-react";

/** Hero AI badge with red border */
export function AIBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-ai-border bg-white/80 px-4 py-1.5 text-sm text-navy backdrop-blur-sm">
      <Sparkles className="h-4 w-4 text-ai-border" aria-hidden />
      <span>
        <strong className="font-semibold text-ai-border">AI</strong> handles the
        paperwork, you handle the people.
      </span>
    </div>
  );
}
