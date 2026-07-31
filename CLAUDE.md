# CLAUDE.md

Project context for future Claude Code sessions working on this repo. See
`README.md` for the user-facing feature list and data-accuracy notes — this
file is background, status, and TODOs for picking the work back up.

## What this is

A browser-based Web MIDI control surface for a **Yamaha MU10** XG tone
generator — a rack-mount sound module with no display or front-panel editing.
Everything (voice selection, mixer, effects, keyboard) is driven purely over
MIDI SysEx from `index.html` + `style.css` + `app.js` (+ two data files,
`voices.js` and `effects-data.js`). No build step, no dependencies, no
framework.

The MU10 is **receive-only over MIDI** — confirmed from its own MIDI
Implementation Chart (manual page 58): every "Transmitted" column, including
System Exclusive, is `x` (No). It cannot be queried for its current settings.
That's the whole reason this app exists as a stateful editor: `state` in
`app.js` plus the Snapshots feature (localStorage) are the *only* record of
what's been sent — there's no way to read anything back from the hardware.

This repo was split out from a monorepo (`houtson/AudioEffectTimeStretch`,
an unrelated Teensy audio DSP project) partway through development — see the
single "Initial commit" for the state at time of migration, then the commit
log for everything since.

## How this got built

Development has been plan-then-implement, driven by two passes through the
**MU10 owner's manual's MIDI Data Format chapter** (initially an 18-page
excerpt, later the full 64-page manual). The full manual is now in this repo
as `Yamaha MU10E.pdf` (64 pages) — treat it as the primary source of truth
for anything SysEx-related; re-verify against it before trusting your own
recollection or inference for new features.

**PDF extraction methodology** (useful if you need to pull more tables out of
the manual): `pdftotext -layout` breaks on this manual's multi-column tables
and rotated headers. What worked:
- `pdftotext -bbox` for per-word x/y coordinates, then isolate a table by
  x-span and pair up words row-by-row — necessary because column heights are
  ragged (sub-columns run out of data at different rows) so naive fixed
  pair-counts or fixed-x-boundaries silently corrupt the parse.
- `-f`/`-l` to scope extraction to specific pages and avoid cross-page
  contamination.
- **Physical PDF page = printed page number + 1** in this specific manual —
  easy to mis-index effect/voice tables against the wrong page if you forget
  this offset.
- The Effect Parameter List tables (pages 50-51) are two-column-per-page
  layouts (two effect types side by side) — `pdftotext -layout` actually
  works fine for these specific pages since they're prose-table hybrids, not
  the rigid multi-column voice/drum tables that need the bbox approach.
- The file name has a space in it — quote it: `pdftotext -layout "Yamaha
  MU10E.pdf" out.txt`, `pdftotext -bbox -f 43 -l 44 "Yamaha MU10E.pdf" -`,
  etc.

## Feature status

### Done
- **Module panel**: XG System On, GM System On, panic, master volume,
  Reverb/Chorus type + real parameters (converted via the Effect Data Assign
  lookup tables, not raw "Parameter 1-16" sliders).
- **Variation effect**: full named type list, Insertion/System routing,
  return/pan/sends, and now **every type's real parameters** — including the
  four delay-time types (Delay L,C,R / Delay L,R / Echo / Cross Delay) which
  needed a true 14-bit MSB/LSB value (up to 715.0ms), unlike every other
  family which fits in 7 bits.
- **16-part mixer**: bank/program (real voice names via the Voice Browser
  data, not just GM), volume, pan, sends, drum-mode toggle, mute.
- **Voice Browser**: full 438-entry XG Normal Voice List + 42-entry SFX list,
  searchable/filterable; Drum Kit tab with all 11 real kits and per-pad
  pitch/level/pan/send editing (writes to Drum Setup 0).
- **Per-part sound editor**: filter, EG, vibrato depth, note shift, detune,
  note/velocity range and sensitivity, mono/poly, portamento.
- **Modulation matrix**: 6 sources × 6 targets per part, LFO Rate/Delay
  (shared, moved out of the per-part editor), Live Test faders that send
  real controller messages, AC1/AC2 controller-number assignment.
