// Orb Studio dance score: passport -> score. Same code runs in the browser and in build.mjs (Node).
// Format based on Microsoft LabanotationSuite gesture JSON (keyframes: time + body parts with dir/lvl, MIT)
// and the four Laban Effort factors (Weight, Space, Time, Flow). Values are -1..1, poles named in "means".
export const METHOD = { name: "Orb Studio news passport, method", link: "https://orbstudio.org/tools/method" };
export const BASED_ON = [
  { name: "Microsoft LabanotationSuite gesture JSON (time + head/elbow/wrist dir/lvl)", url: "https://github.com/microsoft/LabanotationSuite", license: "MIT", spec: "https://github.com/microsoft/gestureBotDesignKit/blob/main/src/Labanotation/GestureFormat.json" },
  { name: "Laban Effort factors: Weight, Space, Time, Flow (Laban Movement Analysis)", url: "https://en.wikipedia.org/wiki/Laban_movement_analysis", license: "theory, no code" },
  { name: "threejs-osc-dance: control dance by small JSON messages (idea only, no code copied)", url: "https://github.com/bntre/threejs-osc-dance", license: "MIT" }
];
export const STATES = ["confirmed", "exaggerated", "no_data", "source_found", "old_as_new"];
export const LABELS = {
  confirmed:    { ru: "Подтверждено", de: "Bestätigt", en: "Confirmed" },
  exaggerated:  { ru: "Преувеличено", de: "Übertrieben", en: "Exaggerated" },
  no_data:      { ru: "Данных нет: проверять нечего или не найдено", de: "Keine Daten: nichts prüfbar oder nichts gefunden", en: "No data: nothing checkable or nothing found" },
  source_found: { ru: "Первоисточник найден", de: "Ursprungsquelle gefunden", en: "Original source found" },
  old_as_new:   { ru: "Старое под видом нового", de: "Altes als neu verkauft", en: "Old news presented as new" }
};
const R = { head: { dir: "Forward", lvl: "Normal" }, relbow: { dir: "Place", lvl: "Low" }, rwrist: { dir: "Place", lvl: "Low" }, lelbow: { dir: "Place", lvl: "Low" }, lwrist: { dir: "Place", lvl: "Low" } };
const k = (time, o = {}) => { const f = { time }; for (const p of Object.keys(R)) f[p] = { dur: 1, ...(o[p] || R[p]) }; return f; };
const P = (dir, lvl) => ({ dir, lvl });
// Keyframes: dancer's own right/left (Labanotation convention). Dancer faces the viewer, so "Left" points to the right side of the screen, where the source panel is.
export const KEYFRAMES = {
  confirmed: [
    k(0,    { relbow: P("RightForward","Low"), rwrist: P("Forward","Normal"), lelbow: P("LeftForward","Low"), lwrist: P("Forward","Normal") }),
    k(667,  { relbow: P("Right","Normal"), rwrist: P("RightForward","High"), lwrist: P("Forward","Low") }),
    k(1333, { relbow: P("RightForward","Low"), rwrist: P("Forward","Normal"), lelbow: P("LeftForward","Low"), lwrist: P("Forward","Normal") }),
    k(2000, { lelbow: P("Left","Normal"), lwrist: P("LeftForward","High"), rwrist: P("Forward","Low") }),
    k(2667, { relbow: P("RightForward","Low"), rwrist: P("Forward","Normal"), lelbow: P("LeftForward","Low"), lwrist: P("Forward","Normal") })
  ],
  exaggerated: [
    k(0),
    k(222,  { relbow: P("Right","High"), rwrist: P("Right","High"), lelbow: P("Left","High"), lwrist: P("Left","High"), head: P("Forward","High") }),
    k(444,  { relbow: P("RightForward","Normal"), rwrist: P("Forward","High"), lelbow: P("Left","Normal"), lwrist: P("LeftBack","High") }),
    k(667,  { relbow: P("Place","High"), rwrist: P("Place","High"), lelbow: P("Left","Low"), lwrist: P("Left","Low") }),
    k(1334),
    k(2668)
  ],
  no_data: [ k(0), k(4002) ],
  source_found: [
    k(0),
    k(1334, { lelbow: P("Left","Normal"), lwrist: P("Left","Normal"), head: P("LeftForward","Normal") }),
    k(2668, { lelbow: P("Left","Normal"), lwrist: P("Left","Normal"), head: P("LeftForward","Normal") }),
    k(3335),
    k(4002)
  ],
  old_as_new: [
    k(0),
    k(667,  { relbow: P("Right","Normal"), rwrist: P("Place","High") }),
    k(1334, { relbow: P("Right","Normal"), rwrist: P("RightForward","High") }),
    k(2001),
    k(4002)
  ]
};
const r2 = (x) => Math.round(x * 100) / 100;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const param = (value, field, passportValue, rule, means) => ({ value: r2(value), ...(means ? { means } : {}), passport_field: field, passport_value: passportValue === undefined ? null : passportValue, rule, source: METHOD });

