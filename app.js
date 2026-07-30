"use strict";

/* ---------- Data ---------- */

const GM_INSTRUMENTS = [
  "Acoustic Grand Piano","Bright Acoustic Piano","Electric Grand Piano","Honky-tonk Piano",
  "Electric Piano 1","Electric Piano 2","Harpsichord","Clavi","Celesta","Glockenspiel",
  "Music Box","Vibraphone","Marimba","Xylophone","Tubular Bells","Dulcimer",
  "Drawbar Organ","Percussive Organ","Rock Organ","Church Organ","Reed Organ","Accordion",
  "Harmonica","Tango Accordion","Acoustic Guitar (nylon)","Acoustic Guitar (steel)",
  "Electric Guitar (jazz)","Electric Guitar (clean)","Electric Guitar (muted)",
  "Overdriven Guitar","Distortion Guitar","Guitar Harmonics","Acoustic Bass",
  "Electric Bass (finger)","Electric Bass (pick)","Fretless Bass","Slap Bass 1",
  "Slap Bass 2","Synth Bass 1","Synth Bass 2","Violin","Viola","Cello","Contrabass",
  "Tremolo Strings","Pizzicato Strings","Orchestral Harp","Timpani","String Ensemble 1",
  "String Ensemble 2","SynthStrings 1","SynthStrings 2","Choir Aahs","Voice Oohs",
  "Synth Voice","Orchestra Hit","Trumpet","Trombone","Tuba","Muted Trumpet","French Horn",
  "Brass Section","SynthBrass 1","SynthBrass 2","Soprano Sax","Alto Sax","Tenor Sax",
  "Baritone Sax","Oboe","English Horn","Bassoon","Clarinet","Piccolo","Flute","Recorder",
  "Pan Flute","Blown Bottle","Shakuhachi","Whistle","Ocarina","Lead 1 (square)",
  "Lead 2 (sawtooth)","Lead 3 (calliope)","Lead 4 (chiff)","Lead 5 (charang)",
  "Lead 6 (voice)","Lead 7 (fifths)","Lead 8 (bass + lead)","Pad 1 (new age)",
  "Pad 2 (warm)","Pad 3 (polysynth)","Pad 4 (choir)","Pad 5 (bowed)","Pad 6 (metallic)",
  "Pad 7 (halo)","Pad 8 (sweep)","FX 1 (rain)","FX 2 (soundtrack)","FX 3 (crystal)",
  "FX 4 (atmosphere)","FX 5 (brightness)","FX 6 (goblins)","FX 7 (echoes)","FX 8 (sci-fi)",
  "Sitar","Banjo","Shamisen","Koto","Kalimba","Bag Pipe","Fiddle","Shanai","Tinkle Bell",
  "Agogo","Steel Drums","Woodblock","Taiko Drum","Melodic Tom","Synth Drum",
  "Reverse Cymbal","Guitar Fret Noise","Breath Noise","Seashore","Bird Tweet",
  "Telephone Ring","Helicopter","Applause","Gunshot"
]; // index 0 = Program Change 1 (Bank MSB 0 / LSB 0, XG "Capital tone" = GM compatible)

// XG effect type table (shared across the XG line). [name, typeMSB, typeLSB]
const REVERB_TYPES = [
  ["Hall 1", 0x01, 0x00], ["Hall 2", 0x01, 0x01],
  ["Room 1", 0x02, 0x00], ["Room 2", 0x02, 0x01], ["Room 3", 0x02, 0x02],
  ["Stage 1", 0x03, 0x00], ["Stage 2", 0x03, 0x01],
  ["Plate", 0x04, 0x00],
  ["White Room", 0x10, 0x00], ["Tunnel", 0x11, 0x00], ["Basement", 0x13, 0x00],
];

const CHORUS_TYPES = [
  ["Chorus 1", 0x41, 0x00], ["Chorus 2", 0x41, 0x01],
  ["Chorus 3", 0x41, 0x02], ["Chorus 4", 0x41, 0x03],
  ["Celeste 1", 0x42, 0x00], ["Celeste 2", 0x42, 0x01],
  ["Celeste 3", 0x42, 0x02], ["Celeste 4", 0x42, 0x03],
  ["Flanger 1", 0x43, 0x00], ["Flanger 2", 0x43, 0x01],
  ["Symphonic", 0x44, 0x00],
];

// Variation effect type list (Table 1-3, address 02 01 40). [name, typeMSB, typeLSB]
const VARIATION_TYPES = [
  ["Thru", 0x40, 0x00],
  ["No Effect", 0x00, 0x00],
  ["Hall 1", 0x01, 0x00], ["Hall 2", 0x01, 0x01],
  ["Room 1", 0x02, 0x00], ["Room 2", 0x02, 0x01], ["Room 3", 0x02, 0x02],
  ["Stage 1", 0x03, 0x00], ["Stage 2", 0x03, 0x01],
  ["Plate", 0x04, 0x00],
  ["Delay L, C, R", 0x05, 0x00],
  ["Delay L, R", 0x06, 0x00],
  ["Echo", 0x07, 0x00],
  ["Cross Delay", 0x08, 0x00],
  ["Early Ref 1", 0x09, 0x00], ["Early Ref 2", 0x09, 0x01],
  ["Gate Reverb", 0x0a, 0x00],
  ["Reverse Gate", 0x0b, 0x00],
  ["Karaoke 1", 0x14, 0x00], ["Karaoke 2", 0x14, 0x01], ["Karaoke 3", 0x14, 0x02],
  ["Chorus 1", 0x41, 0x00], ["Chorus 2", 0x41, 0x01], ["Chorus 3", 0x41, 0x02], ["Chorus 4", 0x41, 0x08],
  ["Celeste 1", 0x42, 0x00], ["Celeste 2", 0x42, 0x01], ["Celeste 3", 0x42, 0x02], ["Celeste 4", 0x42, 0x08],
  ["Flanger 1", 0x43, 0x00], ["Flanger 2", 0x43, 0x01], ["Flanger 3", 0x43, 0x08],
  ["Symphonic", 0x44, 0x00],
  ["Rotary Speaker", 0x45, 0x00],
  ["Tremolo", 0x46, 0x00],
  ["Auto Pan", 0x47, 0x00],
  ["Phaser 1", 0x48, 0x00], ["Phaser 2", 0x48, 0x08],
  ["Distortion", 0x49, 0x00],
  ["Over Drive", 0x4a, 0x00],
  ["Amp Simulator", 0x4b, 0x00],
  ["3-Band EQ (Mono)", 0x4c, 0x00],
  ["2-Band EQ (Stereo)", 0x4d, 0x00],
  ["Auto Wah (LFO)", 0x4e, 0x00],
  ["Pitch Change", 0x50, 0x00],
];
const VARIATION_DEFAULT_INDEX = VARIATION_TYPES.findIndex(([name]) => name === "Delay L, C, R");

const NUM_PARTS = 16;
const NOTE_NAMES = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];

// Per-part sound-editor parameters — MIDI Data Format Table 1-4, base address 08 nn.
// value 0 = -64 / 64 = 0 / 127 = +63 for the bipolar ones; see BIPOLAR_SOUND_PARAMS.
const PART_SOUND_ADDR = {
  noteShift: 0x08,
  velSenseDepth: 0x0C, velSenseOffset: 0x0D,
  noteLimitLow: 0x0F, noteLimitHigh: 0x10,
  vibratoRate: 0x15, vibratoDepth: 0x16, vibratoDelay: 0x17,
  filterCutoff: 0x18, filterResonance: 0x19,
  egAttack: 0x1A, egDecay: 0x1B, egRelease: 0x1C,
  monoPoly: 0x05, keyAssign: 0x06,
  portamentoSwitch: 0x67, portamentoTime: 0x68,
  velLimitLow: 0x6D, velLimitHigh: 0x6E,
};

// Rendered as a plain 0-127 slider labelled as an offset from center (64 = 0).
// Vibrato Rate/Delay live in the Modulation Matrix panel instead (as LFO Rate/
// Delay) since they're global to the shared LFO, not pitch-specific.
const BIPOLAR_SOUND_PARAMS = [
  ["vibratoDepth", "Vibrato Depth (Pitch)"],
  ["filterCutoff", "Filter Cutoff"],
  ["filterResonance", "Filter Resonance"],
  ["egAttack", "EG Attack"],
  ["egDecay", "EG Decay"],
  ["egRelease", "EG Release"],
  ["velSenseDepth", "Vel. Sense Depth"],
  ["velSenseOffset", "Vel. Sense Offset"],
];

function defaultSound() {
  return {
    noteShift: 0x40, detune: 0x80,
    velSenseDepth: 0x40, velSenseOffset: 0x40,
    noteLimitLow: 0, noteLimitHigh: 127,
    vibratoRate: 0x40, vibratoDepth: 0x40, vibratoDelay: 0x40,
    filterCutoff: 0x40, filterResonance: 0x40,
    egAttack: 0x40, egDecay: 0x40, egRelease: 0x40,
    monoPoly: 1, keyAssign: 0,
    portamentoSwitch: 0, portamentoTime: 0,
    velLimitLow: 1, velLimitHigh: 127,
  };
}

