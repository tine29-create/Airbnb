import { forwardRef, useState } from "react";
import type { HTMLAttributes } from "react";
import "./Card.css";

/* ── SVG glyphs (from Figma, original geometry) ── */

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
        fill={filled ? "var(--color-primary)" : "rgba(0,0,0,0.3)"}
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="13.36" viewBox="0 0 13.9913 13.3556" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z" fill="#222222" />
    </svg>
  );
}

function DotsIcon() {
  return (
    <svg width="49" height="6" viewBox="0 0 49 6" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="3" cy="3" r="3" fill="white" />
      <circle cx="14" cy="3" r="3" fill="#DDDDDD" />
      <circle cx="25" cy="3" r="3" fill="#DDDDDD" />
      <circle cx="36" cy="3" r="3" fill="#DDDDDD" />
      <circle cx="47" cy="3" r="2" fill="#DDDDDD" />
    </svg>
  );
}

function DotSeparator() {
  return (
    <svg width="2" height="2" viewBox="0 0 2 2" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="1" cy="1" r="1" fill="#717171" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="11" fill="white" stroke="#222222" strokeWidth="1" />
      <path d="M7 8L10 7V16L7 17V8Z" fill="#E8475F" stroke="#E8475F" strokeWidth="0.5" />
      <path d="M10 7L14 8V17L10 16V7Z" fill="#222222" stroke="#222222" strokeWidth="0.5" />
      <path d="M14 8L17 7V16L14 17V8Z" fill="#E8475F" stroke="#E8475F" strokeWidth="0.5" />
    </svg>
  );
}

function QueenBedIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 22.5231 17.6608" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="0.75" y1="17.6597" x2="0.75" y2="10.6597" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2.08358 6.79997L1.34661 6.66077L0.0234321 10.6597L0.7604 10.7989L1.49737 10.9381L2.82054 6.93918L2.08358 6.79997Z" fill="currentColor" />
      <path d="M20.4626 6.79997L21.1995 6.66077L22.5227 10.6597L21.7858 10.7989L21.0488 10.9381L19.7256 6.93918L20.4626 6.79997Z" fill="currentColor" />
      <line x1="21.7731" y1="17.6608" x2="21.7731" y2="10.6608" stroke="currentColor" strokeWidth="1.5" />
      <line x1="22.5231" y1="11.4108" x2="0.0230624" y2="11.4108" stroke="currentColor" strokeWidth="1.5" />
      <line x1="22.5231" y1="15.4108" x2="0.0230624" y2="15.4108" stroke="currentColor" strokeWidth="1.5" />
      <rect x="1.34661" y="0.75" width="19.853" height="7.58316" rx="1.34661" stroke="currentColor" strokeWidth="1.5" />
      <rect x="4.34368" y="2.60559" width="13.6617" height="5.05518" rx="1.49968" stroke="currentColor" strokeWidth="1.5" />
      <line x1="11.2226" y1="7.20642" x2="11.2226" y2="3.33328" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/* ── Types ── */

export interface LineItem {
  label: string;
  amount: string;
  isDiscount?: boolean;
}

export type CardType = "default" | "room" | "reservation" | "confirmation" | "discount" | "map";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  cardType?: CardType;
  isFavorited?: boolean;
  onFavoriteToggle?: () => void;
  onReserve?: () => void;
  title?: string;
  subtitle?: string;
  dates?: string;
  price?: string;
  priceUnit?: string;
  rating?: string;
  imageUrl?: string;
  roomName?: string;
  bedInfo?: string;
  originalPrice?: string;
  discountedPrice?: string;
  reviewCount?: string;
  checkIn?: string;
  checkout?: string;
  guests?: string;
  lineItems?: LineItem[];
  totalLabel?: string;
  totalAmount?: string;
  roomType?: string;
  isSuperhost?: boolean;
  totalInfo?: string;
}

/* ── Sub-components ── */

function ImageArea({ imageUrl, className }: { imageUrl?: string; className?: string }) {
  return (
    <div className={`ds-card__image ${className ?? ""}`} style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : undefined}>
      {!imageUrl && <span className="ds-card__image-placeholder" aria-hidden="true" />}
    </div>
  );
}

function FavoriteButton({ isFavorited, onClick }: { isFavorited: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      className="ds-card__favorite"
      onClick={onClick}
      aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={isFavorited}
      data-testid="ds-card-favorite"
    >
      <HeartIcon filled={isFavorited} />
    </button>
  );
}

