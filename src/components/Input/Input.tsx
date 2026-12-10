import { forwardRef, useId, useState } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./Input.css";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  placeholder?: string;
  icon?: ReactNode;
  helperText?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, placeholder, icon, helperText, error, disabled, className, id: idProp, value, defaultValue, onChange, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;

  const [inner, setInner] = useState(() => {
    const v = defaultValue;
    return typeof v === "string" ? v : v != null ? String(v) : "";
  });
  const current = value ?? inner;
  const filled = typeof current === "string" ? current.length > 0 : String(current).length > 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) setInner(e.target.value);
    onChange?.(e);
  };

  const hasError = Boolean(error);
  const describedBy = hasError ? errorId : helperText ? helperId : undefined;

  const classes = ["ds-input", className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-testid="ds-input">
      {label ? (
        <label className="ds-input__label" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <div className="ds-input__field" data-error={hasError || undefined} data-filled={filled || undefined}>
        <input
          ref={ref}
          id={id}
          className="ds-input__native"
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          {...rest}
        />
        {icon ? <span className="ds-input__icon">{icon}</span> : null}
      </div>
      {hasError ? (
        <div className="ds-input__error" id={errorId} role="alert">
          <svg
            className="ds-input__error-icon"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden
            focusable="false"
          >
            <path
              d="M8 0C3.58011 0 0 3.58003 0 8C0 12.42 3.58003 16 8 16C12.42 16 16 12.4197 16 8C16 3.58035 12.42 0 8 0ZM7.1161 4.0663H8.8839V9.0165H7.1161V4.0663ZM8 11.9337C7.5138 11.9337 7.1161 11.536 7.1161 11.0498C7.1161 10.5636 7.51382 10.1659 8 10.1659C8.48618 10.1659 8.8839 10.5636 8.8839 11.0498C8.8839 11.536 8.48618 11.9337 8 11.9337Z"
              fill="currentColor"
            />
          </svg>
          <span className="ds-input__error-text">{error}</span>
        </div>
      ) : helperText ? (
        <p className="ds-input__helper" id={helperId}>
          {helperText}
        </p>
      ) : null}
    </div>
  );
});
