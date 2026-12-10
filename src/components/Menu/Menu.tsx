import { forwardRef, useCallback, useEffect, useRef } from "react";
import type { HTMLAttributes } from "react";
import "./Menu.css";

export interface MenuItem {
  value: string;
  label: string;
  disabled?: boolean;
  /** If true, renders a divider before this item */
  divider?: boolean;
  /** If true, uses semibold font weight */
  semibold?: boolean;
}

export interface MenuProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Menu items to display */
  items: MenuItem[];
  /** Controlled open state */
  open?: boolean;
  /** Callback when open state should change */
  onOpenChange?: (open: boolean) => void;
  /** Callback when an item is clicked */
  onItemClick?: (value: string) => void;
  /** Horizontal alignment relative to trigger */
  align?: "start" | "end";
}

/**
 * A navigation/action menu displaying a list of clickable items.
 *
 * Follows the WAI-ARIA menu pattern. Focus moves to the first item when opened,
 * Arrow keys navigate, Enter/Space selects, Escape closes.
 */
export const Menu = forwardRef<HTMLDivElement, MenuProps>(function Menu(
  { items, open = false, onOpenChange, onItemClick, align = "start", className, ...rest },
  ref,
) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const setRootRef = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
    },
    [ref],
  );

  const enabledIndices = items.map((_, i) => i).filter((i) => !items[i]?.disabled);

  const focusItem = (index: number) => {
    itemRefs.current[index]?.focus();
  };

  const close = useCallback(() => {
    onOpenChange?.(false);
  }, [onOpenChange]);

  const handleItemClick = (item: MenuItem) => {
    if (item.disabled) return;
    onItemClick?.(item.value);
    close();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const currentPos = enabledIndices.indexOf(index);
      const nextIndex = enabledIndices[(currentPos + 1) % enabledIndices.length];
      if (nextIndex != null) focusItem(nextIndex);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const currentPos = enabledIndices.indexOf(index);
      const prevIndex = enabledIndices[(currentPos - 1 + enabledIndices.length) % enabledIndices.length];
      if (prevIndex != null) focusItem(prevIndex);
    } else if (e.key === "Home") {
      e.preventDefault();
      const first = enabledIndices[0];
      if (first != null) focusItem(first);
    } else if (e.key === "End") {
      e.preventDefault();
      const last = enabledIndices[enabledIndices.length - 1];
      if (last != null) focusItem(last);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      close();
    }
  };

  // Focus first item when opened
  useEffect(() => {
    if (open && enabledIndices.length > 0) {
      const first = enabledIndices[0];
      if (first != null) focusItem(first);
    }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // Close on outside click
  useEffect(() => {
    if (!open) return undefined;
    const handleOutsideClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        close();
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open, close]);

  if (!open) return null;

  const classes = ["ds-menu", className].filter(Boolean).join(" ");

  return (
    <div
      ref={setRootRef}
      className={classes}
      data-testid="ds-menu"
      role="menu"
      style={{ alignItems: align === "end" ? "flex-end" : "flex-start" }}
      {...rest}
    >
      {items.map((item, i) => (
        <div key={item.value} role="none">
          {item.divider && <hr className="ds-menu__divider" role="separator" />}
          <button
            ref={(el) => { itemRefs.current[i] = el; }}
            type="button"
            className={`ds-menu__item${item.semibold ? " ds-menu__item--semibold" : ""}`}
            role="menuitem"
            disabled={item.disabled}
            tabIndex={open ? 0 : -1}
            onClick={() => handleItemClick(item)}
            onKeyDown={(e) => handleKeyDown(e, i)}
          >
            {item.label}
          </button>
        </div>
      ))}
    </div>
  );
});
