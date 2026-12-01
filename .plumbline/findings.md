# Plumbline findings

Design findings for tomymaritano.com, kept by Plumbline reviews (`red-flags`, `design-review`, `code-evolution`). One entry per problem, keyed by concept. See https://github.com/tomymaritano/plumbline.

## keyboard-legend-duplicated
- flag: 5 Information Leakage
- where: desk legend text in `hud.ts` vs section keys in `keyboard.ts`
- status: fixed
- first seen: 2026-11-26
- fixed: 2026-11-26
- note: the legend restated which key opens which room; `Keyboard.shortcuts` now owns it and the HUD prints it

## command-route-names
- flag: 18 Vocabulary Not Owned
- where: `resolve` in `three/commands.ts`
- status: fixed
- first seen: 2026-11-26
- fixed: 2026-11-26
- note: commands kept their own name→route table; they now go through `fromPath` in `routes.ts`

## section-list-repeated
- flag: 7 Repetition
- where: nav in `TextLayer.tsx`, `WritingHeader.tsx`, `sitemap.ts`
- status: fixed
- first seen: 2026-11-26
- fixed: 2026-11-26
- note: three hand-written lists of sections; `sections` in `routes.ts` is the one list

## theme-application-spread
- flag: 7 Repetition
- where: theme switch in `three/experience.ts`; `Stage.hemi` exposed to callers
- status: fixed
- first seen: 2026-11-26
- fixed: 2026-11-26
- note: one `applyTheme`; the stage hides its light behind `setAmbient`

## parsed-display-strings
- flag: 14 Non-obvious Code
- where: `profile.role.split(' ').pop()` and `profile.location.split(' ·')` in `three/hud.ts`
- status: fixed
- first seen: 2026-11-26
- fixed: 2026-11-26
- note: content now says what the desk prints (`roleLines`, `country`) instead of the HUD parsing prose

## sound-errors-swallowed
- flag: 17 Catch-and-Ignore
- where: `play` in `three/sound.ts`
- status: accepted
- first seen: 2026-11-26
- reason: sound is decoration; a blocked AudioContext must never break input, and there is nothing a caller could do with the error

## experience-owns-input-and-camera
- flag: 1 Shallow Module (checked, not triggered as shallow; noted for size)
- where: `mountExperience` in `three/experience.ts`
- status: accepted
- first seen: 2026-11-26
- reason: camera transitions, input and routing share the `busy`/`pending` state; splitting them would create conjoined modules. The interface stays three calls (`go`, `setInteractive`, `dispose`)

## dive-hold-conjoined
- flag: 3 Conjoined Methods
- where: camera tween `hold` in `three/experience.ts`, `press` in `three/keyboard.ts`
- status: fixed
- first seen: 2026-12-01
- fixed: 2026-12-01
- note: the tween re-called `press` (a one-shot impulse) every frame to keep a key down, so both sides had to know each other's internals; `Keyboard.hold(key)` now owns "this key stays down". Also reported by Cursor Bugbot on PR #1

## key-print-name-collision
- flag: 14 Non-obvious Code
- where: `legend()` in `three/kit.ts` vs the desk legend (`Shortcut`) in `keyboard.ts` and `hud.ts`
- status: fixed
- first seen: 2026-12-01
- fixed: 2026-12-01
- note: one word for two things; the keycap texture is now `keyPrint()`

## brand-ink-repeated
- flag: 7 Repetition
- where: `isDarkBrand(p) ? '#FFFFFF' : p.brand.fg` in `keyboard.ts`, `rooms/project.ts`, `rooms/sections.ts`
- status: fixed
- first seen: 2026-12-01
- fixed: 2026-12-01
- note: `brandInk(p)` in `content/projects.ts`

## room-placement-helper-repeated
- flag: 7 Repetition
- where: `at()` in `rooms/project.ts`, `place()` in `rooms/sections.ts`
- status: fixed
- first seen: 2026-12-01
- fixed: 2026-12-01
- note: one `place()` in `rooms/shared.ts`

## keyboard-color-closure
- flag: 14 Non-obvious Code
- where: `KeyState.baseColor` in `three/keyboard.ts`
- status: fixed
- first seen: 2026-12-01
- fixed: 2026-12-01
- note: a placeholder closure patched after construction; replaced by calling `appearance(key)` where the color is needed

## room-context-comment-leak
- flag: 10 Implementation Documentation Contaminates Interface
- where: `RoomContext.onClick` in `three/rooms/shared.ts`
- status: fixed
- first seen: 2026-12-01
- fixed: 2026-12-01
- note: the interface comment described the hover-lift mechanism of another module

## new-section-touches-many-files
- flag: complexity: change amplification
- where: `routes.ts` (Route, paths, `sections`), `rooms/index.ts`, `keyboard.ts` (SECTIONS), `TextLayer.tsx`, a page file in `app/(keyboard)/`
- status: accepted
- first seen: 2026-12-01
- reason: adding a section (rare) needs a route, a room, a key and a page; Next.js file routing forces the page file, and each of the others owns a different decision (URL, 3D room, which key, text version). Adding a project (common) touches one file
