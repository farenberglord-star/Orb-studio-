// «Карта задержек реальности»: насколько свежа каждая цифра Orb Studio.
// Для каждого датчика — время, к которому относятся данные источника (не время нашего запроса, где источник его сообщает),
// возраст в часах, обычный для источника предел и статус. Это не оценка качества источника, а честная отметка: живое, дневное, месячное или годовое.
// Чистые функции: данные собирает worker.js (freshnessData).

const H = 3600e3;
// expect_h — какой возраст данных у источника нормален, если всё идёт по расписанию (частота обновления + обычная задержка публикации).
// kind: measure — регулярный замер; event — лента событий (возраст = время последнего события, «опоздания» нет); manual — ручной ввод.
export const CATALOG = [
  { id: "radars", src: "radars", endpoint: "/api/v1/radars", expect_h: 1, kind: "measure", source: "Orb Studio news radars (RSS of news outlets)",
    name: { ru: "Новостные радары", de: "Nachrichten-Radare", en: "News radars" }, get: (d) => oldest((Array.isArray(d) ? d : d && d.radars || []).map((r) => r && r.updated_at)) }, // внутри воркера — массив, в /api/v1/radars — {radars}
  { id: "crypto_derivatives", src: "sensors", endpoint: "/api/v1/sensors", expect_h: 1, kind: "measure", source: "Kraken Futures",
    name: { ru: "Крипто-деривативы", de: "Krypto-Derivate", en: "Crypto derivatives" }, get: (d) => blk(d, "derivatives", "at") },
  { id: "crypto_volatility", src: "sensors", endpoint: "/api/v1/sensors", expect_h: 1, kind: "measure", source: "Kraken",
    name: { ru: "Волатильность крипты", de: "Krypto-Volatilität", en: "Crypto volatility" }, get: (d) => blk(d, "volatility", "at") },
  { id: "usdc", src: "sensors", endpoint: "/api/v1/sensors", expect_h: 1, kind: "measure", source: "Kraken",
    name: { ru: "USDC (курс)", de: "USDC (Kurs)", en: "USDC (rate)" }, get: (d) => blk(d, "usdc", "at") },
  { id: "bitcoin_network", src: "sensors", endpoint: "/api/v1/sensors", expect_h: 1, kind: "measure", source: "mempool.space",
    name: { ru: "Сеть биткоина", de: "Bitcoin-Netzwerk", en: "Bitcoin network" }, get: (d) => blk(d, "bitcoin", "at") },
  { id: "stablecoins", src: "sensors", endpoint: "/api/v1/sensors", expect_h: 48, kind: "measure", source: "DefiLlama",
    name: { ru: "Стейблкоины (объём)", de: "Stablecoins (Volumen)", en: "Stablecoins (supply)" }, get: (d) => blk(d, "stablecoins", "date") },
  { id: "ecb_rate", src: "sensors", endpoint: "/api/v1/sensors", expect_h: 96, kind: "measure", source: "ECB Data Portal",
    name: { ru: "Ставка ЕЦБ и EUR/USD", de: "EZB-Zins und EUR/USD", en: "ECB rate and EUR/USD" }, get: (d) => oldest([sub(d, "ecb", "deposit_rate_pct", "date"), sub(d, "ecb", "eurusd", "date")]) },
  { id: "inflation_ea", src: "sensors", endpoint: "/api/v1/sensors", expect_h: 50 * 24, kind: "measure", source: "Eurostat HICP",
    name: { ru: "Инфляция еврозоны", de: "Inflation Euroraum", en: "Euro area inflation" }, get: (d) => blk(d, "inflation", "period") },
  { id: "power_price_de", src: "sensors", endpoint: "/api/v1/sensors", expect_h: 2, kind: "measure", source: "Energy-Charts (Fraunhofer ISE)",
    name: { ru: "Цена электричества (DE)", de: "Strompreis (DE)", en: "Power price (DE)" }, get: (d) => blk(d, "power", "now_at") },
  { id: "internet", src: "sensors", endpoint: "/api/v1/sensors", expect_h: 3, kind: "measure", source: "IODA, OONI",
    name: { ru: "Сбои и блокировки интернета", de: "Internet-Ausfälle und Sperren", en: "Internet outages and blocking" }, get: (d) => blk(d, "internet", "at") }, // конец суточного окна IODA/OONI
  { id: "sanctions_uk_ships", src: "sensors", endpoint: "/api/v1/sensors", expect_h: 14 * 24, kind: "measure", source: "UK Sanctions List (FCDO)",
    name: { ru: "Санкции против судов (UK)", de: "Sanktionen gegen Schiffe (UK)", en: "Ship sanctions (UK)" }, get: (d) => sub(d, "sanctions", "uk_ships", "report_date") },
  { id: "wiki_attention_en", src: "sensors", endpoint: "/api/v1/sensors", expect_h: 48, kind: "measure", source: "Wikimedia Pageviews",
    name: { ru: "Внимание к темам (en.wikipedia)", de: "Aufmerksamkeit (en.wikipedia)", en: "Topic attention (en.wikipedia)" }, get: (d) => blk(d, "attention", "day") },
  { id: "earthquakes", src: "quakes", endpoint: "/api/v1/quakes", expect_h: 1, kind: "measure", source: "USGS",
    name: { ru: "Землетрясения", de: "Erdbeben", en: "Earthquakes" }, get: (d) => d && d.feed_generated },
  { id: "fires_de", src: "fires", endpoint: "/api/v1/fires", expect_h: 14, kind: "measure", source: "NASA FIRMS (VIIRS)",
    name: { ru: "Спутник видит огонь (DE)", de: "Satellit sieht Feuer (DE)", en: "Satellite sees fire (DE)" }, get: (d) => d && d.last_pass_utc },
  { id: "disasters", src: "disasters", endpoint: "/api/v1/disasters", expect_h: null, kind: "event", source: "GDACS (UN, European Commission)",
    name: { ru: "Катастрофы по миру", de: "Katastrophen weltweit", en: "Disasters worldwide" }, get: (d) => d && (d.latest_update || d.read_at) }, // нет текущих тревог → у событий нет времени; тогда берём время нашего успешного чтения GDACS
  { id: "food_prices_world", src: "food", endpoint: "/api/v1/food-prices", expect_h: 70 * 24, kind: "measure", source: "FAO Food Price Index",
    name: { ru: "Мировые цены на еду (FAO)", de: "Weltweite Lebensmittelpreise (FAO)", en: "World food prices (FAO)" }, get: (d) => d && d.ok !== false && d.month },
  { id: "outbreaks", src: "outbreaks", endpoint: "/api/v1/outbreaks", expect_h: null, kind: "event", source: "WHO Disease Outbreak News",
    name: { ru: "Вспышки болезней (ВОЗ)", de: "Krankheitsausbrüche (WHO)", en: "Disease outbreaks (WHO)" }, get: (d) => d && d.latest_published },
  { id: "displacement", src: "displacement", endpoint: "/api/v1/displacement", expect_h: 365 * 24, kind: "measure", source: "UNHCR Refugee Data Finder",
    name: { ru: "Вынужденно перемещённые (УВКБ)", de: "Vertriebene (UNHCR)", en: "Forcibly displaced (UNHCR)" }, get: (d) => d && d.ok !== false && d.as_of },
  { id: "emergency_mapping", src: "cems", endpoint: "/api/v1/emergency-mapping", expect_h: 10 * 24, kind: "event", source: "Copernicus EMS (© European Union)",
    name: { ru: "Экстренное картирование ЕС (Copernicus)", de: "EU-Notfallkartierung (Copernicus)", en: "EU emergency mapping (Copernicus)" }, get: (d) => d && d.ok !== false && d.newest_activation },
  { id: "icu_capacity", src: "icu", endpoint: "/api/v1/icu-capacity", expect_h: 2 * 24, kind: "measure", source: "Robert Koch-Institut, DIVI-Intensivregister",
    name: { ru: "Загрузка реанимаций по землям", de: "Intensivbetten-Auslastung nach Ländern", en: "Intensive-care load by German state" }, get: (d) => d && d.ok !== false && d.data_day },
  { id: "grid_flows", src: "gridflows", endpoint: "/api/v1/grid-flows", expect_h: 6, kind: "measure", source: "ENTSO-E Transparency Platform",
    name: { ru: "Перетоки электричества через границы ФРГ", de: "Stromflüsse über Deutschlands Grenzen", en: "Electricity flows across Germany's borders" }, get: (d) => d && d.ok !== false && newest((d.borders || []).map((b) => b.latest_at)) },
  { id: "court_decisions", src: "courts", endpoint: "/api/v1/rulings", expect_h: 14 * 24, kind: "event", source: "Rechtsinformationsportal des Bundes, Court of Justice of the EU",
    name: { ru: "Решения судов ФРГ и Суда ЕС", de: "Gerichtsentscheidungen (Bund, EuGH)", en: "Court decisions (German federal courts, EU Court)" }, get: (d) => d && d.ok !== false && d.germany_federal_courts && d.germany_federal_courts.newest_decision_date },
  { id: "road_surface", src: "road_surface", endpoint: "/api/v1/road-surface", expect_h: 1, kind: "measure", source: "Deutscher Wetterdienst (SWIS)",
    name: { ru: "Дорога сейчас: Берлин – Гамбург", de: "Straße jetzt: Berlin – Hamburg", en: "Road surface: Berlin – Hamburg" }, get: (d) => d && d.ok !== false && d.as_of },
  { id: "law_gazette", src: "laws", endpoint: "/api/v1/laws-de", expect_h: 14 * 24, kind: "event", source: "Bundesgesetzblatt Teil I (recht.bund.de)",
    name: { ru: "Новые законы ФРГ (вестник законов)", de: "Neue Gesetze (Bundesgesetzblatt)", en: "New German laws (Federal Law Gazette)" }, get: (d) => d && d.ok !== false && d.newest },
  { id: "energy_regulation", src: "acer", endpoint: "/api/v1/energy-regulation", expect_h: 21 * 24, kind: "event", source: "ACER (EU energy regulators)",
    name: { ru: "Правила энергорынка ЕС (ACER)", de: "EU-Energiemarktregeln (ACER)", en: "EU energy market rules (ACER)" }, get: (d) => d && d.ok !== false && d.newest },
  { id: "eu_council", src: "council", endpoint: "/api/v1/eu-council", expect_h: 96, kind: "event", source: "Council of the EU",
    name: { ru: "Совет ЕС: пресс-релизы", de: "Rat der EU: Pressemitteilungen", en: "Council of the EU press releases" }, get: (d) => d && d.ok !== false && (d.newest) },
  { id: "sec_ipo", src: "sec_ipo", endpoint: "/api/v1/sec-ipo", expect_h: 120, kind: "event", source: "SEC EDGAR",
    name: { ru: "Заявки на биржу США (SEC S-1/F-1)", de: "US-Börsenanträge (SEC S-1/F-1)", en: "US listing filings (SEC S-1/F-1)" }, get: (d) => d && d.ok !== false && (d.newest) },
  { id: "crypto_funding", src: "cm_funding", endpoint: "/api/v1/crypto-funding", expect_h: 2, kind: "measure", source: "Kraken Futures, Binance, Bybit, OKX",
    name: { ru: "Ставка финансирования криптофьючерсов", de: "Krypto-Finanzierungssatz", en: "Crypto funding rate" }, get: (d) => d && d.ok !== false && (d.at) },
  { id: "crypto_liquidations", src: "cm_liq", endpoint: "/api/v1/crypto-liquidations", expect_h: 3, kind: "measure", source: "OKX",
    name: { ru: "Ликвидации криптопозиций (OKX)", de: "Krypto-Liquidationen (OKX)", en: "Crypto liquidations (OKX)" }, get: (d) => d && d.ok !== false && (d.at) },
  { id: "crypto_flows", src: "cm_flows", endpoint: "/api/v1/crypto-flows", expect_h: 60, kind: "measure", source: "DefiLlama",
    name: { ru: "Объём стейблкоинов", de: "Stablecoin-Menge", en: "Stablecoin supply" }, get: (d) => d && d.ok !== false && (d.stablecoins_supply && d.stablecoins_supply.day) },
  { id: "crypto_macro", src: "cm_macro", endpoint: "/api/v1/crypto-macro", expect_h: 120, kind: "measure", source: "ECB, FRED, U.S. Treasury",
    name: { ru: "Макро: доллар, облигации, Nasdaq", de: "Makro: Dollar, Anleihen, Nasdaq", en: "Macro: dollar, bonds, Nasdaq" }, get: (d) => d && d.ok !== false && ((d.dollar_index && d.dollar_index.day) || (d.nasdaq_composite && d.nasdaq_composite.day)) },
  { id: "xrp", src: "cm_xrp", endpoint: "/api/v1/xrp", expect_h: 2, kind: "measure", source: "Kraken",
    name: { ru: "XRP: рынок и новости", de: "XRP: Markt und Nachrichten", en: "XRP: market and news" }, get: (d) => d && d.ok !== false && (d.at) },
  { id: "ai_evaluations", src: "metr", endpoint: "/api/v1/ai-evaluations", expect_h: 30 * 24, kind: "event", source: "METR",
    name: { ru: "Независимые оценки ИИ-агентов (METR)", de: "Unabhängige Bewertungen von KI-Agenten (METR)", en: "Independent AI agent evaluations (METR)" }, get: (d) => d && d.ok !== false && d.newest },
  { id: "danube", src: "danube", endpoint: "/api/v1/hydro/danube", expect_h: 30, kind: "measure", source: "AFDJ Galați, Cotele Dunării",
    name: { ru: "Уровень Дуная (посты Румынии)", de: "Donau-Pegel (Rumänien)", en: "Danube water level (Romanian gauges)" }, get: (d) => d && d.ok !== false && d.measured_at },
  { id: "fx_nbu", src: "fx_nbu", endpoint: "/api/v1/fx/nbu", expect_h: 4 * 24, kind: "measure", source: "National Bank of Ukraine",
    name: { ru: "Официальные курсы НБУ (гривна)", de: "Offizielle Kurse der NBU (Hrywnja)", en: "Official NBU rates (hryvnia)" }, get: (d) => d && d.ok !== false && d.effective_date },
  { id: "eu_decisions", src: "eu_decisions", endpoint: "/api/v1/eu-decisions", expect_h: 21 * 24, kind: "event", source: "Publications Office of the EU (Cellar, Official Journal)",
    name: { ru: "Решения ЕС (Официальный журнал)", de: "EU-Beschlüsse (Amtsblatt der EU)", en: "EU decisions (Official Journal)" }, get: (d) => d && d.ok !== false && d.newest },
  { id: "un_sanctions", src: "un_sanctions", endpoint: "/api/v1/un-sanctions", expect_h: 7 * 24, kind: "event", source: "UN Security Council Consolidated List",
    name: { ru: "Санкционный список СБ ООН", de: "UN-Sanktionsliste (Sicherheitsrat)", en: "UN Security Council sanctions list" }, get: (d) => d && d.ok !== false && d.list_generated },
  { id: "apprenticeship_market", src: "apprenticeship", endpoint: "/api/v1/apprenticeship-market", expect_h: 45 * 24, season: baSeason, kind: "measure", source: "Bundesagentur für Arbeit, Ausbildungsmarkt",
    name: { ru: "Рынок ученичества Германии (БА)", de: "Ausbildungsmarkt Deutschland (BA)", en: "Germany apprenticeship market (BA)" }, get: (d) => d && d.ok !== false && d.report_month && d.report_month + "-28T00:00:00Z" },
  { id: "france_macro", src: "insee", endpoint: "/api/v1/france-macro", expect_h: 50 * 24, kind: "measure", source: "INSEE (BDM)",
    name: { ru: "Макроданные Франции (INSEE)", de: "Makrodaten Frankreich (INSEE)", en: "France macro figures (INSEE)" }, get: (d) => d && d.ok !== false && d.newest_period },
  { id: "lombardy_air", src: "lombardy", endpoint: "/api/v1/lombardy-air", expect_h: 4, kind: "measure", source: "ARPA Lombardia (dati.lombardia.it)",
    name: { ru: "Воздух Ломбардии (NO2, PM)", de: "Luft in der Lombardei (NO2, PM)", en: "Air quality in Lombardy (NO2, PM)" }, get: (d) => d && d.ok !== false && d.latest_measurement_at },
  { id: "finland_traffic", src: "finland", endpoint: "/api/v1/finland-traffic", expect_h: 1, kind: "measure", source: "Fintraffic Digitraffic",
    name: { ru: "Финляндия: порты и поезда (Digitraffic)", de: "Finnland: Häfen und Züge (Digitraffic)", en: "Finland: ports and trains (Digitraffic)" }, get: (d) => d && d.ok !== false && d.as_of },
  { id: "cyber_advisories", src: "cyber", endpoint: "/api/v1/cyber-advisories", expect_h: 3 * 24, kind: "event", source: "CERT-EU, BSI CERT-Bund, NIST NVD",
    name: { ru: "Киберпредупреждения (CERT-EU, BSI, NVD)", de: "Cyber-Warnungen (CERT-EU, BSI, NVD)", en: "Cyber advisories (CERT-EU, BSI, NVD)" }, get: (d) => d && d.ok !== false && d.newest_advisory },
  { id: "us_federal_register", src: "fedreg", endpoint: "/api/v1/us-federal-register", expect_h: 5 * 24, kind: "measure", source: "US Federal Register",
    name: { ru: "Федеральный реестр США (указы)", de: "US Federal Register (Erlasse)", en: "US Federal Register (orders)" }, get: (d) => d && d.ok !== false && d.register_latest },
  { id: "internet_routing", src: "routing", endpoint: "/api/v1/internet-routing", expect_h: 48, kind: "measure", source: "RIPEstat (RIPE NCC RIS)",
    name: { ru: "Маршруты интернета по странам", de: "Internet-Routen nach Ländern", en: "Internet routes by country" }, get: (d) => d && d.ok !== false && d.countries && (d.countries.find((c) => c.as_of_utc) || {}).as_of_utc },
  { id: "chokepoints", src: "chokepoints", endpoint: "/api/v1/chokepoints", expect_h: 10 * 24, // с 12.12.2026 ArcGIS PortWatch каждый день, опоздание данных ~5–7 дней; запасной путь HDX раз в неделю
    kind: "measure", source: "IMF PortWatch",
    name: { ru: "Морские узкие места (Ормуз и др.)", de: "Meerengen (Hormus u. a.)", en: "Maritime chokepoints (Hormuz etc.)" }, get: (d) => d && d.ok !== false && d.data_through },
  { id: "space_weather", src: "space", endpoint: "/api/v1/space", expect_h: 1, kind: "measure", source: "NOAA SWPC",
    name: { ru: "Космическая погода", de: "Weltraumwetter", en: "Space weather" }, get: (d) => d && d.solar_wind && d.solar_wind.time },
  { id: "radiation_de", src: "radiation", endpoint: "/api/v1/radiation", expect_h: 4, kind: "measure", source: "BfS ODL",
    name: { ru: "Гамма-фон (DE)", de: "Gamma-Ortsdosisleistung (DE)", en: "Gamma dose rate (DE)" }, get: (d) => d && d.latest_measurement_at },
  { id: "flood_de", src: "flood", endpoint: "/api/v1/hydro/flood-warnings", expect_h: 3, kind: "measure", source: "LHP (hochwasserzentralen.de)",
    name: { ru: "Паводковые предупреждения (DE)", de: "Hochwasserwarnungen (DE)", en: "Flood warnings (DE)" }, get: (d) => d && d.stand },
  { id: "elbe", src: "elbe", endpoint: "/api/v1/hydro/sea", expect_h: 2, kind: "measure", source: "PEGELONLINE (WSV)",
    name: { ru: "Уровень Эльбы", de: "Elbe-Pegel", en: "Elbe water level" }, get: (d) => newest((d && d.stations || []).map((s) => s && s.measured_at)) },
  { id: "weather_at", src: "weather_at", endpoint: "/api/v1/weather-at", expect_h: 2, kind: "measure", source: "GeoSphere Austria (TAWES)",
    name: { ru: "Погода Австрии", de: "Wetter Österreich", en: "Austria weather" }, get: (d) => d && d.observed_at },
  { id: "gas_storage", src: "gas", endpoint: "/api/v1/gas/storage", expect_h: 72, kind: "measure", source: "GIE AGSI+",
    name: { ru: "Газовые хранилища", de: "Gasspeicher", en: "Gas storage" }, get: (d) => d && d.gas_day },
  { id: "party_polls", src: "parties", endpoint: "/api/v1/party-polls", expect_h: 7 * 24, kind: "measure", source: "DAWUM",
    name: { ru: "Parteien-Radar (опросы по партиям)", de: "Parteien-Radar (Umfragen je Partei)", en: "Parteien-Radar (polls per party)" }, get: (d) => d && d.database_updated_at },
  { id: "polls_de", src: "polls", endpoint: "/api/v1/polls", expect_h: 7 * 24, kind: "measure", source: "DAWUM",
    name: { ru: "Опросы (Sonntagsfrage)", de: "Umfragen (Sonntagsfrage)", en: "Polls (Sonntagsfrage)" }, get: (d) => d && d.database_updated_at },
  { id: "party_attention", src: "party", endpoint: "/api/v1/polls/attention", expect_h: 48, kind: "measure", source: "Wikimedia Pageviews",
    name: { ru: "Внимание к партиям", de: "Aufmerksamkeit für Parteien", en: "Party attention" }, get: (d) => d && d.day },
  { id: "roads_hamburg", src: "roads", endpoint: "/api/v1/roads", expect_h: 1, kind: "measure", source: "Autobahn GmbH",
    name: { ru: "Автобаны вокруг Гамбурга", de: "Autobahnen um Hamburg", en: "Motorways around Hamburg" }, get: (d) => d && d.updated },
  { id: "parking", src: "parking", endpoint: "/api/v1/parking-de", expect_h: 1, kind: "measure", source: "Karlsruhe, Leipzig open data",
    name: { ru: "Парковки", de: "Parkhäuser", en: "Parking" }, get: (d) => newest((d && d.items || []).map((x) => x && x.updated_at)) },
  { id: "aviation_hamburg", src: "aviation", endpoint: "/api/v1/aviation", expect_h: 2, kind: "measure", source: "adsb.lol (ADS-B)",
    name: { ru: "Небо над Гамбургом", de: "Himmel über Hamburg", en: "Sky over Hamburg" }, get: (d) => d && d.generated_at },
  { id: "bafin", src: "bafin", endpoint: "/api/v1/finance/bafin-measures", expect_h: null, kind: "event", source: "BaFin",
    name: { ru: "Меры надзора BaFin", de: "BaFin-Maßnahmen", en: "BaFin measures" }, get: (d) => d && d.latest_published },
  { id: "prices_hamburg", src: "prices", endpoint: "/api/v1/prices", expect_h: null, kind: "manual", source: "photos of receipts and price tags",
    name: { ru: "Цены в Гамбурге (чеки)", de: "Preise Hamburg (Belege)", en: "Hamburg prices (receipts)" }, get: (d) => newest((d && d.entries || []).map((x) => x && x.day)) },
  { id: "bank_tariffs", src: "tariffs", endpoint: "/api/v1/tariffs", expect_h: null, kind: "manual", source: "banks' official documents",
    name: { ru: "Тарифы банков", de: "Bankentgelte", en: "Bank tariffs" }, get: (d) => d && d.updated_at },
  { id: "safeworld_official", src: "safeworld", endpoint: "/safeworld-data.json", expect_h: 548 * 24, kind: "measure", source: "BKA, Eurostat, UNODC, NCMEC",
    name: { ru: "Безопасный мир (официальная статистика)", de: "Sichere Welt (amtliche Statistik)", en: "Safe World (official statistics)" },
    get: (d) => newest((d && d.figures || []).map((f) => f && /^\d{4}$/.test(String(f.year)) ? String(f.year) : null)) },
  { id: "safeworld_noise", src: "noise", endpoint: "/api/v1/safeworld/noise", expect_h: 9 * 24, kind: "measure", source: "GDELT, Wikimedia Pageviews",
    name: { ru: "Безопасный мир (внимание СМИ)", de: "Sichere Welt (Medienaufmerksamkeit)", en: "Safe World (media attention)" }, get: (d) => d && d.ok && d.week && d.week.to },
];