export function selectState(p) {
  if (!p || p.status !== "ok") return { state: "no_data", why: "status != ok" };
  const f = p.final || {}, c = f.counts || {}, n = c.checkable || 0, v = f.verdict || null;
  if (!n || v === "not_checked" || v === "nothing_to_check") return { state: "no_data", why: "final.counts.checkable = 0 or verdict " + v };
  if (p.freshness && p.freshness.old_as_new) return { state: "old_as_new", why: "freshness.old_as_new = true" };
  const ex = ((c.exaggerated || 0) + (c.contradicted || 0)) / n;
  if (v === "partly_exaggerated" || v === "contains_errors" || ex > 0) return { state: "exaggerated", why: "final.verdict " + v + ", exaggerated+contradicted share " + r2(ex) };
  if (p.original_source && p.original_source.url && p.original_source.link_verified !== false) return { state: "source_found", why: "original_source.url present, link_verified != false" };
  if (v === "mostly_confirmed" || (c.confirmed || 0) / n >= 0.6) return { state: "confirmed", why: "final.verdict " + v + ", confirmed share " + r2((c.confirmed || 0) / n) };
  return { state: "no_data", why: "mostly unverified: final.verdict " + v };
}

export function passportToScore(p, opts = {}) {
  const sel = selectState(p), st = sel.state;
  const f = (p && p.final) || {}, c = f.counts || {}, n = c.checkable || 0;
  const conf = n ? (c.confirmed || 0) / n : 0, ex = n ? ((c.exaggerated || 0) + (c.contradicted || 0)) / n : 0, unv = n ? (c.unverified || 0) / n : 0;
  const still = st === "no_data";
  const hasSrc = !!(p && p.original_source && p.original_source.url);
  const time = still ? -1 : clamp(-0.6 + 1.6 * ex, -1, 1);
  const effort = {
    time:   param(time, "final.counts.exaggerated + contradicted / checkable", n ? { exaggerated: c.exaggerated || 0, contradicted: c.contradicted || 0, checkable: n } : null, still ? "no data -> -1 (sustained, almost still)" : "-0.6 + 1.6 * share", "-1 sustained ... +1 sudden"),
    weight: param(still ? -1 : clamp(-0.4 + 1.2 * ex, -1, 1), "final.counts.exaggerated + contradicted / checkable", n ? r2(ex) : null, still ? "no data -> -1 (light)" : "-0.4 + 1.2 * share", "-1 light ... +1 strong"),
    space:  param(hasSrc ? 0.9 : still ? -0.5 : clamp(-0.3 + 0.6 * conf, -1, 1), hasSrc ? "original_source.url" : "final.counts.confirmed / checkable", hasSrc ? p.original_source.url : (n ? r2(conf) : null), hasSrc ? "source found -> 0.9 (direct, points at it)" : "-0.3 + 0.6 * confirmed share", "-1 indirect ... +1 direct"),
    flow:   param(still ? 0.6 : clamp(-0.6 + 1.2 * unv, -1, 1), "final.counts.unverified / checkable", n ? r2(unv) : null, still ? "no data -> 0.6 (bound, held back)" : "-0.6 + 1.2 * unverified share", "-1 free ... +1 bound")
  };
  const playback = {
    speed:      param(still ? 0.25 : 0.8 + 0.4 * conf, "final.counts.confirmed / checkable", n ? r2(conf) : null, still ? "no data -> 0.25" : "0.8 + 0.4 * confirmed share (even tempo)"),
    amplitude:  param(still ? 0.05 : 0.35 + 0.65 * ex, "final.counts.exaggerated + contradicted / checkable", n ? r2(ex) : null, still ? "no data -> 0.05" : "0.35 + 0.65 * share"),
    smoothness: param(1 - (time + 1) / 2, "derived from effort.time", null, "1 - (effort.time + 1) / 2")
  };
  const PATTERN = { confirmed: "step_touch", exaggerated: "lunge_return", no_data: "stand", source_found: "step_toward_source", old_as_new: "step_hold" };
  const body = {
    pattern:    { value: PATTERN[st], passport_field: "state (see state_rule)", passport_value: st, rule: "one lower-body pattern per state: legs, hips and torso", source: METHOD },
    stride:     param(still ? 0 : hasSrc ? 0.22 : 0.12 + 0.3 * ex, hasSrc ? "original_source.url" : "final.counts.exaggerated + contradicted / checkable", hasSrc ? p.original_source.url : (n ? r2(ex) : null), still ? "no data -> 0 (feet stay)" : hasSrc ? "source found -> 0.22 m step toward the source panel" : "0.12 + 0.3 * share (metres)"),
    knee_bend:  param(still ? 0.01 : 0.03 + 0.05 * conf + 0.1 * ex, "final.counts (confirmed and exaggerated shares)", n ? { confirmed: r2(conf), exaggerated: r2(ex) } : null, still ? "no data -> 0.01" : "0.03 + 0.05 * confirmed + 0.1 * exaggerated (metres of hip drop)"),
    torso_turn: param(hasSrc ? 0.35 : 0, "original_source.url", hasSrc ? p.original_source.url : null, hasSrc ? "source found -> torso turns 0.35 rad toward the source panel" : "no source -> 0")
  };
  const fr = (p && p.freshness) || {};
  const echo = st === "old_as_new"
    ? { on: true, delay_ms: 900, opacity: 0.35, passport_field: "freshness.old_as_new, freshness.earlier_date", passport_value: { old_as_new: true, earlier_date: fr.earlier_date || null }, rule: "old news -> a delayed ghost repeats the last gesture", source: METHOD }
    : { on: false, passport_field: "freshness.old_as_new", passport_value: !!fr.old_as_new, source: METHOD };
  const gesture_target = st === "source_found"
    ? { to: "source_panel", side: "dancer_left_screen_right", passport_field: "original_source.url", passport_value: p.original_source.url, link_verified: p.original_source.link_verified !== false, source: METHOD }
    : null;
  const ns = (p && (p.original_source && p.original_source.url ? { name: p.original_source.name || p.original_source.url, url: p.original_source.url } : p.url ? { name: (p.source && p.source.name) || p.url, url: p.url } : null)) || null;
  return {
    format: "orb-dance-score/0.1",
    reference: false,
    state: st,
    state_rule: { passport_fields: "status, final.verdict, final.counts, freshness.old_as_new, original_source", why: sel.why, order: "no_data > old_as_new > exaggerated > source_found > confirmed" },
    label: LABELS[st],
    news_source: ns,
    passport_verdict: f.verdict || null,
    effort, playback, body, echo, gesture_target,
    keyframes_unit: "ms at speed 1 (1 beat = 667 ms; with music on, 1 beat = one half-time beat of the track, 76 per minute)",
    keyframes_note: "keyframes = upper body (Microsoft format: head, elbows, wrists). Legs, hips and torso follow body.pattern with stride, knee_bend and torso_turn.",
    keyframes: KEYFRAMES[st],
    based_on: BASED_ON,
    note: "The dance shows how well the news held up in the passport. It is a second channel next to the text, not a verdict on truth.",
    ...(opts.generated ? { generated: opts.generated } : {})
  };
}
