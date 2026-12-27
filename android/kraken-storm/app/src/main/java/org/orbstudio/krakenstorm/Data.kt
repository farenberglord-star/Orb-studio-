package org.orbstudio.krakenstorm

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

/** level == null: the site has no signal for this radar. That is not zero. */
data class Radar(val id: String, val level: Int?, val storm: Boolean)

/** change is measured against the price 24 hours ago, not Kraken's "o", which is the opening price since 00:00 UTC. */
data class Coin(val id: String, val points: List<Float>, val price: Double, val change: Double)

data class Snapshot(val radars: List<Radar>, val coins: List<Coin>, val radarsAt: Long, val coinsAt: Long, val failed: Boolean) {
    fun coin(id: String) = coins.firstOrNull { it.id == id }
    /** The older of the two sources, so that the caption never looks fresher than the data. */
    val at: Long get() = listOf(radarsAt, coinsAt).filter { it > 0 }.minOrNull() ?: 0L
}

object Parse {
    val RADARS = listOf("crypto", "geo", "politics", "energy")
    val COINS = listOf("BTC" to "XBTEUR", "ETH" to "ETHEUR", "XRP" to "XRPEUR")

    fun radars(json: String): List<Radar> {
        val arr = JSONObject(json).getJSONArray("radars")
        val byId = (0 until arr.length()).map { arr.getJSONObject(it) }.associateBy { it.optString("id") }
        return RADARS.map { id ->
            val o = byId[id]
            val level = if (o == null || o.isNull("risk_index")) null else o.optDouble("risk_index").takeIf { !it.isNaN() }?.toInt()
            val top = o?.optJSONObject("level_vs_30d")?.optString("reads_as") == "top_10pct_of_month"
            val jump = o != null && !o.isNull("delta_24h") && o.optDouble("delta_24h", 0.0) >= 10
            Radar(id, level, level != null && (top || jump))
        }
    }

    /** Kraken OHLC, 15-minute candles: [time, open, high, low, close, ...]. */
    fun coin(id: String, json: String, nowSec: Long): Coin {
        val root = JSONObject(json)
        val err = root.optJSONArray("error")
        require(err == null || err.length() == 0) { "Kraken: $err" }
        val res = root.getJSONObject("result")
        val key = res.keys().asSequence().first { it != "last" }
        val rows: JSONArray = res.getJSONArray(key)
        val day = (0 until rows.length()).map { rows.getJSONArray(it) }.filter { it.getLong(0) >= nowSec - 86400 - 900 }
        require(day.size >= 2) { "Kraken: no candles" }
        val points = day.map { it.getString(4).toFloat() }
        val price = day.last().getString(4).toDouble()
        val before = day.first().getString(4).toDouble()
        return Coin(id, points, price, (price / before - 1) * 100)
    }

    /** Radars that are in a storm now and were not before. */
    fun entered(before: Set<String>, now: List<Radar>) = now.filter { it.storm && it.id !in before }

    /** A radar without a signal keeps its earlier state, so a gap in the data cannot cause a second alert. */
    fun stormSet(before: Set<String>, now: List<Radar>) =
        now.filter { if (it.level == null) it.id in before else it.storm }.map { it.id }.toSet()
}

object Store {
    private fun p(c: Context) = c.getSharedPreferences("data", Context.MODE_PRIVATE)

    private fun get(url: String): String {
        val h = URL(url).openConnection() as HttpURLConnection
        try {
            h.connectTimeout = 12000; h.readTimeout = 15000
            h.setRequestProperty("User-Agent", "KrakenStorm/${BuildConfig.VERSION_NAME} (Android; orbstudio.org)")
            check(h.responseCode == 200) { "HTTP ${h.responseCode}" }
            return h.inputStream.bufferedReader().use { it.readText() }
        } finally { h.disconnect() }
    }

    /** Fetches both sources. If one fails, the last good answer stays. Returns true when everything arrived. */
    @Synchronized
    fun refresh(c: Context): Boolean {
        val p = p(c); val e = p.edit(); val now = System.currentTimeMillis()
        var ok = true
        try {
            val body = get("https://orbstudio.org/api/v1/radars")
            val radars = Parse.radars(body)
            val before = p.getStringSet("storm", null)
            // The very first load only remembers the state: an alert is for a radar that enters a storm.
            if (before != null) Parse.entered(before, radars).forEach { Alerts.storm(c, it) }
            e.putStringSet("storm", Parse.stormSet(before ?: emptySet(), radars))
            e.putString("radars", body).putLong("radarsAt", now)
        } catch (x: Exception) { android.util.Log.w("KrakenStorm", "radars", x); ok = false }
        try {
            val sec = now / 1000
            val bodies = Parse.COINS.map { (id, pair) ->
                id to get("https://api.kraken.com/0/public/OHLC?pair=$pair&interval=15&since=${sec - 90000}").also { Parse.coin(id, it, sec) }
            }
            bodies.forEach { (id, b) -> e.putString("coin_$id", b) }
            e.putLong("coinsAt", now)
        } catch (x: Exception) { android.util.Log.w("KrakenStorm", "kraken", x); ok = false }
        e.putBoolean("failed", !ok).commit()
        return ok
    }

    fun load(c: Context): Snapshot {
        val p = p(c)
        val coinsAt = p.getLong("coinsAt", 0)
        val radars = p.getString("radars", null)?.let { runCatching { Parse.radars(it) }.getOrNull() }
            ?: Parse.RADARS.map { Radar(it, null, false) }
        val coins = Parse.COINS.mapNotNull { (id, _) ->
            p.getString("coin_$id", null)?.let { runCatching { Parse.coin(id, it, coinsAt / 1000) }.getOrNull() }
        }
        return Snapshot(radars, coins, p.getLong("radarsAt", 0), coinsAt, p.getBoolean("failed", false))
    }
}