// Рынок ученичества: БА публикует месяцы только с марта по сентябрь (statistik.arbeitsagentur.de, проверено 27.12.2026).
// После сентября следующая цифра — мартовская, в конце марта; до 10 апреля сентябрь — самое новое, что существует, а не опоздание.
function baSeason(t) {
  const d = new Date(t), m = d.getUTCMonth() + 1; if (m >= 3 && m <= 8) return null;
  return { until: Date.UTC(d.getUTCFullYear() + (m >= 9 ? 1 : 0), 3, 10), note: "The agency publishes report months March to September only; the next figure (March) is due at the end of March." };
}
function blk(d, k, f) { const b = d && d[k]; return b && typeof b === "object" ? b[f] : null; }
function sub(d, k, s, f) { const b = d && d[k] && d[k][s]; return b && typeof b === "object" ? b[f] : null; }

const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
// Время, к которому относятся данные. Дата без времени — конец этого дня (UTC), месяц — конец месяца, год — конец года.
export function toMs(v) {
  if (v == null || v === "") return null;
  const s = String(v).trim();
  let m;
  if ((m = /^(\d{4})$/.exec(s))) return Date.UTC(+m[1] + 1, 0, 1) - 1;
  if ((m = /^(\d{4})-Q([1-4])$/.exec(s))) return Date.UTC(+m[1], m[2] * 3, 1) - 1; // квартал — конец квартала
  if ((m = /^(\d{4})-(\d{2})$/.exec(s))) return Date.UTC(+m[1], +m[2], 1) - 1;
  if ((m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s))) return Date.UTC(+m[1], +m[2] - 1, +m[3] + 1) - 1;
  if ((m = /^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/.exec(s)) && MON[m[2].toLowerCase()] != null) return Date.UTC(+m[3], MON[m[2].toLowerCase()], +m[1] + 1) - 1;
  if (!/^\d{4}-\d{2}-\d{2}T/.test(s)) return null;
  const t = Date.parse(s);
  return Number.isFinite(t) ? t : null;
}
// Точность метки источника: year, month, day или time — чтобы не показывать «01.01.2026, 00:59» вместо «2025».
export function precision(v) {
  const s = String(v == null ? "" : v).trim();
  return /^\d{4}$/.test(s) ? "year" : /^\d{4}-Q[1-4]$/.test(s) ? "quarter" : /^\d{4}-\d{2}$/.test(s) ? "month" : /^\d{4}-\d{2}-\d{2}$/.test(s) || /^\d{1,2}-[A-Za-z]{3}-\d{4}$/.test(s) ? "day" : "time";
}
function pick(a, better) { let best = null, bt = null; for (const v of a) { const t = toMs(v); if (t != null && (bt == null || better(t, bt))) { best = v; bt = t; } } return best; }
function oldest(a) { return pick(a, (x, y) => x < y); }
function newest(a) { return pick(a, (x, y) => x > y); }

