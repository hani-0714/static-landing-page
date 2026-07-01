/** Shared gear + people feature icon SVG */
export function FeatureIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="20" cy="14" r="4" stroke="#0091FF" strokeWidth="1.5" />
      <circle cx="12" cy="24" r="3" stroke="#0091FF" strokeWidth="1.5" />
      <circle cx="28" cy="24" r="3" stroke="#0091FF" strokeWidth="1.5" />
      <path
        d="M20 18v4M14 22h12"
        stroke="#0091FF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="20"
        cy="8"
        r="5"
        stroke="#0091FF"
        strokeWidth="1.5"
        strokeDasharray="2 2"
      />
    </svg>
  );
}
