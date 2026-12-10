import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Navigation.css";

/* ── SVG glyphs (from Figma, original geometry) ── */

function SearchIcon32() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="var(--color-primary)" />
      <circle cx="15" cy="15" r="4" stroke="white" strokeWidth="2" />
      <line x1="21.2929" y1="21.7071" x2="17.0503" y2="17.4645" stroke="white" strokeWidth="2" />
    </svg>
  );
}

function SearchIcon48() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="24" fill="var(--color-primary)" />
      <circle cx="22.5" cy="22.5" r="5.98611" stroke="white" strokeWidth="2.97222" />
      <line x1="31.9492" y1="32.5508" x2="25.5852" y2="26.1869" stroke="white" strokeWidth="2.97222" />
    </svg>
  );
}

function Separator24() {
  return (
    <svg width="24" height="1" viewBox="0 0 24 1" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line y1="0.5" x2="24" y2="0.5" stroke="var(--color-surface-viewed)" />
    </svg>
  );
}

function Separator25() {
  return (
    <svg width="25" height="1" viewBox="0 0 25 1" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line y1="0.5" x2="25" y2="0.5" stroke="var(--color-neutral-04)" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="0" y1="0.75" x2="14" y2="0.75" stroke="var(--color-text)" strokeWidth="1.5" />
      <line x1="0" y1="4.75" x2="14" y2="4.75" stroke="var(--color-text)" strokeWidth="1.5" />
      <line x1="0" y1="8.75" x2="14" y2="8.75" stroke="var(--color-text)" strokeWidth="1.5" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 17.5 17.5" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8.75" cy="8.75" r="8" stroke="var(--color-text)" strokeWidth="1.5" />
      <ellipse cx="8.75" cy="8.75" rx="3" ry="8" stroke="var(--color-text)" strokeWidth="1.5" />
      <line x1="0.75" y1="9.5" x2="16.75" y2="9.5" stroke="var(--color-text)" strokeWidth="1.5" />
    </svg>
  );
}

function AvatarCircle() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="15" cy="15" r="15" fill="var(--color-text-secondary)" />
    </svg>
  );
}

function NotificationDot() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="6" cy="6" r="5.5" fill="var(--color-primary)" stroke="white" />
    </svg>
  );
}

/* ── Types ── */

export type NavigationVariant = "main" | "stays" | "expanded-stays";

export type SearchField = "where" | "checkin" | "checkout" | "who";

export interface NavigationProps extends HTMLAttributes<HTMLDivElement> {
  variant?: NavigationVariant;
  logoUrl?: string;
  onSearchClick?: () => void;
  onFieldClick?: (field: SearchField) => void;
  onBecomeHost?: () => void;
  onGlobeClick?: () => void;
  onMenuClick?: () => void;
}

/* ── Sub-components ── */

function SearchDropdown({ onSearchClick }: { onSearchClick?: () => void }) {
  return (
    <div className="ds-navigation__dropdown">
      <div className="ds-navigation__dropdown-fields">
        <span className="ds-navigation__field-label">Anywhere</span>
        <span className="ds-navigation__separator">
          <Separator24 />
        </span>
        <span className="ds-navigation__field-label">Any week</span>
        <span className="ds-navigation__separator">
          <Separator24 />
        </span>
        <span className="ds-navigation__field-label--muted">Add guests</span>
      </div>
      <button
        type="button"
        className="ds-navigation__search-btn ds-navigation__search-btn--small"
        onClick={onSearchClick}
        aria-label="Search"
        data-testid="ds-navigation-search"
      >
        <SearchIcon32 />
      </button>
    </div>
  );
}

function LoginArea({
  onBecomeHost,
  onGlobeClick,
  onMenuClick,
}: {
  onBecomeHost?: () => void;
  onGlobeClick?: () => void;
  onMenuClick?: () => void;
}) {
  return (
    <div className="ds-navigation__login">
      <button
        type="button"
        className="ds-navigation__globe-btn"
        onClick={onGlobeClick}
        aria-label="Choose language and currency"
        data-testid="ds-navigation-globe"
      >
        <GlobeIcon />
      </button>
      <button
        type="button"
        className="ds-navigation__host-btn"
        onClick={onBecomeHost}
        data-testid="ds-navigation-become-host"
      >
        Become a Host
      </button>
      <div className="ds-navigation__avatar-area">
        <AvatarCircle />
        <NotificationDot />
      </div>
      <div className="ds-navigation__menu-btn-area">
        <button
          type="button"
          className="ds-navigation__menu-btn"
          onClick={onMenuClick}
          aria-label="Open menu"
          data-testid="ds-navigation-menu"
        >
          <MenuIcon />
        </button>
      </div>
    </div>
  );
}

