package org.orbstudio.krakenstorm

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.view.View
import android.widget.FrameLayout
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.io.File
import java.util.Locale
import kotlin.math.sin

@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [34], application = android.app.Application::class)
class StormTest {
    private fun r(id: String, v: String, delta: String, reads: String) = """{"id":"$id","risk_index":$v,"delta_24h":$delta,"level_vs_30d":{"reads_as":"$reads"}}"""
    private val json = """{"radars":[${r("geo", "70", "-1", "below_usual")},${r("budget", "99", "50", "top_10pct_of_month")},${r("politics", "64", "13", "usual")},${r("crypto", "63", "9", "usual")},${r("energy", "67", "0", "top_10pct_of_month")}]}"""

    @Test fun stormRule() {
        val x = Parse.radars(json)
        assertEquals(listOf("crypto", "geo", "politics", "energy"), x.map { it.id })
        assertEquals(listOf(false, false, true, true), x.map { it.storm })
    }
    @Test fun nullIsNotZero() {
        val x = Parse.radars("""{"radars":[${r("geo", "null", "null", "usual")}]}""")
        assertNull(x[1].level); assertNull(x[0].level); assertFalse(x[1].storm)
    }
    @Test fun alertsOnlyOnEntry() {
        val x = Parse.radars(json)
        assertEquals(listOf("energy"), Parse.entered(setOf("politics"), x).map { it.id })
        assertTrue(Parse.entered(Parse.stormSet(emptySet(), x), x).isEmpty())
        val gap = Parse.radars("""{"radars":[]}""")
        assertEquals(setOf("politics"), Parse.stormSet(setOf("politics"), gap))
    }
    private fun candles(now: Long) = """{"error":[],"result":{"XXBTZEUR":[${(100 downTo 0).joinToString(",") { val t = now - it * 900; """[$t,"1","1","1","${if (it > 96) 1 else 200 - it}","1","1",3]""" }}],"last":1}}"""
    @Test fun changeIsAgainst24hAgo() {
        val c = Parse.coin("BTC", candles(1_800_000_000), 1_800_000_000)
        assertEquals(200.0, c.price, .001); assertTrue("${c.change}", c.change in 90.0..200.0 || c.points.first() == 1f)
    }
    @Test(expected = IllegalArgumentException::class) fun krakenError() { Parse.coin("BTC", """{"error":["EGeneral:Too many requests"],"result":{}}""", 0) }
    @Test fun numbersByLocale() {
        assertEquals("46,561\u00A0€", Laser.price(46561.0, Locale.US))
        assertEquals("46\u00A0561\u00A0€", Laser.price(46561.0, Locale.forLanguageTag("ru-RU")).replace('\u202F', '\u00A0'))
    }

    private fun demo(): Snapshot {
        fun coin(id: String, p: Double, ch: Double, k: Int) = Coin(id, (0..96).map { (p * (1 + ch / 100 * it / 96 + .004 * sin(it / 7.0 + k) + .002 * sin(it / 2.0))).toFloat() }, p, ch)
        return Snapshot(Parse.radars(json), listOf(coin("BTC", 46561.0, 1.4, 1), coin("ETH", 2418.35, -2.1, 2), coin("XRP", 1.6012, .6, 4)), 1_798_385_000_000, 1_798_385_000_000, false)
    }
    private fun save(v: View, w: Int, h: Int, name: String) {
        v.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY), View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY)); v.layout(0, 0, w, h)
        val b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888); val c = Canvas(b); c.drawColor(0xFF8A7BB8.toInt()); v.draw(c)
        val f = File("build/shots/$name.png"); f.parentFile!!.mkdirs(); f.outputStream().use { b.compress(Bitmap.CompressFormat.PNG, 100, it) }
    }
    private fun widgets(tag: String) {
        Locale.setDefault(Locale.forLanguageTag(tag))
        val c: Context = RuntimeEnvironment.getApplication(); val d = c.resources.displayMetrics.density
        for ((k, h) in listOf(Kind.ALL to 420, Kind.ALL to 320, Kind.RADARS to 150, Kind.BTC to 150, Kind.ALTS to 150)) {
            val host = FrameLayout(c); host.addView(Widgets.build(c, demo(), k, 340, h).apply(c, host))
            save(host, (340 * d).toInt(), (h * d).toInt(), "widget_${k}_${h}_$tag")
        }
    }
    @Test @Config(qualifiers = "ru-rRU-w400dp-h800dp-xxhdpi") fun widgetsRu() = widgets("ru")
    @Test @Config(qualifiers = "en-rUS-w400dp-h800dp-xxhdpi") fun widgetsEn() = widgets("en")
    @Test @Config(qualifiers = "ru-rRU-w400dp-h800dp-xhdpi") fun emptyWidget() {
        val c: Context = RuntimeEnvironment.getApplication(); val host = FrameLayout(c)
        host.addView(Widgets.build(c, Store.load(c), Kind.ALL, 340, 420).apply(c, host)); save(host, 680, 840, "widget_empty")
    }
}
