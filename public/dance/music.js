// Background music: our own Suno instrumental "Cold Meridian" (loop), via Web Audio. Starts only after a tap. Decoration only.
export const TRACK = { title: "Cold Meridian", by: "Orb Studio (made with Suno, 22.11.2026)", url: "/dance/cold-meridian-loop.mp3", bpm: 152, halfTime: 2, loopSec: 50.526, measured: "librosa 0.11 beat_track + tempo, median inter-beat interval 0.395 s" };
export function createMusic(track = TRACK) {
  let ctx = null, buf = null, src = null, loading = null, on = false, muted = false, t0 = 0, lastAccent = -1;
  const N = {}, cache = new Map(), period = (60 / track.bpm) * track.halfTime; // seconds per dance beat (half-time, 76/min)
  async function load() {
    const AC = window.AudioContext || window.webkitAudioContext; ctx = new AC();
    const r = await fetch(track.url); if (!r.ok) throw new Error("audio " + r.status); buf = await ctx.decodeAudioData(await r.arrayBuffer());
    N.master = ctx.createGain(); N.master.gain.value = 0.85;
    N.state = ctx.createGain(); N.accent = ctx.createGain();
    N.shelf = ctx.createBiquadFilter(); N.shelf.type = "highshelf"; N.shelf.frequency.value = 3000; N.shelf.gain.value = 0;
    N.lp = ctx.createBiquadFilter(); N.lp.type = "lowpass"; N.lp.frequency.value = 20000; N.lp.Q.value = 0.5;
    N.delay = ctx.createDelay(2); N.delay.delayTime.value = 0.9; N.fb = ctx.createGain(); N.fb.gain.value = 0.35; N.wet = ctx.createGain(); N.wet.gain.value = 0;
    N.state.connect(N.accent); N.accent.connect(N.shelf); N.shelf.connect(N.lp); N.lp.connect(N.master);
    N.lp.connect(N.delay); N.delay.connect(N.fb); N.fb.connect(N.delay); N.delay.connect(N.wet); N.wet.connect(N.master); N.master.connect(ctx.destination);
  }
  function set(name, param, v, tc) { if (cache.get(name) === v) return; cache.set(name, v); param.setTargetAtTime(v, ctx.currentTime, tc); }
  function ping(at) { // soft accent on the pointing gesture: quiet sine bell + small swell
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = 880; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.06, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.9);
    o.connect(g); g.connect(N.master); o.start(at); o.stop(at + 1);
    N.accent.gain.setTargetAtTime(1.15, at, 0.05); N.accent.gain.setTargetAtTime(1, at + 0.35, 0.2);
  }
  const api = {
    get on() { return on; }, get muted() { return muted; },
    async play() {
      if (!ctx) await (loading || (loading = load()));
      if (ctx.state === "suspended") await ctx.resume();
      if (src) return; src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; src.loopStart = 0; src.loopEnd = Math.min(track.loopSec, buf.duration);
      src.connect(N.state); t0 = ctx.currentTime + 0.05; src.start(t0); on = true; cache.clear();
    },
    stop() { if (src) { try { src.stop(); } catch (e) {} src.disconnect(); src = null; } on = false; },
    setMuted(m) { muted = m; if (ctx) N.master.gain.setTargetAtTime(m ? 0 : 0.85, ctx.currentTime, 0.05); },
    suspend() { if (ctx && on) ctx.suspend(); }, resume() { if (ctx && on) ctx.resume(); },
    beats() { if (!on || !ctx || ctx.state !== "running") return null; const pos = ctx.currentTime - t0 - (ctx.outputLatency || ctx.baseLatency || 0); return Math.max(0, pos) / period; },
    update(score, t) { // per-frame state behaviour
      if (!on || !ctx || !score) return;
      const st = score.state, loop = score.keyframes[score.keyframes.length - 1].time || 1, tt = t % loop;
      let g = 1, f = 20000, sh = 0, w = 0, tc = 0.25;
      if (st === "exaggerated") { const acc = tt < 667; g = acc ? 1.25 : 0.72; f = acc ? 20000 : 3500; sh = acc ? 6 : -3; tc = 0.03; }
      else if (st === "no_data") { g = 0.05; f = 450; tc = 0.4; }
      else if (st === "old_as_new") { w = 0.55; }
      else if (st === "source_found") { const cyc = Math.floor(t / loop); if (tt >= 1334 && tt < 1600 && lastAccent !== cyc) { lastAccent = cyc; ping(ctx.currentTime); } }
      set("g", N.state.gain, g, tc); set("f", N.lp.frequency, f, tc); set("sh", N.shelf.gain, sh, tc); set("w", N.wet.gain, w, 0.3);
      const d = score.echo && score.echo.on ? Math.min(1.9, score.echo.delay_ms / 1000 / score.playback.speed.value) : 0.9; set("d", N.delay.delayTime, Math.round(d * 1000) / 1000, 0.1);
    }
  };
  window.__orbMusic = api; return api;
}
