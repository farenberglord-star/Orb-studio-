package org.orbstudio.krakenstorm

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.RectF
import android.os.Build
import android.os.Bundle
import android.text.format.DateFormat
import android.util.TypedValue
import android.view.View
import android.widget.RemoteViews
import java.util.Date
import kotlin.math.max
import kotlin.math.min

enum class Kind(val btc: Boolean, val radars: Boolean, val alts: Boolean) {
    ALL(true, true, true), RADARS(false, true, false), BTC(true, false, false), ALTS(false, false, true)
}

abstract class BaseWidget(private val kind: Kind) : AppWidgetProvider() {
    override fun onUpdate(c: Context, m: AppWidgetManager, ids: IntArray) {
        ids.forEach { Widgets.show(c, m, it, kind) }
        Sync.schedule(c); Sync.now(c)
    }
    override fun onAppWidgetOptionsChanged(c: Context, m: AppWidgetManager, id: Int, o: Bundle) = Widgets.show(c, m, id, kind)
}
class AllWidget : BaseWidget(Kind.ALL)
class RadarsWidget : BaseWidget(Kind.RADARS)
class BtcWidget : BaseWidget(Kind.BTC)
class AltsWidget : BaseWidget(Kind.ALTS)

fun statusLine(c: Context, s: Snapshot): String {
    if (s.at == 0L) return c.getString(if (s.failed) R.string.no_net else R.string.loading)
    var time = DateFormat.getTimeFormat(c).format(Date(s.at))
    if (System.currentTimeMillis() - s.at > 12 * 3600_000L) time = DateFormat.getDateFormat(c).format(Date(s.at)) + " " + time
    return c.getString(if (s.failed) R.string.offline else R.string.updated, time)
}

object Widgets {
    private val RING = intArrayOf(R.id.ring0, R.id.ring1, R.id.ring2, R.id.ring3)
    private val COMET = intArrayOf(R.id.comet0, R.id.comet1, R.id.comet2, R.id.comet3)
    private val STORM = intArrayOf(R.id.storm0, R.id.storm1, R.id.storm2, R.id.storm3)
    private val LABEL = intArrayOf(R.id.label0, R.id.label1, R.id.label2, R.id.label3)
    val CLASSES = mapOf(Kind.ALL to AllWidget::class.java, Kind.RADARS to RadarsWidget::class.java, Kind.BTC to BtcWidget::class.java, Kind.ALTS to AltsWidget::class.java)

    fun updateAll(c: Context) {
        val m = AppWidgetManager.getInstance(c)
        CLASSES.forEach { (k, cl) -> m.getAppWidgetIds(ComponentName(c, cl)).forEach { show(c, m, it, k) } }
    }

    fun show(c: Context, m: AppWidgetManager, id: Int, kind: Kind) {
        val o = m.getAppWidgetOptions(id)
        // Portrait: the smallest width and the largest height that the launcher reports.
        val w = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0).takeIf { it > 0 } ?: 320
        val h = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 0).takeIf { it > 0 } ?: if (kind == Kind.ALL) 400 else 150
        m.updateAppWidget(id, build(c, Store.load(c), kind, w, h))
    }

    @android.annotation.SuppressLint("WrongConstant") // vis() returns only VISIBLE or GONE
    fun build(c: Context, s: Snapshot, kind: Kind, wDp: Int, hDp: Int): RemoteViews {
        val v = RemoteViews(c.packageName, R.layout.widget)
        val d = c.resources.displayMetrics.density
        fun vis(on: Boolean) = if (on) View.VISIBLE else View.GONE
        v.setViewVisibility(R.id.btc, vis(kind.btc)); v.setViewVisibility(R.id.radars, vis(kind.radars)); v.setViewVisibility(R.id.alts, vis(kind.alts))
        val w = max(120, wDp - 16)
        val inner = max(60, hDp - 16 - 18 - 12)
        val total = (if (kind.btc) 1.15f else 0f) + (if (kind.radars) 1f else 0f) + (if (kind.alts) 1f else 0f)
        // Bitmaps at no more than 2.5x density: sharp enough, and far below the limit on widget memory.
        val k = min(d, 2.5f)
        fun bmp(hd: Float, draw: (Canvas, RectF) -> Unit): Bitmap {
            val b = Bitmap.createBitmap((w * k).toInt(), max(1, (hd * k).toInt()), Bitmap.Config.ARGB_8888)
            draw(Canvas(b), RectF(0f, 0f, b.width.toFloat(), b.height.toFloat())); return b
        }
        if (kind.btc) {
            v.setImageViewBitmap(R.id.btc, bmp(inner * 1.15f / total) { cv, b -> Laser.coin(c, cv, b, "BTC", s.coin("BTC"), k, 1f, -1f) })
            v.setContentDescription(R.id.btc, s.coin("BTC")?.let { "BTC ${Laser.price(it.price)}, ${Laser.change(it.change)}" } ?: "BTC")
        }
        if (kind.alts) {
            v.setImageViewBitmap(R.id.alts, bmp(inner / total) { cv, b ->
                Laser.coin(c, cv, RectF(0f, 0f, b.centerX(), b.bottom), "ETH", s.coin("ETH"), k, 1f, -1f)
                Laser.coin(c, cv, RectF(b.centerX(), 0f, b.right, b.bottom), "XRP", s.coin("XRP"), k, 1f, -1f)
            })
            v.setContentDescription(R.id.alts, listOf("ETH", "XRP").mapNotNull { s.coin(it) }.joinToString { "${it.id} ${Laser.price(it.price)}, ${Laser.change(it.change)}" })
        }
        if (kind.radars) {
            val side = if (Build.VERSION.SDK_INT >= 31) min(w / 4f - 6, inner / total - 28).coerceIn(44f, 130f) else 64f
            s.radars.take(4).forEachIndexed { i, r ->
                val px = (side * k).toInt()
                val b = Bitmap.createBitmap(px, px, Bitmap.Config.ARGB_8888)
                Laser.ring(Canvas(b), px / 2f, px / 2f, px / 2f, r, 1f, -1f)
                v.setImageViewBitmap(RING[i], b)
                val name = radarName(c, r.id)
                v.setContentDescription(RING[i], "$name ${r.level ?: "—"}" + if (r.storm) " ⚠" else "")
                v.setTextViewText(LABEL[i], name)
                v.setTextColor(LABEL[i], if (r.storm) Laser.STORM else 0xFFFFFFFF.toInt())
                v.setViewVisibility(COMET[i], vis(r.level != null && !r.storm))
                v.setViewVisibility(STORM[i], vis(r.storm))
                if (Build.VERSION.SDK_INT >= 31) for (id in intArrayOf(RING[i], COMET[i], STORM[i])) {
                    v.setViewLayoutWidth(id, side, TypedValue.COMPLEX_UNIT_DIP); v.setViewLayoutHeight(id, side, TypedValue.COMPLEX_UNIT_DIP)
                }
            }
        }
        v.setTextViewText(R.id.footer, statusLine(c, s))
        v.setOnClickPendingIntent(android.R.id.background, PendingIntent.getActivity(c, 0, Intent(c, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE))
        return v
    }
}
