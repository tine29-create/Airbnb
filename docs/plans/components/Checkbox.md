---
kind: component
component: Checkbox
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=209-1420
facts_complete: true
open_questions: 0
---

# Checkbox — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma Checkboxes(209:1420) 디자인에 맞게 Checkbox 컴포넌트를 구현하고 Storybook을 갱신한다.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md`(토큰·API 규칙)
- Figma 파일·노드·조회 시점: `Yvuke9Yj73aW5x1SL6fWSL` · 209:1420 · pre-analysis cache
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css`(current)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자 확정 |
|---|---|---|---|
| 부품의 역할 | Figma "Checkboxes" — 24×24 박스, Unchecked/Checked 두 상태 | 옵션 하나를 켜거나 끄는 토글. 기존 API(`forwardRef`, `indeterminate`, `invalid`) 유지 | 확정 |
| 누를 수 있는 영역 | 24×24 박스 + 선택적 label 텍스트 | label 클릭으로 토글(기존과 동일) | 확정 |
| 클릭/선택 동작 | Figma에 클릭 동작 명시 없음 | 기존과 동일: native `<input type="checkbox">`가 상태 변경. 커스텀 비주얼만 Figma 디자인으로 교체 | 확정 |
| 키보드·포커스 범위 | Focus 변형: 32×32(박스 24×24 + 4px 간격 + 2px 링) | Space로 토글, Tab으로 포커스 이동. 포커스 링은 박스 바깥 4px 간격 → 2px `--color-primary` 링, 8px radius | 확정 |
| disabled 동작 | Figma에 Disabled 변형 없음 | 기존 `:disabled` 스타일 유지(`--color-text-disabled`, `not-allowed`) | 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Checkbox/Checkbox.tsx` (starter)
- 기존 props: `indeterminate`, `invalid`, `label`, `children`, `className`, `id`, native input attrs
- 변경 이유: 현재 네이티브 `accent-color` 방식은 Figma의 커스텀 비주얼(검은 채움 + 흰 체크 SVG + 정확한 포커스 링)과 일치하지 않음
- 변경할 파일:
  - `src/components/Checkbox/Checkbox.tsx` — 커스텀 비주얼 요소 추가
  - `src/components/Checkbox/Checkbox.css` — Figma 디자인에 맞는 스타일 전면 재작성
  - `src/components/Checkbox/Checkbox.stories.tsx` — Matrix story 추가
- 영향받는 기존 사용처: 없음(동일한 공개 API 유지)

## 4. Nested parts

- Figma 내부 레이어(checkbox / hover, checkbox)는 이 부품 자신의 변형 상태별 비주얼이며 하위 부품이 아님
- 외부 kit 부품을 import하지 않음
- Nested parts 없음 — 확인 완료

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 크기 | 이벤트/상태 | 적용 영역 | 기본과 다른 값 | 아이콘 | CSS 연결 | 확정 |
|---|---|---|---|---|---|---|---|
| 208:3598 Default·Unchecked | 24×24 | 기본 | 박스 | base: border #C2C2C2 | 없음 | `.ds-checkbox__box` default | ✓ |
| 208:3600 Default·Checked | 24×24 | 기본+선택 | 박스+체크 | fill #222222, check white | ✓ SVG | `:checked` → fill + SVG | ✓ |
| 208:3599 Hover·Unchecked | 24×24 | :hover | 박스 | border #222222 | 없음 | `.ds-checkbox__field:hover` | ✓ |
| 208:3595 Hover·Checked | 24×24 | :hover+선택 | 박스+체크 | Default Checked와 동일 | ✓ SVG | `:checked:hover` | ✓ |
| 208:3597 Focus·Unchecked | 32×32 | :focus-visible | 링+박스 | 2px #222222 링(8px radius), 4px 간격 | 없음 | `:focus-visible` → `::after` 링 | ✓ |
| 208:3596 Focus·Checked | 32×32 | :focus-visible+선택 | 링+박스+체크 | 위와 동일 + Checked | ✓ SVG | `:checked:focus-visible` | ✓ |

- Focus 링 범위: 24×24 박스 바깥 4px 간격 → 전체 32×32, 2px border, 8px border-radius
- Figma에 없는 상태: Disabled 변형 없음(기존 CSS disabled 스타일 유지)
- 미조회: 없음

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 값 | primitive | semantic / 역할 | CSS 값 | 일치 |
|---|---|---|---|---|---|
| Unchecked border | #C2C2C2 | neutral-05 | `--color-border-strong` | `var(--color-border-strong)` | ✓ |
| Hover/Focus border | #222222 | shade-02 | `--color-text` | `var(--color-text)` | ✓ |
| Checked fill | #222222 | shade-02 | `--color-text` | `var(--color-text)` | ✓ |
| Check mark | #FFFFFF | shade-01 | `--color-on-primary` | `var(--color-on-primary)` | ✓ |
| Box background | #FFFFFF | shade-01 | `--color-bg` | `var(--color-bg)` | ✓ |
| Focus ring | #222222 | shade-02 | `--color-primary`(기존 패턴) | `var(--color-primary)` | ✓ (same #222222) |

