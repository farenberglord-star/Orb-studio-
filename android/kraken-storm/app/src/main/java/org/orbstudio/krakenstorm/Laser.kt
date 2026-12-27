package org.orbstudio.krakenstorm

import android.content.Context
import android.graphics.*
import java.text.NumberFormat
import java.util.Locale
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.min
import kotlin.math.sin

fun radarName(c: Context, id: String) = c.getString(when (id) {
    "crypto" -> R.string.r_crypto; "geo" -> R.string.r_geo; "politics" -> R.string.r_politics; else -> R.string.r_energy })

/** All drawing of the laser look; the widget draws into bitmaps, the app draws straight to the screen. */
object Laser {
    val CYAN = Color.parseColor("#5CE1FF")
    val STORM = Color.parseColor("#FFD23F")
    val UP = Color.parseColor("#4DFFA6")
    val DOWN = Color.parseColor("#FF8A9A")
    private val stroke = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeCap = Paint.Cap.ROUND; strokeJoin = Paint.Join.ROUND }
    private val fill = Paint(Paint.ANTI_ALIAS_FLAG)
    private val text = Paint(Paint.ANTI_ALIAS_FLAG).apply { typeface = Typeface.create("sans-serif", Typeface.BOLD) }

    fun a(color: Int, alpha: Float) = Color.argb((alpha.coerceIn(0f, 1f) * 255).toInt(), Color.red(color), Color.green(color), Color.blue(color))

    fun price(v: Double, l: Locale = Locale.getDefault()): String {
        val f = NumberFormat.getNumberInstance(l)
        val d = if (v >= 10000) 0 else if (v >= 10) 2 else 4
        f.minimumFractionDigits = d; f.maximumFractionDigits = d
        return f.format(v) + "\u00A0€"
    }

    fun change(v: Double, l: Locale = Locale.getDefault()): String {
        val f = NumberFormat.getNumberInstance(l).apply { minimumFractionDigits = 1; maximumFractionDigits = 1 }
        val s = f.format(abs(v))
        return (if (v >= 0) "▲ +" else "▼ −") + s + "\u00A0%"
    }

    /** Text that shrinks until it fits. Returns its width. */
    fun fit(c: Canvas, s: String, x: Float, baseline: Float, size: Float, maxW: Float, color: Int, align: Paint.Align = Paint.Align.LEFT): Float {
        text.textSize = size; text.color = color; text.textAlign = align
        val w = text.measureText(s)
        if (w > maxW && w > 0) text.textSize = size * maxW / w
        c.drawText(s, x, baseline, text)
        return min(w, maxW)
    }

    private fun glow(c: Canvas, p: Path, w: Float, color: Int) {
        for ((k, al) in listOf(3.0f to .11f, 2.1f to .20f, 1f to 1f)) { stroke.strokeWidth = w * k; stroke.color = a(color, al); c.drawPath(p, stroke) }
        stroke.strokeWidth = w * .32f; stroke.color = a(Color.WHITE, .85f); c.drawPath(p, stroke)
    }

    /** comet < 0: no comet (the widget rotates its own). */
    fun ring(c: Canvas, cx: Float, cy: Float, r: Float, radar: Radar, grow: Float, comet: Float) {
        val col = if (radar.storm) STORM else CYAN
        val w = r * .13f; val rr = r * .80f
        val box = RectF(cx - rr, cy - rr, cx + rr, cy + rr)
        stroke.strokeWidth = w; stroke.color = a(Color.WHITE, .16f); c.drawCircle(cx, cy, rr, stroke)
        radar.level?.let { v ->
            val sweep = 359.9f * v.coerceIn(0, 100) / 100f * grow
            if (sweep > .5f) glow(c, Path().apply { addArc(box, -90f, sweep) }, w, col)
        }
        if (comet >= 0 && radar.level != null) {
            val head = -90f + comet * 360f
            for (i in 0 until 14) {
                stroke.strokeWidth = w * (1.1f - i * .05f); stroke.color = a(Color.WHITE, .75f * (1 - i / 14f) * (1 - i / 14f))
                c.drawArc(box, head - i * 4f, 4f, false, stroke)
            }
        }
        val s = radar.level?.let { (it * grow).toInt().toString() } ?: "—"
        fit(c, s, cx, cy + r * .25f, r * .72f, r * 1.2f, if (radar.storm) STORM else Color.WHITE, Paint.Align.CENTER)
        if (radar.storm) warn(c, cx + r * .68f, cy - r * .66f, r * .25f)
    }

    private fun warn(c: Canvas, cx: Float, cy: Float, r: Float) {
        val p = Path().apply { moveTo(cx, cy - r); lineTo(cx + r, cy + r * .8f); lineTo(cx - r, cy + r * .8f); close() }
        stroke.strokeWidth = r * .35f; stroke.color = Color.parseColor("#1A0B3B"); c.drawPath(p, stroke)
        fill.shader = null; fill.color = STORM; c.drawPath(p, fill)
        fit(c, "!", cx, cy + r * .62f, r * 1.35f, r * 2, Color.parseColor("#1A0B3B"), Paint.Align.CENTER)
    }

    /** t in 0..1: a flash that flies out of the ring. */
    fun flash(c: Canvas, cx: Float, cy: Float, r: Float, t: Float) {
        if (t !in 0f..1f) return
        val f = 1 - t
        stroke.strokeWidth = r * .10f * f + 1; stroke.color = a(STORM, .8f * f); c.drawCircle(cx, cy, r * (.8f + t * .9f), stroke)
        for (i in 0 until 12) {
            val an = i * Math.PI / 6 + .2
            val r1 = r * (.95f + t * .6f); val r2 = r1 + r * .35f * f
            stroke.strokeWidth = r * .045f; stroke.color = a(STORM, f)
            c.drawLine(cx + r1 * cos(an).toFloat(), cy + r1 * sin(an).toFloat(), cx + r2 * cos(an).toFloat(), cy + r2 * sin(an).toFloat(), stroke)
        }
    }

    /** beam: how much of the line is drawn, 0..1; pulse: a bright dot running along, < 0 for none. */
    fun chart(c: Canvas, b: RectF, pts: List<Float>, color: Int, w: Float, beam: Float, pulse: Float) {
        if (pts.size < 2) return
        val lo = pts.min(); val hi = pts.max(); val span = (hi - lo).takeIf { it > 0 } ?: 1f
        fun x(i: Int) = b.left + b.width() * i / (pts.size - 1)
        fun y(v: Float) = b.bottom - b.height() * (v - lo) / span
        fun at(f: Float): PointF {
            val q = f.coerceIn(0f, 1f) * (pts.size - 1); val i = q.toInt().coerceAtMost(pts.size - 2); val k = q - i
            return PointF(b.left + b.width() * q / (pts.size - 1), y(pts[i] + (pts[i + 1] - pts[i]) * k))
        }
        val end = at(beam); val line = Path().apply { moveTo(x(0), y(pts[0])) }
        for (i in 1 until pts.size) if (x(i) <= end.x) line.lineTo(x(i), y(pts[i]))
        line.lineTo(end.x, end.y)
        val area = Path(line).apply { lineTo(end.x, b.bottom + w * 2); lineTo(b.left, b.bottom + w * 2); close() }
        fill.shader = LinearGradient(0f, b.top, 0f, b.bottom + w * 2, a(color, .34f), a(color, 0f), Shader.TileMode.CLAMP)
        fill.color = Color.WHITE; c.drawPath(area, fill); fill.shader = null
        glow(c, line, w, color)
        dot(c, end, w * 1.5f, color)
        if (pulse >= 0) dot(c, at(pulse), w * 1.9f, color)
    }

    private fun dot(c: Canvas, p: PointF, r: Float, color: Int) {
        fill.shader = null
        fill.color = a(color, .25f); c.drawCircle(p.x, p.y, r * 2.4f, fill)
        fill.color = Color.WHITE; c.drawCircle(p.x, p.y, r, fill)
    }

    /** One coin: name and change on the first line, the price large, the 24-hour line below. d = density. */
    fun coin(ctx: Context, c: Canvas, b: RectF, id: String, coin: Coin?, d: Float, beam: Float, pulse: Float) {
        val pad = 12 * d; val h = b.height(); val x = b.left + pad; val w = b.width() - 2 * pad
        val head = min(h * .17f, 18 * d); val big = min(h * .34f, 44 * d)
        val y1 = b.top + pad * .6f + head
        val name = fit(c, id, x, y1, head, w * .3f, a(Color.WHITE, .92f))
        if (coin == null) { fit(c, "—", x, y1 + big, big, w, Color.WHITE); return }
        val col = if (coin.change >= 0) UP else DOWN
        val per = if (b.width() > 220 * d) " · " + ctx.getString(R.string.per_24h) else ""
        fit(c, change(coin.change) + per, b.right - pad, y1, head, w - name - 8 * d, col, Paint.Align.RIGHT)
        val y2 = y1 + big * .98f
        fit(c, price(coin.price), x, y2, big, w, Color.WHITE)
        chart(c, RectF(x, y2 + 8 * d, b.right - pad, b.bottom - pad * .8f), coin.points, col, 2.2f * d, beam, pulse)
    }
}
