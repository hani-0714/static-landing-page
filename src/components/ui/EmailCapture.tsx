import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { cn } from "../../lib/cn";
import { Button } from "./Button";

interface EmailCaptureProps {
  className?: string;
  buttonText?: string;
  placeholder?: string;
}

/** Shared email pill input for Hero and CTA banner */
export function EmailCapture({
  className,
  buttonText = "Start for free",
  placeholder = "Work email address",
}: EmailCaptureProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p className="text-center text-sm font-medium text-success py-4">
        Thanks! We&apos;ll be in touch.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-0",
        "rounded-full bg-white p-1.5 shadow-[var(--shadow-soft)] max-w-xl mx-auto w-full",
        className,
      )}
    >
      <div className="flex flex-1 items-center gap-2 px-4 py-2">
        <Mail className="h-5 w-5 shrink-0 text-body" aria-hidden />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          aria-label="Work email address"
          className="w-full bg-transparent text-sm text-navy placeholder:text-body/60 outline-none"
        />
      </div>
      <Button type="submit" size="md" className="shrink-0 sm:mr-1">
        {buttonText}
      </Button>
      {error && (
        <span className="sr-only" role="alert">
          {error}
        </span>
      )}
    </form>
  );
}