- 모든 색이 기존 semantic 토큰에 매핑됨. 새 토큰 불필요
- Figma 변수 role과 토큰 role 일치 확인: border-strong(테두리), text(진한 요소), on-primary(배경 위 요소)

## 7. 원본 아이콘·asset

| asset | 경로 | 크기·색 | 나타나는 상태 | 확인 |
|---|---|---|---|---|
| Check SVG | facts 파일의 SVG `b6307911...` | 16×16 영역(4,4 위치), fill white | Checked (Default/Hover/Focus) | ✓ |

- SVG 경로: `M10 14.78L7.22 12L6.27333 12.94L10 16.6667L18 8.66667L17.06 7.72667L10 14.78Z`
- viewBox `0 0 24 24`, clip-path로 16×16 영역만 표시
- JSX에 인라인 SVG로 삽입(외부 파일 불필요)

## 8. 공개 API와 실제 기능

| prop | 근거 | 기본값 | 동작 | 확정 |
|---|---|---|---|---|
| `indeterminate` | 기존 API | false | DOM property로 설정, 비주얼은 추후 Figma 확인 필요 | ✓ (유지) |
| `invalid` | 기존 API | false | `ds-checkbox--invalid` 클래스, danger 색 테두리 | ✓ (유지) |
| `label` | 기존 API | — | 박스 옆 텍스트 | ✓ |
| `children` | 기존 API | — | label 대안 | ✓ |
| `disabled` | native | — | `:disabled` 스타일 | ✓ |
| `onChange` | native | — | 토글 이벤트 | ✓ |
| `ref` | 기존 API | — | input에 연결 | ✓ |

- Figma에 없는 prop(`indeterminate`, `invalid`)은 기존 API이므로 유지
- 새 prop 추가 없음

## 9. Q&A와 사용자 결정

- open_questions: 0
- 모든 항목이 Figma 사실과 기존 API에서 확인됨

## 10. 구현 방법 요약

### 구조

```tsx
<div className="ds-checkbox">
  <input type="checkbox" className="ds-checkbox__field" />
  <span className="ds-checkbox__box" aria-hidden="true">
    <svg className="ds-checkbox__check">...</svg>
  </span>
  <label className="ds-checkbox__label">...</label>
</div>
```

- native input은 `position: absolute; inset: 0` + `opacity: 0` + `pointer-events: none`으로 숨김(폼 제출·스크린리더 유지)
- `.ds-checkbox__box`: 24×24 커스텀 비주얼 박스
- `.ds-checkbox__check`: Checked일 때만 보이는 SVG

### CSS 핵심

- **Unchecked**: `background: var(--color-bg); border: 2px solid var(--color-border-strong); border-radius: 4px`
- **Checked** (`:checked ~ .ds-checkbox__box`): `background: var(--color-text); border-color: var(--color-text)` + SVG 표시
- **Hover** (`:hover ~ .ds-checkbox__box`): `border-color: var(--color-text)`
- **Focus** (`:focus-visible ~ .ds-checkbox__box::after`): 32×32 링, 2px border `var(--color-primary)`, 8px radius, 4px 간격
- **Disabled**: 기존과 동일(`--color-text-disabled`, `not-allowed`)
- **Invalid**: 기존과 동일(`--color-danger` 테두리)

### Storybook

- `Default`: 기본 checkbox
- `Checked`: 선택 상태
- `Disabled`: 비활성
- `Invalid`: 오류 상태
- `Matrix`: 모든 비주얼 변형 한눈에 (Default / Checked / Disabled / Invalid)

## 11. 검증 계획

| 확인 대상 | 기대 결과 | 검사 방법 |
|---|---|---|
| 기본 상태 | 24×24 흰 박스, 2px #C2C2C2 테두리, 4px radius | `pnpm ai:check Checkbox` + computed style |
| Checked 상태 | 24×24 검은 채움, 흰 체크 SVG | DOM 확인 + 스크린샷 |
| Hover | 테두리 #222222 | Playwright hover |
| Focus | 4px 간격 2px 링, 8px radius | Playwright Tab |
| Disabled | 회색, not-allowed | computed style |
| Storybook Matrix | 모든 변형 렌더 | `pnpm ai:verify Checkbox` |
| typecheck | 통과 | `pnpm typecheck` |
| design guard | 통과 | `pnpm ds:guard` |

## 12. 사용자 검토

- 승인한 revision: —
- 구현 전에 남은 조건: 없음
