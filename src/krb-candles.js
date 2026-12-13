// Живые свечи для фона баннера Kraken (13.12.2026, просьба владельца): месячные свечи XRP/EUR с Kraken.
// Kraken не отдаёт месячный интервал, поэтому берём недельные (interval=10080) и складываем в календарные месяцы (UTC).
export const KRB_PAIR = "XRPEUR";
export const KRB_MONTHS = 30;

// rows — строки Kraken [time_s, open, high, low, close, vwap, volume, count]; возвращает [{ t, o, h, l, c }] по месяцам.
export function monthlyCandles(rows, months = KRB_MONTHS) {
  const out = [];
  for (const r of rows || []) {
    const o = +r[1], h = +r[2], l = +r[3], c = +r[4];
    if (!(o > 0 && h > 0 && l > 0 && c > 0)) continue;
    const d = new Date(r[0] * 1000), t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
    const m = out[out.length - 1];
    if (m && m.t === t) { m.h = Math.max(m.h, h); m.l = Math.min(m.l, l); m.c = c; }
    else out.push({ t, o, h, l, c });
  }
  return out.slice(-months);
}

export async function krbCandles(fetchImpl = fetch) {
  try {
    const r = await fetchImpl(`https://api.kraken.com/0/public/OHLC?pair=${KRB_PAIR}&interval=10080`, { signal: AbortSignal.timeout(8000), cf: { cacheTtl: 3600 } });
    const j = await r.json();
    const k = Object.keys((j && j.result) || {}).find((x) => x !== "last");
    const candles = k ? monthlyCandles(j.result[k]) : [];
    if (candles.length < 6) return { status: "no_signal", pair: "XRP/EUR", candles: [] };
    return { status: "ok", pair: "XRP/EUR", interval: "1M", source: "Kraken public OHLC (weekly, merged into months)", candles };
  } catch (e) {
    return { status: "no_signal", pair: "XRP/EUR", candles: [], error: String(e && e.message || e) };
  }
}