// Modulation matrix — Table 1-4, six sources (rows) each driving the same six
// targets (columns) at a fixed 6-byte address block. Target order within each
// block is always [pitch, filter, amp, lfoPitch, lfoFilter, lfoAmp].
// `defaults` line up with that order; `lfoBipolar` marks Pitch Bend, whose LFO
// depth columns are documented as a bipolar +/-100% modifier (default 0x40)
// rather than the plain 0-127 depth the other five sources use (default 0x00).
// `test` describes the "Live Test" column: what message a slider for this row
// sends, and where it rests when untouched. Poly Pressure has none — it's
// inherently per-note (0xA0 ch note value), so a standalone fader can't fake
// it meaningfully.
const MOD_SOURCES = [
  { key: "mw", label: "Mod Wheel", base: 0x1d, defaults: [0x40, 0x40, 0x40, 0x0a, 0x00, 0x00], test: { kind: "cc", cc: 1, rest: 0 } },
  { key: "bend", label: "Pitch Bend", base: 0x23, defaults: [0x42, 0x40, 0x40, 0x40, 0x40, 0x40], lfoBipolar: true, test: { kind: "bend", rest: 64 } },
  { key: "cat", label: "Ch. Pressure", base: 0x4d, defaults: [0x40, 0x40, 0x40, 0x00, 0x00, 0x00], test: { kind: "aftertouch", rest: 0 } },
  { key: "pat", label: "Poly Pressure", base: 0x53, defaults: [0x40, 0x40, 0x40, 0x00, 0x00, 0x00] },
  { key: "ac1", label: "AC1", base: 0x5a, ctrlAddr: 0x59, ctrlDefault: 0x10, defaults: [0x40, 0x40, 0x40, 0x00, 0x00, 0x00], test: { kind: "assignable", rest: 0 } },
  { key: "ac2", label: "AC2", base: 0x61, ctrlAddr: 0x60, ctrlDefault: 0x11, defaults: [0x40, 0x40, 0x40, 0x00, 0x00, 0x00], test: { kind: "assignable", rest: 0 } },
];

const MOD_TARGETS = [
  { key: "pitch", label: "Pitch" },
  { key: "filter", label: "Filter" },
  { key: "amp", label: "Amplitude" },
  { key: "lfoPitch", label: "LFO→Pitch" },
  { key: "lfoFilter", label: "LFO→Filter" },
  { key: "lfoAmp", label: "LFO→Amp" },
];

// A handful of named CC's within the 0-95 range AC1/AC2 may be assigned to.
const AC_CONTROLLER_SUGGESTIONS = [
  [1, "Mod Wheel"], [2, "Breath"], [4, "Foot Controller"], [5, "Portamento Time"],
  [7, "Volume"], [8, "Balance"], [10, "Pan"], [11, "Expression"],
  [12, "Effect Control 1"], [13, "Effect Control 2"],
  [16, "General Purpose 1"], [17, "General Purpose 2"], [18, "General Purpose 3"], [19, "General Purpose 4"],
  [64, "Sustain Pedal"], [65, "Portamento"], [66, "Sostenuto"], [67, "Soft Pedal"],
  [71, "Harmonic Content"], [72, "Release Time"], [73, "Attack Time"], [74, "Brightness"],
];

function ccName(n) {
  const found = AC_CONTROLLER_SUGGESTIONS.find(([num]) => num === n);
  return found ? found[1] : "Custom";
}

function defaultMod() {
  const mod = {};
  MOD_SOURCES.forEach((src) => {
    mod[src.key] = {};
    if (src.ctrlAddr !== undefined) mod[src.key].controllerNumber = src.ctrlDefault;
    MOD_TARGETS.forEach((target, i) => { mod[src.key][target.key] = src.defaults[i]; });
  });
  return mod;
}

/* ---------- MIDI I/O ---------- */

let midiAccess = null;
let output = null;
let input = null;

const state = {
  parts: Array.from({ length: NUM_PARTS }, () => ({
    bankMSB: 0, bankLSB: 0, program: 0,
    volume: 100, pan: 64, reverbSend: 40, chorusSend: 0, variationSend: 0,
    drum: false, muted: false, preMuteVolume: 100,
    sound: defaultSound(),
    mod: defaultMod(),
    // Sparse: only notes the user has actually touched get an entry.
    // { [note]: { pitch, level, pan, reverbSend, chorusSend, variationSend } }
    drumNotes: {},
  })),
  activePart: 0,
  // Sparse: only touched reverb parameters get an entry — see renderReverbParams().
  reverbParams: {},
  chorusParams: {},
  variationParams: {},
  variation: {
    typeIndex: VARIATION_DEFAULT_INDEX, // default: Delay L, C, R
    connection: 1,                      // 0 = insertion, 1 = system
    part: 0x7F,                         // insertion target (0-15), 0x7F = off
    returnLevel: 40, pan: 64,
    sendToReverb: 0, sendToChorus: 0,
  },
};

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function logMsg(bytes, dir, label) {
  const el = document.getElementById("log");
  const hex = Array.from(bytes).map(b => b.toString(16).padStart(2, "0")).join(" ");
  const entry = document.createElement("div");
  entry.className = `entry ${dir}`;
  entry.textContent = `${dir === "out" ? "→" : "←"} ${hex}${label ? "  " + label : ""}`;
  el.appendChild(entry);
  el.scrollTop = el.scrollHeight;
  while (el.childElementCount > 300) el.removeChild(el.firstChild);
}

function send(bytes, label) {
  if (!output) return;
  output.send(bytes);
  logMsg(bytes, "out", label);
}

function sendCC(channel, cc, value) {
  send([0xB0 | channel, cc & 0x7f, value & 0x7f], `CC${cc} ch${channel + 1} = ${value}`);
}

function sendProgramChange(channel, program) {
  send([0xC0 | channel, program & 0x7f], `PC ch${channel + 1} = ${program + 1}`);
}

function sendNoteOn(channel, note, velocity) {
  send([0x90 | channel, note & 0x7f, velocity & 0x7f], `NoteOn ch${channel + 1} ${noteName(note)}`);
}

function sendNoteOff(channel, note) {
  send([0x80 | channel, note & 0x7f, 0], `NoteOff ch${channel + 1} ${noteName(note)}`);
}

// value is 0-127, bipolar around 64 (matching the app's other bipolar sliders),
// mapped to the 14-bit pitch bend range centered on 8192.
function sendPitchBend(channel, value) {
  const bend14 = Math.max(0, Math.min(16383, 8192 + (value - 64) * 128));
  send([0xE0 | channel, bend14 & 0x7f, (bend14 >> 7) & 0x7f], `PitchBend ch${channel + 1} = ${bend14}`);
}

function sendChannelAftertouch(channel, value) {
  send([0xD0 | channel, value & 0x7f], `ChannelAftertouch ch${channel + 1} = ${value}`);
}

function noteName(note) {
  return `${NOTE_NAMES[note % 12]}${Math.floor(note / 12) - 1}`;
}

function xgSysEx(addr, data) {
  // F0 43 1n 4C <addr high> <addr mid> <addr low> <data...> F7
  send([0xF0, 0x43, 0x10, 0x4C, ...addr, ...data, 0xF7]);
}

function sendXgSystemOn() {
  xgSysEx([0x00, 0x00, 0x7E], [0x00]);
}

function sendGmSystemOn() {
  send([0xF0, 0x7E, 0x7F, 0x09, 0x01, 0xF7]);
}

function sendMasterVolume(value) {
  send([0xF0, 0x7F, 0x7F, 0x04, 0x01, 0x00, value & 0x7f, 0xF7]);
}

function sendReverbType(msb, lsb) {
  xgSysEx([0x02, 0x01, 0x00], [msb, lsb]);
}

function sendChorusType(msb, lsb) {
  xgSysEx([0x02, 0x01, 0x20], [msb, lsb]);
}

function sendPartMode(channel, mode) {
  // mode: 0 = Normal, 1 = Drum (fixed kit, no per-note overrides), 2 = Drums1
  // (editable via Drum Setup 0), 3 = Drums2 (Drum Setup 1).
  xgSysEx([0x08, channel, 0x07], [mode]);
}

// Table 1-6: Drum Setup (0 or 1) per-note overrides, address 3n rr xx where
// n = setup number and rr = note number (13-91) directly. This app always
// uses Setup 0, which is why setDrum() below puts drum parts in mode 2
// (Drums1) rather than the plain, non-editable mode 1.
function sendDrumNoteParam(note, addr, value) {
  xgSysEx([0x30, note, addr], [value & 0x7f]);
}

const DRUM_NOTE_ADDR = {
  pitch: 0x00, level: 0x02, pan: 0x04,
  reverbSend: 0x05, chorusSend: 0x06, variationSend: 0x07,
};

function sendDrumNote(note, field, value) {
  sendDrumNoteParam(note, DRUM_NOTE_ADDR[field], value);
}

// Table 1-4: DETUNE spans two bytes, each carrying only the low nibble of half
// the 8-bit value (hi nibble of the value, then lo nibble) — confirmed against
// the manual's default "08 00" for the neutral value 0x80.
function sendPartDetune(channel, value) {
  xgSysEx([0x08, channel, 0x09], [(value >> 4) & 0x0f]);
  xgSysEx([0x08, channel, 0x0a], [value & 0x0f]);
}

function sendPartSoundParam(channel, name, value) {
  xgSysEx([0x08, channel, PART_SOUND_ADDR[name]], [value & 0x7f]);
}

function sendModParam(channel, sourceKey, targetKey, value) {
  const src = MOD_SOURCES.find((s) => s.key === sourceKey);
  const idx = MOD_TARGETS.findIndex((t) => t.key === targetKey);
  xgSysEx([0x08, channel, src.base + idx], [value & 0x7f]);
}

function sendModControllerNumber(channel, sourceKey, value) {
  const src = MOD_SOURCES.find((s) => s.key === sourceKey);
  xgSysEx([0x08, channel, src.ctrlAddr], [value & 0x7f]);
}

// Table 1-3: Variation effect block (addresses 40-5F within Effect1 02 01 xx).
function sendVariationType(msb, lsb) {
  xgSysEx([0x02, 0x01, 0x40], [msb, lsb]);
}
function sendVariationConnection(value) {
  xgSysEx([0x02, 0x01, 0x5a], [value]);
}
function sendVariationPart(value) {
  xgSysEx([0x02, 0x01, 0x5b], [value]);
}
function sendVariationReturn(value) {
  xgSysEx([0x02, 0x01, 0x56], [value]);
}
function sendVariationPan(value) {
  xgSysEx([0x02, 0x01, 0x57], [value]);
}
function sendVariationToReverb(value) {
  xgSysEx([0x02, 0x01, 0x58], [value]);
}
function sendVariationToChorus(value) {
  xgSysEx([0x02, 0x01, 0x59], [value]);
}

