import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Reviews.css";

export type ReviewsVariant = "review" | "review-scale";

export interface RatingItem {
  label: string;
  value: number;
  max?: number;
}

export interface ReviewsProps extends HTMLAttributes<HTMLDivElement> {
  variant?: ReviewsVariant;
  name?: string;
  date?: string;
  body?: string;
  avatarSrc?: string;
  ratings?: RatingItem[];
}

export const Reviews = forwardRef<HTMLDivElement, ReviewsProps>(function Reviews(
  { variant = "review", name, date, body, avatarSrc, ratings, className, ...rest },
  ref,
) {
  const isReview = variant === "review";
  const classes = ["ds-reviews", `ds-reviews--${variant}`, className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-reviews" {...rest}>
      {isReview ? (
        <>
          {avatarSrc ? (
            <img className="ds-reviews__avatar" src={avatarSrc} alt="" />
          ) : (
            <div className="ds-reviews__avatar-fallback" aria-hidden="true" />
          )}
          <div className="ds-reviews__content">
            <div className="ds-reviews__header">
              {name && <span className="ds-reviews__name">{name}</span>}
              {date && <span className="ds-reviews__date">{date}</span>}
            </div>
            {body && <p className="ds-reviews__body">{body}</p>}
          </div>
        </>
      ) : (
        ratings?.map((rating) => {
          const max = rating.max ?? 5;
          const pct = max === 0 ? 0 : Math.min(100, (rating.value / max) * 100);
          return (
            <div key={rating.label} className="ds-reviews__rating-row">
              <span className="ds-reviews__rating-label">{rating.label}</span>
              <div className="ds-reviews__rating-bar-group">
                <div className="ds-reviews__rating-bar" role="progressbar" aria-valuenow={rating.value} aria-valuemin={0} aria-valuemax={max}>
                  <div className="ds-reviews__rating-fill" style={{ width: `${pct}%` }} />
                </div>
                <span className="ds-reviews__rating-value">{rating.value}</span>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
});
