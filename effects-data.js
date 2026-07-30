"use strict";

// Effect Data Assign Table (manual page 54) — 8 lookup tables converting a
// raw 0-127 effect-parameter byte to its real-world value. Each table is a
// flat array indexed directly by the data byte: [numericValue, displayString].
const EFFECT_LOOKUP_TABLES = {
  // LFO Frequency (Hz)
  lfoFreq: [[0,"0.00"],[0.04,"0.04"],[0.08,"0.08"],[0.13,"0.13"],[0.17,"0.17"],[0.21,"0.21"],[0.25,"0.25"],[0.29,"0.29"],[0.34,"0.34"],[0.38,"0.38"],[0.42,"0.42"],[0.46,"0.46"],[0.51,"0.51"],[0.55,"0.55"],[0.59,"0.59"],[0.63,"0.63"],[0.67,"0.67"],[0.72,"0.72"],[0.76,"0.76"],[0.8,"0.80"],[0.84,"0.84"],[0.88,"0.88"],[0.93,"0.93"],[0.97,"0.97"],[1.01,"1.01"],[1.05,"1.05"],[1.09,"1.09"],[1.14,"1.14"],[1.18,"1.18"],[1.22,"1.22"],[1.26,"1.26"],[1.3,"1.30"],[1.35,"1.35"],[1.39,"1.39"],[1.43,"1.43"],[1.47,"1.47"],[1.51,"1.51"],[1.56,"1.56"],[1.6,"1.60"],[1.64,"1.64"],[1.68,"1.68"],[1.72,"1.72"],[1.77,"1.77"],[1.81,"1.81"],[1.85,"1.85"],[1.89,"1.89"],[1.94,"1.94"],[1.98,"1.98"],[2.02,"2.02"],[2.06,"2.06"],[2.1,"2.10"],[2.15,"2.15"],[2.19,"2.19"],[2.23,"2.23"],[2.27,"2.27"],[2.31,"2.31"],[2.36,"2.36"],[2.4,"2.40"],[2.44,"2.44"],[2.48,"2.48"],[2.52,"2.52"],[2.57,"2.57"],[2.61,"2.61"],[2.65,"2.65"],[2.69,"2.69"],[2.78,"2.78"],[2.86,"2.86"],[2.94,"2.94"],[3.03,"3.03"],[3.11,"3.11"],[3.2,"3.20"],[3.28,"3.28"],[3.37,"3.37"],[3.45,"3.45"],[3.53,"3.53"],[3.62,"3.62"],[3.7,"3.70"],[3.87,"3.87"],[4.04,"4.04"],[4.21,"4.21"],[4.37,"4.37"],[4.54,"4.54"],[4.71,"4.71"],[4.88,"4.88"],[5.05,"5.05"],[5.22,"5.22"],[5.38,"5.38"],[5.55,"5.55"],[5.72,"5.72"],[6.06,"6.06"],[6.39,"6.39"],[6.73,"6.73"],[7.07,"7.07"],[7.4,"7.40"],[7.74,"7.74"],[8.08,"8.08"],[8.41,"8.41"],[8.75,"8.75"],[9.08,"9.08"],[9.42,"9.42"],[9.76,"9.76"],[10.1,"10.10"],[10.8,"10.80"],[11.4,"11.40"],[12.1,"12.10"],[12.8,"12.80"],[13.5,"13.50"],[14.1,"14.10"],[14.8,"14.80"],[15.5,"15.50"],[16.2,"16.20"],[16.8,"16.80"],[17.5,"17.50"],[18.2,"18.20"],[19.5,"19.50"],[20.9,"20.90"],[22.2,"22.20"],[23.6,"23.60"],[24.9,"24.90"],[26.2,"26.20"],[27.6,"27.60"],[28.9,"28.90"],[30.3,"30.30"],[31.6,"31.60"],[33,"33.00"],[34.3,"34.30"],[37,"37.00"],[39.7,"39.70"]],
  // Modulation Delay Offset (ms)
  modDelay: [[0,"0.0"],[0.1,"0.1"],[0.2,"0.2"],[0.3,"0.3"],[0.4,"0.4"],[0.5,"0.5"],[0.6,"0.6"],[0.7,"0.7"],[0.8,"0.8"],[0.9,"0.9"],[1,"1.0"],[1.1,"1.1"],[1.2,"1.2"],[1.3,"1.3"],[1.4,"1.4"],[1.5,"1.5"],[1.6,"1.6"],[1.7,"1.7"],[1.8,"1.8"],[1.9,"1.9"],[2,"2.0"],[2.1,"2.1"],[2.2,"2.2"],[2.3,"2.3"],[2.4,"2.4"],[2.5,"2.5"],[2.6,"2.6"],[2.7,"2.7"],[2.8,"2.8"],[2.9,"2.9"],[3,"3.0"],[3.1,"3.1"],[3.2,"3.2"],[3.3,"3.3"],[3.4,"3.4"],[3.5,"3.5"],[3.6,"3.6"],[3.7,"3.7"],[3.8,"3.8"],[3.9,"3.9"],[4,"4.0"],[4.1,"4.1"],[4.2,"4.2"],[4.3,"4.3"],[4.4,"4.4"],[4.5,"4.5"],[4.6,"4.6"],[4.7,"4.7"],[4.8,"4.8"],[4.9,"4.9"],[5,"5.0"],[5.1,"5.1"],[5.2,"5.2"],[5.3,"5.3"],[5.4,"5.4"],[5.5,"5.5"],[5.6,"5.6"],[5.7,"5.7"],[5.8,"5.8"],[5.9,"5.9"],[6,"6.0"],[6.1,"6.1"],[6.2,"6.2"],[6.3,"6.3"],[6.4,"6.4"],[6.5,"6.5"],[6.6,"6.6"],[6.7,"6.7"],[6.8,"6.8"],[6.9,"6.9"],[7,"7.0"],[7.1,"7.1"],[7.2,"7.2"],[7.3,"7.3"],[7.4,"7.4"],[7.5,"7.5"],[7.6,"7.6"],[7.7,"7.7"],[7.8,"7.8"],[7.9,"7.9"],[8,"8.0"],[8.1,"8.1"],[8.2,"8.2"],[8.3,"8.3"],[8.4,"8.4"],[8.5,"8.5"],[8.6,"8.6"],[8.7,"8.7"],[8.8,"8.8"],[8.9,"8.9"],[9,"9.0"],[9.1,"9.1"],[9.2,"9.2"],[9.3,"9.3"],[9.4,"9.4"],[9.5,"9.5"],[9.6,"9.6"],[9.7,"9.7"],[9.8,"9.8"],[9.9,"9.9"],[10,"10.0"],[11.1,"11.1"],[12.2,"12.2"],[13.3,"13.3"],[14.4,"14.4"],[15.5,"15.5"],[17.1,"17.1"],[18.6,"18.6"],[20.2,"20.2"],[21.8,"21.8"],[23.3,"23.3"],[24.9,"24.9"],[26.5,"26.5"],[28,"28.0"],[29.6,"29.6"],[31.2,"31.2"],[32.8,"32.8"],[34.3,"34.3"],[35.9,"35.9"],[37.5,"37.5"],[39,"39.0"],[40.6,"40.6"],[42.2,"42.2"],[43.7,"43.7"],[45.3,"45.3"],[46.9,"46.9"],[48.4,"48.4"],[50,"50.0"]],
  // EQ Frequency (Hz)
  eqFreq: [[20,"THRU(20)"],[22,"22"],[25,"25"],[28,"28"],[32,"32"],[36,"36"],[40,"40"],[45,"45"],[50,"50"],[56,"56"],[63,"63"],[70,"70"],[80,"80"],[90,"90"],[100,"100"],[110,"110"],[125,"125"],[140,"140"],[160,"160"],[180,"180"],[200,"200"],[225,"225"],[250,"250"],[280,"280"],[315,"315"],[355,"355"],[400,"400"],[450,"450"],[500,"500"],[560,"560"],[630,"630"],[700,"700"],[800,"800"],[900,"900"],[1000.0,"1.0k"],[1100.0,"1.1k"],[1200.0,"1.2k"],[1400.0,"1.4k"],[1600.0,"1.6k"],[1800.0,"1.8k"],[2000.0,"2.0k"],[2200.0,"2.2k"],[2500.0,"2.5k"],[2800.0,"2.8k"],[3200.0,"3.2k"],[3600.0,"3.6k"],[4000.0,"4.0k"],[4500.0,"4.5k"],[5000.0,"5.0k"],[5600.0,"5.6k"],[6300.0,"6.3k"],[7000.0,"7.0k"],[8000.0,"8.0k"],[9000.0,"9.0k"],[10000.0,"10.0k"],[11000.0,"11.0k"],[12000.0,"12.0k"],[14000.0,"14.0k"],[16000.0,"16.0k"],[18000.0,"18.0k"],[20000.0,"THRU(20.0k)"]],
  // Reverb Time (s)
  reverbTime: [[0.3,"0.3"],[0.4,"0.4"],[0.5,"0.5"],[0.6,"0.6"],[0.7,"0.7"],[0.8,"0.8"],[0.9,"0.9"],[1,"1.0"],[1.1,"1.1"],[1.2,"1.2"],[1.3,"1.3"],[1.4,"1.4"],[1.5,"1.5"],[1.6,"1.6"],[1.7,"1.7"],[1.8,"1.8"],[1.9,"1.9"],[2,"2.0"],[2.1,"2.1"],[2.2,"2.2"],[2.3,"2.3"],[2.4,"2.4"],[2.5,"2.5"],[2.6,"2.6"],[2.7,"2.7"],[2.8,"2.8"],[2.9,"2.9"],[3,"3.0"],[3.1,"3.1"],[3.2,"3.2"],[3.3,"3.3"],[3.4,"3.4"],[3.5,"3.5"],[3.6,"3.6"],[3.7,"3.7"],[3.8,"3.8"],[3.9,"3.9"],[4,"4.0"],[4.1,"4.1"],[4.2,"4.2"],[4.3,"4.3"],[4.4,"4.4"],[4.5,"4.5"],[4.6,"4.6"],[4.7,"4.7"],[4.8,"4.8"],[4.9,"4.9"],[5,"5.0"],[5.5,"5.5"],[6,"6.0"],[6.5,"6.5"],[7,"7.0"],[7.5,"7.5"],[8,"8.0"],[8.5,"8.5"],[9,"9.0"],[9.5,"9.5"],[10,"10.0"],[11,"11.0"],[12,"12.0"],[13,"13.0"],[14,"14.0"],[15,"15.0"],[16,"16.0"],[17,"17.0"],[18,"18.0"],[19,"19.0"],[20,"20.0"],[25,"25.0"],[30,"30.0"]],
  // Delay Time (ms)
  delayTime: [[0.1,"0.1"],[1.7,"1.7"],[3.2,"3.2"],[4.8,"4.8"],[6.4,"6.4"],[8,"8.0"],[9.5,"9.5"],[11.1,"11.1"],[12.7,"12.7"],[14.3,"14.3"],[15.8,"15.8"],[17.4,"17.4"],[19,"19.0"],[20.6,"20.6"],[22.1,"22.1"],[23.7,"23.7"],[25.3,"25.3"],[26.9,"26.9"],[28.4,"28.4"],[30,"30.0"],[31.6,"31.6"],[33.2,"33.2"],[34.7,"34.7"],[36.3,"36.3"],[37.9,"37.9"],[39.5,"39.5"],[41,"41.0"],[42.6,"42.6"],[44.2,"44.2"],[45.7,"45.7"],[47.3,"47.3"],[48.9,"48.9"],[50.5,"50.5"],[52,"52.0"],[53.6,"53.6"],[55.2,"55.2"],[56.8,"56.8"],[58.3,"58.3"],[59.9,"59.9"],[61.5,"61.5"],[63.1,"63.1"],[64.6,"64.6"],[66.2,"66.2"],[67.8,"67.8"],[69.4,"69.4"],[70.9,"70.9"],[72.5,"72.5"],[74.1,"74.1"],[75.7,"75.7"],[77.2,"77.2"],[78.8,"78.8"],[80.4,"80.4"],[81.9,"81.9"],[83.5,"83.5"],[85.1,"85.1"],[86.7,"86.7"],[88.2,"88.2"],[89.8,"89.8"],[91.4,"91.4"],[93,"93.0"],[94.5,"94.5"],[96.1,"96.1"],[97.7,"97.7"],[99.3,"99.3"],[100.8,"100.8"],[102.4,"102.4"],[104,"104.0"],[105.6,"105.6"],[107.1,"107.1"],[108.7,"108.7"],[110.3,"110.3"],[111.9,"111.9"],[113.4,"113.4"],[115,"115.0"],[116.6,"116.6"],[118.2,"118.2"],[119.7,"119.7"],[121.3,"121.3"],[122.9,"122.9"],[124.4,"124.4"],[126,"126.0"],[127.6,"127.6"],[129.2,"129.2"],[130.7,"130.7"],[132.3,"132.3"],[133.9,"133.9"],[135.5,"135.5"],[137,"137.0"],[138.6,"138.6"],[140.2,"140.2"],[141.8,"141.8"],[143.3,"143.3"],[144.9,"144.9"],[146.5,"146.5"],[148.1,"148.1"],[149.6,"149.6"],[151.2,"151.2"],[152.8,"152.8"],[154.4,"154.4"],[155.9,"155.9"],[157.5,"157.5"],[159.1,"159.1"],[160.6,"160.6"],[162.2,"162.2"],[163.8,"163.8"],[165.4,"165.4"],[166.9,"166.9"],[168.5,"168.5"],[170.1,"170.1"],[171.7,"171.7"],[173.2,"173.2"],[174.8,"174.8"],[176.4,"176.4"],[178,"178.0"],[179.5,"179.5"],[181.1,"181.1"],[182.7,"182.7"],[184.3,"184.3"],[185.8,"185.8"],[187.4,"187.4"],[189,"189.0"],[190.6,"190.6"],[192.1,"192.1"],[193.7,"193.7"],[195.3,"195.3"],[196.9,"196.9"],[198.4,"198.4"],[200,"200.0"]],
  // Room Size (m)
  roomSize: [[0.1,"0.1"],[0.3,"0.3"],[0.4,"0.4"],[0.6,"0.6"],[0.7,"0.7"],[0.9,"0.9"],[1,"1.0"],[1.2,"1.2"],[1.4,"1.4"],[1.5,"1.5"],[1.7,"1.7"],[1.8,"1.8"],[2,"2.0"],[2.1,"2.1"],[2.3,"2.3"],[2.5,"2.5"],[2.6,"2.6"],[2.8,"2.8"],[2.9,"2.9"],[3.1,"3.1"],[3.2,"3.2"],[3.4,"3.4"],[3.5,"3.5"],[3.7,"3.7"],[3.9,"3.9"],[4,"4.0"],[4.2,"4.2"],[4.3,"4.3"],[4.5,"4.5"],[4.6,"4.6"],[4.8,"4.8"],[5,"5.0"],[5.1,"5.1"],[5.3,"5.3"],[5.4,"5.4"],[5.6,"5.6"],[5.7,"5.7"],[5.9,"5.9"],[6.1,"6.1"],[6.2,"6.2"],[6.4,"6.4"],[6.5,"6.5"],[6.7,"6.7"],[6.8,"6.8"],[7,"7.0"]],
  // Delay Time (ms) [Karaoke]
  karaokeDelay: [[0.1,"0.1"],[3.2,"3.2"],[6.4,"6.4"],[9.5,"9.5"],[12.7,"12.7"],[15.8,"15.8"],[19,"19.0"],[22.1,"22.1"],[25.3,"25.3"],[28.4,"28.4"],[31.6,"31.6"],[34.7,"34.7"],[37.9,"37.9"],[41,"41.0"],[44.2,"44.2"],[47.3,"47.3"],[50.5,"50.5"],[53.6,"53.6"],[56.8,"56.8"],[59.9,"59.9"],[63.1,"63.1"],[66.2,"66.2"],[69.4,"69.4"],[72.5,"72.5"],[75.7,"75.7"],[78.8,"78.8"],[82,"82.0"],[85.1,"85.1"],[88.3,"88.3"],[91.4,"91.4"],[94.6,"94.6"],[97.7,"97.7"],[100.9,"100.9"],[104,"104.0"],[107.2,"107.2"],[110.3,"110.3"],[113.5,"113.5"],[116.6,"116.6"],[119.8,"119.8"],[122.9,"122.9"],[126.1,"126.1"],[129.2,"129.2"],[132.4,"132.4"],[135.5,"135.5"],[138.6,"138.6"],[141.8,"141.8"],[144.9,"144.9"],[148.1,"148.1"],[151.2,"151.2"],[154.4,"154.4"],[157.5,"157.5"],[160.7,"160.7"],[163.8,"163.8"],[167,"167.0"],[170.1,"170.1"],[173.3,"173.3"],[176.4,"176.4"],[179.6,"179.6"],[182.7,"182.7"],[185.9,"185.9"],[189,"189.0"],[192.2,"192.2"],[195.3,"195.3"],[198.5,"198.5"],[201.6,"201.6"],[204.8,"204.8"],[207.9,"207.9"],[211.1,"211.1"],[214.2,"214.2"],[217.4,"217.4"],[220.5,"220.5"],[223.7,"223.7"],[226.8,"226.8"],[230,"230.0"],[233.1,"233.1"],[236.3,"236.3"],[239.4,"239.4"],[242.6,"242.6"],[245.7,"245.7"],[248.9,"248.9"],[252,"252.0"],[255.2,"255.2"],[258.3,"258.3"],[261.5,"261.5"],[264.6,"264.6"],[267.7,"267.7"],[270.9,"270.9"],[274,"274.0"],[277.2,"277.2"],[280.3,"280.3"],[283.5,"283.5"],[286.6,"286.6"],[289.8,"289.8"],[292.9,"292.9"],[296.1,"296.1"],[299.2,"299.2"],[302.4,"302.4"],[305.5,"305.5"],[308.7,"308.7"],[311.8,"311.8"],[315,"315.0"],[318.1,"318.1"],[321.3,"321.3"],[324.4,"324.4"],[327.6,"327.6"],[330.7,"330.7"],[333.9,"333.9"],[337,"337.0"],[340.2,"340.2"],[343.3,"343.3"],[346.5,"346.5"],[349.6,"349.6"],[352.8,"352.8"],[355.9,"355.9"],[359.1,"359.1"],[362.2,"362.2"],[365.4,"365.4"],[368.5,"368.5"],[371.7,"371.7"],[374.8,"374.8"],[378,"378.0"],[381.1,"381.1"],[384.3,"384.3"],[387.4,"387.4"],[390.6,"390.6"],[393.7,"393.7"],[396.9,"396.9"],[400,"400.0"]],
  // Reverb Width/Depth/Height (m)
  reverbDim: [[0.5,"0.5"],[0.8,"0.8"],[1,"1.0"],[1.3,"1.3"],[1.5,"1.5"],[1.8,"1.8"],[2,"2.0"],[2.3,"2.3"],[2.6,"2.6"],[2.8,"2.8"],[3.1,"3.1"],[3.3,"3.3"],[3.6,"3.6"],[3.9,"3.9"],[4.1,"4.1"],[4.4,"4.4"],[4.6,"4.6"],[4.9,"4.9"],[5.2,"5.2"],[5.4,"5.4"],[5.7,"5.7"],[5.9,"5.9"],[6.2,"6.2"],[6.5,"6.5"],[6.7,"6.7"],[7,"7.0"],[7.2,"7.2"],[7.5,"7.5"],[7.8,"7.8"],[8,"8.0"],[8.3,"8.3"],[8.6,"8.6"],[8.8,"8.8"],[9.1,"9.1"],[9.4,"9.4"],[9.6,"9.6"],[9.9,"9.9"],[10.2,"10.2"],[10.4,"10.4"],[10.7,"10.7"],[11,"11.0"],[11.2,"11.2"],[11.5,"11.5"],[11.8,"11.8"],[12.1,"12.1"],[12.3,"12.3"],[12.6,"12.6"],[12.9,"12.9"],[13.1,"13.1"],[13.4,"13.4"],[13.7,"13.7"],[14,"14.0"],[14.2,"14.2"],[14.5,"14.5"],[14.8,"14.8"],[15.1,"15.1"],[15.4,"15.4"],[15.6,"15.6"],[15.9,"15.9"],[16.2,"16.2"],[16.5,"16.5"],[16.8,"16.8"],[17.1,"17.1"],[17.3,"17.3"],[17.6,"17.6"],[17.9,"17.9"],[18.2,"18.2"],[18.5,"18.5"],[18.8,"18.8"],[19.1,"19.1"],[19.4,"19.4"],[19.7,"19.7"],[20,"20.0"],[20.2,"20.2"],[20.5,"20.5"],[20.8,"20.8"],[21.1,"21.1"],[21.4,"21.4"],[21.7,"21.7"],[22,"22.0"],[22.4,"22.4"],[22.7,"22.7"],[23,"23.0"],[23.3,"23.3"],[23.6,"23.6"],[23.9,"23.9"],[24.2,"24.2"],[24.5,"24.5"],[24.9,"24.9"],[25.2,"25.2"],[25.5,"25.5"],[25.8,"25.8"],[26.1,"26.1"],[26.5,"26.5"],[26.8,"26.8"],[27.1,"27.1"],[27.5,"27.5"],[27.8,"27.8"],[28.1,"28.1"],[28.5,"28.5"],[28.8,"28.8"],[29.2,"29.2"],[29.5,"29.5"],[29.9,"29.9"],[30.2,"30.2"]],
};

