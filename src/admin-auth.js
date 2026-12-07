// Вход в админку: сессия в cookie (HttpOnly, Secure, SameSite=Strict) или заголовок. Ключ в адресе (?key=) больше не принимается.
// Зависимости (sharedGet/sharedPut) передаются снаружи, чтобы модуль проверялся тестом без базы.
// Сам ключ лежит в D1 (shared, "admin-key") как и раньше; здесь он только сравнивается, в код и в ответы не попадает.

export const SESSION_COOKIE = "orb_admin";
export const SESSION_HOURS = 12;
export const MAX_FAILS = 8; // неудачных попыток входа
export const FAIL_WINDOW_MS = 15 * 60e3; // за 15 минут с одного адреса

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
export async function sha256(s) { return hex(await crypto.subtle.digest("SHA-256", enc.encode(String(s)))); }
export function randomToken() { return hex(crypto.getRandomValues(new Uint8Array(32))); }
// сравнение за постоянное время
export function safeEqual(a, b) {
  a = String(a || ""); b = String(b || "");
  let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
}

export function readCookie(request, name) {
  const m = (request.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
  return m ? m[1] : "";
}
// ключ только из заголовков: X-Admin-Key или Authorization: Bearer
export function headerKey(request) {
  const a = request.headers.get("authorization") || "";
  const m = a.match(/^Bearer\s+(.+)$/i);
  return (m && m[1].trim()) || request.headers.get("x-admin-key") || "";
}
export function clientId(request) {
  return request.headers.get("cf-connecting-ip") || "unknown";
}

async function keyMatches(deps, key) {
  if (!key) return false;
  const k = await deps.sharedGet("admin-key");
  return !!(k && k.key && safeEqual(k.key, key));
}

// лимит неудачных попыток: считаем по хэшу адреса, самого адреса не храним
export async function failState(deps, request, now = Date.now()) {
  const id = (await sha256("admin-fail|" + clientId(request))).slice(0, 24);
  const all = (await deps.sharedGet("admin-fails")) || {};
  const rec = all[id] || { n: 0, t: now };
  if (now - rec.t > FAIL_WINDOW_MS) { rec.n = 0; rec.t = now; }
  return { id, all, rec, blocked: rec.n >= MAX_FAILS, retry_after: Math.max(1, Math.ceil((rec.t + FAIL_WINDOW_MS - now) / 1000)) };
}
async function noteFail(deps, st, now = Date.now()) {
  st.rec.n += 1; if (st.rec.n === 1) st.rec.t = now;
  st.all[st.id] = st.rec;
  for (const k of Object.keys(st.all)) if (now - st.all[k].t > FAIL_WINDOW_MS) delete st.all[k];
  await deps.sharedPut("admin-fails", st.all);
}
async function clearFails(deps, st) {
  if (st.all[st.id]) { delete st.all[st.id]; await deps.sharedPut("admin-fails", st.all); }
}

// Проверка запроса к админ-адресу. Возвращает { ok, via, status?, retry_after? }.
export async function adminAuth(deps, request, now = Date.now()) {
  const st = await failState(deps, request, now);
  if (st.blocked) return { ok: false, status: 429, retry_after: st.retry_after };
  const hk = headerKey(request);
  if (hk) {
    if (await keyMatches(deps, hk)) return { ok: true, via: "header" };
    await noteFail(deps, st, now);
    return { ok: false, status: 403 };
  }
  const tok = readCookie(request, SESSION_COOKIE);
  if (tok) {
    const sessions = (await deps.sharedGet("admin-sessions")) || {};
    const s = sessions[await sha256(tok)];
    if (s && s.exp > now) {
      // запросы с cookie, меняющие данные, принимаем только со своего сайта (защита от чужих форм)
      if (request.method !== "GET" && request.method !== "HEAD") {
        const origin = request.headers.get("origin");
        if (origin && origin !== new URL(request.url).origin) return { ok: false, status: 403 };
      }
      return { ok: true, via: "session" };
    }
  }
  return { ok: false, status: 403 };
}

// Вход по ключу: создаёт сессию. Возвращает { ok, cookie } или { ok:false, status, retry_after }.
export async function adminLogin(deps, request, key, now = Date.now()) {
  const st = await failState(deps, request, now);
  if (st.blocked) return { ok: false, status: 429, retry_after: st.retry_after };
  if (!(await keyMatches(deps, key))) { await noteFail(deps, st, now); return { ok: false, status: 403 }; }
  await clearFails(deps, st);
  const token = randomToken();
  const sessions = (await deps.sharedGet("admin-sessions")) || {};
  for (const h of Object.keys(sessions)) if (sessions[h].exp <= now) delete sessions[h];
  sessions[await sha256(token)] = { exp: now + SESSION_HOURS * 3600e3 };
  await deps.sharedPut("admin-sessions", sessions);
  return { ok: true, cookie: sessionCookie(token, SESSION_HOURS * 3600) };
}
export async function adminLogout(deps, request) {
  const tok = readCookie(request, SESSION_COOKIE);
  if (tok) {
    const sessions = (await deps.sharedGet("admin-sessions")) || {};
    delete sessions[await sha256(tok)];
    await deps.sharedPut("admin-sessions", sessions);
  }
  return sessionCookie("", 0);
}
export function sessionCookie(value, maxAge) {
  return `${SESSION_COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Strict`;
}

// Только свой домен: адрес возврата после входа должен быть путём на этом же сайте
export function safeNext(next) {
  next = String(next || "");
  return /^\/(?![/\\])[\w\-./?=&%]*$/.test(next) ? next : "/admin";
}

export function loginPage(next, message) {
  const n = safeNext(next).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const msg = message ? `<p style="color:#ff5d7a">${String(message).replace(/[<>&]/g, "")}</p>` : "";
  return `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><meta name=robots content="noindex,nofollow"><title>Вход · Orb Studio</title>
<body style="background:#05070e;color:#e4ebf8;font-family:system-ui,sans-serif;max-width:420px;margin:12vh auto;padding:16px"><h1 style="font-size:20px">Вход для владельца</h1>${msg}
<form method=post action="/api/v1/admin/login"><input type=hidden name=next value="${n}"><input type=password name=key autocomplete=current-password placeholder="Ключ" required autofocus style="width:100%;font:inherit;padding:10px;border-radius:8px;border:1px solid #1b2944;background:#0b1222;color:inherit"><button style="margin-top:10px;font:inherit;padding:10px 16px;border-radius:8px;border:1px solid #6fe6ff;background:transparent;color:#6fe6ff">Войти</button></form>
<p style="color:#8796b6;font-size:13px">Ключ вводится здесь и не попадает в адрес страницы. Сессия на ${SESSION_HOURS} часов.</p></body>`;
}
