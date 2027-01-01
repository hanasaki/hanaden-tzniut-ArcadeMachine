// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (c) 2026 Frederick Bloom
// Cabinet-owned, original short nonmusical sound effects. No assets/network.
"use strict";
(() => {
  const KEY = "ham.preview.sound.v1";
  const MASTER = 0.28, MAX_VOICES = 5;
  const CUES = Object.freeze({
    launch:    {type:"triangle", from:155,to:460,seconds:0.23,peak:0.23,spacing:0.2},
    collect:   {type:"sine",     from:490,to:880,seconds:0.12,peak:0.22,spacing:0.08},
    pulse:     {type:"triangle", from:720,to:105,seconds:0.20,peak:0.21,spacing:0.20},
    collision: {type:"sawtooth", from:135,to:48, seconds:0.24,peak:0.18,spacing:0.25},
    sector:    {type:"triangle", from:265,to:965,seconds:0.32,peak:0.24,spacing:0.25},
    gameOver:  {type:"triangle", from:240,to:45, seconds:0.42,peak:0.23,spacing:0.35}
  });
  const gesture = event => event?.isTrusted === true &&
    ["click","pointerup","keydown"].includes(event.type) && event.repeat !== true;
  function eventCues(before, after) {
    if (!before || !after || !Number.isFinite(before.tick) ||
        !Number.isFinite(after.tick) || after.tick <= before.tick) return [];
    const cues = [];
    // A terminal collision and final collectible use distinct terminal/sector
    // cues, replacing redundant transients rather than layering both.
    if (after.gameOver && !before.gameOver) cues.push("gameOver");
    else if (after.lives < before.lives) cues.push("collision");
    if (after.sector > before.sector) cues.push("sector");
    else if (after.collected > before.collected) cues.push("collect");
    if (after.pulseCooldown > before.pulseCooldown) cues.push("pulse");
    return cues;
  }
  function create(options = {}) {
    const Ctor = options.contextConstructor ?? globalThis.AudioContext ?? globalThis.webkitAudioContext;
    let storage = options.storage;
    if (storage === undefined) { try { storage = globalThis.localStorage; } catch (_) {} }
    let muted = false;
    try { muted = storage?.getItem(KEY) === "off"; } catch (_) {}
    let ctx = null, master = null, resumePending = null, launchToken = 0;
    const active = new Set(), lastCue = new Map();

    function cleanup(voice) {
      active.delete(voice);
      try { voice.osc.disconnect(); } catch (_) {}
      try { voice.gain.disconnect(); } catch (_) {}
    }
    function quiet() {
      for (const voice of [...active]) {
        try { voice.osc.stop(ctx.currentTime); } catch (_) {}
        cleanup(voice);
      }
    }
    function level() {
      try {
        if (master && ctx) master.gain.setValueAtTime(muted ? 0 : MASTER, ctx.currentTime);
      } catch (_) {}
    }
    function play(name) {
      if (muted || !ctx || ctx.state !== "running" || !master) return false;
      const cue = CUES[name];
      if (!cue || active.size >= MAX_VOICES) return false;
      const now = ctx.currentTime;
      if (!Number.isFinite(now) || now - (lastCue.get(name) ?? -Infinity) < cue.spacing) return false;
      let osc, gain, voice;
      try {
        osc = ctx.createOscillator(); gain = ctx.createGain();
        const end = now + cue.seconds;
        osc.type = cue.type;
        osc.frequency.setValueAtTime(cue.from, now);
        osc.frequency.exponentialRampToValueAtTime(cue.to, end);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(cue.peak, now + Math.min(0.014, cue.seconds/4));
        gain.gain.exponentialRampToValueAtTime(0.0001, end);
        osc.connect(gain); gain.connect(master);
        voice = {osc,gain};
        osc.onended = () => cleanup(voice);
        active.add(voice);
        osc.start(now); osc.stop(end + 0.008);
        lastCue.set(name, now);
        return true;
      } catch (_) {
        if (voice) cleanup(voice);
        else { try { osc?.disconnect(); } catch (_) {} try { gain?.disconnect(); } catch (_) {} }
        return false;
      }
    }
    function unlock(event) {
      if (muted || typeof Ctor !== "function" || !gesture(event)) return Promise.resolve(false);
      try {
        if (!ctx || !master || ctx.state === "closed") {
          quiet(); lastCue.clear(); resumePending = null;
          ctx = new Ctor();
          master = ctx.createGain(); master.connect(ctx.destination); level();
        }
        if (ctx.state === "running") return Promise.resolve(true);
        if (resumePending) return resumePending;
        // Calling resume inside the trusted gesture is essential for current
        // browser autoplay restrictions (especially mobile WebKit).
        resumePending = Promise.resolve(ctx.resume())
          .then(() => !muted && ctx?.state === "running", () => false)
          .finally(() => { resumePending = null; });
        return resumePending;
      } catch (_) { return Promise.resolve(false); }
    }
    function setMuted(value, event) {
      if (value !== true && value !== false) return muted;
      muted = value; launchToken++;
      try { storage?.setItem(KEY, muted ? "off" : "on"); } catch (_) {}
      level();
      if (muted) quiet();
      else void unlock(event);
      return muted;
    }
    function launch(event) {
      const token = ++launchToken;
      if (muted || !gesture(event)) return Promise.resolve(false);
      return unlock(event).then(ok => ok && token === launchToken && play("launch"), () => false);
    }
    function observe(before, after) {
      // No context creation and no state mutation; silently ignore sound if
      // playback was restricted or the context suspended. Never queue old cues.
      for (const name of eventCues(before, after)) play(name);
    }
    return Object.freeze({
      get muted(){return muted;},
      get supported(){return typeof Ctor === "function";},
      unlock, launch, observe, setMuted,
      toggle(event){return setMuted(!muted,event);}
    });
  }
  Object.defineProperty(globalThis,"HAMSound",{
    value:Object.freeze({create,eventCues}),writable:false,configurable:false
  });
})();
