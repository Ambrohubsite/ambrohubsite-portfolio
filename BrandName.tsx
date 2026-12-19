import { BRAND } from "./brand";

type Props = {
  /** Size scale for the inline wordmark. */
  className?: string;
  /** Render the gold "HUB" as a gradient clip (default) or solid token color. */
  variant?: "gradient" | "solid";
};

/**
 * AMBROHUB wordmark. "AMBRO" inherits the surrounding text color (cyan/foreground),
 * "HUB" is rendered in crown gold to match the golden crown on the logo.
 */
export function BrandName({ className, variant = "gradient" }: Props) {
  const name = BRAND.name.toUpperCase();
  const ambro = name.slice(0, name.length - 3);
  const hub = name.slice(name.length - 3);

  return (
    <span className={className} aria-label={name}>
      <span>{ambro}</span>
      <span
        style={
          variant === "gradient"
            ? {
                backgroundImage: "linear-gradient(135deg, var(--crown), var(--crown-deep))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                filter: "drop-shadow(0 0 14px var(--crown-glow))",
              }
            : { color: "var(--crown)" }
        }
      >
        {hub}
      </span>
    </span>
  );
}
