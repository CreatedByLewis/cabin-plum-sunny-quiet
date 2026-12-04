import { Glass } from "glisse";

/**
 * Glisse's real Liquid Glass, laid behind a button or link's label. It bends and
 * frosts whatever sits behind the button, the way Glisse's own Button does, while
 * the element itself can stay a link.
 */
export function GlassFill({ filled = false, tint }: { filled?: boolean; tint?: string }) {
  return (
    <Glass
      aria-hidden
      interactive
      className={filled ? "glass-fill glass-fill-filled" : "glass-fill"}
      tint={tint ?? (filled ? "#8b7cf7" : undefined)}
      style={{ position: "absolute", inset: 0, zIndex: -1, borderRadius: "inherit" }}
    />
  );
}
