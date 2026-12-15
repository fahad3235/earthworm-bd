# Earthworm BD — কেঁচো

An offline, bilingual (English / বাংলা) earthworm and vermicompost
companion for Bangladesh. Factory run **#641** (2026-12-15, 12:00 slot).

**Repo:** https://github.com/fahad3235/earthworm-bd
**Live:** https://fahad3235.github.io/earthworm-bd/

## Problem

Vermicompost is a real income for ~10,000 farmers in northern Bangladesh
(reported ~55,000 t/year against ~75,000 t demand), and household bins
turn kitchen scraps into fertiliser — but the sizing rules, species
choice and bed care live in scattered English extension pages. There is
no simple Bangla-first tool that sizes a bin, checks bed health, and
keeps a harvest/income log.

## Features

1. **Guide** — 6 source-labelled fact cards (42 species in Bangladesh,
   >7,000 worldwide, "natural plough" — Banglapedia; 4 vermicomposting
   genera; reported production/prices), feed yes/no lists, NC State
   Extension bin basics, and Bangladesh dung-bed practice with reported
   prices clearly labelled as reported.
2. **Species** — 5 entries (লাল কেঁচো *Eisenia fetida*, আফ্রিকান নাইট
   ক্রলার *Eudrilus eugeniae*, *Perionyx excavatus*, মাঠের কেঁচো
   *Pheretima/Metaphire* spp., *Lumbricus rubellus*) with role/use/notes
   in EN + বাংলা and search.
3. **Bin calculator** — weekly feed (kg) + feedstock (kitchen scraps /
   aged cow dung) → surface (sq ft + sq m), starter worms (kg + approx.
   count), suggested bin L×W, depth, weekly feed capacity range,
   expected harvest window, and a rough castings estimate labelled as
   an estimate. Invalid inputs (0 / negative / >1,000 kg/week) are
   rejected with a message.
4. **Health check** — bed temperature, moisture squeeze test, optional
   pH → per-factor verdicts with EN/বাংলা advice and an overall score.
5. **Harvest log** — date, kg harvested, kg sold, price Tk/kg; totals
   for harvested, sold and income; delete entries; validated (real
   dates, no future dates, sold ≤ harvested); persisted in
   `localStorage` only.
6. **Quiz** — 8 questions from the verified facts, with explanations
   and a persisted best score.
7. **EN/বাংলা toggle** persisted, with Bengali digits in বাংলা mode;
   zero network requests; all data stays in the browser.

## Stack

Vanilla HTML/CSS/JavaScript. No dependencies, no build step, no backend.
Pure logic and data live in `js/core.js` (shared by the page and the
Node tests); `js/app.js` is DOM rendering only.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/earthworm-bd.git
cd earthworm-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Environment

No environment variables, no secrets, no API keys.

## Testing

```bash
node tests/run-tests.js   # 65 unit tests (calculator, health, log, quiz, data)
node tests/smoke.mjs      # 42 headless-Chromium smoke checks (1280px + 390px)
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Deployment

GitHub Pages from `main` / root. Any static host works — there is no
server code.

## Limitations

- Bin sizing follows the NC State Extension household rule (1 sq ft per
  lb of scraps/week); commercial beds may be stocked differently.
- The castings figure is a rough planning estimate (assumes 40–60% of
  feed mass), not a measured yield.
- Prices shown are reported figures (Daily Star via DAE), not today's
  market price — the log uses whatever price you enter.
- The health score is a simple rule-based check, not a substitute for
  looking at the worms themselves.

## Sources

- Banglapedia — 42 earthworm species / 3 families in Bangladesh; >7,000
  species worldwide; "natural plough", tunnelling and castings.
- EJ Food/Agric Sci 2021 (Thakurgaon study) — 4 vermicomposting genera
  in Bangladesh: *Eisenia*, *Perionyx*, *Eudrilus*, *Pheretima*.
- Sylhet Agricultural University study, Thai J Agric Sci 2022 —
  *Eisenia fetida* + *Eudrilus eugeniae* most commonly reared;
  *E. fetida* outperformed (47.66% efficiency).
- FAO 2003 — *Lumbricus rubellus* + *Eisenia fetida* tolerate compost
  warmth; *Eudrilus eugeniae* tolerates higher temperature, cannot
  survive below 7°C.
- NC State Extension — 1 sq ft per lb of scraps/week, 8–20 in deep,
  ≥1 lb red wigglers (~1,000) per sq ft, 1 lb worms eats up to 2 lb
  scraps/week, 15–25°C (limits 0–35°C), moisture ~80% (60–90%,
  squeeze test 2–3 drops), pH above 5 (beds 6.8–7.2), harvest ~4 months.
- Cornell — worms eat ~3× body weight/week; harvest 3–5 months.
- Daily Star via DAE (reported) — dung-bed castings ready ~45–60 days;
  cost ~Tk 4/kg (own dung) / ~Tk 7/kg (bought dung), sells ~Tk 12/kg,
  worms Tk 900–1,200/kg; 5 northern districts ~55,000 t/yr vs
  ~75,000 t demand, ~10,000 farmers.

## Status

Built and tested locally for factory run #641; publication is handled
by the factory run (repo + GitHub Pages). Fresh dung kills worms —
always cool it first.
