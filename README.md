# MU10 Web MIDI Controller

A browser-based control surface for the **Yamaha MU10** XG tone generator. The MU10
has no display or front-panel editing, so everything — voice selection, mixer
levels, effects, and a virtual keyboard — is driven entirely over MIDI from this
page using the [Web MIDI API](https://developer.mozilla.org/en-US/docs/Web/API/Web_MIDI_API).

No build step, no dependencies: `index.html` + `style.css` + `app.js`.

## Requirements

- A Chromium-based browser (Chrome, Edge, Opera, Brave). Firefox and Safari do not
  support the Web MIDI API.
- Served over `http://` or `https://` (or `http://localhost`) — Web MIDI is blocked
  on `file://` pages. From this folder:
  ```bash
  python3 -m http.server 8000
  # then open http://localhost:8000
  ```
- The MU10 connected via MIDI. The MU10's rear panel has both a 5-pin MIDI IN/OUT
  pair and a "host computer" serial port; on a modern machine you'll typically go
  through a class-compliant USB-MIDI interface into the MU10's MIDI IN.

When you click **Connect MIDI**, the browser will prompt for MIDI (including
SysEx) permission — allow it, since XG System On and the effect/drum controls
require SysEx.

## Features

- **Module**: XG System On, GM System On, panic (all notes/sound off on every
  channel), master volume, global reverb/chorus type (XG effect SysEx).
  Selecting a Reverb or Chorus type reveals its **real parameters** — Reverb
  Time, HPF/LPF Cutoff, Room Width/Height/Depth, LFO Frequency/Depth, EQ Gain
  (in dB), Feedback Level, Input Mode (mono/stereo), Flanger's LFO Phase
  Difference (in degrees), etc. — converted from raw bytes to real units via
  the manual's Effect Data Assign lookup tables, instead of unlabeled
  "Parameter 1..16" sliders.
- **Variation effect**: the third XG effect block, with the full named type list
  (reverbs, delays, chorus/celeste/flanger variants, rotary speaker, distortion,
  amp sim, EQ, auto-wah, pitch change, etc. — default is Delay L, C, R). Route it
  as an **Insertion** effect on one specific part, or as a **System** send like
  reverb/chorus, with its own return level, pan, and send-to-reverb/send-to-chorus.
  Selecting most types reveals the same kind of **real parameters** as Reverb/
  Chorus — Reverb Time, Room Size, LFO Frequency/Depth, Drive, Amp Type, Pitch/
  Fine (in semitones/cents), 2- and 3-band EQ, etc. The four true delay-type
  Variations (Delay L,C,R / Delay L,R / Echo / Cross Delay) don't have their
  parameters exposed yet — see the accuracy notes below.
- **16-part mixer**: one card per MIDI channel with Bank Select MSB/LSB, program
  (shows GM instrument names at Bank 0/0, drum kit names at Bank 126/127, or a raw
  program number otherwise), volume, pan, reverb/chorus/variation send, per-part
  drum-mode toggle, and mute.
- **Voice Browser**: the full 438-entry XG Normal Voice List (every instrument
  group/program/bank-variation transcribed from the manual, not just GM) and the
  42-entry SFX Voice List, both searchable by name and filterable by instrument
  group, applied to whichever part you pick. Switching to its **Drum Kit** tab
  turns it into a per-pad drum editor: pick one of the 11 real XG kits (Standard,
  Standard2, Room, Rock, Electro, Analog, Jazz, Brush, Classic, SFX 1, SFX 2) and
  every pad shows its actual name (not "Note 42") with pitch/level/pan/send
  controls and its documented choke (Alternate Assign) group — all edits go to
  Drum Setup 0, which is why enabling drum mode on a part now sends "Drums1"
  mode instead of the older plain "Drum" mode that ignored per-note edits.
- **Per-part sound editor** (the "E" button on each part card): filter cutoff/
  resonance, EG attack/decay/release, vibrato depth (the LFO's always-on,
  pitch-only baseline), note shift, detune, note-range (keyboard split) and
  velocity-range (velocity layering), velocity sensitivity depth/offset,
  mono/poly + key-assign mode, and portamento switch/time — all sent as XG
  parameter-change SysEx (Table 1-4, base `08 nn`).
- **Modulation matrix**: a 6×6 grid, per part — six sources (Mod Wheel, Pitch
  Bend, Channel Pressure, Poly Pressure, and two freely-assignable controllers
  AC1/AC2) each driving the same six targets (Pitch, Filter, Amplitude, and how
  much each of those three responds to the part's LFO). Cells tint blue/red by
  direction and magnitude so active routings are visible at a glance; double-click
  a cell to reset it, or use Clear Row / Clear All. AC1/AC2 also get a controller-
  number field (with common CC's suggested) so you can decide what drives them —
  breath controller, foot pedal, an aftertouch-like general-purpose slider, etc.
  **LFO Rate/Delay** live here too (shared by every source/target in the grid,
  unlike Vibrato Depth which is pitch-only). Each row also has a **Live Test**
  fader that sends that row's real controller message (CC1 for Mod Wheel, actual
  Pitch Bend, Channel Aftertouch, or the assigned CC for AC1/AC2) so you can hear
  a routing without external MIDI hardware — Poly Pressure has none, since it's
  inherently per-note. Jump here directly from a part's sound editor via its
  "Mod Matrix →" link.
- **Virtual keyboard**: two-octave on-screen keyboard playable with mouse/touch or
  the computer keyboard, targeting whichever part you select, with a velocity
  slider and a sustain toggle (sends the standard hold-pedal CC).
- **Snapshots**: save the entire current state (all 16 parts including their
  sound-editor parameters, the variation effect, reverb/chorus type, master
  volume) under a name, reload it later — reloading re-transmits everything to
  the MU10, not just the UI — plus export/import as `.json` files for backup or
  sharing.
- **MIDI log**: every outgoing message (and incoming messages from an optional
  input port) shown as hex. If you pick a MIDI input, it's echoed through to the
  MU10 on the currently selected keyboard part's channel — handy for playing the
  module live from a MIDI keyboard plugged into your computer.

## XG bank map

The MU10 (like the rest of the XG line) organizes its voices like this:

| Bank MSB | Meaning |
|---|---|
| 0 | Melody voices — LSB 0 is the GM-compatible "Capital tone" set, LSB 1–127 are XG variation/sub-capital banks |
| 64 | SFX voices |
| 126 | Drum kits: SFX 1 (PC1), SFX 2 (PC2) |
| 127 | Drum kits: Standard (PC1), Standard2 (PC2), Room (PC9), Rock (PC17), Electro (PC25), Analog (PC26), Jazz (PC33), Brush (PC41), Classic (PC49) |

The mixer's simple program picker shows the full 128-voice GM list at Bank 0/0
and the drum kit list at Bank 126/127; the **Voice Browser** panel covers
everything else in the XG Normal/SFX Voice Lists by name and search. Anything
still not covered (TG300B mode's separate voice/drum lists) is reachable by
typing Bank MSB/LSB directly into a part's card.

## Notes on accuracy

The SysEx messages here (XG System On, master volume, reverb/chorus/variation
type, part drum-mode, the per-part sound editor, the modulation matrix, and the
variation effect routing) were checked against the Yamaha MU10 owner's manual's
MIDI Data Format chapter (MIDI Data Tables 1-1 through 1-6 and 2-1/2-2) and its
Variation Effect Type List. Two things worth knowing:

- **Detune** (per-part sound editor) is sent as two SysEx bytes, each carrying
  only the low nibble of half of an 8-bit value (`hi = value>>4`, `lo = value
  & 0xF`) — inferred from the manual's documented default of `08 00` for the
  neutral value `0x80`, since the table's own prose description of the bit
  layout didn't extract cleanly from the PDF.
- **Pitch Bend's LFO-depth columns** are treated as bipolar (±, default center
  0x40) rather than the plain 0-127 depth the other five modulation sources
  use, because the manual's default value for those three bytes is 0x40 (not
  0x00 like every other source) — the prose description of the units also
  didn't extract cleanly, but the default byte itself is unambiguous.

Variation's PARAMETER 1-10 (Table 1-3) are each 2 bytes (MSB/LSB) rather than
Reverb/Chorus's 1 byte, since they need to reach a 14-bit range for the true
delay-time types. Every family currently wired up only uses the plain 0-127
range though, so this app always sends MSB `0` and the value as the LSB — the
four delay-type Variations (Delay L,C,R / Delay L,R / Echo / Cross Delay),
which actually need the full 14-bit range, are deferred until that packing is
confirmed against the manual.

### Voice/drum data (`voices.js`)

The 438 XG Normal Voices and 42 SFX Voices were extracted programmatically from
the manual's XG Normal Voice List (pages 42–43) using the PDF's per-word
coordinate data (not just its text layout, which jumbles this table's 4-across
column layout) and checked for internal consistency (every one of the 128
Program Change slots has its base Bank-0 entry, no gaps). The manual's own
headline count is 480 "Normal Voices in XG mode"; this list has 438 confirmed,
named entries — the gap is most likely a counting-convention difference rather
than missing rows, since the extraction passed its consistency checks, but
that's worth knowing if you go looking for a specific voice and can't find it.

The XG Drum Voice List (pages 46–47) uses **rotated, vertical column headers**
that defeated the same coordinate-based extraction, so its 11-kit × 79-note
table was hand-transcribed from a clean page-scoped text dump instead. Two
things worth knowing:
- Blank cells inherit the Standard Kit's sound at that note, per the manual's
  own documented rule — this app renders that inheritance rather than treating
  a blank as silent.
- For notes 68–91, the source table's SFX 1/SFX 2 columns couldn't be
  distinguished from surrounding columns by name alone as reliably as the rest
  of the table (fewer named entries in that range to anchor against); those
  specific assignments were inferred from left-to-right column position and
  should be spot-checked against the manual if a pad in that range doesn't
  match what you hear.

### Effect parameter data (`effects-data.js`)

The 8 Effect Data Assign lookup tables (page 54 — LFO frequency, delay/reverb
times, EQ frequency, room dimensions) were extracted the same coordinate-based
way as the voice list and verified against their documented ranges (e.g. Reverb
Time's table has exactly 70 entries, 0–69, matching the manual's own stated
range for that parameter) — every table's data byte range is contiguous with
no gaps. Reverb (Hall/Room/Stage/Plate; White Room/Tunnel/Basement), Chorus
(Chorus/Celeste; Flanger; Symphonic), and Variation (13 of its own families —
Early Ref, Gate/Reverse Gate, Karaoke, Rotary Speaker, Tremolo, Auto Pan,
Phaser, Distortion/Overdrive, Amp Simulator, Pitch Change, 3-Band EQ, 2-Band
EQ, Auto Wah — plus its shared Hall/Room/Stage/Plate reverb family and
Chorus/Flanger/Symphonic families) all have their parameter families wired up
now. Some Chorus/Flanger/Variation parameters restrict a shared lookup table
to a documented sub-range rather than its full extent (e.g. HPF/LPF Cutoff and
Flanger's Delay Offset), and EQ Gain / Flanger's & Tremolo's & Phaser 2's LFO
Phase Difference reuse the app's bipolar (centered-at-64) convention scaled
into dB/degrees rather than a plain offset. A few Variation-only parameters
(High Damp, EQ Mid Width, Auto Wah's Resonance) use a `scale` on a plain raw
byte instead (e.g. byte 65 of a 10-120 range displays as "6.5"), rather than
either the bipolar or lookup-table treatment. Parameters the manual marks
"controllable by AC1" show an (AC1) badge only — effects are global/system-
wide while the Modulation Matrix's AC1/AC2 are per-part, and it isn't
confirmed yet whether they're the same controller, so nothing is wired to
that badge.