// Effect Parameter List (manual pages 51-53) — per-family definitions of what
// each of the 16 generic PARAMETER slots means for a given effect type.
// `encoding`: "lookup" (byte indexes an EFFECT_LOOKUP_TABLES array),
// "raw" (plain byte, optionally a narrower min/max), "bipolar" (the app's
// usual centered-at-64 display, byte range given by min/max — several of
// these use 1-127 rather than 0-127). `ac1: true` marks parameters the
// manual flags as controllable by Assignable Controller 1; that's shown as
// a badge only for now — effects are global/system-wide while the Mod
// Matrix's AC1/AC2 are per-part, and it's not yet confirmed these are the
// same controller.
const REVERB_PARAM_FAMILIES = {
  // HALL 1/2, ROOM 1/2/3, STAGE 1/2, PLATE
  basic: [
    { num: 1, label: "Reverb Time", encoding: "lookup", table: "reverbTime" },
    { num: 2, label: "Diffusion", encoding: "raw", min: 0, max: 10 },
    { num: 3, label: "Initial Delay", encoding: "lookup", table: "delayTime", min: 0, max: 63 },
    { num: 4, label: "HPF Cutoff", encoding: "lookup", table: "eqFreq", min: 0, max: 52 },
    { num: 5, label: "LPF Cutoff", encoding: "lookup", table: "eqFreq", min: 34, max: 60 },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
    { num: 11, label: "Rev Delay", encoding: "lookup", table: "delayTime", min: 0, max: 63 },
    { num: 12, label: "Density", encoding: "raw", min: 0, max: 3 },
    { num: 13, label: "Er/Rev Balance", encoding: "raw", min: 1, max: 127 },
    { num: 15, label: "Feedback Level", encoding: "bipolar", min: 1, max: 127 },
  ],
  // WHITE ROOM, TUNNEL, BASEMENT — same as basic, plus room-dimension params
  room: [
    { num: 1, label: "Reverb Time", encoding: "lookup", table: "reverbTime" },
    { num: 2, label: "Diffusion", encoding: "raw", min: 0, max: 10 },
    { num: 3, label: "Initial Delay", encoding: "lookup", table: "delayTime", min: 0, max: 63 },
    { num: 4, label: "HPF Cutoff", encoding: "lookup", table: "eqFreq", min: 0, max: 52 },
    { num: 5, label: "LPF Cutoff", encoding: "lookup", table: "eqFreq", min: 34, max: 60 },
    { num: 6, label: "Width", encoding: "lookup", table: "reverbDim" },
    { num: 7, label: "Height", encoding: "lookup", table: "reverbDim" },
    { num: 8, label: "Depth", encoding: "lookup", table: "reverbDim" },
    { num: 9, label: "Wall Vary", encoding: "raw", min: 0, max: 30 },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
    { num: 11, label: "Rev Delay", encoding: "lookup", table: "delayTime", min: 0, max: 63 },
    { num: 12, label: "Density", encoding: "raw", min: 0, max: 3 },
    { num: 13, label: "Er/Rev Balance", encoding: "raw", min: 1, max: 127 },
    { num: 15, label: "Feedback Level", encoding: "bipolar", min: 1, max: 127 },
  ],
};

