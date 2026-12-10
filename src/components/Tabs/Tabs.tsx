import { forwardRef, useId, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import "./Tabs.css";
import { useText } from "../../lib/i18n";

export type TabsVariant = "line" | "contained" | "underline" | "pill";
export type TabsSize = "sm" | "md";
export type TabsOrientation = "horizontal" | "vertical";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
  icon?: ReactNode;
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Variant */
  variant?: TabsVariant;
  /** Figma: Size */
  size?: TabsSize;
  /** Figma: Orientation */
  orientation?: TabsOrientation;
  items?: TabItem[];
  defaultTab?: string;
  /** Called with the tab's id when the selected tab changes. It isn't named onChange because that name belongs to the native DOM event. */
  onTabChange?: (id: string) => void;
  label?: string;
  children?: ReactNode;
}

function UnderlineTabIcon({ className }: { className?: string }) {
  const classes = ["ds-tabs__icon", className].filter(Boolean).join(" ");
  return (
    <svg className={classes} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M22.2857 0V5.81657C23.3451 7.57371 23.9331 9.57429 23.994 11.6246L24 12V22.2857C24 22.7186 23.8371 23.1351 23.5431 23.4523C23.2483 23.7686 22.8454 23.9631 22.4143 23.9957L22.2857 24H1.71429C1.28143 24 0.864857 23.8371 0.547714 23.5423C0.230571 23.2483 0.0368573 22.8454 0.00428581 22.4143L0 22.2857V12C0 5.37257 5.37257 0 12 0C15.3583 0 18.3943 1.38 20.5714 3.60257V0H22.2857ZM12 1.71429C6.40714 1.71429 1.85657 6.17914 1.71771 11.7386L1.71429 12V22.2857H7.71429V13.7143H6V12H18V13.7143H16.2857V22.2857H22.2857V12C22.2857 6.31971 17.6803 1.71429 12 1.71429ZM14.5714 13.7143H9.42857V22.2857H14.5714V13.7143ZM12 7.71429C12.2271 7.71429 12.4457 7.80429 12.606 7.96543C12.7671 8.12571 12.8571 8.34429 12.8571 8.57143C12.8571 8.79857 12.7671 9.01714 12.606 9.17743C12.4457 9.33857 12.2271 9.42857 12 9.42857C11.7729 9.42857 11.5543 9.33857 11.394 9.17743C11.2329 9.01714 11.1429 8.79857 11.1429 8.57143C11.1429 8.34429 11.2329 8.12571 11.394 7.96543C11.5543 7.80429 11.7729 7.71429 12 7.71429Z" fill="currentColor"/>
    </svg>
  );
}

/**
 * A row of tabs that switches between panels of content.
 *
 * Follows the WAI-ARIA tabs pattern and uses a **roving tabindex**: one press of the Tab key moves
 * into the whole tab list, and inside it the arrow keys move between tabs. With 10 tabs, nobody has to press Tab 10 times.
 * The arrow direction follows orientation (←→ when horizontal, ↑↓ when vertical).
 */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { variant = "line", size = "md", orientation = "horizontal", items = [], defaultTab, onTabChange, label: labelProp, className, children, ...rest },
  ref,
) {
  const t = useText();
  const label = labelProp ?? t.tabs;
  const base = useId();
  const first = items.find((t) => !t.disabled)?.id ?? "";
  const [active, setActive] = useState(defaultTab ?? first);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (id: string) => {
    setActive(id);
    onTabChange?.(id);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const usable = items.map((_, i) => i).filter((i) => !items[i]?.disabled);
    if (!usable.length) return;
    const at = usable.indexOf(index);
    const prevKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
    const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
    let target: number | undefined;
    if (e.key === nextKey) target = usable[(at + 1) % usable.length];
    else if (e.key === prevKey) target = usable[(at - 1 + usable.length) % usable.length];
    else if (e.key === "Home") target = usable[0];
    else if (e.key === "End") target = usable[usable.length - 1];
    if (target === undefined) return;
    e.preventDefault();
    const item = items[target];
    if (!item) return;
    // 이동하면 바로 선택한다(automatic activation). 패널이 무거우면 수동 활성으로 바꿀 것.
    select(item.id);
    tabs.current[target]?.focus();
  };

  const classes = ["ds-tabs", `ds-tabs--${variant}`, `ds-tabs--${size}`, `ds-tabs--${orientation}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-tabs" {...rest}>
      <div role="tablist" aria-label={label} aria-orientation={orientation} className="ds-tabs__list">
        {items.map((item, i) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${base}-t-${item.id}`}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              className="ds-tabs__tab"
              aria-selected={selected}
              aria-controls={`${base}-p-${item.id}`}
              // roving tabindex: 선택된 탭만 Tab 키로 들어온다.
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => select(item.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {variant === "underline" && (item.icon ?? <UnderlineTabIcon />)}
              <span className="ds-tabs__label">{item.label}</span>
            </button>
          );
        })}
      </div>

      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${base}-p-${item.id}`}
          aria-labelledby={`${base}-t-${item.id}`}
          className="ds-tabs__panel"
          hidden={item.id !== active}
          // 패널 자체가 포커스를 받아야 탭에서 내용으로 넘어갈 수 있다.
          tabIndex={0}
        >
          {item.content}
        </div>
      ))}
      {children}
    </div>
  );
});
