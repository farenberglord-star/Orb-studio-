// Наши собственные клиенты (виджет и циферблат на телефоне владельца, опрос каждые 15 минут): их запросы — не интерес агентов.
// Детектор аномалий не считает их ни в sensor_spike, ни в new_agent, ни в норме за 7 дней (задача #38, 28.12.2026).
// Новый наш клиент — добавить имя сюда, как его пишет User-Agent до «/» (счётчик hits: «Script · Имя», не длиннее 20 знаков).
export const OWN_CLIENTS = ["GeopolitikaWidget", "KrakenStorm"];
const KEYS = new Set(OWN_CLIENTS.map((x) => x.slice(0, 20).toLowerCase()));
export const isOwnClient = (name) => KEYS.has(String(name || "").replace(/^(script|bot) · /i, "").trim().toLowerCase());
