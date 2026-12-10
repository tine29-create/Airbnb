---
kind: component
component: Checkbox
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=209-1419
facts_complete: true
open_questions: 0
---

# Checkbox (with labels) — 구현 계획

Extends the approved Checkbox (revision 1, node 209:1420) with label sizes and optional sub-text, matching Figma "Checkboxes with labels" (node 209:1419).

## 1. 요청과 적용 규칙

- 요청한 작업: Figma "Checkboxes with labels" (209:1419) 디자인에 맞게 기존 Checkbox 컴포넌트를 확장하고 Storybook을 갱신한다.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md`
- Figma 파일·노드·조회 시점: `Yvuke9Yj73aW5x1SL6fWSL` · 209:1419 · pre-analysis cache
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` (current)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자 확정 |
|---|---|---|---|
| 부품의 역할 | Figma "Checkboxes with labels" — checkbox box + label + optional sub-text, two sizes | 기존 Checkbox에 size + subText 확장. 옵션 토글 + 설명 텍스트 | 확정 |
| 누를 수 있는 영역 | 전체 composite (box + label 영역) | label 클릭으로 토글 (기존과 동일, native label-input 연결) | 확정 |
| 클릭/선택 동작 | native `<input type="checkbox">` | 기존과 동일 | 확정 |
| 키보드·포커스 범위 | Focus 변형: 32×32 (24px box + 4px gap + 2px ring) | 기존과 동일: Space 토글, Tab 포커스 | 확정 |
| disabled 동작 | Figma에 Disabled 변형 없음 | 기존 `:disabled` 스타일 유지 | 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Checkbox/Checkbox.tsx` (revision 1 approved)
- 기존 props: `indeterminate`, `invalid`, `label`, `children`, `className`, `id`, native input attrs
- 추가할 props: `size` ("small" | "medium"), `subText` (string)
- 변경할 파일:
  - `src/components/Checkbox/Checkbox.tsx` — size/subText props 추가
  - `src/components/Checkbox/Checkbox.css` — size별 스타일 추가
  - `src/components/Checkbox/Checkbox.stories.tsx` — size/subText 변형 story 추가
- 영향받는 기존 사용처: 없음 (기존 API 변경 없음, 새 props는 optional)

## 4. Nested parts

- Figma "Checkboxes" (208:3769) 인스턴스는 이 composite의 내부 레이어 (24×24 box)
- 기존 Checkbox 컴포넌트를 import하지 않음 — box는 이 컴포넌트의 내부 비주얼
- Nested parts 없음 — 확인 완료 (사용자 결정: internal layer)

## 5. Figma 상태·크기 전체 목록

### Size=Medium, Sub Text=On
| 노드 ID | 상태 | Status | 크기 | 기본과 다른 값 | CSS 연결 |
|---|---|---|---|---|---|
| 208:3816 | Default | Unchecked | 356×59 | base | ✓ |
| 208:3829 | Default | Checked | 356×59 | fill #222, check white | ✓ |
| 208:3828 | Hover | Unchecked | 356×59 | border #222 | ✓ |
| 208:3874 | Hover | Checked | 356×59 | border #222 + checked | ✓ |
| 208:3873 | Focus | Unchecked | 364×59 | 32×32 ring | ✓ |
| 208:3872 | Focus | Checked | 364×59 | 32×32 ring + checked | ✓ |

### Size=Medium, Sub Text=Off
| 노드 ID | 상태 | Status | 크기 | 기본과 다른 값 | CSS 연결 |
|---|---|---|---|---|---|
| 208:4023 | Default | Unchecked | 133×24 | label only, center-aligned | ✓ |
| 208:4026 | Default | Checked | 133×24 | checked | ✓ |
| 208:4027 | Hover | Unchecked | 133×24 | border #222 | ✓ |
| 208:4025 | Hover | Checked | 133×24 | border #222 + checked | ✓ |
| 208:4024 | Focus | Unchecked | 141×32 | 32×32 ring | ✓ |
| 208:4022 | Focus | Checked | 141×32 | 32×32 ring + checked | ✓ |

### Size=Small, Sub Text=Off
| 노드 ID | 상태 | Status | 크기 | 기본과 다른 값 | CSS 연결 |
|---|---|---|---|---|---|
| 213:1757 | Default | Unchecked | 109×24 | 12px text, center-aligned | ✓ |
| 213:1819 | Default | Checked | 109×24 | checked | ✓ |
| 213:1818 | Hover | Unchecked | 109×24 | border #222 | ✓ |
| 213:1817 | Hover | Checked | 109×24 | border #222 + checked | ✓ |
| 213:1816 | Focus | Unchecked | 117×32 | 32×32 ring | ✓ |
| 213:1815 | Focus | Checked | 117×32 | 32×32 ring + checked | ✓ |

- Figma에 없는 조합: Size=Small + Sub Text=On (없음)
- Focus 링: 모든 size에서 32×32 (box 24×24 + 4px gap + 2px border), 8px radius
- Alignment: Sub Text=On → items-start (top); Sub Text=Off → items-center (center)

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 값 | primitive | semantic | CSS 값 | 일치 |
|---|---|---|---|---|---|
| Unchecked border | #C2C2C2 | neutral-05 | `--color-border-strong` | `var(--color-border-strong)` | ✓ |
| Hover/Focus border | #222222 | shade-02 | `--color-text` | `var(--color-text)` | ✓ |
| Checked fill | #222222 | shade-02 | `--color-text` | `var(--color-text)` | ✓ |
| Check mark | #FFFFFF | shade-01 | `--color-on-primary` | `var(--color-on-primary)` | ✓ |
| Box background | #FFFFFF | shade-01 | `--color-bg` | `var(--color-bg)` | ✓ |
| Label text (Medium) | #222222 | shade-02 | `--color-text` | `var(--color-text)` | ✓ |
| Label text (Small) | #222222 | shade-02 | `--color-text` | `var(--color-text)` | ✓ |
| Sub-text | #5E5E5E | neutral-08 | `--color-text-tertiary` | `var(--color-text-tertiary)` | ✓ |
| Focus ring | #222222 | shade-02 | `--color-primary` | `var(--color-primary)` | ✓ |

- 모든 색이 기존 semantic 토큰에 매핑됨. 새 토큰 불필요

## 7. 원본 아이콘·asset

| asset | 경로 | 크기·색 | 나타나는 상태 | 확인 |
|---|---|---|---|---|
| Check SVG | facts `b6307911...` | 24×24 viewBox, 16×16 clip, fill white | Checked all states | ✓ |

- SVG path: `M10 14.78L7.22 12L6.27333 12.94L10 16.6667L18 8.66667L17.06 7.72667L10 14.78Z`
- JSX 인라인 SVG로 삽입

## 8. 공개 API와 실제 기능

| prop | 타입 | 기본값 | 동작 | 확정 |
|---|---|---|---|---|
| `size` | `"small" \| "medium"` | `"medium"` | Small: 12px label, center-aligned. Medium: 16px label | ✓ |
| `subText` | `string` | — | Medium size에서만 표시. 14px, `--color-text-tertiary` | ✓ |
| `label` | `string` | — | 박스 옆 메인 텍스트 | ✓ (기존) |
| `children` | `ReactNode` | — | label 대안 | ✓ (기존) |
| `indeterminate` | `boolean` | false | 기존과 동일 | ✓ (기존) |
| `invalid` | `boolean` | false | 기존과 동일 | ✓ (기존) |
| `disabled` | native | — | `:disabled` 스타일 | ✓ (기존) |
| `onChange` | native | — | 토글 이벤트 | ✓ (기존) |
| `ref` | `Ref<HTMLInputElement>` | — | input에 연결 | ✓ (기존) |

## 9. 구현 방법 요약

### TSX 구조

```tsx
<div className="ds-checkbox ds-checkbox--medium">
  <input type="checkbox" className="ds-checkbox__field" />
  <span className="ds-checkbox__box" aria-hidden="true">
    <svg className="ds-checkbox__check">...</svg>
  </span>
  <span className="ds-checkbox__text">
    <span className="ds-checkbox__label">{label}</span>
    {subText && <span className="ds-checkbox__subtext">{subText}</span>}
  </span>
