import { forwardRef, Fragment } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Tooltip.css";

export type TooltipDirection = "top" | "bottom" | "left" | "right";
export type TooltipColor = "white" | "black";

export interface TooltipProps extends HTMLAttributes<HTMLDivElement> {
  direction?: TooltipDirection;
  color?: TooltipColor;
  title?: string;
  children?: ReactNode;
  onClose?: () => void;
}

function CloseIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22 11.2086L20.7914 10L16 14.7914L11.2086 10L10 11.2086L14.7914 16L10 20.7914L11.2086 22L16 17.2086L20.7914 22L22 20.7914L17.2086 16L22 11.2086Z"
        fill="currentColor"
      />
    </svg>
  );
}

const BUBBLE_VIEWBOX: Record<TooltipDirection, string> = {
  top: "0 0 253 121",
  bottom: "0 0 253 146",
  left: "0 0 112 263",
  right: "0 0 112 263",
};

function BubbleShape({ direction }: { direction: TooltipDirection }) {
  return (
    <svg
      className="ds-tooltip__shape"
      preserveAspectRatio="none"
      overflow="visible"
      viewBox={BUBBLE_VIEWBOX[direction]}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {direction === "top" && <>
        <path d="M49.2794 0.306625C49.6728 -0.102208 50.3272 -0.102208 50.7206 0.306625L58.6603 8.55778H237C245.837 8.55778 253 15.7212 253 24.5578V104.558C253 113.394 245.837 120.558 237 120.558H16C7.16345 120.558 0 113.394 0 104.558V24.5578C0 15.7212 7.16344 8.55778 16 8.55778H41.3397L49.2794 0.306625Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
        <path d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V104.558C0 113.394 7.16345 120.558 16 120.558H237C245.837 120.558 253 113.394 253 104.558V24.5578C253 15.7212 245.837 8.55778 237 8.55778H58.6603L50.7206 0.306625Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      </>}
      {direction === "bottom" && <>
        <path d="M49.2794 0.306625C49.6728 -0.102208 50.3272 -0.102208 50.7206 0.306625L58.6603 8.55778H237C245.837 8.55778 253 15.7212 253 24.5578V129.558C253 138.394 245.837 145.558 237 145.558H16C7.16345 145.558 0 138.394 0 129.558V24.5578C0 15.7212 7.16344 8.55778 16 8.55778H41.3397L49.2794 0.306625Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
        <path d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V129.558C0 138.394 7.16345 145.558 16 145.558H237C245.837 145.558 253 138.394 253 129.558V24.5578C253 15.7212 245.837 8.55778 237 8.55778H58.6603L50.7206 0.306625Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      </>}
      {direction === "left" && <>
        <path d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V246.558C0 255.394 7.16345 262.558 16 262.558H96C104.837 262.558 112 255.394 112 246.558V24.5578C112 15.7212 104.837 8.55778 96 8.55778H58.6603L50.7206 0.306625Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
        <path d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V104.558C0 113.394 7.16345 120.558 16 120.558H237C245.837 120.558 253 113.394 253 104.558V24.5578C253 15.7212 245.837 8.55778 237 8.55778H58.6603L50.7206 0.306625Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      </>}
      {direction === "right" && <>
        <path d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V246.558C0 255.394 7.16345 262.558 16 262.558H96C104.837 262.558 112 255.394 112 246.558V24.5578C112 15.7212 104.837 8.55778 96 8.55778H58.6603L50.7206 0.306625Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
        <path d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V104.558C0 113.394 7.16345 120.558 16 120.558H237C245.837 120.558 253 113.394 253 104.558V24.5578C253 15.7212 245.837 8.55778 237 8.55778H58.6603L50.7206 0.306625Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      </>}
    </svg>
  );
}

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  function Tooltip(
    {
      direction = "top",
      color = "white",
      title,
      children,
      onClose,
      className,
      ...rest
    },
    ref,
  ) {
    const classes = [
      "ds-tooltip",
      `ds-tooltip--${direction}`,
      `ds-tooltip--${color}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div ref={ref} className={classes} data-testid="ds-tooltip" {...rest}>
        <div className="ds-tooltip__arrow" aria-hidden="true">
          <span className="ds-tooltip__arrow-outer" />
          <span className="ds-tooltip__arrow-inner" />
        </div>
        <span className="ds-tooltip__cover" aria-hidden="true" />
        <div className="ds-tooltip__body">
          <BubbleShape direction={direction} />
          {title && <p className="ds-tooltip__title">{title}</p>}
          <div className="ds-tooltip__content">{children}</div>
          {onClose && (
            <button
              type="button"
              className="ds-tooltip__close"
              onClick={onClose}
              aria-label="Close"
              data-testid="ds-tooltip-close"
            >
              <CloseIcon />
            </button>
          )}
        </div>
      </div>
    );
  },
);
