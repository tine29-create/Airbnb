import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { CalloutIcon } from "../CalloutIcon";
import "./Callout.css";

export type CalloutVariant = "propertyHighlight" | "cancelation";

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CalloutVariant;
  children?: ReactNode;
  imageUrl?: string;
  imageAlt?: string;
  title?: string;
  status?: string;
  propertyName?: string;
  reservationCode?: string;
}

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  {
    variant = "propertyHighlight",
    className,
    children,
    imageUrl,
    imageAlt = "",
    title,
    status,
    propertyName,
    reservationCode,
    ...rest
  },
  ref,
) {
  const classes = ["ds-callout", `ds-callout--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      {variant === "propertyHighlight" && (
        <>
          <div className="ds-callout__text">{children}</div>
          <CalloutIcon />
        </>
      )}
      {variant === "cancelation" && (
        <div className="ds-callout__cancelation">
          {title && <p className="ds-callout__title">{title}</p>}
          <div className="ds-callout__details">
            <div className="ds-callout__image">
              {imageUrl ? (
                <img src={imageUrl} alt={imageAlt} />
              ) : (
                <span className="ds-callout__image-placeholder" aria-hidden="true" />
              )}
            </div>
            <div className="ds-callout__info">
              {status && (
                <p className="ds-callout__status">{status}</p>
              )}
              <div className="ds-callout__meta">
                {propertyName && (
                  <p className="ds-callout__property">{propertyName}</p>
                )}
                {reservationCode && (
                  <p className="ds-callout__code">
                    Reservation code: {reservationCode}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