</div>
```

### CSS 핵심

**Size=Medium, Sub Text=Off:**
- `align-items: center` (center-aligned)
- label: `font-size: 16px` (`--text-type-body-copy-16pt-regular`), `font-weight: 400`

**Size=Medium, Sub Text=On:**
- `align-items: flex-start` (top-aligned)
- label: 16px/400
- sub-text: `font-size: 14px` (`--text-type-body-copy-14pt-regular`), `color: var(--color-text-tertiary)`
- text container: `gap: 4px`, `padding-top: 2px`

**Size=Small, Sub Text=Off:**
- `align-items: center` (center-aligned)
- label: `font-size: 12px` (`--text-type-body-copy-12pt-regular`), `font-weight: 400`

**Box (all sizes):** 24×24, 4px radius, 2px border — same as revision 1
**Focus ring (all sizes):** 32×32, 8px radius, 2px border `var(--color-primary)`, 4px gap

### Storybook

- `Default`: Medium, no subText
- `Checked`: Medium, checked
- `WithSubText`: Medium + subText
- `Small`: Small size
- `SmallChecked`: Small + checked
- `Disabled`: disabled
- `Invalid`: invalid
- `Focus`: Tab focus ring
- `Matrix`: all size × state × subText combinations

## 10. 검증 계획

| 확인 대상 | 기대 결과 | 검사 방법 |
|---|---|---|
| Medium size | 16px label, 24×24 box | `pnpm ai:check Checkbox` + computed style |
| Small size | 12px label, 24×24 box | computed style |
| Sub Text | 14px tertiary text below label | DOM + computed style |
| Checked | black fill + white check SVG | DOM |
| Hover | border #222 | Playwright hover |
| Focus | 32×32 ring, 8px radius | Playwright Tab |
| Alignment | SubText=On → top; SubText=Off → center | computed style |
| Storybook | all variants render | `pnpm ai:verify Checkbox` |
| typecheck | 통과 | `pnpm typecheck` |
| design guard | 통과 | `pnpm ds:guard` |

## 11. Q&A와 사용자 결정

| 질문 ID | 항목 | 선택지 | 사용자 답 | 상태 |
|---|---|---|---|---|
| Q-01 | Component naming | Extend Checkbox / New component | Extend Checkbox | resolved |
| Q-02 | Nested "Checkboxes" instance | Internal layer / Import Checkbox | Internal layer | resolved |

## 12. 사용자 검토

- 승인한 revision: —
- 구현 전에 남은 조건: 없음