// Класс частоты по нормальному возрасту.
export function cadenceClass(expect_h) {
  if (expect_h == null) return "irregular";
  return expect_h <= 2 ? "minutes" : expect_h <= 96 ? "days" : expect_h <= 60 * 24 ? "months" : "years";
}

// Наблюдение: ответил ли источник и какую метку времени дал. Хранится между запросами (маленькое), из него строится строка карты.
export function observe(c, d) {
  if (!d || (typeof d === "object" && d.ok === false && c.id !== "safeworld_noise")) return { responded: false, raw: null };
  let raw = null;
  try { raw = c.get(d); } catch (e) { raw = null; }
  return { responded: true, raw: raw == null ? null : String(raw).slice(0, 40) };
}
// d — ответ источника (null — источник не ответил). Статусы: on_time, late (до 2× нормы), stale, unknown (источник не сообщает время), no_data, event.
export function row(c, d, now = Date.now()) { return rowFrom(c, observe(c, d), now); }
export function rowFrom(c, o, now = Date.now()) {
  const base = { id: c.id, name: c.name, source: c.source, endpoint: c.endpoint, kind: c.kind, expect_h: c.expect_h, cadence: cadenceClass(c.expect_h) };
  if (!o || !o.responded) return { ...base, data_time: null, age_h: null, status: "no_data" };
  const raw = o.raw, at = Number.isFinite(o.checked) ? Math.min(o.checked, now) : now; // возраст — на момент последней проверки источника
  const t = toMs(raw);
  if (t == null) return { ...base, data_time: null, age_h: null, status: c.id === "safeworld_noise" ? "no_data" : "unknown" };
  const age_h = Math.max(0, Math.round(((at - t) / H) * 10) / 10);
  const se = c.season ? c.season(t) : null, exp = se ? Math.round((se.until - t) / H) : c.expect_h; // пауза публикаций у источника — не опоздание
  const status = c.expect_h == null ? "event" : age_h <= exp ? "on_time" : age_h <= exp + c.expect_h ? "late" : "stale";
  return { ...base, ...(se ? { expect_h: exp, season_note: se.note } : {}), data_time: new Date(t).toISOString(), data_precision: precision(raw), source_value: String(raw).slice(0, 40), checked_at: new Date(at).toISOString(), age_h, status };
}

