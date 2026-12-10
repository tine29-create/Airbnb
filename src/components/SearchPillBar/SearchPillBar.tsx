import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./SearchPillBar.css";

function DividerLine() {
  return (
    <svg width="25" height="1" viewBox="0 0 25 1" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line y1="0.5" x2="25" y2="0.5" stroke="var(--color-track)" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="24" fill="var(--color-primary)" />
      <circle cx="22.5" cy="22.5" r="5.98611" stroke="white" strokeWidth="2.97222" />
      <line x1="31.9492" y1="32.5508" x2="25.5852" y2="26.1869" stroke="white" strokeWidth="2.97222" />
    </svg>
  );
}

export type SearchPillBarField = "where" | "checkin" | "checkout" | "who";

export interface SearchPillBarProps extends HTMLAttributes<HTMLDivElement> {
  onSearchClick?: () => void;
  onFieldClick?: (field: SearchPillBarField) => void;
}

export const SearchPillBar = forwardRef<HTMLDivElement, SearchPillBarProps>(
  function SearchPillBar(props, ref) {
    const { onSearchClick, onFieldClick, className, ...rest } = props;

    const classes = ["ds-search-pill-bar", className].filter(Boolean).join(" ");

    const handleClick = (field: SearchPillBarField) => () => onFieldClick?.(field);

    return (
      <div ref={ref} className={classes} data-testid="ds-search-pill-bar" {...rest}>
        <button
          type="button"
          className="ds-search-pill-bar__segment"
          onClick={handleClick("where")}
          data-testid="ds-search-pill-bar-field-where"
        >
          <span className="ds-search-pill-bar__label">Where</span>
          <span className="ds-search-pill-bar__placeholder">Search destinations</span>
        </button>

        <span className="ds-search-pill-bar__divider">
          <DividerLine />
        </span>

        <button
          type="button"
          className="ds-search-pill-bar__segment"
          onClick={handleClick("checkin")}
          data-testid="ds-search-pill-bar-field-checkin"
        >
          <span className="ds-search-pill-bar__label">Check-in</span>
          <span className="ds-search-pill-bar__placeholder">Add dates</span>
        </button>

        <span className="ds-search-pill-bar__divider">
          <DividerLine />
        </span>

        <button
          type="button"
          className="ds-search-pill-bar__segment"
          onClick={handleClick("checkout")}
          data-testid="ds-search-pill-bar-field-checkout"
        >
          <span className="ds-search-pill-bar__label">Check-out</span>
          <span className="ds-search-pill-bar__placeholder">Add dates</span>
        </button>

        <span className="ds-search-pill-bar__divider">
          <DividerLine />
        </span>

        <button
          type="button"
          className="ds-search-pill-bar__segment"
          onClick={handleClick("who")}
          data-testid="ds-search-pill-bar-field-who"
        >
          <span className="ds-search-pill-bar__label">Who</span>
          <span className="ds-search-pill-bar__placeholder">Add guests</span>
        </button>

        <button
          type="button"
          className="ds-search-pill-bar__search-btn"
          onClick={onSearchClick}
          aria-label="Search"
          data-testid="ds-search-pill-bar-search"
        >
          <SearchIcon />
        </button>
      </div>
    );
  },
);
