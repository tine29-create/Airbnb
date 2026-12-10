import { forwardRef, useState } from "react";
import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import "./Chip.css";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual variant: default toggle button or map price label. */
  variant?: "default" | "map";
  /** Controlled selected state. */
  pressed?: boolean;
  /** Initial selected state (uncontrolled). */
  defaultPressed?: boolean;
  /** Called when the pressed state changes. */
  onPressedChange?: (pressed: boolean) => void;
  /** Map variant: shows the chip as "viewed" (gray background + border). */
  viewed?: boolean;
  /** Map variant: shows a heart icon next to the label. */
  favorited?: boolean;
  children?: ReactNode;
}

interface MapChipProps {
  pressed?: boolean;
  viewed?: boolean;
  favorited?: boolean;
  className?: string;
  style?: CSSProperties;
  id?: string;
  children?: ReactNode;
}

function HeartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M4.66667 2C2.826 2 1.33333 3.47733 1.33333 5.3C1.33333 6.77133 1.91667 10.2633 7.65867 13.7933C7.76152 13.8559 7.8796 13.889 8 13.889C8.1204 13.889 8.23848 13.8559 8.34133 13.7933C14.0833 10.2633 14.6667 6.77133 14.6667 5.3C14.6667 3.47733 13.174 2 11.3333 2C9.49267 2 8 4 8 4C8 4 6.50733 2 4.66667 2Z"
        fill="var(--color-primary-hover)"
      />
    </svg>
  );
}

const MapChip = forwardRef<HTMLDivElement, MapChipProps>(function MapChip(
  { pressed = false, viewed = false, favorited = false, className, style, id, children },
  ref,
) {
  const classes = [
    "ds-chip",
    "ds-chip--map",
    pressed && "ds-chip--map-pressed",
    viewed && "ds-chip--map-viewed",
    favorited && "ds-chip--map-favorited",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      style={style}
      id={id}
      data-testid="ds-chip"
      data-pressed={pressed || undefined}
      data-viewed={viewed || undefined}
      data-favorited={favorited || undefined}
    >
      <span className="ds-chip__label">{children}</span>
      {favorited && (
        <span className="ds-chip__heart">
          <HeartIcon />
        </span>
      )}
    </div>
  );
});

/**
 * Selectable filter chip. A toggle button that switches between default and selected.
 * Uses `aria-pressed` to reflect the selected state.
 *
 * When `variant="map"`, renders as a non-interactive price label for map markers.
 * Supports `viewed` and `favorited` props for additional visual states.
 */
export const Chip = forwardRef<HTMLButtonElement | HTMLDivElement, ChipProps>(function Chip(
  { variant = "default", pressed, defaultPressed = false, onPressedChange, viewed, favorited, className, children, disabled, ...rest },
  ref,
) {
  if (variant === "map") {
    return (
      <MapChip
        ref={ref as React.Ref<HTMLDivElement>}
        pressed={pressed}
        viewed={viewed}
        favorited={favorited}
        className={className}
        style={rest.style}
        id={rest.id}
      >
        {children}
      </MapChip>
    );
  }

  const [inner, setInner] = useState(defaultPressed);
  const isControlled = pressed !== undefined;
  const current = isControlled ? pressed : inner;

  const handleClick = () => {
    if (disabled) return;
    const next = !current;
    if (!isControlled) setInner(next);
    onPressedChange?.(next);
  };

  const classes = ["ds-chip", className].filter(Boolean).join(" ");

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      className={classes}
      data-testid="ds-chip"
      aria-pressed={current}
      disabled={disabled}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </button>
  );
});