function StaysFields() {
  return (
    <div className="ds-navigation__stays-fields">
      <span className="ds-navigation__field-label">Anywhere</span>
      <span className="ds-navigation__separator">
        <Separator24 />
      </span>
      <span className="ds-navigation__field-label">Any week</span>
      <span className="ds-navigation__separator">
        <Separator24 />
      </span>
      <span className="ds-navigation__field-label--muted">Add guests</span>
    </div>
  );
}

function ExpandedFields({ onFieldClick }: { onFieldClick?: (field: SearchField) => void }) {
  const handleClick = (field: SearchField) => () => onFieldClick?.(field);

  return (
    <>
      <button
        type="button"
        className="ds-navigation__expanded-field ds-navigation__expanded-field--where"
        onClick={handleClick("where")}
        data-testid="ds-navigation-field-where"
      >
        <span className="ds-navigation__expanded-label">Where</span>
        <span className="ds-navigation__expanded-placeholder">Search destinations</span>
      </button>
      <span className="ds-navigation__expanded-separator">
        <Separator25 />
      </span>
      <button
        type="button"
        className="ds-navigation__expanded-field"
        onClick={handleClick("checkin")}
        data-testid="ds-navigation-field-checkin"
      >
        <span className="ds-navigation__expanded-label">Check-in</span>
        <span className="ds-navigation__expanded-placeholder">Add dates</span>
      </button>
      <span className="ds-navigation__expanded-separator">
        <Separator25 />
      </span>
      <button
        type="button"
        className="ds-navigation__expanded-field"
        onClick={handleClick("checkout")}
        data-testid="ds-navigation-field-checkout"
      >
        <span className="ds-navigation__expanded-label">Check-out</span>
        <span className="ds-navigation__expanded-placeholder">Add dates</span>
      </button>
      <span className="ds-navigation__expanded-separator">
        <Separator25 />
      </span>
      <button
        type="button"
        className="ds-navigation__expanded-field ds-navigation__expanded-field--who"
        onClick={handleClick("who")}
        data-testid="ds-navigation-field-who"
      >
        <span className="ds-navigation__expanded-label">Who</span>
        <span className="ds-navigation__expanded-placeholder">Add guests</span>
      </button>
    </>
  );
}

/* ── Main component ── */

export const Navigation = forwardRef<HTMLDivElement, NavigationProps>(function Navigation(
  props,
  ref,
) {
  const {
    variant = "main",
    logoUrl,
    onSearchClick,
    onFieldClick,
    onBecomeHost,
    onGlobeClick,
    onMenuClick,
    className,
    ...rest
  } = props;

  const classes = ["ds-navigation", `ds-navigation--${variant}`, className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-navigation" data-variant={variant} {...rest}>
      {variant === "main" && (
        <>
          {logoUrl && (
            <div className="ds-navigation__logo">
              <img src={logoUrl} alt="" className="ds-navigation__logo-img" />
            </div>
          )}
          <SearchDropdown onSearchClick={onSearchClick} />
          <LoginArea onBecomeHost={onBecomeHost} onGlobeClick={onGlobeClick} onMenuClick={onMenuClick} />
        </>
      )}

      {variant === "stays" && (
        <>
          <StaysFields />
          <button
            type="button"
            className="ds-navigation__search-btn ds-navigation__search-btn--small"
            onClick={onSearchClick}
            aria-label="Search"
            data-testid="ds-navigation-search"
          >
            <SearchIcon32 />
          </button>
        </>
      )}

      {variant === "expanded-stays" && (
        <>
          <ExpandedFields onFieldClick={onFieldClick} />
          <button
            type="button"
            className="ds-navigation__search-btn ds-navigation__search-btn--large"
            onClick={onSearchClick}
            aria-label="Search"
            data-testid="ds-navigation-search"
          >
            <SearchIcon48 />
          </button>
        </>
      )}
    </div>
  );
});