export const STATUSES = ["on_time", "late", "stale", "unknown", "no_data", "event"];
export function build(sources, now = Date.now()) { return buildFromObs(Object.fromEntries(CATALOG.map((c) => [c.id, observe(c, sources ? sources[c.src] : null)])), now); }
// obs: { id: {responded, raw} } — например, сохранённые наблюдения, обновляемые по очереди.
export function buildFromObs(obs, now = Date.now()) {
  const rows = CATALOG.map((c) => rowFrom(c, obs ? obs[c.id] : null, now));
  const summary = Object.fromEntries(STATUSES.map((s) => [s, rows.filter((r) => r.status === s).length]));
  const byCad = Object.fromEntries(["minutes", "days", "months", "years", "irregular"].map((k) => [k, rows.filter((r) => r.cadence === k).length]));
  rows.sort((a, b) => (a.age_h == null) - (b.age_h == null) || (a.age_h || 0) - (b.age_h || 0));
  // Готовый ответ на вопрос агента «какие датчики можно брать прямо сейчас»: только по времени данных, не по точности
  const ids = (f) => rows.filter(f).map((r) => r.id);
  const answer = { question: "Which Orb Studio sensors can I rely on right now?",
    use_now: ids((r) => r.status === "on_time" || r.status === "event"),
    check_age_first: ids((r) => r.status === "late"),
    do_not_rely_on: ids((r) => r.status === "stale" || r.status === "no_data" || r.status === "unknown"),
    note: "Timeliness only: on_time and event sensors are fresh for their own source; late sensors are up to twice their normal age; stale, unknown and no_data have no trustworthy time. Fresh does not mean accurate." };
  return {
    schema: "orb.freshness.v1", checked_at: new Date(now).toISOString(), answer, summary, by_cadence: byCad, sensors: rows,
    rule: "Sources are re-checked in turns (a few per call and every 6 minutes by a scheduled job). age_h is measured at checked_at, the moment Orb Studio last asked the source. If a source does not answer, its last time stamp stays and checked_at moves on, so the age keeps growing. data_precision says what the source gave (time, day, month or year); source_value is that label as published. data_time is the time the source's data refers to (a date alone = end of that day UTC, a month = end of month, a year = end of year). age_h = hours since data_time. expect_h = the age that is normal for this source when it runs on schedule (update interval plus usual publication delay). on_time: age <= expect_h; late: up to 2x; stale: more; unknown: the source does not say when its data was measured; no_data: the source did not answer; event: event feed or manual input, age only, no lateness.",
    note: "Read every Orb Studio number together with its age: a live price, a daily gas day and a yearly crime statistic describe different moments. This map judges timeliness only, not accuracy.",
    page: "https://orbstudio.org/sensors#freshness",
  };
}
