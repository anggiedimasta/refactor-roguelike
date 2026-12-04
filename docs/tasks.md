# Refactor Roguelike — Task List

## Phase 0 — Setup

- [ ] T0.1 Scaffold Vite + React + TS project in `refactor-roguelike/`
- [ ] T0.2 Configure vitest + testing-library
- [ ] T0.3 Add shiki (syntax highlight) + diff library
- [ ] T0.4 Define room JSON schema + TS types (`src/types/room.ts`)
- [ ] T0.5 Create `content/rooms/js/` directory + empty index

## Phase 1 — Core loop

- [ ] T1.1 Pure scoring function + unit tests
- [ ] T1.2 Room view component (code + 3 options)
- [ ] T1.3 Option selection → score → next room
- [ ] T1.4 Lives (3) + game over trigger
- [ ] T1.5 Seeded shuffle of room pool
- [ ] T1.6 High score in localStorage

## Phase 2 — Content rendering

- [ ] T2.1 Diff renderer component
- [ ] T2.2 Educational feedback panel
- [ ] T2.3 Syntax-highlighted code block
- [ ] T2.4 Timer (30s/room) + timeout handling

## Phase 3 — Content authoring (10 rooms)

- [ ] T3.1 long-method room
- [ ] T3.2 duplicate-code room
- [ ] T3.3 deep-nesting room
- [ ] T3.4 magic-numbers room
- [ ] T3.5 god-class room
- [ ] T3.6 feature-envy room
- [ ] T3.7 primitive-obsession room
- [ ] T3.8 shotgun-surgery room
- [ ] T3.9 speculative-generality room
- [ ] T3.10 dead-code room

## Phase 4 — Polish

- [ ] T4.1 Title screen
- [ ] T4.2 Game over screen (high score + correct refactor)
- [ ] T4.3 Animations (respect prefers-reduced-motion)
- [ ] T4.4 Web Audio SFX (default off, mute toggle)
- [ ] T4.5 Responsive layout (768+)
- [ ] T4.6 Keyboard-only play (1/2/3, Enter, focus management, ARIA)

## Phase 5 — Playtest & gate

- [ ] T5.1 Playtest with 5 people, record metrics
- [ ] T5.2 Apply kill criteria → go/no-go for v1.1
- [ ] T5.3 Generate sprites via Google Flow (prompts in design.md §8) + slice

## v1.1 (gated)

- [ ] Language switch (Python, Go rooms)
- [ ] 20 more rooms
- [ ] Leaderboard (needs backend)
