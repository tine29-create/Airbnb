---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=235-2441
facts_complete: true
open_questions: 0
---

# Navigation — Implementation Plan

## 1. Request and rules

- Requested work: Build a Navigation component from Figma with 3 variants (Main, Stays, Expanded Stays) and Storybook stories.
- Figma file / node / query time / cache: node 235:2441, read Wed Dec 9 2026, cached.
- Target code/token baseline: current `src/tokens/tokens.css`.

## 2. Component role and AI interpretation

| Item | Confirmed facts (source) | AI interpretation | User confirm/correct |
|---|---|---|---|
| Component role | Top-level page header/navbar with search and user actions | Site navigation bar with logo, search bar, and login/host area | Pending |
| Clickable areas | Main: dropdown pill, login button, globe icon. Stays: pill + search icon. Expanded: 4 field sections + search button | Each section is a click target that opens a dropdown/popover | Pending — what does each click do? |
| Click/select/open behavior | Not specified in Figma | The dropdown pill and field sections open popovers; search button triggers search | Pending |
| Keyboard/focus scope | Not specified in Figma | Standard Tab order through clickable elements; focus-visible ring on interactive elements | Pending |
| Disabled behavior | Not shown in Figma | No disabled state in source | Confirmed absence |

## 3. Existing components and change scope

- No existing Navigation component in the kit.
- New component: `src/components/Navigation/Navigation.tsx`, `Navigation.css`, `Navigation.stories.tsx`.
- Files to create: 3 files in `src/components/Navigation/`.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Logo (8:227) | unknown | none confirmed | Main Navigation (8:297) | none — drawn inside this part as a static `<img>` from the Figma PNG asset with a `logoUrl` prop | confirmed |

- The Logo is a raster picture (`imgLogo` — PNG from Figma). It appears in all 3 variants at different sizes (102×32 in Main, not visible in Stays/Expanded as a separate layer).
- No other nested Figma component instances exist — all icons are inline SVG layers drawn inside this part.

## 5. Figma states and sizes

| Figma node / combo | Read basis | Event or persistent state | Scope | Differences from base | Icons | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 8:297 — Main Navigation | facts file | Default/persistent | 1440×81, full-width | Base state | imgLine1, imgLine2, imgGroup2, imgFrame17, imgGroup3, imgEllipse8, imgGroup5, imgGroup6, imgEllipse11, imgEllipse12, imgLine8, imgLogo | `variant="main"` | Yes |
| 235:2440 — Stays Navigation | facts file + variant code | Default/persistent | 352×48, pill-shaped | Border #EBEBEB, no fixed width/height (flex) | Same as base minus logo/login | `variant="stays"` | Yes |
| 234:4360 — Expanded Stays Navigation | facts file + variant code | Expanded/persistent | 743×63, pill-shaped | Border #D3D3D3, 4 field sections, larger search button (48×48), separator #D3D3D3 | Adds imgLine11, imgGroup4 | `variant="expanded-stays"` | Yes |

- Focus ring: not specified in Figma. Plan: standard `:focus-visible` outline on interactive elements.
- Figma states not present: hover, active, focus, disabled — none shown in source.
- No failed/truncated reads.

## 6. Color / alpha / token mapping

| Element / state | Figma value / alpha | Primitive | Semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Main root border | #DDDDDD | neutral-03 | `--color-border` | `var(--color-border)` | Yes | |
| Drop down border | #EBEBEB | neutral-02 | `--color-surface-viewed` | `var(--color-surface-viewed)` | Yes | |
| Primary text (Anywhere, Any week, Become a Host) | #222222 | shade-02 | `--color-text` | `var(--color-text)` | Yes | |
| Tertiary text (Add guests) | #5E5E5E | neutral-08 | `--color-text-tertiary` | `var(--color-text-tertiary)` | Yes | |
| Stays root border | #EBEBEB | neutral-02 | `--color-surface-viewed` | `var(--color-surface-viewed)` | Yes | |
| Expanded root border | #D3D3D3 | neutral-04 | **no semantic token** | `var(--color-neutral-04)` | **No semantic match** | Q-02 |
| Expanded placeholder text | #717171 | neutral-07 | `--color-text-secondary` | `var(--color-text-secondary)` | Yes | |
| Separator lines (Main/Stays) | #EBEBEB | neutral-02 | `--color-surface-viewed` | `var(--color-surface-viewed)` | Yes | |
| Separator lines (Expanded) | #D3D3D3 | neutral-04 | **no semantic token** | `var(--color-neutral-04)` | **No semantic match** | Q-02 |
| Background (all) | #FFFFFF | shade-01 | `--color-bg` | `var(--color-bg)` | Yes | |
| Search icon fill | #FF385C | primary-02 | `--color-primary` | `var(--color-primary)` | Yes | |
| Menu icon stroke | #222222 | shade-02 | `--color-text` | `var(--color-text)` | Yes | |
| User avatar circle | #717171 | neutral-07 | `--color-text-secondary` | `var(--color-text-secondary)` | Yes | |
| Notification dot | #FF385C | primary-02 | `--color-primary` | `var(--color-primary)` | Yes | |

