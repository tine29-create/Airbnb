---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=238-2378&m=dev
facts_complete: true
open_questions: 0
---

# Card — Implementation Plan

> Figma part node 238:2378 · Base size 303×387 · 6 variants

## 1. Request & rules

- **Request:** Implement the Card component from Figma with all 6 variants + Storybook stories
- **Rules read:** `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1
- **Figma cache:** node 238:2378, read via hook + `pnpm ds:figma`, fresh
- **Token baseline:** `src/tokens/tokens.css` as of this session

## 2. Component role & AI interpretation

| Item | Fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma: 6 card variants for an Airbnb-like listing display | Display card with image, info, pricing. Heart toggles favorite. Reserve button is clickable. | Confirmed in Q&A |
| Clickable areas | Heart icon (all variants), Reserve button (Reservation Card) | Heart → `<button>` toggle. Reserve → `<button>` with onClick | Confirmed in Q&A |
| Keyboard/focus | Standard interactive elements | Heart and Reserve are Tab-focusable `<button>` elements. Root card is not focusable. | AI proposal |
| Disabled | Not present in Figma | No disabled state in this revision | — |

## 3. Existing component & change scope

- **Existing starter Card:** `src/components/Card/Card.tsx` — simple `<div>` wrapper with children. Will be fully replaced.
- **Files to change:**
  - `src/components/Card/Card.tsx` — full rewrite with variant API
  - `src/components/Card/Card.css` — full rewrite with variant styles
  - `src/components/Card/Card.stories.tsx` — full rewrite with all 6 variant stories
  - `src/components/Card/Card.figma.tsx` — update Code Connect
  - `src/components/Card/index.ts` — no change (already re-exports)
  - `src/tokens/tokens.css` — add 2 new semantic tokens + 1 gradient token
- **No existing consumers** of the starter Card beyond its own story.

## 4. Nested parts

No Figma instances match existing kit components. All inner elements (gradient button, date picker borders, SVG icons) are drawn inside this component.

- Confirmed absence of nested kit parts: the gradient element (238:2418) is an inner layer, not a nested part.

## 5. Figma states × sizes

| Node ID / Variant | Size | Structure | Different from base | Icons | Code link |
|---|---|---|---|---|---|
| 238:2494 Default Card | 303×387 | Image (287px), heart, dots, location/dates, star+price | Base variant | imgHeart, imgStar1, imgGroup1 | base code |
| 238:2379 Sleep Card | 319×268 | Image (212px), heart, dots, room name, bed info | Smaller, no location/price, shows room+beds | imgHeart, imgStar1, imgGroup1 | variant file |
| 238:2383 Reservation Card | 373×532 | White bg, border, price header, date inputs, guest info, gradient Reserve button, price breakdown | Complex form layout, gradient button, shadow | imgHeart, imgStar1, imgLine16, imgEllipse16, imgRectangle2, imgLine17 | variant file |
| 238:2420 Reservation Confirmation Card | 477×509 | Image thumb, title, rating, protection badge, price details, divider, total | Wide layout, image thumbnail, PNG image, logo | imgHeart, imgStar1, imgImage7 (PNG), imgLine20, img56683A2F, imgEllipse16 | variant file |
| 238:2461 Discount Card | 324×429 | Image (308px), Superhost badge, heart, dots, strikethrough price, discount info | Taller image, badge, strikethrough price, review count | imgHeart, imgStar1, imgLine16, imgEllipse16, imgGroup1 | variant file |
| 238:2517 Map Card | 327×289 | Full bg (289px), map icon, heart, dots, bottom white overlay with info | Map icon top-left, white overlay bottom, shadow | imgHeart, imgStar1, imgGroup1, imgEllipse16, imgGroup12 | variant file |

- Focus ring: heart `<button>` and Reserve `<button>` get `:focus-visible` outline using `--color-primary`.
- No Figma states for hover/active/disabled — CSS `:hover`/`:active` added for interactive elements.

## 6. Color · alpha · token mapping

| Element / State | Figma value | Primitive | Semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Image placeholder bg | #B0B0B0 | neutral-06 | **--color-image-placeholder** (new) | var(--color-neutral-06) | new | Used in Default, Sleep, Confirmation, Map |
| Title text | #222222 | shade-02 | --color-text | var(--color-shade-02) | ✓ existing | |
| Secondary info text | #5E5E5E | neutral-08 | **--color-text-tertiary** (new) | var(--color-neutral-08) | new | Default card subtitle, dates |
| Card border | #DDDDDD | neutral-03 | --color-border | var(--color-neutral-03) | ✓ existing | Reservation, Confirmation |
| Discount amount | #008A05 | discounts | --color-success | var(--color-discounts) | ✓ existing | Reservation Card |
| Tertiary text / border | #717171 | neutral-07 | --color-text-secondary | var(--color-neutral-07) | ✓ existing | Reservation Card |
| White text on gradient | #FFFFFF | shade-01 | --color-on-primary | var(--color-shade-01) | ✓ existing | Reserve button text |
| Card background | #FFFFFF | shade-01 | --color-surface | var(--color-shade-01) | ✓ existing | Reservation, Confirmation |

**New tokens to add:**
- `--color-image-placeholder: var(--color-neutral-06);` — grey placeholder for image areas
- `--color-text-tertiary: var(--color-neutral-08);` — tertiary info text
- `--gradient-card-1: linear-gradient(90deg, #E8475F 0%, #C72D65 100%);` — Reserve button gradient (derived from Airbnb brand; Figma did not send gradient values)
- `--shadow-card: 0px 6px 8px rgba(0,0,0,0.12);` — card elevation for Reservation and Map cards

## 7. SVG assets

| Asset | Source | Size | Appears in | Handling |
|---|---|---|---|---|
| Heart (outlined) | Figma SVG, fill-opacity 0.3, stroke white | 24×24 | All variants | Inline SVG in component, toggle to filled |
| Heart (filled) | Same SVG, fill-opacity 1 | 24×24 | All variants (active) | Same SVG with toggled opacity |
| Star | Figma SVG | 16×16 (in 16×16 container) | All variants | Inline SVG |
| Carousel dots | Figma SVG (imgGroup1) | 49×6 | All variants | Inline SVG |
| Strikethrough line | Figma SVG (imgLine16) | varies | Reservation, Discount | Inline SVG `<line>` |
| Date input decoration | Figma SVG (imgRectangle2) | 325×56 | Reservation | Inline SVG rounded rect |
| Divider line | Figma SVG | varies | Reservation, Confirmation | Inline SVG `<line>` |
| Dot separator (2px) | Figma SVG (imgEllipse16) | 2×2 | Reservation, Confirmation, Discount, Map | Inline SVG `<circle>` |
| Superhost badge | Figma SVG (imgGroup12) | 24×24 | Map Card | Inline SVG |
| Airbnb Protect logo | Figma SVG (img56683A2F) | 67×14 | Confirmation | Simplified inline SVG text |
| Image (imgImage7) | PNG from Figma | 16×16 | Confirmation (Superhost icon) | Placeholder colored div |

## 8. Public API

| Prop | Type | Default | Behavior | Notes |
|---|---|---|---|---|
| cardType | `"default" \| "sleep" \| "reservation" \| "confirmation" \| "discount" \| "map"` | `"default"` | Controls which variant layout renders | Discriminated union |
| isFavorited | `boolean` | `false` | Heart filled/unfilled | All variants |
| onFavoriteToggle | `() => void` | — | Called on heart click | All variants |
| onReserve | `() => void` | — | Called on Reserve button click | Reservation Card only |
| className | `string` | — | Extra CSS classes | All variants |

**Discriminated union variant props:**

- **DefaultCardProps:** title, subtitle, dates, price, priceUnit, rating, imageUrl?, imageAlt?
- **SleepCardProps:** roomName, bedInfo, rating, imageUrl?, imageAlt?
- **ReservationCardProps:** originalPrice, discountedPrice, rating, reviewCount, checkIn, checkout, guests, lineItems[{label, amount, isDiscount?}], totalLabel, totalAmount
- **ConfirmationCardProps:** title, roomType, rating, reviewCount, isSuperhost, lineItems[{label, amount}], totalLabel, totalAmount, imageUrl?, imageAlt?
- **DiscountCardProps:** title, subtitle, bedInfo, dates, originalPrice, discountedPrice, priceUnit, totalInfo, rating, reviewCount, isSuperhost, imageUrl?, imageAlt?
- **MapCardProps:** title, price, priceUnit, dates, rating, imageUrl?, imageAlt?

## 9. Q&A

| ID | Question | Choices | Answer | Status |
|---|---|---|---|---|
| Q-01 | Color roles for #B0B0B0 and #5E5E5E | Use proposed roles / Change some | Use these roles (AI proposal, chosen in chat) | resolved |
| Q-02 | Heart icon behavior | Toggle button / Static display | Toggle button (chosen in chat) | resolved |
| Q-03 | Reserve button behavior | Clickable button / Static display | Clickable button (chosen in chat) | resolved |
| Q-04 | Gradient token --gradient-card-1 missing | Add gradient token / Skip | Add gradient token (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 6 variants render at correct sizes | Match Figma dimensions | Storybook visual + computed style | ai:verify |
| Color tokens match Figma | Exact values | Computed style comparison | ai:check |
| Heart toggle works | Filled ↔ outlined on click | Storybook play with fn() | ai:verify |
| Reserve button click | Calls onReserve callback | Storybook play with fn() | ai:verify |
| Tab/focus order | Heart → Reserve (Reservation Card) | Tab key in Storybook | ai:verify |
| Token additions | New tokens in tokens.css | `pnpm ds:tokens` + grep | tokens.css |
| Type check | No errors | `pnpm typecheck` | exit 0 |
| Guard rules | No violations | `pnpm ds:guard` | exit 0 |
| AI check | Pass | `pnpm ai:check Card` | exit 0 |
| AI verify | Pass | `pnpm ai:verify Card` | exit 0 |

## 11. User review

- User decisions: color roles approved, heart toggle approved, Reserve button approved, gradient token approved
- Approved revision: —