// Variation parameters (Table 1-3): PARAMETER 1-10 are each 2 bytes (MSB/LSB,
// true 14-bit values) at 02 01 42, 44, 46 ... 54 — the address below is the
// MSB byte, with both bytes sent in one message (same pattern as
// sendVariationType's msb/lsb pair). Most families only use the plain 0-127
// range (MSB naturally 0), but the delay-time families (Delay L,C,R / Delay
// L,R / Echo / Cross Delay) need the full 14-bit range for delay times up to
// 715.0ms. PARAMETER 11-16 continue as 1 byte each at 02 01 70-75.
function variationParamAddr(n) {
  return n <= 10 ? 0x42 + (n - 1) * 2 : 0x70 + (n - 11);
}
function sendVariationParam(n, value) {
  if (n <= 10) {
    xgSysEx([0x02, 0x01, variationParamAddr(n)], [(value >> 7) & 0x7f, value & 0x7f]);
  } else {
    xgSysEx([0x02, 0x01, variationParamAddr(n)], [value & 0x7f]);
  }
}

function panic() {
  for (let ch = 0; ch < NUM_PARTS; ch++) {
    sendCC(ch, 64, 0);
    sendCC(ch, 120, 0);
    sendCC(ch, 123, 0);
  }
}

/* ---------- Part control ---------- */

function applyBankAndProgram(ch) {
  const p = state.parts[ch];
  sendCC(ch, 0, p.bankMSB);
  sendCC(ch, 32, p.bankLSB);
  sendProgramChange(ch, p.program);
}

function setDrum(ch, enabled) {
  const p = state.parts[ch];
  p.drum = enabled;
  sendPartMode(ch, enabled ? 2 : 0);
  if (enabled) {
    p.bankMSB = 127;
    p.bankLSB = 0;
    p.program = 0;
  } else {
    p.bankMSB = 0;
    p.bankLSB = 0;
  }
  applyBankAndProgram(ch);
  renderPartCard(ch);
}

function setMuted(ch, muted) {
  const p = state.parts[ch];
  if (muted === p.muted) return;
  p.muted = muted;
  if (muted) {
    p.preMuteVolume = p.volume;
    sendCC(ch, 7, 0);
  } else {
    sendCC(ch, 7, p.preMuteVolume);
  }
  renderPartCard(ch);
}

/* ---------- UI: global panel ---------- */

function populateSelect(select, items, valueFn, labelFn) {
  select.innerHTML = "";
  items.forEach((item, i) => {
    const opt = document.createElement("option");
    opt.value = valueFn(item, i);
    opt.textContent = labelFn(item, i);
    select.appendChild(opt);
  });
}

// Reverb parameters (Table 1-3): PARAMETER 1-10 sit at 02 01 02-0B, and
// PARAMETER 11-16 continue at 02 01 10-15.
function reverbParamAddr(n) {
  return n <= 10 ? 0x01 + n : 0x10 + (n - 11);
}
function sendReverbParam(n, value) {
  xgSysEx([0x02, 0x01, reverbParamAddr(n)], [value & 0x7f]);
}

// Chorus parameters (Table 1-3): PARAMETER 1-10 sit at 02 01 22-2B, and
// PARAMETER 11-16 continue at 02 01 30-35.
function chorusParamAddr(n) {
  return n <= 10 ? 0x21 + n : 0x30 + (n - 11);
}
function sendChorusParam(n, value) {
  xgSysEx([0x02, 0x01, chorusParamAddr(n)], [value & 0x7f]);
}

function effectParamRange(param) {
  if (param.min !== undefined && param.max !== undefined) return [param.min, param.max];
  if (param.encoding === "lookup") return [0, EFFECT_LOOKUP_TABLES[param.table].length - 1];
  if (param.encoding === "enum") return [0, param.options.length - 1];
  return [param.min, param.max];
}
function effectBipolarLabel(param, value) {
  const scaled = (value - 64) * (param.scale || 1);
  const rounded = Math.round(scaled * 100) / 100;
  return `${rounded > 0 ? "+" : ""}${rounded}${param.unit || ""}`;
}
function effectParamLabel(param, value) {
  if (param.encoding === "lookup") return EFFECT_LOOKUP_TABLES[param.table][value][1];
  if (param.encoding === "bipolar") return effectBipolarLabel(param, value);
  if (param.encoding === "enum") return param.options[value].label;
  if (param.scale) {
    const scaled = Math.round(value * param.scale * 100) / 100;
    return `${scaled}${param.unit || ""}`;
  }
  return `${value}${param.unit || ""}`;
}
function effectParamDefaultValue(param) {
  const [min, max] = effectParamRange(param);
  return Math.round((min + max) / 2);
}

function buildEffectParamField(param, store, onChange) {
  const isEnum = param.encoding === "enum";
  const [min, max] = effectParamRange(param);
  const field = document.createElement("label");
  field.className = "slider-field effect-param-field";
  // Enum params skip the value span — the <select> itself already shows the
  // chosen option's text, so a second label would just repeat it.
  field.innerHTML = `${param.label}${param.ac1 ? ' <span class="hint">(AC1)</span>' : ""}
    ${isEnum ? "<select></select>" : `<input type="range" min="${min}" max="${max}"><span class="value effect-param-val"></span>`}`;
  const input = field.querySelector(isEnum ? "select" : "input");
  const label = field.querySelector(".effect-param-val");
  if (isEnum) {
    param.options.forEach((opt, i) => {
      const o = document.createElement("option");
      o.value = i;
      o.textContent = opt.label;
      input.appendChild(o);
    });
  }
  const initial = store[param.num] !== undefined ? store[param.num] : effectParamDefaultValue(param);
  input.value = initial;
  if (label) label.textContent = effectParamLabel(param, initial);
  input.addEventListener(isEnum ? "change" : "input", () => {
    const v = Number(input.value);
    store[param.num] = v;
    if (label) label.textContent = effectParamLabel(param, v);
    onChange(v);
  });
  return field;
}

// Effect parameter values are sparse (state.reverbParams / state.chorusParams)
// — only touched params are stored/sent, since the manual documents no fixed
// default byte (it "depends on the type," baked into the module's own
// preset). A type change clears them: their meaning is tied to the family,
// not the byte.
function renderEffectParams(typeSelectId, types, typeFamilyMap, paramFamilies, wrapId, containerId, store, sendFn) {
  const typeSelect = document.getElementById(typeSelectId);
  const [typeName] = types[Number(typeSelect.value)];
  const familyKey = typeFamilyMap[typeName];
  const wrap = document.getElementById(wrapId);
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  if (!familyKey) {
    wrap.style.display = "none";
    return;
  }
  wrap.style.display = "";
  paramFamilies[familyKey].forEach((param) => {
    container.appendChild(buildEffectParamField(param, store, (v) => sendFn(param.num, v)));
  });
}

function renderReverbParams() {
  renderEffectParams("reverbType", REVERB_TYPES, REVERB_TYPE_FAMILY, REVERB_PARAM_FAMILIES,
    "reverbParamsWrap", "reverbParams", state.reverbParams, sendReverbParam);
}

function renderChorusParams() {
  renderEffectParams("chorusType", CHORUS_TYPES, CHORUS_TYPE_FAMILY, CHORUS_PARAM_FAMILIES,
    "chorusParamsWrap", "chorusParams", state.chorusParams, sendChorusParam);
}

function renderVariationParams() {
  renderEffectParams("varType", VARIATION_TYPES, VARIATION_TYPE_FAMILY, VARIATION_PARAM_FAMILIES,
    "variationParamsWrap", "variationParams", state.variationParams, sendVariationParam);
}

function initGlobalPanel() {
  const reverbSelect = document.getElementById("reverbType");
  populateSelect(reverbSelect, REVERB_TYPES, (_, i) => i, ([name]) => name);
  reverbSelect.addEventListener("change", () => {
    const [, msb, lsb] = REVERB_TYPES[reverbSelect.value];
    sendReverbType(msb, lsb);
    state.reverbParams = {};
    renderReverbParams();
  });
  renderReverbParams();

  const chorusSelect = document.getElementById("chorusType");
  populateSelect(chorusSelect, CHORUS_TYPES, (_, i) => i, ([name]) => name);
  chorusSelect.addEventListener("change", () => {
    const [, msb, lsb] = CHORUS_TYPES[chorusSelect.value];
    sendChorusType(msb, lsb);
    state.chorusParams = {};
    renderChorusParams();
  });
  renderChorusParams();

  document.getElementById("btnXgOn").addEventListener("click", sendXgSystemOn);
  document.getElementById("btnGmOn").addEventListener("click", sendGmSystemOn);
  document.getElementById("btnPanic").addEventListener("click", panic);

  const masterVolume = document.getElementById("masterVolume");
  const masterVolumeVal = document.getElementById("masterVolumeVal");
  masterVolume.addEventListener("input", () => {
    masterVolumeVal.textContent = masterVolume.value;
    sendMasterVolume(Number(masterVolume.value));
  });
}

/* ---------- UI: variation effect panel ---------- */

function initVariationPanel() {
  const varPart = document.getElementById("varPart");
  for (let ch = 0; ch < NUM_PARTS; ch++) {
    const opt = document.createElement("option");
    opt.value = ch;
    opt.textContent = `Part ${ch + 1}`;
    varPart.appendChild(opt);
  }
  const off = document.createElement("option");
  off.value = 0x7f;
  off.textContent = "Off";
  varPart.appendChild(off);
  varPart.value = state.variation.part;

  const typeSelect = document.getElementById("varType");
  populateSelect(typeSelect, VARIATION_TYPES, (_, i) => i, ([name]) => name);
  typeSelect.value = state.variation.typeIndex;
  typeSelect.addEventListener("change", () => {
    state.variation.typeIndex = Number(typeSelect.value);
    const [, msb, lsb] = VARIATION_TYPES[state.variation.typeIndex];
    sendVariationType(msb, lsb);
    state.variationParams = {};
    renderVariationParams();
  });
  renderVariationParams();

  const connInsertion = document.getElementById("varConnInsertion");
  const connSystem = document.getElementById("varConnSystem");
  const applyConnection = (value) => {
    state.variation.connection = value;
    varPart.disabled = value !== 0;
    sendVariationConnection(value);
    sendVariationPart(value === 0 ? state.variation.part : 0x7f);
  };
  connInsertion.addEventListener("change", () => { if (connInsertion.checked) applyConnection(0); });
  connSystem.addEventListener("change", () => { if (connSystem.checked) applyConnection(1); });

  varPart.addEventListener("change", () => {
    state.variation.part = Number(varPart.value);
    if (state.variation.connection === 0) sendVariationPart(state.variation.part);
  });

  const wireLevel = (id, valId, stateKey, sendFn, labelFn) => {
    const el = document.getElementById(id);
    const valEl = document.getElementById(valId);
    el.addEventListener("input", () => {
      const v = Number(el.value);
      state.variation[stateKey] = v;
      valEl.textContent = labelFn ? labelFn(v) : v;
      sendFn(v);
    });
  };
  wireLevel("varReturn", "varReturnVal", "returnLevel", sendVariationReturn);
  wireLevel("varPan", "varPanVal", "pan", sendVariationPan, panLabel);
  wireLevel("varToReverb", "varToReverbVal", "sendToReverb", sendVariationToReverb);
  wireLevel("varToChorus", "varToChorusVal", "sendToChorus", sendVariationToChorus);
}

