import { forwardRef, useEffect, useId, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import "./SelectInput.css";

export interface SelectInputOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectInputProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  label?: string;
  placeholder?: string;
  icon?: ReactNode;
  loading?: boolean;
  disabled?: boolean;
  items?: SelectInputOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export const SelectInput = forwardRef<HTMLDivElement, SelectInputProps>(function SelectInput(
  { label, placeholder, icon, loading = false, disabled = false, items = [], value, defaultValue, onValueChange, className, ...rest },
  ref,
) {
  const base = useId();
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(defaultValue ?? "");
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const selected = value ?? inner;
  const usable = items.map((_, i) => i).filter((i) => !items[i]?.disabled);
  const current = items.find((o) => o.value === selected);

  const choose = (index: number) => {
    const option = items[index];
    if (!option || option.disabled) return;
    if (value === undefined) setInner(option.value);
    onValueChange?.(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const move = (delta: number) => {
    if (!usable.length) return;
    const at = usable.indexOf(activeIndex);
    const next = at === -1 ? usable[0] : usable[(at + delta + usable.length) % usable.length];
    if (next !== undefined) setActiveIndex(next);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      setOpen(true);
      const start = items.findIndex((o) => o.value === selected);
      setActiveIndex(start >= 0 ? start : (usable[0] ?? -1));
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Home") { e.preventDefault(); setActiveIndex(usable[0] ?? -1); }
    else if (e.key === "End") { e.preventDefault(); setActiveIndex(usable[usable.length - 1] ?? -1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(activeIndex); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "Tab") setOpen(false);
  };

  const classes = ["ds-selectinput", className].filter(Boolean).join(" ");
  const listId = `${base}-list`;
  const labelId = `${base}-label`;

  return (
    <div ref={ref} className={classes} data-testid="ds-selectinput" {...rest}>
      {label ? (
        <span id={labelId} className="ds-selectinput__label">
          {label}
        </span>
      ) : null}
      <div className="ds-selectinput__field" ref={rootRef}>
        <button
          type="button"
          ref={triggerRef}
          className="ds-selectinput__trigger"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={listId}
          aria-labelledby={label ? labelId : undefined}
          aria-activedescendant={open && activeIndex >= 0 ? `${base}-o-${activeIndex}` : undefined}
          disabled={disabled || loading}
          onClick={() => { if (!loading) setOpen((v) => !v); }}
          onKeyDown={onKeyDown}
        >
          {icon ? <span className="ds-selectinput__icon">{icon}</span> : null}
          {loading ? (
            <span className="ds-selectinput__loading">
              <svg width="36" height="8" viewBox="0 0 36 8" fill="none" aria-hidden focusable="false">
                <circle cx="4" cy="4" r="4" fill="var(--color-surface)" />
                <circle cx="18" cy="4" r="4" fill="var(--color-image-placeholder)" />
                <circle cx="32" cy="4" r="4" fill="var(--color-text)" />
              </svg>
            </span>
          ) : (
            <>
              <span className={current ? "ds-selectinput__value" : "ds-selectinput__placeholder"}>
                {current?.label ?? placeholder}
              </span>
              <svg className="ds-selectinput__chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden focusable="false">
                <path d="M2.66667 6L8 11.3333L13.3333 6" stroke="currentColor" strokeWidth="1.77778" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </button>

        <ul id={listId} role="listbox" className="ds-selectinput__list" aria-labelledby={label ? labelId : undefined} hidden={!open}>
          {items.map((option, i) => (
            <li
              key={option.value}
              id={`${base}-o-${i}`}
              role="option"
              className="ds-selectinput__option"
              aria-selected={option.value === selected}
              aria-disabled={option.disabled || undefined}
              data-active={i === activeIndex || undefined}
              onMouseDown={(e) => { e.preventDefault(); choose(i); }}
              onMouseEnter={() => setActiveIndex(i)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
});
