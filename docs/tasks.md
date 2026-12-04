# Refactor Roguelike — Task List

## Phase 0 — Setup

- [x] T0.1 Scaffold Vite + Vue + TS project in `refactor-roguelike/`
- [x] T0.2 Configure vitest + testing-library
- [x] T0.3 Add shiki (syntax highlight) + diff library
- [x] T0.4 Define room JSON schema + TS types (`src/types/room.ts`)
- [x] T0.5 Create `content/rooms/js/` directory + empty index

## Phase 1 — Core loop

- [x] T1.1 Pure scoring function + unit tests
- [x] T1.2 Room view component (code + 3 options)
- [x] T1.3 Option selection → score → next room
- [x] T1.4 Lives (3) + game over trigger
- [x] T1.5 Seeded shuffle of room pool
- [x] T1.6 High score in localStorage

## Phase 2 — Content rendering

- [x] T2.1 Diff renderer component
- [x] T2.2 Educational feedback panel
- [x] T2.3 Syntax-highlighted code block
- [x] T2.4 Timer (30s/room) + timeout handling

## Phase 3 — Content authoring (10 rooms)

- [x] T3.1 long-method room
- [x] T3.2 duplicate-code room
- [x] T3.3 deep-nesting room
- [x] T3.4 magic-numbers room
- [x] T3.5 god-class room
- [x] T3.6 feature-envy room
- [x] T3.7 primitive-obsession room
- [x] T3.8 shotgun-surgery room
- [x] T3.9 speculative-generality room
- [x] T3.10 dead-code room

## Phase 4 — Polish

- [x] T4.1 Title screen
- [x] T4.2 Game over screen (high score + correct refactor)
- [x] T4.3 Animations (respect prefers-reduced-motion)
- [x] T4.4 Web Audio SFX (default off, mute toggle)
- [x] T4.5 Responsive layout (768+)
- [x] T4.6 Keyboard-only play (1/2/3, Enter, focus management, ARIA)

## Phase 5 — Playtest & gate

- [ ] T5.1 Playtest with 5 people, record metrics
- [ ] T5.2 Apply kill criteria → go/no-go for v1.1
- [x] T5.3 Generate sprites via Google Flow (prompts in design.md §8) + slice

## v1.1 (gated)

- [ ] Language switch (Python, Go rooms)
- [ ] 20 more rooms
- [ ] Leaderboard (needs backend)
