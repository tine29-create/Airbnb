import { forwardRef, useEffect, useId, useRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { assignRefs } from "../../lib/refs";
import "./Checkbox.css";

export type CheckboxSize = "small" | "medium";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Figma: Size — Small (12px label) or Medium (16px label). */
  size?: CheckboxSize;
  /** Figma: Sub Text — description shown below the label (Medium only). */
  subText?: string;
  /** Figma: Indeterminate */
  indeterminate?: boolean;
  /** Figma: Invalid */
  invalid?: boolean;
  /** The text shown next to the box. If it is not given, children is used instead. */
  label?: string;
  children?: ReactNode;
}

/**
 * A checkbox for turning one option on or off.
 *
 * Uses the native `input[type=checkbox]` — the browser takes care of the keyboard (Space), form submission and what screen readers announce.
 * The ref points to the input (so a form library's register attaches to it directly).
 * `indeterminate` is a DOM property, not an HTML attribute, so it is set in an effect.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { size = "medium", subText, indeterminate = false, invalid = false, label, className, children, id: idProp, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const input = useRef<HTMLInputElement | null>(null);
  const text = label ?? children;

  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const classes = [
    "ds-checkbox",
    `ds-checkbox--${size}`,
    invalid && "ds-checkbox--invalid",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} data-testid="ds-checkbox">
      <input
        ref={assignRefs(ref, input)}
        id={id}
        type="checkbox"
        className="ds-checkbox__field"
        aria-invalid={invalid || undefined}
        {...rest}
      />
      <span className="ds-checkbox__box" aria-hidden="true">
        <svg
          className="ds-checkbox__check"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 14.78L7.22 12L6.27333 12.94L10 16.6667L18 8.66667L17.06 7.72667L10 14.78Z"
            fill="currentColor"
          />
        </svg>
      </span>
      {text ? (
        <label className="ds-checkbox__text" htmlFor={id}>
          <span className="ds-checkbox__label">{text}</span>
          {subText && size === "medium" ? (
            <span className="ds-checkbox__subtext">{subText}</span>
          ) : null}
        </label>
      ) : null}
    </div>
  );
});