- **Snapshots**: full state capture/restore/export/import, verified
  end-to-end (see "Testing methodology" below) to cover every setting the
  app has — reverb/chorus/variation type+params+routing, all 16 parts'
  mixer/sound/mod-matrix/drum-note settings, master volume. Loading now
  sends XG System On first (with the manual's documented ~50ms settle time)
  so a snapshot lands correctly even from a cold/GM-mode boot.

### Not started (from the two manual-review planning passes)
These were identified as candidate features but never planned/built — pull
the corresponding plan back up with the user before starting any of them,
per this project's established "plan first, then implement on confirmation"
workflow:
- **Custom voice / LFO-waveform editor** — explicitly deferred by the user
  as feeling like "a completely separate page" from the rest of this app.
  Would cover user-editable voice elements (the manual's Table 3-1/3-2 QS300
  Native Bulk Dump territory is a *receive* path for loading custom voices,
  which is a different mechanism from parameter-change editing — worth
  re-reading that section of the manual before designing this).
- **Element Reserve** (per-voice-element polyphony reservation).
- **TG300B mode support** — this app is XG-only; TG300B is the MU10's other
  native mode with its own separate parameter tables (Tables referenced as
  "TG300 System Data" / "TG300 Multi Effect Data" / "TG300 Multi Part Data"
  in the manual) and voice/drum lists.
- **A/D Input panel** — the MU10's analog input channel has its own parameter
  block (A/D Part Data, Table 1-5) not yet exposed.
- **RPN Pitch Bend Sensitivity** — standard RPN 0,0, not yet wired up (the
  app currently assumes/doesn't set bend range).

### Known minor gaps / things to double check if you touch nearby code
- Enum-encoded effect parameters previously showed their value twice (once
  in the `<select>`, once in a redundant label span) — fixed, but if you add
  a new parameter encoding type, check `buildEffectParamField` in `app.js`
  still does the right thing for it.
- The manual's "AC1" badge on effect parameters (Reverb/Chorus/Variation)
  isn't wired to anything live — it's not confirmed whether the effect
  block's AC1 is the same controller as the per-part Modulation Matrix's
  AC1. Don't assume they're the same without checking the manual text more
  carefully than has been done so far.
- `voices.js`'s XG Normal Voice List has 438 confirmed named entries against
  the manual's own headline count of 480 — passed internal consistency
  checks (every Program Change slot has its Bank-0 entry), so the gap is
  believed to be a counting-convention difference, not missing data, but
  this was never fully resolved against the manual text.
- Drum Voice List notes 68-91's SFX1/SFX2 column assignments were inferred
  from column position rather than confirmed by name — spot-check against
  the manual if a pad in that range sounds wrong.

## Key architecture notes

- **`xgSysEx(addr, data)`** in `app.js` is the single choke point for all XG
  parameter-change SysEx: `F0 43 1n 4C <addr-hi> <addr-mid> <addr-lo>
  <data...> F7`.
- **Sparse/touch-only state** for effect and drum-note parameters
  (`state.reverbParams`, `chorusParams`, `variationParams`,
  `part.drumNotes`): the manual documents no fixed default byte for most of
  these (default "depends on type," baked into the module's own preset), so
  only params the user actually touches get an entry in state and get sent
  on snapshot resend. Don't try to give these a universal default value —
  there isn't one to be faithful to.
- **Generic effect-parameter rendering** (`effects-data.js` +
  `buildEffectParamField`/`renderEffectParams` in `app.js`): each parameter
  family is a plain array of `{ num, label, encoding, ... }` objects, with
  `encoding` one of `lookup` (indexes an `EFFECT_LOOKUP_TABLES` array),
  `raw` (plain byte, optional `scale` multiplier and `unit` string),
  `bipolar` (centered-at-64 display), or `enum` (`<select>` from `options`).
  This one mechanism now drives Reverb, Chorus, and all 30 Variation types —
  extend the family tables in `effects-data.js` rather than writing new
  per-type UI code.
- **Variation's 2-byte parameters**: unlike Reverb/Chorus (1 byte per
  parameter), Variation's PARAMETER 1-10 are true 14-bit MSB/LSB pairs
  (`sendVariationParam` in `app.js` does `(value >> 7) & 0x7f` /
  `value & 0x7f`). Only the four delay-time families actually need values
  above 127; everything else naturally sends MSB `0`.

## Testing methodology

No automated test suite — verification has been manual + Playwright-scripted
throughout:
```
cd /workspace/mu10-editor && python3 -m http.server 8160 &
NODE_PATH=/opt/node22/lib/node_modules node your_test_script.js
```
using `chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })`.
Common pattern: fake `output = { send: (bytes) => captured.push(...) }` in
page context (top-level `let output` in `app.js` is reachable directly via
`page.evaluate`, not via `window.output`) to capture and decode outgoing
SysEx without real MIDI hardware, since this environment has none attached.
Always `node --check app.js` / `effects-data.js` after edits before
browser-testing. Before calling any feature done: syntax check, a
Playwright pass exercising the actual UI interaction (not just calling
internal functions), and where relevant a snapshot round-trip.