function renderVariationPanel() {
  const v = state.variation;
  document.getElementById("varType").value = v.typeIndex;
  document.getElementById("varConnInsertion").checked = v.connection === 0;
  document.getElementById("varConnSystem").checked = v.connection === 1;
  const varPart = document.getElementById("varPart");
  varPart.value = v.part;
  varPart.disabled = v.connection !== 0;
  document.getElementById("varReturn").value = v.returnLevel;
  document.getElementById("varReturnVal").textContent = v.returnLevel;
  document.getElementById("varPan").value = v.pan;
  document.getElementById("varPanVal").textContent = panLabel(v.pan);
  document.getElementById("varToReverb").value = v.sendToReverb;
  document.getElementById("varToReverbVal").textContent = v.sendToReverb;
  document.getElementById("varToChorus").value = v.sendToChorus;
  document.getElementById("varToChorusVal").textContent = v.sendToChorus;
  renderVariationParams();
}

async function sendVariationFullState() {
  const v = state.variation;
  const [, msb, lsb] = VARIATION_TYPES[v.typeIndex];
  sendVariationType(msb, lsb);
  await delay(10);
  sendVariationConnection(v.connection);
  await delay(10);
  sendVariationPart(v.connection === 0 ? v.part : 0x7f);
  await delay(10);
  sendVariationReturn(v.returnLevel);
  await delay(10);
  sendVariationPan(v.pan);
  await delay(10);
  sendVariationToReverb(v.sendToReverb);
  await delay(10);
  sendVariationToChorus(v.sendToChorus);
}

/* ---------- UI: mixer ---------- */

function programOptionsFor(part) {
  if (part.bankMSB === 0 && part.bankLSB === 0) {
    return GM_INSTRUMENTS.map((name, i) => [i, `${i + 1}. ${name}`]);
  }
  if (part.bankMSB === 0) {
    // Any other Melody variation bank (LSB 1-127) — look up real names from
    // the XG Normal Voice List rather than falling back to "Program N".
    const bankVoices = XG_NORMAL_VOICES.filter(([, , bank]) => bank === part.bankLSB);
    if (bankVoices.length > 0) {
      return bankVoices.map(([, program, , name]) => [program - 1, `${program}. ${name}`]);
    }
  }
  if (part.bankMSB === 64) {
    return XG_SFX_VOICES.map(([program, name]) => [program - 1, `${program}. ${name}`]);
  }
  if (part.bankMSB === 127 || part.bankMSB === 126) {
    return XG_DRUM_KITS.filter((k) => k.bank === part.bankMSB).map((k) => [k.program - 1, k.name]);
  }
  return Array.from({ length: 128 }, (_, i) => [i, `Program ${i + 1}`]);
}

function renderPartCard(ch) {
  const card = document.getElementById(`part-${ch}`);
  if (!card) return;
  const p = state.parts[ch];

  card.classList.toggle("muted", p.muted);
  card.querySelector(".btn-drum").classList.toggle("active", p.drum);
  card.querySelector(".btn-mute").classList.toggle("active", p.muted);

  const bankMSB = card.querySelector(".bank-msb");
  const bankLSB = card.querySelector(".bank-lsb");
  bankMSB.value = p.bankMSB;
  bankLSB.value = p.bankLSB;

  const programSelect = card.querySelector(".program-select");
  populateSelect(programSelect, programOptionsFor(p), ([v]) => v, ([, label]) => label);
  programSelect.value = p.program;

  card.querySelector(".volume").value = p.volume;
  card.querySelector(".volume-val").textContent = p.volume;
  card.querySelector(".pan").value = p.pan;
  card.querySelector(".pan-val").textContent = panLabel(p.pan);
  card.querySelector(".reverb-send").value = p.reverbSend;
  card.querySelector(".reverb-send-val").textContent = p.reverbSend;
  card.querySelector(".chorus-send").value = p.chorusSend;
  card.querySelector(".chorus-send-val").textContent = p.chorusSend;
  card.querySelector(".variation-send").value = p.variationSend;
  card.querySelector(".variation-send-val").textContent = p.variationSend;

  renderSoundEditor(card, ch);
}

function panLabel(v) {
  if (v === 64) return "C";
  return v < 64 ? `L${64 - v}` : `R${v - 64}`;
}

function bipolarLabel(v) {
  const offset = v - 64;
  return offset > 0 ? `+${offset}` : `${offset}`;
}

function bipolarRowHTML(param, label) {
  return `
    <div class="edit-row">
      <span>${label}</span>
      <input type="range" class="sound-param" data-param="${param}" min="0" max="127">
      <span class="sound-param-val" data-param-val="${param}"></span>
    </div>`;
}

function noteOptionsHTML(selected) {
  let html = "";
  for (let n = 0; n <= 127; n++) {
    html += `<option value="${n}"${n === selected ? " selected" : ""}>${noteName(n)}</option>`;
  }
  return html;
}

function soundEditorHTML() {
  return `
    <div class="edit-row">
      <button class="btn btn-small sound-goto-mod" type="button">Mod Matrix &#8594;</button>
      <button class="btn btn-small sound-goto-vb" type="button">Voice Browser &#8594;</button>
    </div>
    <div class="edit-group-title">Tone</div>
    ${BIPOLAR_SOUND_PARAMS.slice(0, 6).map(([p, l]) => bipolarRowHTML(p, l)).join("")}
    <div class="edit-group-title">Pitch</div>
    <div class="edit-row">
      <span>Note Shift</span>
      <input type="range" class="sound-note-shift" min="40" max="88">
      <span class="sound-param-val" data-param-val="noteShift"></span>
    </div>
    <div class="edit-row">
      <span>Detune</span>
      <input type="range" class="sound-detune" min="0" max="255">
      <span class="sound-param-val" data-param-val="detune"></span>
    </div>
    <div class="edit-row">
      <span>Note Range</span>
      <select class="sound-note-limit-low"></select>
      <select class="sound-note-limit-high"></select>
    </div>
    <div class="edit-group-title">Velocity</div>
    ${BIPOLAR_SOUND_PARAMS.slice(6).map(([p, l]) => bipolarRowHTML(p, l)).join("")}
    <div class="edit-row">
      <span>Vel. Range</span>
      <input type="range" class="sound-vel-limit-low" min="1" max="127">
      <input type="range" class="sound-vel-limit-high" min="1" max="127">
      <span class="sound-param-val" data-param-val="velRange"></span>
    </div>
    <div class="edit-group-title">Play Mode</div>
    <div class="edit-row">
      <span>Mono/Poly</span>
      <select class="sound-mono-poly">
        <option value="0">Mono</option>
        <option value="1">Poly</option>
      </select>
      <span>Key Assign</span>
      <select class="sound-key-assign">
        <option value="0">Single</option>
        <option value="1">Multi</option>
      </select>
    </div>
    <div class="edit-row">
      <span>Portamento</span>
      <input type="checkbox" class="sound-porta-switch">
      <input type="range" class="sound-porta-time" min="0" max="127">
      <span class="sound-param-val" data-param-val="portamentoTime"></span>
    </div>`;
}

function renderSoundEditor(card, ch) {
  const s = state.parts[ch].sound;
  const editor = card.querySelector(".sound-editor");

  for (const [param] of BIPOLAR_SOUND_PARAMS) {
    const input = editor.querySelector(`.sound-param[data-param="${param}"]`);
    input.value = s[param];
    editor.querySelector(`[data-param-val="${param}"]`).textContent = bipolarLabel(s[param]);
  }
  editor.querySelector(".sound-note-shift").value = s.noteShift;
  editor.querySelector('[data-param-val="noteShift"]').textContent = bipolarLabel(s.noteShift);
  editor.querySelector(".sound-detune").value = s.detune;
  editor.querySelector('[data-param-val="detune"]').textContent = s.detune - 128;

  const lowSelect = editor.querySelector(".sound-note-limit-low");
  const highSelect = editor.querySelector(".sound-note-limit-high");
  if (!lowSelect.options.length) {
    lowSelect.innerHTML = noteOptionsHTML(s.noteLimitLow);
    highSelect.innerHTML = noteOptionsHTML(s.noteLimitHigh);
  }
  lowSelect.value = s.noteLimitLow;
  highSelect.value = s.noteLimitHigh;

  editor.querySelector(".sound-vel-limit-low").value = s.velLimitLow;
  editor.querySelector(".sound-vel-limit-high").value = s.velLimitHigh;
  editor.querySelector('[data-param-val="velRange"]').textContent = `${s.velLimitLow}-${s.velLimitHigh}`;

  editor.querySelector(".sound-mono-poly").value = s.monoPoly;
  editor.querySelector(".sound-key-assign").value = s.keyAssign;
  editor.querySelector(".sound-porta-switch").checked = !!s.portamentoSwitch;
  editor.querySelector(".sound-porta-time").value = s.portamentoTime;
  editor.querySelector('[data-param-val="portamentoTime"]').textContent = s.portamentoTime;
}

