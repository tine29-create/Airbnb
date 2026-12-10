---
kind: typography
revision: 4
status: approved
source_url: https://www.figma.com/design/KgDzCHDACTgd5dUPczSbgN/Assignment-2---Airbnb-UI-Kit--Community-?node-id=3311-2771
typography_hash: f6fcbf354f1626b2eb123f48577114eb62575d1ec1128e284188a2084ee2c95e
base_hash: 0bbe81e2de29142dbda4ea833da4fd3e452fc54203abd0f1c05b2b1e36273fac
content_hash: dbf421746a424b5b3bb385d73bb5757da1dcbeaaca53c7ede1ab09d21bda6ec8
open_questions: 0
font_check: confirmed
---
# Typography — Update text roles to match Figma

Figma file: KgDzCHDACTgd5dUPczSbgN, node 3311:2771 (Home page)
Imported: 2026-12-10

## Font family

SF Pro (system font on macOS/iOS, falls back to system-ui on other platforms)

## Line height confirmation

All Figma text styles have lineHeight: 100, which means 100% (percentage, unitless 1.0).

## Update existing text roles

The existing starter text roles need to be updated to match the Figma sizes:

<!-- typography-mappings:start -->
| Existing CSS token | Figma style name | Field | Raw value | Unit/Reference | Reason |
|---|---|---|---|---|---|
| --text-body-1 | Body Copy/14pt Semibold | size | 14 | - | Figma fontSize for regular body text |
| --text-body-2 | Body Copy/12pt Regular | size | 12 | - | Figma fontSize for small body text |
| --text-title | Header/22pt Semibold | size | 22 | - | Figma fontSize for titles |
<!-- typography-mappings:end -->

## Q&A

Q: Update text roles to match Figma? → A: Yes (chosen in chat)
Q: Line height unit for "100"? → A: Percentage (100% = 1.0 unitless) (chosen in chat)

## Font check

SF Pro is a system font on Apple devices. font_check: confirmed

## Out of scope

- No font file changes (SF Pro is a system font)
- No component changes
