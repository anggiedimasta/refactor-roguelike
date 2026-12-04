# Refactor Roguelike — Design

**Status:** draft 0.1 · **Owner:** (you) · **Type:** solo browser game, static site, no backend v1.

## 1. Core loop

1. Start run → room 1.
2. Room = a real code snippet with a smell + a prompt ("make this readable / remove duplication / fix the smell").
3. Player picks 1 of 3 refactors (A/B/C). One is correct, two are plausible-but-wrong.
4. Score = tests pass (binary, +100) + diff size bonus (smaller diff = more, +0..50) + time bonus (fast = +0..25). Wrong = 0 + lose 1 life.
5. 3 lives per run. 0 lives → run ends, show high score + "here's the correct refactor + why".
6. Procedural room sequence (seeded shuffle of the room pool). No save. High score in localStorage.

## 2. Content model (room)

```json
{
  "id": "extract-method-01",
  "lang": "js",
  "smell": "long-method",
  "title": "Extract the discount calculation",
  "code": "function checkout(cart){ ... }",
  "options": [
    { "id": "a", "label": "Extract calculateDiscount(cart)", "diff": "...", "tests_pass": true },
    {
      "id": "b",
      "label": "Inline everything into one expression",
      "diff": "...",
      "tests_pass": false
    },
    { "id": "c", "label": "Move logic to a util file", "diff": "...", "tests_pass": false }
  ],
  "correct": "a",
  "explanation": "Why A is right and B/C are wrong (2-4 sentences).",
  "difficulty": 1
}
```

- `tests_pass` is pre-computed by the author (run the refactor against the real test suite offline).
- `diff` is a unified diff string rendered client-side.
- `explanation` is mandatory (educational feedback on wrong answers).

## 3. Scoring (code, never LLM)

- Correct + tests pass: base 100.
- Diff size bonus: `max(0, 50 - (diff_lines / 2))` capped 50.
- Time bonus: `max(0, 25 - (seconds / 2))` capped 25.
- Wrong: 0 points, −1 life.
- Timeout (30s/room): treated as wrong (0, −1 life).

## 4. Tech stack (v1)

- Runtime/package manager: Bun 1.2+ (install, scripts, test runner). No npm/yarn/pnpm.
- Build: Rolldown-based Vite (experimental) or standard Vite 6 esbuild. Target: modern browsers (ES2024, no polyfills).
- Lint/format: Biome 2.x (single tool, replaces ESLint + Prettier). Config in `biome.json`. No ESLint, no Prettier.
- Diff rendering: `diff` (jsdiff) 8.x. Syntax highlighting: Shiki 3 (WASM, lazy-loaded grammars, zero runtime CSS).
- State: Pinia 3 (if needed beyond localStorage). v1 keeps state in composables + localStorage; no Pinia unless complexity demands.
- Styling: Tailwind CSS 4 (CSS-first config, no tailwind.config.js). Or UnoCSS if bundle size matters.
- Audio: Web Audio API (no library). Animations: Vue `<Transition>` + CSS `@starting-style` + View Transitions API where supported.
- Deployment: static export to GitHub Pages / Cloudflare Pages. No SSR.

## 5. Scope (phased)

- **v1 (2 weeks):** 10 rooms in JS/TS, core loop, scoring, educational feedback, high score, basic animations, sound (Web Audio, default off).
- **v1.1 (after playtest passes kill criteria):** language switch (Python, Go rooms), 20 more rooms, leaderboard (needs backend).
- **v2 (only if v1 kills pass):** live test sandbox (Web Worker), multiplayer, daily challenge.

## 6. Kill criteria (written before building)

- 5 playtesters (friends/colleagues) each play at least once.
- ≥ 3 of 5 replay at least once unprompted.
- Median run length ≥ 2 minutes.
- If any criterion fails → kill or pivot to "educational refactor trainer" (no game wrapper). Do not expand to 3 languages.

## 7. Content plan

- 10 rooms for v1, covering smells: long method, duplicate code, deep nesting, magic numbers, god class, feature envy, primitive obsession, shotgun surgery, speculative generality, dead code.
- Each room: ~2-3 hours to author (write code, 3 options, run tests, write explanation).
- Budget: 20-30 hours of content work within the 2 weeks.

## 8. Sprite requirements (for Google Flow generation)

Generate these as sprite sheets (magenta #FF00FF background, flood-fill slice, 1× native, no semi-transparent pixels — follow sidequest's `frontend/art/slice.go` conventions). List sheets and sprite names; I'll generate later.

### Sheet 1 — Rogue & UI (16×16 base, 4×4 grid = 16 cells)

- `rogue-idle`, `rogue-walk-1`, `rogue-walk-2`, `rogue-attack`
- `heart-full`, `heart-empty`, `heart-half`
- `sword`, `shield`, `potion`
- `door`, `chest`, `key`
- `skull`, `trophy`, `coin`

### Sheet 2 — Code monsters (32×32 base, 3×3 grid = 9 cells)

- `smell-long-method` (a long snake)
- `smell-duplicate` (two identical slimes)
- `smell-deep-nest` (nested boxes)
- `smell-magic-number` (a glowing rune)
- `smell-god-class` (a giant multi-eyed blob)
- `smell-feature-envy` (a jealous imp)
- `smell-dead-code` (a zombie)
- `smell-shotgun` (a scattered skeleton)
- `boss-legacy` (the final boss)

### Sheet 3 — Backgrounds (single images, not sprites)

- `dungeon-bg-1` (stone corridor, torches)
- `dungeon-bg-2` (library of code scrolls)
- `dungeon-bg-3` (server room)
- `title-bg` (title screen)

### Prompts (Google Flow)

- Sheet 1: "pixel art sprite sheet, 4x4 grid of 16x16 icons, retro roguelike theme, magenta #FF00FF background, clean hard edges, no anti-aliasing, game UI icons: rogue character, hearts, sword, shield, potion, door, chest, key, skull, trophy, coin"
- Sheet 2: "pixel art sprite sheet, 3x3 grid of 32x32 monsters, retro roguelike, magenta #FF00FF background, no anti-aliasing, each monster represents a code smell: long snake, duplicate slime, nested boxes, glowing rune, giant blob, jealous imp, zombie, scattered skeleton, final boss"
- Sheet 3: "pixel art backgrounds, 320x180, retro dungeon, stone corridor with torches, library of scrolls, server room, title screen with game logo area, magenta #FF00FF where transparent"

## 9. Non-goals (v1)

- No backend, no accounts, no leaderboard.
- No live code execution in browser.
- No multiplayer.
- No LLM at runtime.
- No mobile-first (desktop-first; responsive but not optimized).