// Maps each REVERB_TYPES entry name (app.js) to its REVERB_PARAM_FAMILIES key.
const REVERB_TYPE_FAMILY = {
  "Hall 1": "basic", "Hall 2": "basic",
  "Room 1": "basic", "Room 2": "basic", "Room 3": "basic",
  "Stage 1": "basic", "Stage 2": "basic",
  "Plate": "basic",
  "White Room": "room", "Tunnel": "room", "Basement": "room",
};

// "bipolar" params below use the app's centered-at-64 convention, scaled by
// `scale` (e.g. EQ Gain: byte 52-76, center 64 = 0dB, +-12dB range = scale 1;
// Flanger's LFO Phase Difference: byte 4-124, center 64 = 0deg, 3deg/step =
// scale 3) and labelled with `unit`. "enum" params render as a <select> from
// `options` ([{ label }]), value = option index.
const CHORUS_PARAM_FAMILIES = {
  // CHORUS 1-4, CELESTE 1-4
  chorus: [
    { num: 1, label: "LFO Frequency", encoding: "lookup", table: "lfoFreq" },
    { num: 2, label: "LFO PM Depth", encoding: "raw", min: 0, max: 127 },
    { num: 3, label: "Feedback Level", encoding: "bipolar", min: 1, max: 127 },
    { num: 4, label: "Delay Offset", encoding: "lookup", table: "modDelay" },
    { num: 6, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 7, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 8, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 9, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
    { num: 15, label: "Input Mode", encoding: "enum", options: [{ label: "Mono" }, { label: "Stereo" }] },
  ],
  // FLANGER 1, 2 (Flanger 3, the stereo variant, is Variation-only)
  flanger: [
    { num: 1, label: "LFO Frequency", encoding: "lookup", table: "lfoFreq" },
    { num: 2, label: "LFO Depth", encoding: "raw", min: 0, max: 127 },
    { num: 3, label: "Feedback Level", encoding: "bipolar", min: 1, max: 127 },
    { num: 4, label: "Delay Offset", encoding: "lookup", table: "modDelay", min: 0, max: 63 },
    { num: 6, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 7, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 8, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 9, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
    { num: 14, label: "LFO Phase Difference", encoding: "bipolar", min: 4, max: 124, scale: 3, unit: "deg" },
  ],
  symphonic: [
    { num: 1, label: "LFO Frequency", encoding: "lookup", table: "lfoFreq" },
    { num: 2, label: "LFO Depth", encoding: "raw", min: 0, max: 127 },
    { num: 3, label: "Delay Offset", encoding: "raw", min: 0, max: 127 },
    { num: 6, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 7, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 8, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 9, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
  ],
};

// Maps each CHORUS_TYPES entry name (app.js) to its CHORUS_PARAM_FAMILIES key.
const CHORUS_TYPE_FAMILY = {
  "Chorus 1": "chorus", "Chorus 2": "chorus", "Chorus 3": "chorus", "Chorus 4": "chorus",
  "Celeste 1": "chorus", "Celeste 2": "chorus", "Celeste 3": "chorus", "Celeste 4": "chorus",
  "Flanger 1": "flanger", "Flanger 2": "flanger",
  "Symphonic": "symphonic",
};

// Variation parameter families not shared with Reverb/Chorus. Unlike those
// two, Variation's PARAMETER 1-10 are each 2 bytes (MSB/LSB, true 14-bit
// values) at Table 1-3 — see sendVariationParam() in app.js. Most families
// below only use the 0-127 range (so the MSB byte is always 0), but the
// delay-time families (delayLCR, delayLR, echo, crossDelay) use the full
// 14-bit range for delay times up to 715.0ms, stored here in raw 0.1ms units
// (scale: 0.1) same as High Damp elsewhere.
const VARIATION_ONLY_FAMILIES = {
  // EARLY REF 1, 2
  earlyRef: [
    { num: 1, label: "Type", encoding: "enum", options: [{ label: "S-H" }, { label: "L-H" }, { label: "Rdm" }, { label: "Rvs" }, { label: "Plt" }, { label: "Spr" }] },
    { num: 2, label: "Room Size", encoding: "lookup", table: "roomSize" },
    { num: 3, label: "Diffusion", encoding: "raw", min: 0, max: 10 },
    { num: 4, label: "Initial Delay", encoding: "lookup", table: "delayTime", min: 0, max: 63 },
    { num: 5, label: "Feedback Level", encoding: "bipolar", min: 1, max: 127 },
    { num: 6, label: "HPF Cutoff", encoding: "lookup", table: "eqFreq", min: 0, max: 52 },
    { num: 7, label: "LPF Cutoff", encoding: "lookup", table: "eqFreq", min: 34, max: 60 },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
    { num: 11, label: "Liveness", encoding: "raw", min: 0, max: 10 },
    { num: 12, label: "Density", encoding: "raw", min: 0, max: 3 },
    { num: 13, label: "High Damp", encoding: "raw", min: 1, max: 10, scale: 0.1 },
  ],
  // GATE REVERB, REVERSE GATE
  gateReverb: [
    { num: 1, label: "Type", encoding: "enum", options: [{ label: "Type A" }, { label: "Type B" }] },
    { num: 2, label: "Room Size", encoding: "lookup", table: "roomSize" },
    { num: 3, label: "Diffusion", encoding: "raw", min: 0, max: 10 },
    { num: 4, label: "Initial Delay", encoding: "lookup", table: "delayTime", min: 0, max: 63 },
    { num: 5, label: "Feedback Level", encoding: "bipolar", min: 1, max: 127 },
    { num: 6, label: "HPF Cutoff", encoding: "lookup", table: "eqFreq", min: 0, max: 52 },
    { num: 7, label: "LPF Cutoff", encoding: "lookup", table: "eqFreq", min: 34, max: 60 },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
    { num: 11, label: "Liveness", encoding: "raw", min: 0, max: 10 },
    { num: 12, label: "Density", encoding: "raw", min: 0, max: 3 },
    { num: 13, label: "High Damp", encoding: "raw", min: 1, max: 10, scale: 0.1 },
  ],
  // KARAOKE 1, 2, 3
  karaoke: [
    { num: 1, label: "Delay Time", encoding: "lookup", table: "karaokeDelay" },
    { num: 2, label: "Feedback Level", encoding: "bipolar", min: 1, max: 127 },
    { num: 3, label: "HPF Cutoff", encoding: "lookup", table: "eqFreq", min: 0, max: 52 },
    { num: 4, label: "LPF Cutoff", encoding: "lookup", table: "eqFreq", min: 34, max: 60 },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
  ],
  // ROTARY SPEAKER — AC1 controls rotation speed (LFO Frequency), per the
  // manual's own description of this type, not Dry/Wet like most others.
  rotary: [
    { num: 1, label: "LFO Frequency", encoding: "lookup", table: "lfoFreq", ac1: true },
    { num: 2, label: "LFO Depth", encoding: "raw", min: 0, max: 127 },
    { num: 6, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 7, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 8, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 9, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127 },
  ],
  tremolo: [
    { num: 1, label: "LFO Frequency", encoding: "lookup", table: "lfoFreq", ac1: true },
    { num: 2, label: "AM Depth", encoding: "raw", min: 0, max: 127 },
    { num: 3, label: "PM Depth", encoding: "raw", min: 0, max: 127 },
    { num: 6, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 7, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 8, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 9, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 14, label: "LFO Phase Difference", encoding: "bipolar", min: 4, max: 124, scale: 3, unit: "deg" },
    { num: 15, label: "Input Mode", encoding: "enum", options: [{ label: "Mono" }, { label: "Stereo" }] },
  ],
  autoPan: [
    { num: 1, label: "LFO Frequency", encoding: "lookup", table: "lfoFreq", ac1: true },
    { num: 2, label: "L/R Depth", encoding: "raw", min: 0, max: 127 },
    { num: 3, label: "F/R Depth", encoding: "raw", min: 0, max: 127 },
    { num: 4, label: "Pan Direction", encoding: "enum", options: [{ label: "L<->R" }, { label: "L->R" }, { label: "L<-R" }, { label: "L turn" }, { label: "R turn" }, { label: "L/R" }] },
    { num: 6, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 7, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 8, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 9, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
  ],
  // PHASER 1, 2 — LFO Phase Difference (13) only has an effect on Phaser 2,
  // but the address is shared, so it's shown for both.
  phaser: [
    { num: 1, label: "LFO Frequency", encoding: "lookup", table: "lfoFreq" },
    { num: 2, label: "LFO Depth", encoding: "raw", min: 0, max: 127 },
    { num: 3, label: "Phase Shift Offset", encoding: "raw", min: 0, max: 127 },
    { num: 4, label: "Feedback Level", encoding: "bipolar", min: 1, max: 127 },
    { num: 6, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 7, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 8, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 9, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
    { num: 11, label: "Stage", encoding: "raw", min: 3, max: 10 },
    { num: 12, label: "Diffusion (Mono/Stereo)", encoding: "enum", options: [{ label: "Mono" }, { label: "Stereo" }] },
    { num: 13, label: "LFO Phase Difference (Phaser 2 only)", encoding: "bipolar", min: 4, max: 124, scale: 3, unit: "deg" },
  ],
  // DISTORTION, OVERDRIVE
  distortion: [
    { num: 1, label: "Drive", encoding: "raw", min: 0, max: 127, ac1: true },
    { num: 2, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 3, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 4, label: "LPF Cutoff", encoding: "lookup", table: "eqFreq", min: 34, max: 60 },
    { num: 5, label: "Output Level", encoding: "raw", min: 0, max: 127 },
    { num: 7, label: "EQ Mid Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 54 },
    { num: 8, label: "EQ Mid Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 9, label: "EQ Mid Width", encoding: "raw", min: 10, max: 120, scale: 0.1 },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127 },
    { num: 11, label: "Edge (mild to sharp)", encoding: "raw", min: 0, max: 127 },
  ],
  ampSim: [
    { num: 1, label: "Drive", encoding: "raw", min: 0, max: 127, ac1: true },
    { num: 2, label: "Amp Type", encoding: "enum", options: [{ label: "Off" }, { label: "Stack" }, { label: "Combo" }, { label: "Tube" }] },
    { num: 3, label: "LPF Cutoff", encoding: "lookup", table: "eqFreq", min: 34, max: 60 },
    { num: 4, label: "Output Level", encoding: "raw", min: 0, max: 127 },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127 },
    { num: 11, label: "Edge (mild to sharp)", encoding: "raw", min: 0, max: 127 },
  ],
  pitchChange: [
    { num: 1, label: "Pitch", encoding: "bipolar", min: 40, max: 88, unit: " st" },
    { num: 2, label: "Initial Delay", encoding: "raw", min: 0, max: 127 },
    { num: 3, label: "Fine", encoding: "bipolar", min: 14, max: 114, unit: " cents" },
    { num: 6, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 7, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 8, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 9, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
  ],
  eq3: [
    { num: 1, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 2, label: "EQ Mid Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 54 },
    { num: 3, label: "EQ Mid Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 4, label: "EQ Mid Width", encoding: "raw", min: 10, max: 120, scale: 0.1 },
    { num: 5, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 6, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 7, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
  ],
  eq2: [
    { num: 1, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 2, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 3, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 4, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
  ],
  autoWah: [
    { num: 1, label: "LFO Frequency", encoding: "lookup", table: "lfoFreq" },
    { num: 2, label: "LFO Depth", encoding: "raw", min: 0, max: 127 },
    { num: 3, label: "Cutoff Frequency Offset", encoding: "raw", min: 0, max: 127, ac1: true },
    { num: 4, label: "Resonance", encoding: "raw", min: 10, max: 120, scale: 0.1 },
    { num: 6, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 7, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 8, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 9, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127 },
  ],
  // DELAY L, C, R — delay times stored in raw 0.1ms units (1-7150 = 0.1-715.0ms).
  delayLCR: [
    { num: 1, label: "Lch Delay", encoding: "raw", min: 1, max: 7150, scale: 0.1, unit: "ms" },
    { num: 2, label: "Rch Delay", encoding: "raw", min: 1, max: 7150, scale: 0.1, unit: "ms" },
    { num: 3, label: "Cch Delay", encoding: "raw", min: 1, max: 7150, scale: 0.1, unit: "ms" },
    { num: 4, label: "Feedback Delay", encoding: "raw", min: 1, max: 7150, scale: 0.1, unit: "ms" },
    { num: 5, label: "Feedback Level", encoding: "bipolar", min: 1, max: 127 },
    { num: 6, label: "Cch Level", encoding: "raw", min: 0, max: 127 },
    { num: 7, label: "High Damp", encoding: "raw", min: 1, max: 10, scale: 0.1 },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
    { num: 13, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 14, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 15, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 16, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
  ],
  // DELAY L, R
  delayLR: [
    { num: 1, label: "Lch Delay", encoding: "raw", min: 1, max: 7150, scale: 0.1, unit: "ms" },
    { num: 2, label: "Rch Delay", encoding: "raw", min: 1, max: 7150, scale: 0.1, unit: "ms" },
    { num: 3, label: "Feedback Delay 1", encoding: "raw", min: 1, max: 7150, scale: 0.1, unit: "ms" },
    { num: 4, label: "Feedback Delay 2", encoding: "raw", min: 1, max: 7150, scale: 0.1, unit: "ms" },
    { num: 5, label: "Feedback Level", encoding: "bipolar", min: 1, max: 127 },
    { num: 6, label: "High Damp", encoding: "raw", min: 1, max: 10, scale: 0.1 },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
    { num: 13, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 14, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 15, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 16, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
  ],
  // ECHO — delay times stored in raw 0.1ms units (1-3550 = 0.1-355.0ms).
  echo: [
    { num: 1, label: "Lch Delay1", encoding: "raw", min: 1, max: 3550, scale: 0.1, unit: "ms" },
    { num: 2, label: "Lch Feedback Level", encoding: "bipolar", min: 1, max: 127 },
    { num: 3, label: "Rch Delay1", encoding: "raw", min: 1, max: 3550, scale: 0.1, unit: "ms" },
    { num: 4, label: "Rch Feedback Level", encoding: "bipolar", min: 1, max: 127 },
    { num: 5, label: "High Damp", encoding: "raw", min: 1, max: 10, scale: 0.1 },
    { num: 6, label: "Lch Delay2", encoding: "raw", min: 1, max: 3550, scale: 0.1, unit: "ms" },
    { num: 7, label: "Rch Delay2", encoding: "raw", min: 1, max: 3550, scale: 0.1, unit: "ms" },
    { num: 8, label: "Delay2 Level", encoding: "raw", min: 0, max: 127 },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
    { num: 13, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 14, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 15, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 16, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
  ],
  // CROSS DELAY
  crossDelay: [
    { num: 1, label: "L->R Delay", encoding: "raw", min: 1, max: 3550, scale: 0.1, unit: "ms" },
    { num: 2, label: "R->L Delay", encoding: "raw", min: 1, max: 3550, scale: 0.1, unit: "ms" },
    { num: 3, label: "Feedback Level", encoding: "bipolar", min: 1, max: 127 },
    { num: 4, label: "Input Select", encoding: "enum", options: [{ label: "L" }, { label: "R" }, { label: "L&R" }] },
    { num: 5, label: "High Damp", encoding: "raw", min: 1, max: 10, scale: 0.1 },
    { num: 10, label: "Dry/Wet", encoding: "raw", min: 1, max: 127, ac1: true },
    { num: 13, label: "EQ Low Frequency", encoding: "lookup", table: "eqFreq", min: 8, max: 40 },
    { num: 14, label: "EQ Low Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
    { num: 15, label: "EQ High Frequency", encoding: "lookup", table: "eqFreq", min: 28, max: 58 },
    { num: 16, label: "EQ High Gain", encoding: "bipolar", min: 52, max: 76, unit: "dB" },
  ],
};

// Combines the families unique to Variation with the ones it shares with
// Reverb (Hall/Room/Stage/Plate) and Chorus (Chorus/Celeste, Flanger,
// Symphonic) into one lookup keyed by family name.
const VARIATION_PARAM_FAMILIES = {
  ...VARIATION_ONLY_FAMILIES,
  reverbBasic: REVERB_PARAM_FAMILIES.basic,
  chorus: CHORUS_PARAM_FAMILIES.chorus,
  flanger: CHORUS_PARAM_FAMILIES.flanger,
  symphonic: CHORUS_PARAM_FAMILIES.symphonic,
};

// Maps each VARIATION_TYPES entry name (app.js) to its VARIATION_PARAM_FAMILIES
// key. No Effect / Thru have no parameters.
const VARIATION_TYPE_FAMILY = {
  "Hall 1": "reverbBasic", "Hall 2": "reverbBasic",
  "Room 1": "reverbBasic", "Room 2": "reverbBasic", "Room 3": "reverbBasic",
  "Stage 1": "reverbBasic", "Stage 2": "reverbBasic",
  "Plate": "reverbBasic",
  "Delay L, C, R": "delayLCR",
  "Delay L, R": "delayLR",
  "Echo": "echo",
  "Cross Delay": "crossDelay",
  "Early Ref 1": "earlyRef", "Early Ref 2": "earlyRef",
  "Gate Reverb": "gateReverb", "Reverse Gate": "gateReverb",
  "Karaoke 1": "karaoke", "Karaoke 2": "karaoke", "Karaoke 3": "karaoke",
  "Chorus 1": "chorus", "Chorus 2": "chorus", "Chorus 3": "chorus", "Chorus 4": "chorus",
  "Celeste 1": "chorus", "Celeste 2": "chorus", "Celeste 3": "chorus", "Celeste 4": "chorus",
  "Flanger 1": "flanger", "Flanger 2": "flanger", "Flanger 3": "flanger",
  "Symphonic": "symphonic",
  "Rotary Speaker": "rotary",
  "Tremolo": "tremolo",
  "Auto Pan": "autoPan",
  "Phaser 1": "phaser", "Phaser 2": "phaser",
  "Distortion": "distortion", "Over Drive": "distortion",
  "Amp Simulator": "ampSim",
  "3-Band EQ (Mono)": "eq3",
  "2-Band EQ (Stereo)": "eq2",
  "Auto Wah (LFO)": "autoWah",
  "Pitch Change": "pitchChange",
};
