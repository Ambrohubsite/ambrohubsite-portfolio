import type { ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "span" | "li" | "p" | "h2" | "h3";
  once?: boolean;
  /** Cinematic 3D perspective entrance: tilts from rotateX into place. */
  tilt?: number;
  /** Slight rotateZ for an editorial twist. */
  rotate?: number;
};

/**
 * Lightweight scroll reveal: fades + lifts content into view on enter.
 * Respects prefers-reduced-motion via the global CSS override.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
  as = "div",
  once = true,
  tilt = 0,
  rotate = 0,
}: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ once });
  const Tag = as as "div";
  const hidden = `translateY(${y}px)${tilt ? ` rotateX(${tilt}deg)` : ""}${rotate ? ` rotateZ(${rotate}deg)` : ""}`;
  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : hidden,
        perspective: tilt ? 900 : undefined,
        transformOrigin: "bottom",
        transition: `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.85s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </Tag>
  );
}

/**
 * Word-by-word reveal for display headlines.
 */
export function WordsReveal({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const words = text.split(" ");
  return (
    <div ref={ref} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(0.6em)",
            transition: `opacity 0.6s ease ${delay + i * stagger}s, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${delay + i * stagger}s`,
          }}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </div>
  );
}
