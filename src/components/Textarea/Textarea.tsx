import { forwardRef, useId } from "react";
import type { TextareaHTMLAttributes, ReactNode } from "react";
import "./Textarea.css";

export type TextareaSize = "sm" | "md" | "lg";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  size?: TextareaSize;
  invalid?: boolean;
  helperText?: string;
  label?: string;
  children?: ReactNode;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { size = "md", invalid = false, helperText, label, className, children, id: idProp, "aria-describedby": describedBy, disabled, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helpId = `${id}-help`;
  const classes = ["ds-textarea", `ds-textarea--${size}`, className].filter(Boolean).join(" ");
  const described = [describedBy, helperText ? helpId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className={classes} data-testid="ds-textarea">
      {label ? (
        <label className="ds-textarea__label" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <div className="ds-textarea__field-wrapper">
        <textarea
          ref={ref}
          id={id}
          className="ds-textarea__field"
          aria-invalid={invalid || undefined}
          aria-describedby={described}
          disabled={disabled}
          {...rest}
        />
        {/* imgGroup1 — Figma resize grip from node 208:2718 */}
        {!disabled && (
          <span className="ds-textarea__resize-grip">
            <svg
              width="8"
              height="8"
              viewBox="0 0 7.53033 7.53033"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
              focusable="false"
            >
              <path d="M7.26517 0.265165L0.265165 7.26517" strokeWidth="0.75" stroke="currentColor" />
              <path d="M7.26517 4.26517L4.26517 7.26517" strokeWidth="0.75" stroke="currentColor" />
            </svg>
          </span>
        )}
      </div>
      {helperText ? (
        <span id={helpId} className={invalid ? "ds-textarea__help ds-textarea__help--invalid" : "ds-textarea__help"}>
          {helperText}
        </span>
      ) : null}
      {children}
    </div>
  );
});
