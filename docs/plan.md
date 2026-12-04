# Refactor Roguelike — Plan

2-week budget. Kill criteria gate v1.1/v2.

## Week 1 — Skeleton + 5 rooms

- [ ] Day 1: Scaffold Vite + React + TS project. Set up lint/test (vitest). Add shiki for highlighting, diff lib.
- [ ] Day 1: Define room JSON schema + TypeScript types. Create `content/rooms/js/` directory.
- [ ] Day 2: Build core loop: room view → pick option → score → next room → game over → high score.
- [ ] Day 2: Scoring function (pure, unit-tested): base + diff bonus + time bonus.
- [ ] Day 3: Diff renderer component (unified diff, syntax highlighted).
- [ ] Day 3: Educational feedback panel (correct option + explanation).
- [ ] Day 4-5: Author 5 rooms (long method, duplicate, deep nest, magic numbers, god class). Run tests offline, fill `tests_pass`.
- [ ] Day 5: Playtest internally (you + 1 friend). Check if loop is fun. Adjust scoring if needed.

## Week 2 — Polish + 5 more rooms + playtest

- [ ] Day 6-7: Author 5 more rooms (feature envy, primitive obsession, shotgun surgery, speculative generality, dead code).
- [ ] Day 7: High score (localStorage) + title screen + game over screen.
- [ ] Day 8: Animations: room transition, score pop, life loss, correct/wrong flash. Respect `prefers-reduced-motion`.
- [ ] Day 8: Sound: Web Audio SFX (correct chime, wrong buzz, game over). Default off, mute toggle persisted.
- [ ] Day 9: Responsive layout (desktop-first; works at 768+). Mobile: playable but not optimized.
- [ ] Day 9: Accessibility: keyboard-only play (1/2/3 keys for options, Enter to continue), focus management, ARIA labels.
- [ ] Day 10: Playtest with 5 people. Record: replay count, run length, qualitative feedback.
- [ ] Day 10: Apply kill criteria. If pass → plan v1.1 (language switch + more rooms). If fail → pivot or kill.

## Deliverables

- Playable static site (deployable to GitHub Pages / Vercel).
- `content/rooms/js/*.json` (10 rooms).
- `docs/design.md`, `docs/plan.md`, this plan.
- Sprite sheets (generate via Google Flow using prompts in design.md §8, then slice with a Go script following sidequest's `slice.go` conventions).

## Out of scope (v1)

- Backend, accounts, leaderboard.
- Live code execution.
- Multiplayer.
- Python/Go rooms (v1.1).
- Mobile optimization.