function wireSoundEditor(card, ch) {
  const editor = card.querySelector(".sound-editor");
  const s = () => state.parts[ch].sound;

  editor.querySelector(".sound-goto-mod").addEventListener("click", () => {
    document.getElementById("modPart").value = ch;
    renderModMatrix(ch);
    document.getElementById("modMatrixPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  editor.querySelector(".sound-goto-vb").addEventListener("click", () => {
    document.getElementById("vbPart").value = ch;
    vbPart = ch;
    if (state.parts[ch].drum) document.getElementById("vbSourceDrum").click();
    syncKitSelectToPart();
    renderDrumTable();
    document.getElementById("voiceBrowserPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  editor.querySelectorAll(".sound-param").forEach((input) => {
    const param = input.dataset.param;
    input.addEventListener("input", () => {
      const v = Number(input.value);
      s()[param] = v;
      editor.querySelector(`[data-param-val="${param}"]`).textContent = bipolarLabel(v);
      sendPartSoundParam(ch, param, v);
    });
  });

  editor.querySelector(".sound-note-shift").addEventListener("input", (e) => {
    const v = Number(e.target.value);
    s().noteShift = v;
    editor.querySelector('[data-param-val="noteShift"]').textContent = bipolarLabel(v);
    sendPartSoundParam(ch, "noteShift", v);
  });

  editor.querySelector(".sound-detune").addEventListener("input", (e) => {
    const v = Number(e.target.value);
    s().detune = v;
    editor.querySelector('[data-param-val="detune"]').textContent = v - 128;
    sendPartDetune(ch, v);
  });

  editor.querySelector(".sound-note-limit-low").addEventListener("change", (e) => {
    s().noteLimitLow = Number(e.target.value);
    sendPartSoundParam(ch, "noteLimitLow", s().noteLimitLow);
  });
  editor.querySelector(".sound-note-limit-high").addEventListener("change", (e) => {
    s().noteLimitHigh = Number(e.target.value);
    sendPartSoundParam(ch, "noteLimitHigh", s().noteLimitHigh);
  });

  const velLow = editor.querySelector(".sound-vel-limit-low");
  const velHigh = editor.querySelector(".sound-vel-limit-high");
  const velLabel = editor.querySelector('[data-param-val="velRange"]');
  velLow.addEventListener("input", () => {
    s().velLimitLow = Number(velLow.value);
    velLabel.textContent = `${s().velLimitLow}-${s().velLimitHigh}`;
    sendPartSoundParam(ch, "velLimitLow", s().velLimitLow);
  });
  velHigh.addEventListener("input", () => {
    s().velLimitHigh = Number(velHigh.value);
    velLabel.textContent = `${s().velLimitLow}-${s().velLimitHigh}`;
    sendPartSoundParam(ch, "velLimitHigh", s().velLimitHigh);
  });

  editor.querySelector(".sound-mono-poly").addEventListener("change", (e) => {
    s().monoPoly = Number(e.target.value);
    sendPartSoundParam(ch, "monoPoly", s().monoPoly);
  });
  editor.querySelector(".sound-key-assign").addEventListener("change", (e) => {
    s().keyAssign = Number(e.target.value);
    sendPartSoundParam(ch, "keyAssign", s().keyAssign);
  });
  editor.querySelector(".sound-porta-switch").addEventListener("change", (e) => {
    s().portamentoSwitch = e.target.checked ? 1 : 0;
    sendPartSoundParam(ch, "portamentoSwitch", s().portamentoSwitch);
  });
  editor.querySelector(".sound-porta-time").addEventListener("input", (e) => {
    s().portamentoTime = Number(e.target.value);
    editor.querySelector('[data-param-val="portamentoTime"]').textContent = s().portamentoTime;
    sendPartSoundParam(ch, "portamentoTime", s().portamentoTime);
  });
}

function buildPartCard(ch) {
  const card = document.createElement("div");
  card.className = "part-card";
  card.id = `part-${ch}`;
  card.innerHTML = `
    <div class="part-header">
      <span class="part-title">Part ${ch + 1}</span>
      <span>
        <button class="icon-btn btn-edit" title="Sound edit">E</button>
        <button class="icon-btn btn-drum" title="Drum part">D</button>
        <button class="icon-btn danger btn-mute" title="Mute">M</button>
      </span>
    </div>
    <div class="bank-row">
      <input type="number" class="bank-msb" min="0" max="127" title="Bank MSB">
      <input type="number" class="bank-lsb" min="0" max="127" title="Bank LSB">
    </div>
    <select class="program-select"></select>
    <div class="part-controls-row">
      <span>Vol</span><input type="range" class="volume" min="0" max="127"><span class="volume-val"></span>
    </div>
    <div class="part-controls-row">
      <span>Pan</span><input type="range" class="pan" min="0" max="127"><span class="pan-val"></span>
    </div>
    <div class="part-controls-row">
      <span>Rev</span><input type="range" class="reverb-send" min="0" max="127"><span class="reverb-send-val"></span>
    </div>
    <div class="part-controls-row">
      <span>Cho</span><input type="range" class="chorus-send" min="0" max="127"><span class="chorus-send-val"></span>
    </div>
    <div class="part-controls-row">
      <span>Var</span><input type="range" class="variation-send" min="0" max="127"><span class="variation-send-val"></span>
    </div>
    <div class="sound-editor">${soundEditorHTML()}</div>
  `;

  card.querySelector(".btn-drum").addEventListener("click", () => setDrum(ch, !state.parts[ch].drum));
  card.querySelector(".btn-mute").addEventListener("click", () => setMuted(ch, !state.parts[ch].muted));
  card.querySelector(".btn-edit").addEventListener("click", (e) => {
    card.querySelector(".sound-editor").classList.toggle("open");
    e.currentTarget.classList.toggle("active");
  });

  card.querySelector(".bank-msb").addEventListener("change", (e) => {
    state.parts[ch].bankMSB = clamp7(e.target.value);
    applyBankAndProgram(ch);
    renderPartCard(ch);
  });
  card.querySelector(".bank-lsb").addEventListener("change", (e) => {
    state.parts[ch].bankLSB = clamp7(e.target.value);
    applyBankAndProgram(ch);
    renderPartCard(ch);
  });
  card.querySelector(".program-select").addEventListener("change", (e) => {
    state.parts[ch].program = Number(e.target.value);
    sendProgramChange(ch, state.parts[ch].program);
  });
  card.querySelector(".volume").addEventListener("input", (e) => {
    const v = Number(e.target.value);
    state.parts[ch].volume = v;
    card.querySelector(".volume-val").textContent = v;
    if (!state.parts[ch].muted) sendCC(ch, 7, v);
  });
  card.querySelector(".pan").addEventListener("input", (e) => {
    const v = Number(e.target.value);
    state.parts[ch].pan = v;
    card.querySelector(".pan-val").textContent = panLabel(v);
    sendCC(ch, 10, v);
  });
  card.querySelector(".reverb-send").addEventListener("input", (e) => {
    const v = Number(e.target.value);
    state.parts[ch].reverbSend = v;
    card.querySelector(".reverb-send-val").textContent = v;
    sendCC(ch, 91, v);
  });
  card.querySelector(".chorus-send").addEventListener("input", (e) => {
    const v = Number(e.target.value);
    state.parts[ch].chorusSend = v;
    card.querySelector(".chorus-send-val").textContent = v;
    sendCC(ch, 93, v);
  });
  card.querySelector(".variation-send").addEventListener("input", (e) => {
    const v = Number(e.target.value);
    state.parts[ch].variationSend = v;
    card.querySelector(".variation-send-val").textContent = v;
    sendCC(ch, 94, v);
  });

  wireSoundEditor(card, ch);

  return card;
}

function clamp7(v) {
  return Math.max(0, Math.min(127, Number(v) || 0));
}

function initMixer() {
  const grid = document.getElementById("mixerGrid");
  for (let ch = 0; ch < NUM_PARTS; ch++) {
    grid.appendChild(buildPartCard(ch));
    renderPartCard(ch);
  }
}

/* ---------- UI: voice browser ---------- */

let vbPart = 0;

function applyVoiceToPart(ch, bankMSB, bankLSB, program) {
  state.parts[ch].bankMSB = bankMSB;
  state.parts[ch].bankLSB = bankLSB;
  state.parts[ch].program = program;
  applyBankAndProgram(ch);
  renderPartCard(ch);
}

function renderNormalResults() {
  const group = document.getElementById("vbGroup").value;
  const search = document.getElementById("vbSearch").value.trim().toLowerCase();
  const container = document.getElementById("vbNormalResults");
  container.innerHTML = "";
  let count = 0;
  for (const [gi, program, bank, name, elements] of XG_NORMAL_VOICES) {
    if (group !== "" && String(gi) !== group) continue;
    if (search && !name.toLowerCase().includes(search)) continue;
    const row = document.createElement("div");
    row.className = "vb-row";
    const category = bank === 0 ? "GM" : (XG_BANK_CATEGORIES[bank] || `Bank ${bank}`);
    row.innerHTML = `
      <span><span class="vb-name">${name}</span> <span class="vb-meta">— ${XG_VOICE_GROUPS[gi]}, PC${program}</span></span>
      <span class="vb-meta">${category} (LSB ${bank}) · ${elements}-elem</span>`;
    row.addEventListener("click", () => applyVoiceToPart(vbPart, 0, bank, program - 1));
    container.appendChild(row);
    count++;
    if (count >= 300) break; // keeps the DOM light — narrow the search/group to see more
  }
  if (count === 0) container.innerHTML = '<div class="vb-empty">No matches.</div>';
}

function renderSfxResults() {
  const search = document.getElementById("vbSfxSearch").value.trim().toLowerCase();
  const container = document.getElementById("vbSfxResults");
  container.innerHTML = "";
  let count = 0;
  for (const [program, name, elements] of XG_SFX_VOICES) {
    if (search && !name.toLowerCase().includes(search)) continue;
    const row = document.createElement("div");
    row.className = "vb-row";
    row.innerHTML = `<span class="vb-name">${name}</span><span class="vb-meta">PC${program} · ${elements}-elem</span>`;
    row.addEventListener("click", () => applyVoiceToPart(vbPart, 64, 0, program - 1));
    container.appendChild(row);
    count++;
  }
  if (count === 0) container.innerHTML = '<div class="vb-empty">No matches.</div>';
}

function syncKitSelectToPart() {
  const p = state.parts[vbPart];
  const kitSelect = document.getElementById("vbKit");
  const idx = XG_DRUM_KITS.findIndex((k) => k.bank === p.bankMSB && k.program === p.program + 1);
  kitSelect.value = idx >= 0 ? idx : 0;
}

function applyDrumKitSelection(kitIndex) {
  const kit = XG_DRUM_KITS[kitIndex];
  if (!state.parts[vbPart].drum) setDrum(vbPart, true);
  applyVoiceToPart(vbPart, kit.bank, 0, kit.program - 1);
  renderDrumTable();
}

const VB_DRUM_FIELDS = [
  ["pitch", "pitch", 64, "Pitch"],
  ["level", "level", 100, "Level"],
  ["pan", "pan", 64, "Pan"],
  ["rev", "reverbSend", 40, "Rev"],
  ["cho", "chorusSend", 0, "Cho"],
  ["var", "variationSend", 0, "Var"],
];

function drumFieldLabel(shortKey, value) {
  if (shortKey === "pitch") return bipolarLabel(value);
  if (shortKey === "pan") return value === 0 ? "Rnd" : panLabel(value);
  return String(value);
}

function buildDrumTable() {
  const wrap = document.getElementById("vbDrumWrap");
  const table = document.createElement("table");
  table.className = "vb-drum-table";
  table.innerHTML = `<thead><tr><th>Note</th>${VB_DRUM_FIELDS.map(([, , , label]) => `<th>${label}</th>`).join("")}</tr></thead>`;
  const tbody = document.createElement("tbody");
  XG_DRUM_NOTES.forEach((entry) => {
    const tr = document.createElement("tr");
    tr.dataset.note = entry.note;
    const cells = VB_DRUM_FIELDS.map(([shortKey, , def]) =>
      `<td><input type="range" class="vb-drum-${shortKey}" min="0" max="127" value="${def}"><span class="vb-drum-val" data-f="${shortKey}"></span></td>`
    ).join("");
    tr.innerHTML = `<td class="vb-drum-name"></td>${cells}`;
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  wrap.appendChild(table);

  tbody.querySelectorAll("tr").forEach((tr) => {
    const note = Number(tr.dataset.note);
    VB_DRUM_FIELDS.forEach(([shortKey, field, def]) => {
      const slider = tr.querySelector(`.vb-drum-${shortKey}`);
      const label = tr.querySelector(`[data-f="${shortKey}"]`);
      slider.addEventListener("input", () => {
        const v = Number(slider.value);
        const notes = state.parts[vbPart].drumNotes;
        if (!notes[note]) notes[note] = {};
        notes[note][field] = v;
        label.textContent = drumFieldLabel(shortKey, v);
        sendDrumNote(note, field, v);
      });
      slider.addEventListener("dblclick", () => {
        const notes = state.parts[vbPart].drumNotes;
        if (notes[note]) delete notes[note][field];
        slider.value = def;
        label.textContent = drumFieldLabel(shortKey, def);
        sendDrumNote(note, field, def);
      });
    });
  });
}

function renderDrumTable() {
  syncKitSelectToPart();
  const kit = XG_DRUM_KITS[Number(document.getElementById("vbKit").value)];
  const notes = state.parts[vbPart].drumNotes;
  document.querySelectorAll(".vb-drum-table tbody tr").forEach((tr) => {
    const note = Number(tr.dataset.note);
    const entry = XG_DRUM_NOTES.find((n) => n.note === note);
    const name = (entry.overrides && entry.overrides[kit.key]) || entry.standard;
    const nameCell = tr.querySelector(".vb-drum-name");
    nameCell.classList.toggle("vb-drum-empty", !name);
    nameCell.innerHTML = name
      ? `${name}${entry.alt ? `<span class="vb-drum-alt">alt ${entry.alt}</span>` : ""}`
      : "— no sound —";

    const saved = notes[note] || {};
    VB_DRUM_FIELDS.forEach(([shortKey, field, def]) => {
      const v = saved[field] !== undefined ? saved[field] : def;
      tr.querySelector(`.vb-drum-${shortKey}`).value = v;
      tr.querySelector(`[data-f="${shortKey}"]`).textContent = drumFieldLabel(shortKey, v);
    });
  });
}

function initVoiceBrowser() {
  const partSelect = document.getElementById("vbPart");
  for (let ch = 0; ch < NUM_PARTS; ch++) {
    const opt = document.createElement("option");
    opt.value = ch;
    opt.textContent = `Part ${ch + 1}`;
    partSelect.appendChild(opt);
  }
  partSelect.addEventListener("change", () => {
    vbPart = Number(partSelect.value);
    renderDrumTable();
  });

  const groupSelect = document.getElementById("vbGroup");
  const allOpt = document.createElement("option");
  allOpt.value = "";
  allOpt.textContent = "All Groups";
  groupSelect.appendChild(allOpt);
  XG_VOICE_GROUPS.forEach((g, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = g;
    groupSelect.appendChild(opt);
  });
  groupSelect.addEventListener("change", renderNormalResults);
  document.getElementById("vbSearch").addEventListener("input", renderNormalResults);
  document.getElementById("vbSfxSearch").addEventListener("input", renderSfxResults);

  document.querySelectorAll('input[name="vbSource"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const source = document.querySelector('input[name="vbSource"]:checked').value;
      document.getElementById("vbNormalControls").style.display = source === "normal" ? "" : "none";
      document.getElementById("vbNormalResults").style.display = source === "normal" ? "" : "none";
      document.getElementById("vbSfxControls").style.display = source === "sfx" ? "" : "none";
      document.getElementById("vbSfxResults").style.display = source === "sfx" ? "" : "none";
      document.getElementById("vbDrumSection").style.display = source === "drum" ? "" : "none";
      if (source === "drum") renderDrumTable();
    });
  });

  const kitSelect = document.getElementById("vbKit");
  XG_DRUM_KITS.forEach((k, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = `${k.name} (Bank ${k.bank}, PC${k.program})`;
    kitSelect.appendChild(opt);
  });
  kitSelect.addEventListener("change", () => applyDrumKitSelection(Number(kitSelect.value)));

  buildDrumTable();
  renderNormalResults();
  renderSfxResults();
  renderDrumTable();
}

/* ---------- UI: modulation matrix ---------- */

let modMatrixPart = 0;

// Pitch is a restricted-range byte (0x28-0x58, like note shift); filter/amp are
// full-range bipolar; the three LFO-depth columns are unipolar 0-127 unless the
// row's source uses a bipolar LFO depth (Pitch Bend only — see MOD_SOURCES).
function modCellKind(source, target) {
  if (target.key === "pitch") return "semitone";
  if (target.key === "filter" || target.key === "amp") return "bipolar";
  return source.lfoBipolar ? "bipolar-pct" : "unipolar";
}

function modCellRange(kind) {
  return kind === "semitone" ? [0x28, 0x58] : [0, 127];
}

function modCellLabel(kind, value) {
  switch (kind) {
    case "semitone": return `${bipolarLabel(value)} st`;
    case "bipolar-pct": return `${bipolarLabel(value)}%`;
    case "unipolar": return `${value}`;
    default: return bipolarLabel(value);
  }
}

// Diverging (bipolar) cells tint blue above center / red below center, at an
// alpha proportional to |deviation|; unipolar depth cells use a single blue
// hue whose alpha ramps with magnitude. Colors are the dark-mode categorical
// blue/red pair from the dataviz palette, reused as the diverging poles —
// zero deviation/depth means no tint at all (transparent, i.e. "inactive").
function modCellBackground(kind, value) {
  if (kind === "unipolar") {
    const alpha = (value / 127) * 0.55;
    return alpha === 0 ? "transparent" : `rgba(57, 135, 229, ${alpha.toFixed(3)})`;
  }
  const center = 64;
  const dev = value - center;
  if (dev === 0) return "transparent";
  const maxDev = kind === "semitone" ? 24 : 64;
  const alpha = Math.min(1, Math.abs(dev) / maxDev) * 0.55;
  const rgb = dev > 0 ? "57, 135, 229" : "230, 103, 103";
  return `rgba(${rgb}, ${alpha.toFixed(3)})`;
}

function updateModCellDisplay(td, sourceKey, targetKey, value) {
  const src = MOD_SOURCES.find((s) => s.key === sourceKey);
  const target = MOD_TARGETS.find((t) => t.key === targetKey);
  const kind = modCellKind(src, target);
  td.querySelector(".mod-cell-slider").value = value;
  td.querySelector(".mod-cell-val").textContent = modCellLabel(kind, value);
  td.style.background = modCellBackground(kind, value);
}

function renderModMatrixRowCtrl(sourceKey) {
  const src = MOD_SOURCES.find((s) => s.key === sourceKey);
  if (src.ctrlAddr === undefined) return;
  const tr = document.querySelector(`.mod-matrix tr[data-source="${sourceKey}"]`);
  const n = state.parts[modMatrixPart].mod[sourceKey].controllerNumber;
  tr.querySelector(".mod-ctrl-number").value = n;
  tr.querySelector(".mod-ctrl-name").textContent = ccName(n);
}

function renderModMatrix(ch) {
  modMatrixPart = ch;
  MOD_SOURCES.forEach((src) => {
    const tr = document.querySelector(`.mod-matrix tr[data-source="${src.key}"]`);
    if (!tr) return;
    if (src.ctrlAddr !== undefined) renderModMatrixRowCtrl(src.key);
    MOD_TARGETS.forEach((target) => {
      const td = tr.querySelector(`td[data-target="${target.key}"]`);
      updateModCellDisplay(td, src.key, target.key, state.parts[ch].mod[src.key][target.key]);
    });
    // Live Test sliders are momentary, not part of saved state — reset on part switch.
    if (src.test) tr.querySelector(".mod-test-slider").value = src.test.rest;
  });
  document.getElementById("lfoRate").value = state.parts[ch].sound.vibratoRate;
  document.getElementById("lfoRateVal").textContent = bipolarLabel(state.parts[ch].sound.vibratoRate);
  document.getElementById("lfoDelay").value = state.parts[ch].sound.vibratoDelay;
  document.getElementById("lfoDelayVal").textContent = bipolarLabel(state.parts[ch].sound.vibratoDelay);
}

function clearModRow(ch, sourceKey) {
  const src = MOD_SOURCES.find((s) => s.key === sourceKey);
  MOD_TARGETS.forEach((target, i) => {
    const def = src.defaults[i];
    state.parts[ch].mod[sourceKey][target.key] = def;
    sendModParam(ch, sourceKey, target.key, def);
  });
  renderModMatrix(ch);
}

function clearModMatrix(ch) {
  MOD_SOURCES.forEach((src) => clearModRow(ch, src.key));
}

function buildModMatrixTable() {
  const wrap = document.getElementById("modMatrixWrap");
  const table = document.createElement("table");
  table.className = "mod-matrix";

  const thead = document.createElement("thead");
  const groupRow = document.createElement("tr");
  groupRow.innerHTML = `<th></th><th colspan="3" class="mod-group-direct">Direct Control</th><th colspan="3" class="mod-group-lfo">LFO Depth</th><th></th>`;
  const labelRow = document.createElement("tr");
  labelRow.innerHTML = `<th>Source</th>${MOD_TARGETS.map((t) => `<th>${t.label}</th>`).join("")}<th>Live Test</th>`;
  thead.appendChild(groupRow);
  thead.appendChild(labelRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  MOD_SOURCES.forEach((src) => {
    const tr = document.createElement("tr");
    tr.dataset.source = src.key;

    const th = document.createElement("th");
    th.className = "mod-row-label";
    const ctrlHtml = src.ctrlAddr !== undefined
      ? `<div class="mod-ctrl-picker">
           <input type="number" class="mod-ctrl-number" min="0" max="95" list="ccSuggestions">
           <span class="mod-ctrl-name"></span>
         </div>`
      : "";
    th.innerHTML = `<span>${src.label}</span>${ctrlHtml}<button class="btn btn-small mod-row-clear" type="button">Clear</button>`;
    tr.appendChild(th);

    MOD_TARGETS.forEach((target) => {
      const td = document.createElement("td");
      td.className = "mod-cell";
      td.dataset.target = target.key;
      const kind = modCellKind(src, target);
      const [min, max] = modCellRange(kind);
      td.innerHTML = `<input type="range" class="mod-cell-slider" min="${min}" max="${max}"><span class="mod-cell-val"></span>`;
      tr.appendChild(td);
    });

    const testTd = document.createElement("td");
    testTd.className = "mod-test-cell";
    testTd.innerHTML = src.test
      ? `<input type="range" class="mod-test-slider" min="0" max="127" value="${src.test.rest}">`
      : `<span class="mod-test-na">n/a</span>`;
    tr.appendChild(testTd);

    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  wrap.appendChild(table);

  tbody.querySelectorAll("tr").forEach((tr) => {
    const sourceKey = tr.dataset.source;

    tr.querySelector(".mod-row-clear").addEventListener("click", () => clearModRow(modMatrixPart, sourceKey));

    const ctrlInput = tr.querySelector(".mod-ctrl-number");
    if (ctrlInput) {
      ctrlInput.addEventListener("change", () => {
        const v = Math.max(0, Math.min(95, Number(ctrlInput.value) || 0));
        state.parts[modMatrixPart].mod[sourceKey].controllerNumber = v;
        sendModControllerNumber(modMatrixPart, sourceKey, v);
        renderModMatrixRowCtrl(sourceKey);
      });
    }

    const src = MOD_SOURCES.find((s) => s.key === sourceKey);
    const testSlider = tr.querySelector(".mod-test-slider");
    if (testSlider) {
      const sendTest = (v) => {
        switch (src.test.kind) {
          case "cc": sendCC(modMatrixPart, src.test.cc, v); break;
          case "assignable": sendCC(modMatrixPart, state.parts[modMatrixPart].mod[sourceKey].controllerNumber, v); break;
          case "bend": sendPitchBend(modMatrixPart, v); break;
          case "aftertouch": sendChannelAftertouch(modMatrixPart, v); break;
        }
      };
      testSlider.addEventListener("input", () => sendTest(Number(testSlider.value)));
      if (src.test.kind === "bend" || src.test.kind === "aftertouch") {
        const springBack = () => {
          testSlider.value = src.test.rest;
          sendTest(src.test.rest);
        };
        testSlider.addEventListener("mouseup", springBack);
        testSlider.addEventListener("touchend", springBack);
      }
    }

    tr.querySelectorAll(".mod-cell").forEach((td) => {
      const targetKey = td.dataset.target;
      const src = MOD_SOURCES.find((s) => s.key === sourceKey);
      const idx = MOD_TARGETS.findIndex((t) => t.key === targetKey);
      const slider = td.querySelector(".mod-cell-slider");

      slider.addEventListener("input", () => {
        const v = Number(slider.value);
        state.parts[modMatrixPart].mod[sourceKey][targetKey] = v;
        updateModCellDisplay(td, sourceKey, targetKey, v);
        sendModParam(modMatrixPart, sourceKey, targetKey, v);
      });
      slider.addEventListener("dblclick", () => {
        const def = src.defaults[idx];
        state.parts[modMatrixPart].mod[sourceKey][targetKey] = def;
        updateModCellDisplay(td, sourceKey, targetKey, def);
        sendModParam(modMatrixPart, sourceKey, targetKey, def);
      });
    });
  });
}

function initModMatrix() {
  const partSelect = document.getElementById("modPart");
  for (let ch = 0; ch < NUM_PARTS; ch++) {
    const opt = document.createElement("option");
    opt.value = ch;
    opt.textContent = `Part ${ch + 1}`;
    partSelect.appendChild(opt);
  }

  buildModMatrixTable();
  renderModMatrix(0);

  partSelect.addEventListener("change", () => renderModMatrix(Number(partSelect.value)));
  document.getElementById("btnModClearAll").addEventListener("click", () => clearModMatrix(modMatrixPart));

  const lfoRate = document.getElementById("lfoRate");
  lfoRate.addEventListener("input", () => {
    const v = Number(lfoRate.value);
    state.parts[modMatrixPart].sound.vibratoRate = v;
    document.getElementById("lfoRateVal").textContent = bipolarLabel(v);
    sendPartSoundParam(modMatrixPart, "vibratoRate", v);
  });

  const lfoDelay = document.getElementById("lfoDelay");
  lfoDelay.addEventListener("input", () => {
    const v = Number(lfoDelay.value);
    state.parts[modMatrixPart].sound.vibratoDelay = v;
    document.getElementById("lfoDelayVal").textContent = bipolarLabel(v);
    sendPartSoundParam(modMatrixPart, "vibratoDelay", v);
  });
}

/* ---------- Snapshots ---------- */

const SNAPSHOT_STORAGE_KEY = "mu10-snapshots";

function getSnapshots() {
  try {
    return JSON.parse(localStorage.getItem(SNAPSHOT_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveSnapshots(list) {
  localStorage.setItem(SNAPSHOT_STORAGE_KEY, JSON.stringify(list));
}

function captureSnapshot(name) {
  return {
    name,
    timestamp: Date.now(),
    parts: JSON.parse(JSON.stringify(state.parts)),
    variation: JSON.parse(JSON.stringify(state.variation)),
    reverbParams: JSON.parse(JSON.stringify(state.reverbParams)),
    chorusParams: JSON.parse(JSON.stringify(state.chorusParams)),
    variationParams: JSON.parse(JSON.stringify(state.variationParams)),
    reverbIndex: Number(document.getElementById("reverbType").value),
    chorusIndex: Number(document.getElementById("chorusType").value),
    masterVolume: Number(document.getElementById("masterVolume").value),
  };
}

function refreshSnapshotSelect() {
  const select = document.getElementById("snapshotSelect");
  const previous = select.value;
  select.innerHTML = '<option value="">&mdash; none saved &mdash;</option>';
  getSnapshots().forEach((snap, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = snap.name;
    select.appendChild(opt);
  });
  if (previous) select.value = previous;
}

function setSnapshotStatus(text) {
  document.getElementById("snapshotStatus").textContent = text;
}

function applySnapshotToUi(snap) {
  state.parts = JSON.parse(JSON.stringify(snap.parts));
  state.variation = JSON.parse(JSON.stringify(snap.variation));
  state.variationParams = JSON.parse(JSON.stringify(snap.variationParams || {}));
  for (let ch = 0; ch < NUM_PARTS; ch++) renderPartCard(ch);
  renderVariationPanel();
  renderModMatrix(modMatrixPart);
  renderDrumTable();

  state.reverbParams = JSON.parse(JSON.stringify(snap.reverbParams || {}));
  const reverbSelect = document.getElementById("reverbType");
  reverbSelect.value = snap.reverbIndex;
  renderReverbParams();
  state.chorusParams = JSON.parse(JSON.stringify(snap.chorusParams || {}));
  const chorusSelect = document.getElementById("chorusType");
  chorusSelect.value = snap.chorusIndex;
  renderChorusParams();
  const masterVolume = document.getElementById("masterVolume");
  masterVolume.value = snap.masterVolume;
  document.getElementById("masterVolumeVal").textContent = snap.masterVolume;
}

async function sendSnapshotToHardware(snap) {
  // XG System On first, so a snapshot loads correctly even if the module
  // booted into GM/TG300B mode or wasn't reset since power-on. The manual
  // documents ~50ms to execute this message before sending anything else.
  sendXgSystemOn();
  await delay(50);
  sendMasterVolume(snap.masterVolume);
  await delay(15);
  const [, rMsb, rLsb] = REVERB_TYPES[snap.reverbIndex];
  sendReverbType(rMsb, rLsb);
  await delay(15);
  for (const [num, value] of Object.entries(snap.reverbParams || {})) {
    sendReverbParam(Number(num), value);
    await delay(10);
  }
  const [, cMsb, cLsb] = CHORUS_TYPES[snap.chorusIndex];
  sendChorusType(cMsb, cLsb);
  await delay(15);
  for (const [num, value] of Object.entries(snap.chorusParams || {})) {
    sendChorusParam(Number(num), value);
    await delay(10);
  }
  await sendVariationFullState();
  await delay(15);
  for (const [num, value] of Object.entries(snap.variationParams || {})) {
    sendVariationParam(Number(num), value);
    await delay(10);
  }

  for (let ch = 0; ch < NUM_PARTS; ch++) {
    const p = state.parts[ch];
    sendPartMode(ch, p.drum ? 2 : 0);
    await delay(10);
    applyBankAndProgram(ch);
    sendCC(ch, 7, p.muted ? 0 : p.volume);
    sendCC(ch, 10, p.pan);
    sendCC(ch, 91, p.reverbSend);
    sendCC(ch, 93, p.chorusSend);
    sendCC(ch, 94, p.variationSend);
    await delay(10);
    for (const name of Object.keys(PART_SOUND_ADDR)) {
      sendPartSoundParam(ch, name, p.sound[name]);
      await delay(8);
    }
    sendPartDetune(ch, p.sound.detune);
    await delay(8);

    for (const src of MOD_SOURCES) {
      if (src.ctrlAddr !== undefined) {
        sendModControllerNumber(ch, src.key, p.mod[src.key].controllerNumber);
        await delay(8);
      }
      for (const target of MOD_TARGETS) {
        sendModParam(ch, src.key, target.key, p.mod[src.key][target.key]);
        await delay(8);
      }
    }

    for (const [note, fields] of Object.entries(p.drumNotes)) {
      for (const [field, value] of Object.entries(fields)) {
        sendDrumNoteParam(Number(note), DRUM_NOTE_ADDR[field], value);
        await delay(8);
      }
    }
  }
}

function initSnapshotPanel() {
  refreshSnapshotSelect();

  document.getElementById("btnSnapshotSave").addEventListener("click", () => {
    const nameInput = document.getElementById("snapshotName");
    const name = nameInput.value.trim();
    if (!name) {
      setSnapshotStatus("Enter a name before saving.");
      return;
    }
    const list = getSnapshots();
    list.push(captureSnapshot(name));
    saveSnapshots(list);
    refreshSnapshotSelect();
    nameInput.value = "";
    setSnapshotStatus(`Saved "${name}".`);
  });

  document.getElementById("btnSnapshotLoad").addEventListener("click", async () => {
    const select = document.getElementById("snapshotSelect");
    if (select.value === "") return;
    const snap = getSnapshots()[Number(select.value)];
    if (!snap) return;
    applySnapshotToUi(snap);
    setSnapshotStatus(`Sending "${snap.name}" to the MU10...`);
    await sendSnapshotToHardware(snap);
    setSnapshotStatus(`Loaded "${snap.name}".`);
  });

  document.getElementById("btnSnapshotDelete").addEventListener("click", () => {
    const select = document.getElementById("snapshotSelect");
    if (select.value === "") return;
    const list = getSnapshots();
    const [removed] = list.splice(Number(select.value), 1);
    saveSnapshots(list);
    refreshSnapshotSelect();
    if (removed) setSnapshotStatus(`Deleted "${removed.name}".`);
  });

  document.getElementById("btnSnapshotExport").addEventListener("click", () => {
    const select = document.getElementById("snapshotSelect");
    const list = getSnapshots();
    const data = select.value === "" ? list : [list[Number(select.value)]];
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = data.length === 1 ? `${data[0].name}.json` : "mu10-snapshots.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("snapshotImportFile").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const imported = Array.isArray(parsed) ? parsed : [parsed];
      const list = getSnapshots().concat(imported);
      saveSnapshots(list);
      refreshSnapshotSelect();
      setSnapshotStatus(`Imported ${imported.length} snapshot(s).`);
    } catch (err) {
      setSnapshotStatus(`Import failed: ${err.message}`);
    }
    e.target.value = "";
  });
}

/* ---------- UI: virtual keyboard ---------- */

const KEY_START_NOTE = 60; // C4
const KEY_OCTAVES = 2;
const BLACK_OFFSETS = new Set([1, 3, 6, 8, 10]);

const KEYMAP = {
  // lower octave, base = KEY_START_NOTE
  KeyZ: 0, KeyS: 1, KeyX: 2, KeyD: 3, KeyC: 4, KeyV: 5,
  KeyG: 6, KeyB: 7, KeyH: 8, KeyN: 9, KeyJ: 10, KeyM: 11,
  // upper octave, base = KEY_START_NOTE + 12
  KeyQ: 12, Digit2: 13, KeyW: 14, Digit3: 15, KeyE: 16, KeyR: 17,
  Digit5: 18, KeyT: 19, Digit6: 20, KeyY: 21, Digit7: 22, KeyU: 23,
};

const heldByCode = new Map();

function activePartChannel() {
  return Number(document.getElementById("kbPart").value);
}

function currentVelocity() {
  return Number(document.getElementById("kbVelocity").value);
}

function keyElementForNote(note) {
  return document.querySelector(`.key[data-note="${note}"]`);
}

function noteOnFromUi(note) {
  const ch = activePartChannel();
  sendNoteOn(ch, note, currentVelocity());
  const el = keyElementForNote(note);
  if (el) el.classList.add("active");
}

function noteOffFromUi(note) {
  const ch = activePartChannel();
  sendNoteOff(ch, note);
  const el = keyElementForNote(note);
  if (el) el.classList.remove("active");
}

function initKeyboard() {
  const kbPart = document.getElementById("kbPart");
  for (let ch = 0; ch < NUM_PARTS; ch++) {
    const opt = document.createElement("option");
    opt.value = ch;
    opt.textContent = `Part ${ch + 1} (Ch ${ch + 1})`;
    kbPart.appendChild(opt);
  }

  const kbVelocity = document.getElementById("kbVelocity");
  const kbVelocityVal = document.getElementById("kbVelocityVal");
  kbVelocity.addEventListener("input", () => { kbVelocityVal.textContent = kbVelocity.value; });

  document.getElementById("kbSustain").addEventListener("change", (e) => {
    sendCC(activePartChannel(), 64, e.target.checked ? 127 : 0);
  });

  const keyboard = document.getElementById("keyboard");
  const totalSemitones = KEY_OCTAVES * 12;
  for (let s = 0; s <= totalSemitones; s++) {
    const offset = s % 12;
    const isBlack = BLACK_OFFSETS.has(offset);
    const note = KEY_START_NOTE + s;
    const key = document.createElement("div");
    key.className = `key ${isBlack ? "black" : "white"}`;
    key.dataset.note = note;
    key.title = noteName(note);
    keyboard.appendChild(key);

    const start = (e) => { e.preventDefault(); noteOnFromUi(note); };
    const end = (e) => { e.preventDefault(); noteOffFromUi(note); };
    key.addEventListener("mousedown", start);
    key.addEventListener("mouseup", end);
    key.addEventListener("mouseleave", end);
    key.addEventListener("touchstart", start, { passive: false });
    key.addEventListener("touchend", end, { passive: false });
  }

  document.addEventListener("keydown", (e) => {
    if (e.repeat || heldByCode.has(e.code)) return;
    const offset = KEYMAP[e.code];
    if (offset === undefined) return;
    const note = KEY_START_NOTE + offset;
    heldByCode.set(e.code, note);
    noteOnFromUi(note);
  });
  document.addEventListener("keyup", (e) => {
    const note = heldByCode.get(e.code);
    if (note === undefined) return;
    heldByCode.delete(e.code);
    noteOffFromUi(note);
  });
}

/* ---------- MIDI connection ---------- */

function refreshPortLists() {
  const outputSelect = document.getElementById("midiOutput");
  const inputSelect = document.getElementById("midiInput");

  outputSelect.innerHTML = "";
  for (const port of midiAccess.outputs.values()) {
    const opt = document.createElement("option");
    opt.value = port.id;
    opt.textContent = port.name;
    outputSelect.appendChild(opt);
  }
  outputSelect.disabled = outputSelect.options.length === 0;

  inputSelect.innerHTML = "";
  const none = document.createElement("option");
  none.value = "";
  none.textContent = "None";
  inputSelect.appendChild(none);
  for (const port of midiAccess.inputs.values()) {
    const opt = document.createElement("option");
    opt.value = port.id;
    opt.textContent = port.name;
    inputSelect.appendChild(opt);
  }
  inputSelect.disabled = false;

  selectOutput(outputSelect.value);
  selectInput(inputSelect.value);
}

function setStatus(connected) {
  document.getElementById("statusDot").classList.toggle("connected", connected);
}

function selectOutput(id) {
  output = id ? midiAccess.outputs.get(id) : null;
  setStatus(!!output);
}

function selectInput(id) {
  if (input) input.onmidimessage = null;
  input = id ? midiAccess.inputs.get(id) : null;
  if (input) {
    input.onmidimessage = (event) => {
      const data = event.data;
      logMsg(data, "in");
      // Thru: forward channel messages to the active mixer part's channel.
      const status = data[0];
      if (status >= 0x80 && status <= 0xEF) {
        const remapped = (status & 0xF0) | activePartChannel();
        send([remapped, ...data.slice(1)]);
      }
    };
  }
}

let portListenersAttached = false;

async function connect() {
  try {
    midiAccess = await navigator.requestMIDIAccess({ sysex: true });
  } catch (err) {
    alert(`Web MIDI access denied or unavailable: ${err.message}`);
    return;
  }
  refreshPortLists();
  midiAccess.onstatechange = refreshPortLists;

  document.getElementById("midiOutput").disabled = false;
  document.getElementById("midiInput").disabled = false;
  if (!portListenersAttached) {
    document.getElementById("midiOutput").addEventListener("change", (e) => selectOutput(e.target.value));
    document.getElementById("midiInput").addEventListener("change", (e) => selectInput(e.target.value));
    portListenersAttached = true;
  }
}

/* ---------- Init ---------- */

document.getElementById("btnConnect").addEventListener("click", connect);
document.getElementById("btnClearLog").addEventListener("click", () => {
  document.getElementById("log").innerHTML = "";
});

initGlobalPanel();
initVariationPanel();
initMixer();
initVoiceBrowser();
initModMatrix();
initKeyboard();
initSnapshotPanel();

if (!("requestMIDIAccess" in navigator)) {
  alert("Web MIDI API is not available in this browser. Use Chrome, Edge, or Opera over HTTP(S) (not file://).");
}
