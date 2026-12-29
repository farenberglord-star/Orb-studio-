// Честный счёт кликов по партнёрским баннерам (29.12.2026, просьба владельца).
// Робот с обычным браузером обходил все ссылки /go/…?from=… — около 20 «человеческих» кликов на каждой странице, даже на тех,
// что люди не открывали. Теперь клик засчитывается человеку, только если этот браузер за последние сутки отправил просмотр
// страницы (/api/v1/hit ставит cookie orb_v = время в секундах, без идентификатора). Иначе — «unconfirmed».
export const VIEW_COOKIE = "orb_v", VIEW_COOKIE_MAX_S = 86400;
export function viewedRecently(request, now = Date.now()) {
  const m = /(?:^|;\s*)orb_v=(\d{9,11})(?:;|$)/.exec((request && request.headers && request.headers.get("cookie")) || "");
  if (!m) return false;
  const age = now / 1000 - Number(m[1]);
  return age >= -300 && age <= VIEW_COOKIE_MAX_S;
}
