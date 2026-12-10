---
kind: tokens
revision: 5
status: approved
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/?node-id=245-3518
palette_hash: 0ceef8d2822e7c5e27aaaef4f7fd6b5bb494505bb2bb94278ea455e5b4d73db8
content_hash: 192df2dba3e81eb85ab756db2b7dfa6544f2a94c63cc45e3b48e648edb244ce3
open_questions: 0
---
# Color Role Plan — Airbnb UI Kit

Student Figma file: Airbnb UI Kit (Community)
Node: Colors (245:3518)
Imported: 20 colors

## Recommended Role Mappings

These mappings are AI proposals based on Figma color names and typical usage patterns.

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | Shade 01 = white, main background |
| surface | shade-01 | 245:3518 | #FFFFFF | Cards/panels on white background |
| surface-raised | neutral-01 | 245:3518 | #F7F7F7 | Neutral 01 = lightest gray, elevated surfaces |
| border | neutral-03 | 245:3518 | #DDDDDD | Neutral 03 = default border color |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | Neutral 05 = stronger/emphasized border |
| text | shade-02 | 245:3518 | #222222 | Shade 02 = dark, primary text |
| text-secondary | neutral-07 | 245:3518 | #717171 | Neutral 07 = secondary text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Neutral 05 = disabled/muted text |
| primary | primary-02 | 245:3518 | #FF385C | Primary 02 = Airbnb red, main CTA |
| primary-hover | primary-01 | 245:3518 | #F6475F | Primary 01 = hover state (slightly darker) |
| primary-active | accent-02 | 245:3518 | #D03660 | Accent 02 = active/pressed state |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White text on primary buttons |
| danger | error-02 | 245:3518 | #C13515 | Error 02 = error/danger actions |
| success | discounts | 245:3518 | #008A05 | Discounts = green, success state |
| warning | accent-01 | 245:3518 | #F6D7DF | Accent 01 = light pink for warnings (no dedicated warning color in Figma) |
| info | link | 245:3518 | #004CC4 | Link = blue, informational messages |
| image-placeholder | neutral-06 | 238:2378 | #B0B0B0 | AI proposal: grey background for image areas in Card variants (Default, Sleep, Confirmation, Map) |
| text-tertiary | neutral-08 | 238:2378 | #5E5E5E | AI proposal: tertiary info text (subtitle, dates) in Card variants |
| surface-viewed | neutral-02 | 245:3518 | #EBEBEB | Chip map variant: background for "viewed" state (Q-06, chosen in chat) |
| danger-bg | error-01 | 245:3518 | #FEF8F6 | Input error state background (Q-03, chosen in chat) |
| track | neutral-04 | 245:3518 | #D3D3D3 | Reviews: progress bar track background (Reviews plan Q-02, chosen in chat) |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 14.85:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.56:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.78:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.66:1 | disabled (exempt) |
| text-tertiary | bg | 6.48:1 | pass |
| text-tertiary | surface | 6.48:1 | pass |
| text-tertiary | surface-raised | 6.05:1 | pass |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 1.34:1 | warning |
| warning | surface | 1.34:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 7.42:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## Student Review

- Q: Use these color role mappings? → A: Use these roles (chosen in chat)
- Student decisions will be recorded here after approval
- `pnpm ds:apply-token-plan --prepare` computes contrast and hashes (does not approve)
- After student approves, AI sets `status: approved` and runs `pnpm ds:apply-token-plan`
