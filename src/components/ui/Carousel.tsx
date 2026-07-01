import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "../../lib/cn";

interface CarouselProps {
  children: ReactNode[];
  autoPlay?: boolean;
  interval?: number;
  showControls?: boolean;
  ariaLabel?: string;
  className?: string;
}

/** Accessible carousel with autoplay, pause, and keyboard support */
export function Carousel({
  children,
  autoPlay = true,
  interval = 5000,
  showControls = true,
  ariaLabel = "Carousel",
  className,
}: CarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = children.length;

  const next = useCallback(
    () => setIndex((i) => (i + 1) % count),
    [count],
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + count) % count),
    [count],
  );

  useEffect(() => {
    if (!autoPlay || paused || count <= 1) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [autoPlay, paused, interval, next, count]);

  return (
    <div
      className={cn("relative", className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div aria-live="polite" className="overflow-hidden">
        {children[index]}
      </div>
      {showControls && count > 1 && (
        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-navy hover:border-primary transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play carousel" : "Pause carousel"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-navy hover:border-primary transition-colors"
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-navy hover:border-primary transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

/** Hero-style multi-slide carousel with center focus */
export function HeroCarousel({
  slides,
}: {
  slides: { title: string; image: string; alt: string }[];
}) {
  const [index, setIndex] = useState(1);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % slides.length),
    [slides.length],
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Product features"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center justify-center gap-4 overflow-hidden py-4">
        {slides.map((slide, i) => {
          const offset = (i - index + slides.length) % slides.length;
          const isCenter = offset === 0;
          const isSide = offset === 1 || offset === slides.length - 1;
          if (!isCenter && !isSide) return null;
          return (
            <figure
              key={slide.title}
              className={cn(
                "shrink-0 transition-all duration-500",
                isCenter && "scale-100 opacity-100 z-10 w-[min(380px,85vw)]",
                isSide && "scale-90 opacity-40 hidden sm:block w-[280px]",
              )}
              aria-hidden={!isCenter}
            >
              <figcaption className="mb-3 text-center text-sm font-semibold text-navy">
                {slide.title}
              </figcaption>
              <img
                src={slide.image}
                alt={isCenter ? slide.alt : ""}
                width={380}
                height={320}
                loading={isCenter ? "eager" : "lazy"}
                fetchPriority={isCenter ? "high" : "auto"}
                className="w-full rounded-2xl shadow-[var(--shadow-soft)] object-cover"
              />
            </figure>
          );
        })}
      </div>
      <div className="flex justify-end gap-2 pr-2 sm:pr-8">
        <button type="button" onClick={prev} aria-label="Previous" className="carousel-btn">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play" : "Pause"}
          className="carousel-btn"
        >
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
        <button type="button" onClick={next} aria-label="Next" className="carousel-btn">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <style>{`.carousel-btn{display:flex;height:2.25rem;width:2.25rem;align-items:center;justify-content:center;border-radius:9999px;border:1px solid #e5e7eb;background:#fff;color:#1a1d23;transition:border-color .2s}.carousel-btn:hover{border-color:#0091ff}`}</style>
    </div>
  );
}
