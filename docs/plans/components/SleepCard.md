---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/KgDzCHDACTgd5dUPczSbgN/Assignment-2---Airbnb-UI-Kit--Community-?node-id=234-3666
facts_complete: true
open_questions: 0
---

# Sleep Card — Card room variant update

> Figma part node 234:3666 · Base size 207×143 · 1 variant (Sleep Card)
> Updates the existing Card `cardType="room"` to match this Figma design.

## 1. Request & rules

- **Request:** Implement the Sleep Card from Figma and update Storybook
- **Rules read:** `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1
- **Figma cache:** node 234:3666, read via hook, fresh
- **Target code/token baseline:** `src/tokens/tokens.css` (current), `src/components/Card/Card.tsx` + `Card.css`

## 2. Component role & AI interpretation

| Item | Confirmed facts & source | AI interpretation | User confirmation |
|---|---|---|---|
| Part role | Figma: card showing bedroom sleep info (icon + title + subtitle) | Display-only card for a bedroom/sleeping area in a listing | Confirmed |
| Clickable area | No clickable elements in Figma | Non-interactive display card; no button/link behavior | Confirmed |
| Click/select/open behavior | None in Figma | None | Confirmed |
| Keyboard & focus | No interactive elements | No focus management needed; card is a static container | Confirmed |
| Disabled behavior | Not in Figma | Not applicable | Confirmed |

## 3. Existing component & change scope

- **Same-role existing component:** Card (`src/components/Card/Card.tsx`) with `cardType="room"` already exists
- **Existing props used:** `roomName`, `bedInfo` — both kept
- **Reason for modification:** Current room variant has an image area (`ds-card__image--sleep`) and different dimensions (319×268). Figma shows a compact 207×143 card with a bed icon instead of an image.
- **Files to change:**
  - `src/components/Card/Card.tsx` — update `RoomCardContent`, add inline bed icon SVGs
  - `src/components/Card/Card.css` — update `.ds-card--room` dimensions and layout
  - `src/components/Card/Card.stories.tsx` — update Room story args to match Figma
- **Impact on existing consumers:** The Room story args change; any consumer using `cardType="room"` with `imageUrl` will no longer show an image (the image area is removed per Figma).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Sleep Areas (234:3277) | SleepAreas | type=Queen Bed | Sleep Card (234:3666) | none — drawn inline inside Card from the Figma SVG | confirmed |

- User chose: draw the bed icon inline (no separate SleepAreas component).
- Two SVG variants exist: imgGroup11 (single bed, 17×19) and imgGroup15 (queen bed, 22.5×17.7). The Figma Sleep Card uses imgGroup15 (Queen Bed).

## 5. Figma states & sizes

| Figma node / combo | Read basis | Event or persistent state | Apply area | Different from base | Icons | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 234:3666 Sleep Card · 207×143 | hook facts | persistent (display) | root card container | — | imgGroup15 (queen bed) | `.ds-card--room` | yes |

- Only 1 variant in scope. No hover/active/focus states in Figma.
- No focus ring needed (non-interactive).

## 6. Color · alpha · design token mapping

| Element / state | Figma value / variable | primitive | semantic / role | CSS value | Value·role match | Notes |
|---|---|---|---|---|---|---|
| Card background | #FFFFFF / Shade 01 | --color-shade-01 | --color-bg / --color-surface | `var(--color-bg)` | ✓ | White card fill |
| Card border | #DDDDDD / Neutral 03 | --color-neutral-03 | --color-border | `var(--color-border)` | ✓ | 1px solid |
| Title text | #222222 / Shade 02 | --color-shade-02 | --color-text | `var(--color-text)` | ✓ | 16px semibold |
| Subtitle text | #222222 / Shade 02 | --color-shade-02 | --color-text | `var(--color-text)` | ✓ | 14px regular |
| Icon stroke/fill | #222222 / Shade 02 | --color-shade-02 | --color-text | `var(--color-text)` | ✓ | Bed icon lines |

- All colors map to existing semantic tokens. No new tokens needed.
- Card background is white (#FFFFFF) — uses `--color-bg` (= `--color-shade-01`).

## 7. Source icons & assets

| Asset / Figma node | Source vector | Size · color · stroke | Appears in | Confirmed |
|---|---|---|---|---|
| imgGroup11 (single bed) | Figma SVG — 17×19, stroke #222222, strokeWidth 1.5 | 17×19, monochrome | Not in this variant (only Queen Bed shown) | yes |
| imgGroup15 (queen bed) | Figma SVG — 22.5×17.7, stroke #222222, strokeWidth 1.5 | 22.5×17.7, monochrome | 234:3666 (Sleep Card) | yes |

- Both SVGs converted to inline JSX. Colors hardcoded as `var(--color-text)` for token compliance.
- imgGroup15 is the queen bed: wider frame (22.5px) with a center vertical divider line.

## 8. Public API & behavior

| prop / event | Basis | Default · allowed | Real behavior | Keyboard · disabled | User confirmed |
|---|---|---|---|---|---|
| cardType | existing prop | "room" | Selects room variant renderer | n/a | yes (existing) |
| roomName | existing prop | undefined; string | Renders bedroom title text | n/a | yes (existing) |
| bedInfo | existing prop | undefined; string | Renders bed description text | n/a | yes (existing) |

- No new props. No new events. The existing API is sufficient.
- The `imageUrl` prop is no longer used by the room variant (image area removed per Figma).

## 9. Q&A & user decisions

| ID | Item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Part choice: update Card room variant vs new SleepCard component | Update Card (keeps existing API + Code Connect) / New component (separate file) | Update Card room variant (chosen in chat) | resolved |
| Q-02 | SleepAreas: separate component vs inline | Separate (reusable, more files) / Inline (simpler) | Draw inline inside Card (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected result | Method | Evidence |
|---|---|---|---|
| Base state & canvas background | White card, #DDDDDD border, 12px radius, 207×143 | `ai:verify` computed style | — |
| Text styles | Title: 16px/590 weight, Subtitle: 14px/400 weight, both `--color-text` | `ai:verify` computed style | — |
| Bed icon | Queen bed SVG visible, correct size (~22.5×17.7), `--color-text` color | DOM + screenshot | — |
| Layout positions | Icon top-left (24px from left, ~24px from top), title below (64px from top), subtitle below title (91px from top) | `ai:verify` computed style | — |
| Storybook story | Room story renders with "Bedroom 1" + "1 queen bed" | `ai:verify` play function | — |
| Type & guard | No type errors, no guard violations | `pnpm typecheck`, `pnpm ds:guard` | — |

Required commands: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`

## 11. Implementation summary

### CSS changes (`Card.css`)
- `.ds-card--room`: width 207px, height 143px, background `var(--color-bg)`, border `var(--border-width-thin) solid var(--color-border)`, border-radius `var(--radius-corner-medium)` (12px)
- Remove `.ds-card__image--sleep` usage from room variant
- `.ds-card__sleep-icon`: position absolute, left 24px, top 24px, size 24×24 container
- `.ds-card__room-name`: position absolute, left 24px, top 64px; font-size 16px, font-weight 590, color `var(--color-text)`, line-height 1
- `.ds-card__sleep-info`: position absolute, left 24px, top 91px (adjust for subtitle)
- Subtitle uses existing `.ds-card__subtitle` but override color to `var(--color-text)` (not tertiary) and font-size to 14px

### TSX changes (`Card.tsx`)
- Add `QueenBedIcon` inline SVG component (from imgGroup15, colors → `var(--color-text)`)
- Update `RoomCardContent`: render icon + roomName + bedInfo (no image area)
- Remove image area from room variant rendering

### Stories changes (`Card.stories.tsx`)
- Update Room story args: `roomName: "Bedroom 1"`, `bedInfo: "1 queen bed"`
- Add play function assertion for room content