- All colors trace to existing primitives. The #D3D3D3 border has no semantic token — it maps to `--color-neutral-04` (primitive) directly. Q-02 asks whether to create a new semantic token.

## 7. Original icons and assets

| Asset / node | Source | Size / color / stroke | Appears in | Confirmed |
|---|---|---|---|---|
| imgLogo | PNG raster | 102×32 (Main) | Main Navigation | Yes |
| imgLine1 | SVG: 24×1 line | stroke #EBEBEB | All variants (separator in dropdown) | Yes |
| imgLine2 | SVG: 24×1 line | stroke #EBEBEB | All variants (separator in dropdown) | Yes |
| imgGroup2 | SVG: 32×32 search icon | circle #FF385C, stroke white | All variants (search button) | Yes |
| imgFrame17 | SVG: 14×9.5 menu icon | stroke #222222, 3 lines | Main Navigation | Yes |
| imgGroup3 | SVG: 30×30 circle | fill #717171 | Main Navigation (avatar bg) | Yes |
| imgEllipse8 | SVG: 12×12 dot | fill #FF385C, stroke white | Main Navigation (notification) | Yes |
| imgGroup5 | SVG: mask shape | used as mask | Main Navigation (avatar mask) | Yes |
| imgGroup6 | SVG: masked image | masked content | Main Navigation (avatar image) | Yes |
| imgEllipse11 | SVG: 17.5×17.5 circle | stroke #222222 | Main Navigation (globe) | Yes |
| imgEllipse12 | SVG: 7.5×17.5 ellipse | stroke #222222 | Main Navigation (globe) | Yes |
| imgLine8 | SVG: 16×1.5 line | stroke #222222 | Main Navigation (globe) | Yes |
| imgLine11 | SVG: 25×1 line | stroke #D3D3D3 | Expanded Stays (separator) | Yes |
| imgGroup4 | SVG: 48×48 search icon | circle #FF385C, stroke white | Expanded Stays (search button) | Yes |

## 8. Public API

| Prop / event | Basis | Default / allowed | Real behavior | Keyboard/disabled | User confirm |
|---|---|---|---|---|---|
| `variant` | Figma Type property | `"main"` | Switches visual layout | N/A | Pending |
| `onSearchClick` | Search button present in all variants | `() => void` | Called when search icon/button clicked | Enter/Space on focused button | Pending |
| `onFieldClick` | Expanded sections clickable | `(field: "where" \| "checkin" \| "checkout" \| "who") => void` | Called when a field section clicked | Enter/Space on focused section | Pending |
| `logoUrl` | Logo is a raster image | `string` (optional) | Custom logo image src | N/A | Pending |
| `className` | Standard pattern | `string` | Additional CSS class | N/A | Confirmed |

## 9. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Logo nested instance: Figma original name is unknown. How should the logo be handled? | (a) Use the Figma PNG asset as a static `<img>` with a `logoUrl` prop. (b) Leave it out for now — render a text placeholder. | Use the Figma PNG asset (chosen in chat) | resolved |
| Q-02 | Expanded Stays border #D3D3D3 has no semantic token. Use primitive directly or create a new semantic token? | (a) Use `var(--color-neutral-04)` directly (no new token). (b) Create a new semantic token like `--color-border-subtle`. | Use --color-neutral-04 directly (chosen in chat) | resolved |
| Q-03 | What happens when the search button or field sections are clicked? | (a) Fire a callback prop only (no internal state). (b) Toggle an internal open/close state + callback. | Callback props only (chosen in chat) | resolved |
| Q-04 | Should the Main Navigation's "Become a Host" and globe icon be interactive buttons with callbacks? | (a) Yes — add `onBecomeHost` and `onGlobeClick` callback props. (b) No — render them as static visual elements for now. | Yes — add callback props (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 3 variants render at source dimensions | 1440×81, 352×48, 743×63 | Storybook stories with fixed canvas | Computed style check |
| Colors match tokens | All colors via semantic tokens (or approved primitive) | `ai:check` + computed style | Pass log |
| Icons at correct size/color/rotation | SVG geometry matches Figma | DOM inspection + visual | Screenshot comparison |
| Search button click fires callback | `onSearchClick` called | Storybook `play` with `fn()` | Test assertion |
| Tab order through interactive elements | Logical order, focus-visible ring | Playwright Tab + `play` | Test log |
| Typecheck + guard | No errors | `pnpm typecheck`, `pnpm ds:guard` | Pass log |

Required commands: `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard`.

## 11. User review

- Pending user decisions on Q-01 through Q-04.
- Approved revision: none yet.
