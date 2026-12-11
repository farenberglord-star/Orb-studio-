// Пауза/запуск эстафет без правки переменных воркера (просьба владельца 11.12.2026).
// Состояние — D1 shared, ключ "relay-switches": { scout: true, discovery: true } (true = включена). По умолчанию обе включены.
// Переменные SCOUT_RELAY="0" / DISCOVERY_RELAY="0" остаются жёстким аварийным выключателем поверх D1.
const KEY = "relay-switches";
export const TARGETS = ["scout", "discovery"];

async function ensure(env) { await env.DB.prepare("CREATE TABLE IF NOT EXISTS shared (k TEXT PRIMARY KEY, v TEXT NOT NULL, ts INTEGER NOT NULL)").run(); }

export async function getSwitches(env) {
  const def = { scout: true, discovery: true };
  if (!env || !env.DB) return def;
  try {
    await ensure(env);
    const row = await env.DB.prepare("SELECT v FROM shared WHERE k=?1").bind(KEY).first();
    const v = row ? JSON.parse(row.v) : {};
    return { scout: v.scout !== false, discovery: v.discovery !== false };
  } catch { return def; }
}
export async function isPaused(env, which) { return !(await getSwitches(env))[which]; }

// target: all | scout | discovery; action: pause | resume
export async function setSwitches(env, target, action) {
  if (!env || !env.DB) return { ok: false, error: "no D1" };
  if (!["all", ...TARGETS].includes(target)) return { ok: false, error: "target must be all, scout or discovery" };
  if (!["pause", "resume"].includes(action)) return { ok: false, error: "action must be pause or resume" };
  const sw = await getSwitches(env);
  for (const t of TARGETS) if (target === "all" || target === t) sw[t] = action === "resume";
  await ensure(env);
  await env.DB.prepare("INSERT INTO shared (k, v, ts) VALUES (?1, ?2, ?3) ON CONFLICT(k) DO UPDATE SET v=excluded.v, ts=excluded.ts").bind(KEY, JSON.stringify(sw), Date.now()).run();
  return { ok: true, switches: sw };
}

// Страница владельца: кнопки работают только с cookie-сессией (/me), POST на /api/v1/relays/control.
export function controlPage() {
  return `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><meta name=robots content="noindex,nofollow"><title>Эстафеты · Orb Studio</title>
<body style="background:#05070e;color:#e4ebf8;font-family:system-ui,sans-serif;max-width:560px;margin:6vh auto;padding:16px">
<h1 style="font-size:20px">Эстафеты: пауза и запуск</h1><pre id=st style="white-space:pre-wrap;color:#8796b6">загрузка…</pre>
<style>button{background:#15203a;color:#e4ebf8;border:1px solid #2b3b63;border-radius:8px;padding:12px 14px;margin:4px 4px 4px 0;font-size:15px}</style>
<div><b>Обе</b><br><button data-t=all data-a=pause>Пауза</button><button data-t=all data-a=resume>Запуск</button></div>
<div><b>Учёные</b><br><button data-t=scout data-a=pause>Пауза</button><button data-t=scout data-a=resume>Запуск</button><button data-run=scout>Запустить сейчас</button></div>
<div><b>Открытия</b><br><button data-t=discovery data-a=pause>Пауза</button><button data-t=discovery data-a=resume>Запуск</button><button data-run=discovery>Запустить сейчас</button></div>
<script>
const st=document.getElementById("st");
async function show(){const r=await fetch("/api/v1/relays/control",{credentials:"same-origin"});st.textContent=r.ok?JSON.stringify(await r.json(),null,2):"нет доступа: войди через /me";}
document.querySelectorAll("button").forEach(b=>b.onclick=async()=>{
  const body=b.dataset.run?{target:b.dataset.run,action:"run"}:{target:b.dataset.t,action:b.dataset.a};
  const r=await fetch("/api/v1/relays/control",{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
  st.textContent=JSON.stringify(await r.json(),null,2);setTimeout(show,1500);});
show();
</script></body>`;
}
