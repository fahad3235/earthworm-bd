# Test results — Earthworm BD (factory run #641)

Run locally on 2026-12-15 (Asia/Dhaka) in
`~/workspace/muse-project-factory/builds/earthworm-bd/`.

## Unit tests — `node tests/run-tests.js`

**65/65 passed**, exit 0. Coverage:

- Species data integrity: 5 species, unique ids, all EN/বাংলা fields,
  search (Eisenia = 1, লাল = 1, empty = 5, nonsense = 0).
- Facts/feed/quiz data: 6 sourced fact cards, feed lists 6 yes / 7 no,
  8 quiz questions with valid answers and bilingual explanations.
- Bengali digit conversion (`42/100` → `৪২/১০০`, decimals).
- Bin calculator math: 1 lb/week → 1 sq ft / 0.09 sq m / 1 lb worms /
  ~1,000 count / 0.91–1.36 kg capacity; 2 kg/week → 4.41 sq ft /
  0.41 sq m / ~4,409 worms; suggested bin area ≥ required surface;
  cm conversions; depth 8–20 in; kitchen harvest 3–5 months vs dung
  bed 45–60 days; castings estimate 40–60%.
- Calculator validation: 0, negative, NaN, >1,000 kg/week and bad
  feedstock all rejected.
- Health check: ideal (20°C, 2–3 drops, pH 7) scores 100; pH optional;
  cold/hot/danger temperature verdicts incl. the 7°C *Eudrilus* advice;
  dry/streaming moisture; pH bad/warn/good boundaries; invalid inputs
  rejected; all advice strings bilingual.
- Harvest log: real/fake dates, future rejection, harvested > 0,
  sold ≤ harvested, price ≥ 0, totals (80 kg harvested, 70 kg sold,
  Tk 780 income on the fixture).
- Quiz scoring: perfect 8, all-wrong 0, unanswered 0.

## Smoke tests — `node tests/smoke.mjs`

**42/42 passed**, exit 0. Headless Chromium (Playwright headless shell)
over `file://`, 21 checks at each of 1280px and 390px:

- Title, 6 tabs, 6 fact cards, কেঁচো present, no horizontal overflow
  (also re-checked after switching to বাংলা).
- Species: 5 cards; search "Eisenia" narrows to 1.
- Calculator: 0 kg rejected with a message; 2 kg → 4.41 sq ft and
  ~4,409 starter worms shown.
- Health: ideal inputs score 100/100; 40°C shows an "Act now" verdict.
- Harvest log: empty entry rejected; adding 50 kg harvested / 40 kg
  sold at Tk 12/kg shows Tk 480 income.
- Quiz: 32 radio options; one correct answer scores 1/8.
- বাংলা toggle switches UI text and renders Bengali digits (৮).
- 0 page errors and 0 network requests at both widths.

## Repairs

None — both suites passed on the first run.
