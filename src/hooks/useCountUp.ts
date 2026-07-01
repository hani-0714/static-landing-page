import { useEffect, useRef, useState } from "react";

/** Animate a number counting up when element enters viewport */
export function useCountUp(
  target: number,
  suffix = "",
  duration = 2000,
  decimals = 0,
) {
  const [display, setDisplay] = useState("0" + suffix);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;

        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        if (reduced) {
          setDisplay(format(target, decimals) + suffix);
          return;
        }

        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(format(target * eased, decimals) + suffix);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix, duration, decimals]);

  return { ref, display };
}

function format(n: number, decimals: number) {
  if (decimals === 0) return Math.round(n).toLocaleString();
  return n.toFixed(decimals);
}

/** Parse stat strings like "4000+", "2.7 million", "98%" */
export function parseStatValue(value: string): {
  num: number;
  suffix: string;
  decimals: number;
} {
  if (value.includes("million")) {
    const num = parseFloat(value);
    return { num, suffix: " million", decimals: 1 };
  }
  const match = value.match(/^([\d.]+)(.*)$/);
  if (!match) return { num: 0, suffix: value, decimals: 0 };
  return {
    num: parseFloat(match[1]),
    suffix: match[2],
    decimals: match[1].includes(".") ? 1 : 0,
  };
}
