// Бегущая строка баннера Kraken (14.12.2026, просьба владельца): другие инструменты Kraken, которых нет в плашках BTC/ETH/XRP.
// Белый список: другие криптовалюты (спот, EUR), токен золота PAXG, пара EUR/USD, токенизированные акции xStocks (USD)
// и бессрочные фьючерсы — их цифры уже сняли датчики с Kraken Futures (Kraken Futures не отвечает воркерам напрямую).
// Что Kraken не отдал — просто не показываем, нулей и выдуманных цен нет. Не инвестиционный совет.
export const TAPE_SPOT = [
  { id: "sol", label: "SOL/EUR", pair: "SOLEUR", group: "crypto", cur: "EUR" },
  { id: "ada", label: "ADA/EUR", pair: "ADAEUR", group: "crypto", cur: "EUR" },
  { id: "doge", label: "DOGE/EUR", pair: "XDGEUR", group: "crypto", cur: "EUR" },
  { id: "link", label: "LINK/EUR", pair: "LINKEUR", group: "crypto", cur: "EUR" },
  { id: "dot", label: "DOT/EUR", pair: "DOTEUR", group: "crypto", cur: "EUR" },
  { id: "ltc", label: "LTC/EUR", pair: "LTCEUR", group: "crypto", cur: "EUR" },
  { id: "avax", label: "AVAX/EUR", pair: "AVAXEUR", group: "crypto", cur: "EUR" },
  { id: "paxg", label: "GOLD·PAXG/EUR", pair: "PAXGEUR", group: "gold", cur: "EUR" },
  { id: "eurusd", label: "EUR/USD", pair: "EURUSD", group: "fx", cur: "USD" },
  { id: "aaplx", label: "AAPLx", pair: "AAPLxUSD", group: "stock", cur: "USD" },
  { id: "nvdax", label: "NVDAx", pair: "NVDAxUSD", group: "stock", cur: "USD" },
  { id: "tslax", label: "TSLAx", pair: "TSLAxUSD", group: "stock", cur: "USD" },
  { id: "msftx", label: "MSFTx", pair: "MSFTxUSD", group: "stock", cur: "USD" },
  { id: "spyx", label: "SPYx", pair: "SPYxUSD", group: "stock", cur: "USD" },
];

// Ответ Ticker на одну пару → { last, change_pct } (изменение от цены открытия дня Kraken, UTC) или null
export function parseTicker(j) {
  if (!j || typeof j !== "object" || (Array.isArray(j.error) && j.error.length) || !j.result) return null;
  const k = Object.keys(j.result)[0], v = k && j.result[k];
  if (!v || !Array.isArray(v.c)) return null;
  const last = +v.c[0], open = +v.o;
  if (!(last > 0)) return null;
  return { last, change_pct: open > 0 ? +(((last - open) / open) * 100).toFixed(2) : null };
}

// Фьючерсы из снимка датчика derivatives (BTC — основной блок, ETH/XRP — coins)
export function futuresItems(d) {
  if (!d || d.stale) return [];
  const out = [], fin = (x) => (Number.isFinite(+x) ? +(+x).toFixed(2) : null);
  if (+d.mark_usd > 0) out.push({ id: "pf_xbtusd", label: "BTC-PERP", group: "futures", cur: "USD", last: +d.mark_usd, change_pct: fin(d.change_24h_pct), window: "24h" });
  for (const [c, v] of Object.entries(d.coins || {})) {
    if (v && +v.mark_usd > 0) out.push({ id: String(v.symbol || c).toLowerCase(), label: c + "-PERP", group: "futures", cur: "USD", last: +v.mark_usd, change_pct: fin(v.price_change_24h_pct), window: "24h" });
  }
  return out;
}

export async function krbTape(fetchImpl = fetch, derivatives = null) {
  const one = async (m) => {
    const base = "https://api.kraken.com/0/public/Ticker?pair=" + m.pair;
    const urls = m.group === "stock" ? [base + "&asset_class=tokenized_asset", base] : [base];
    for (const u of urls) {
      try { const r = await fetchImpl(u, { signal: AbortSignal.timeout(6000), cf: { cacheTtl: 60 } }); const t = parseTicker(await r.json()); if (t) return { id: m.id, label: m.label, group: m.group, cur: m.cur, ...t, window: "day" }; }
      catch (e) { /* следующая попытка */ }
    }
    return null;
  };
  const spot = (await Promise.all(TAPE_SPOT.map(one))).filter(Boolean);
  const fut = futuresItems(derivatives);
  // порядок в строке: фьючерсы, акции, золото и валюта, затем криптовалюты — чтобы разные классы чередовались с первых секунд
  const order = { futures: 0, stock: 1, gold: 2, fx: 3, crypto: 4 };
  const items = [...fut, ...spot].sort((a, b) => order[a.group] - order[b.group]);
  return {
    status: items.length ? "ok" : "no_signal",
    source: "Kraken public market data (spot Ticker, xStocks) and Kraken Futures via Orb Studio sensors",
    note: "Spot change is from Kraken's daily open (UTC); futures change is 24 h. xStocks are tokenized shares, not ownership of the stock. Not investment advice.",
    items, at: new Date().toISOString(),
  };
}
