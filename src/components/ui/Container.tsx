import { cn } from "../../lib/cn";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section";
  id?: string;
}

/** Max-width page wrapper — 1280px centered */
export function Container({
  children,
  className,
  as: Tag = "div",
  id,
}: ContainerProps) {
  return (
    <Tag
      id={id}
      className={cn("mx-auto w-full max-w-7xl px-4 lg:px-8", className)}
    >
      {children}
    </Tag>
  );
}