function Rating({ rating }: { rating: string }) {
  return (
    <div className="ds-card__rating">
      <StarIcon />
      <span>{rating}</span>
    </div>
  );
}

function CarouselDots() {
  return (
    <div className="ds-card__dots" aria-hidden="true">
      <DotsIcon />
    </div>
  );
}

/* ── Variant renderers ── */

function DefaultCardContent(p: CardProps) {
  return (
    <>
      <ImageArea imageUrl={p.imageUrl} className="ds-card__image--large" />
      <CarouselDots />
      <div className="ds-card__info">
        <div className="ds-card__text">
          <p className="ds-card__title">{p.title}</p>
          <p className="ds-card__subtitle">{p.subtitle}</p>
          <p className="ds-card__subtitle">{p.dates}</p>
        </div>
        <div className="ds-card__price-row">
          <span className="ds-card__price-strong">{p.price}</span>
          <span className="ds-card__price-unit">{p.priceUnit}</span>
        </div>
      </div>
      <div className="ds-card__star-price">
        <Rating rating={p.rating ?? ""} />
      </div>
    </>
  );
}

function RoomCardContent(p: CardProps) {
  return (
    <>
      <div className="ds-card__sleep-icon">
        <QueenBedIcon />
      </div>
      <p className="ds-card__room-name">{p.roomName}</p>
      <p className="ds-card__bed-info">{p.bedInfo}</p>
    </>
  );
}

function ReservationCardContent(p: CardProps) {
  const items = p.lineItems ?? [];
  return (
    <div className="ds-card__reservation">
      <div className="ds-card__reservation-header">
        <div className="ds-card__price-compare">
          <span className="ds-card__original-price">{p.originalPrice}</span>
          <div className="ds-card__strike-line" />
        </div>
        <div className="ds-card__current-price">
          <span className="ds-card__price-large">{p.discountedPrice}</span>
          <span className="ds-card__price-unit">night</span>
        </div>
        <div className="ds-card__reservation-meta">
          <Rating rating={p.rating ?? ""} />
          <DotSeparator />
          <span className="ds-card__review-count">{p.reviewCount} reviews</span>
        </div>
      </div>
      <div className="ds-card__date-row">
        <div className="ds-card__date-box ds-card__date-box--left">
          <span className="ds-card__field-label">CHECK-IN</span>
          <span className="ds-card__field-value">{p.checkIn}</span>
        </div>
        <div className="ds-card__date-box ds-card__date-box--right">
          <span className="ds-card__field-label">CHECKOUT</span>
          <span className="ds-card__field-value">{p.checkout}</span>
        </div>
      </div>
      <div className="ds-card__date-box ds-card__date-box--full">
        <span className="ds-card__field-label">GUESTS</span>
        <span className="ds-card__field-value">{p.guests}</span>
      </div>
      <button type="button" className="ds-card__reserve-btn" onClick={p.onReserve} data-testid="ds-card-reserve">
        Reserve
      </button>
      <p className="ds-card__no-charge">You won&apos;t be charged yet</p>
      <div className="ds-card__line-items">
        {items.map((item: LineItem) => (
          <div key={item.label} className="ds-card__line-item">
            <span className={`ds-card__line-label ${item.isDiscount ? "ds-card__line-label--discount" : ""}`}>{item.label}</span>
            <span className={item.isDiscount ? "ds-card__line-amount--discount" : undefined}>{item.amount}</span>
          </div>
        ))}
      </div>
      <div className="ds-card__divider" />
      <div className="ds-card__line-item ds-card__line-item--total">
        <span className="ds-card__total-label">{p.totalLabel}</span>
        <span>{p.totalAmount}</span>
      </div>
    </div>
  );
}

