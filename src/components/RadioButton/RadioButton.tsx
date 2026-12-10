import { forwardRef, useId, useState } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./RadioButton.css";

export type RadioButtonOrientation = "horizontal" | "vertical";

export interface RadioButtonOption {
  value: string;
  label: string;
  subText?: string;
  disabled?: boolean;
}

export interface RadioButtonProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Figma: Orientation — the layout direction when used as a group (`items`). */
  orientation?: RadioButtonOrientation;
  /** For a single radio button, the text next to it; for a group, the group's title (legend). */
  label?: string;
  /** Figma: Sub Text — description shown below the label. */
  subText?: string;
  /** If given, draws a group of radio buttons (radiogroup). */
  items?: RadioButtonOption[];
  /** The selected value of the group (controlled). */
  selected?: string;
  /** The value selected at first in the group (uncontrolled). */
  defaultSelected?: string;
  onSelectedChange?: (value: string) => void;
  children?: ReactNode;
}

/**
 * A radio button for choosing one option from a set.
 *
 * Without `items`, it draws one native `input[type=radio]` with a custom 24×24 circle visual.
 * With `items`, it draws a group with fieldset + legend.
 * The visual circle matches the Figma design: white fill + border (unchecked), dark fill + white dot (checked),
 * and a 32×32 focus ring on :focus-visible.
 */
export const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(function RadioButton(
  { orientation = "horizontal", label, subText, items, selected, defaultSelected, onSelectedChange, className, children, id: idProp, name: nameProp, disabled, ...rest },
  ref,
) {
  const autoId = useId();
  const [inner, setInner] = useState(defaultSelected ?? "");
  const current = selected ?? inner;

  if (items) {
    const name = nameProp ?? autoId;
    const choose = (value: string) => {
      if (selected === undefined) setInner(value);
      onSelectedChange?.(value);
    };
    const classes = ["ds-radiobutton", "ds-radiobutton--group", `ds-radiobutton--${orientation}`, className]
      .filter(Boolean)
      .join(" ");
    return (
      <fieldset className={classes} data-testid="ds-radiobutton" disabled={disabled}>
        {label ? <legend className="ds-radiobutton__legend">{label}</legend> : null}
        <div className="ds-radiobutton__options">
          {items.map((item, i) => {
            const id = `${autoId}-${i}`;
            return (
              <span key={item.value} className="ds-radiobutton__option">
                <input
                  {...rest}
                  ref={i === 0 ? ref : undefined}
                  id={id}
                  type="radio"
                  name={name}
                  value={item.value}
                  className="ds-radiobutton__field"
                  checked={current === item.value}
                  disabled={item.disabled}
                  onChange={() => choose(item.value)}
                />
                <span className="ds-radiobutton__circle" aria-hidden="true">
                  <span className="ds-radiobutton__dot" />
                </span>
                <label className="ds-radiobutton__label" htmlFor={id}>
                  <span className="ds-radiobutton__label-text">{item.label}</span>
                  {item.subText ? <span className="ds-radiobutton__subtext">{item.subText}</span> : null}
                </label>
              </span>
            );
          })}
        </div>
        {children}
      </fieldset>
    );
  }

  const id = idProp ?? autoId;
  const text = label ?? children;
  const classes = ["ds-radiobutton", `ds-radiobutton--${orientation}`, className].filter(Boolean).join(" ");
  return (
    <span className={classes} data-testid="ds-radiobutton">
      <input ref={ref} id={id} type="radio" name={nameProp} className="ds-radiobutton__field" disabled={disabled} {...rest} />
      <span className="ds-radiobutton__circle" aria-hidden="true">
        <span className="ds-radiobutton__dot" />
      </span>
      {text ? (
        <label className="ds-radiobutton__label" htmlFor={id}>
          <span className="ds-radiobutton__label-text">{text}</span>
          {subText ? <span className="ds-radiobutton__subtext">{subText}</span> : null}
        </label>
      ) : null}
    </span>
  );
});