function ConfirmationCardContent(p: CardProps) {
  const items = p.lineItems ?? [];
  return (
    <div className="ds-card__confirmation">
      <div className="ds-card__confirmation-header">
        <div className="ds-card__confirmation-image">
          {p.imageUrl ? <img src={p.imageUrl} alt="" /> : <span className="ds-card__image-placeholder" />}
        </div>
        <div className="ds-card__confirmation-info">
          <p className="ds-card__room-type">{p.roomType}</p>
          <p className="ds-card__confirmation-title">{p.title}</p>
          <div className="ds-card__confirmation-meta">
            <div className="ds-card__rating-reviews">
              <Rating rating={p.rating ?? ""} />
              <span className="ds-card__review-count">({p.reviewCount} reviews)</span>
            </div>
            <DotSeparator />
            {p.isSuperhost && (
              <div className="ds-card__superhost">
                <span className="ds-card__superhost-badge" aria-hidden="true" />
                <span className="ds-card__review-count">Superhost</span>
              </div>
            )}
          </div>
          <p className="ds-card__protection">
            Your booking is protected by <span className="ds-card__protection-logo">Airbnb</span>
          </p>
        </div>
      </div>
      <div className="ds-card__divider" />
      <p className="ds-card__price-details-title">Price details</p>
      <div className="ds-card__line-items">
        {items.map((item: LineItem) => (
          <div key={item.label} className="ds-card__line-item">
            <span className="ds-card__line-label">{item.label}</span>
            <span>{item.amount}</span>
          </div>
        ))}
      </div>
      <div className="ds-card__divider" />
      <div className="ds-card__line-item ds-card__line-item--total">
        <span className="ds-card__total-label">{p.totalLabel}</span>
        <span className="ds-card__total-amount">{p.totalAmount}</span>
      </div>
    </div>
  );
}

function DiscountCardContent(p: CardProps) {
  return (
    <>
      <ImageArea imageUrl={p.imageUrl} className="ds-card__image--tall" />
      {p.isSuperhost && (
        <div className="ds-card__badge">
          <p className="ds-card__badge-text">Superhost</p>
        </div>
      )}
      <CarouselDots />
      <div className="ds-card__info">
        <div className="ds-card__text">
          <p className="ds-card__title">{p.title}</p>
          <p className="ds-card__subtitle">{p.subtitle}</p>
          <p className="ds-card__subtitle">{p.bedInfo}</p>
          <p className="ds-card__subtitle">{p.dates}</p>
        </div>
        <div className="ds-card__price-row ds-card__price-row--discount">
          <span className="ds-card__original-price">{p.originalPrice}</span>
          <span className="ds-card__price-strong">{p.discountedPrice}</span>
          <span className="ds-card__price-unit">{p.priceUnit}</span>
          <DotSeparator />
          <span className="ds-card__subtitle">{p.totalInfo}</span>
        </div>
      </div>
      <div className="ds-card__star-price">
        <Rating rating={p.rating ?? ""} />
        <span className="ds-card__subtitle">({p.reviewCount})</span>
      </div>
    </>
  );
}

function MapCardContent(p: CardProps) {
  return (
    <>
      <div className="ds-card__map-bg" style={p.imageUrl ? { backgroundImage: `url(${p.imageUrl})` } : undefined}>
        {!p.imageUrl && <span className="ds-card__image-placeholder" />}
      </div>
      <div className="ds-card__map-controls">
        <MapIcon />
      </div>
      <CarouselDots />
      <div className="ds-card__map-overlay">
        <div className="ds-card__map-info">
          <p className="ds-card__title">{p.title}</p>
          <div className="ds-card__price-row">
            <span className="ds-card__price-strong">{p.price}</span>
            <span className="ds-card__price-unit">{p.priceUnit}</span>
            <DotSeparator />
            <span className="ds-card__subtitle">{p.dates}</span>
          </div>
        </div>
        <div className="ds-card__map-rating">
          <Rating rating={p.rating ?? ""} />
        </div>
      </div>
    </>
  );
}

/* ── Main component ── */

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(props, ref) {
  const { cardType = "default", isFavorited: favoritedProp, onFavoriteToggle, className } = props;
  const [internalFav, setInternalFav] = useState(false);
  const isFavorited = favoritedProp ?? internalFav;

  const handleFavToggle = () => {
    if (favoritedProp === undefined) {
      setInternalFav((v) => !v);
    }
    onFavoriteToggle?.();
  };

  const variantClass = `ds-card--${cardType}`;
  const classes = ["ds-card", variantClass, className].filter(Boolean).join(" ");

  const showFavorite = cardType !== "reservation" && cardType !== "confirmation" && cardType !== "room";

  return (
    <div ref={ref} className={classes} data-testid="ds-card" data-card-type={cardType}>
      {cardType === "default" && <DefaultCardContent {...props} />}
      {cardType === "room" && <RoomCardContent {...props} />}
      {cardType === "reservation" && <ReservationCardContent {...props} />}
      {cardType === "confirmation" && <ConfirmationCardContent {...props} />}
      {cardType === "discount" && <DiscountCardContent {...props} />}
      {cardType === "map" && <MapCardContent {...props} />}

      {showFavorite && <FavoriteButton isFavorited={isFavorited} onClick={handleFavToggle} />}
    </div>
  );
});
