package org.orbstudio.krakenstorm

import android.Manifest
import android.animation.ValueAnimator
import android.app.Activity
import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.content.Context
import android.content.SharedPreferences
import android.content.pm.PackageManager
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.Bundle
import android.os.SystemClock
import android.view.Gravity
import android.view.View
import android.view.WindowInsets
import android.widget.*
import kotlin.concurrent.thread
import kotlin.math.min

class MainActivity : Activity() {
    private lateinit var storm: StormView
    private var busy = false
    private val d get() = resources.displayMetrics.density

    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        storm = StormView(this)
        val col = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        col.addView(storm, LinearLayout.LayoutParams(-1, -2))
        col.addView(button(R.string.btn_refresh) { load() })
        col.addView(button(R.string.btn_add_all) { pin(AllWidget::class.java) })
        col.addView(button(R.string.btn_add_radars) { pin(RadarsWidget::class.java) })
        col.addView(button(R.string.btn_test) {
            if (Alerts.allowed(this)) { Alerts.test(this); toast(R.string.test_wait) } else toast(R.string.n_blocked)
            storm.flashNow()
        })
        col.addView(TextView(this).apply {
            setText(R.string.disclaimer); textSize = 13f; setTextColor(Color.parseColor("#CCFFFFFF")); gravity = Gravity.CENTER
            setPadding((20 * d).toInt(), (14 * d).toInt(), (20 * d).toInt(), (20 * d).toInt())
        })
        val scroll = ScrollView(this).apply { addView(col); isVerticalScrollBarEnabled = false }
        scroll.setOnApplyWindowInsetsListener { v, i ->
            if (Build.VERSION.SDK_INT >= 30) {
                val s = i.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout()); v.setPadding(s.left, s.top, s.right, s.bottom)
            } else @Suppress("DEPRECATION") v.setPadding(0, i.systemWindowInsetTop, 0, i.systemWindowInsetBottom)
            i
        }
        setContentView(scroll)
        storm.data = Store.load(this)
        Sync.schedule(this)
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
            requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), 1)
    }

    // The background update may finish while the screen is open: show its data at once.
    private val changed = SharedPreferences.OnSharedPreferenceChangeListener { _, key ->
        if (key == "radarsAt" || key == "coinsAt" || key == "failed") runOnUiThread { storm.data = Store.load(this) }
    }

    override fun onStart() { super.onStart(); Store.p(this).registerOnSharedPreferenceChangeListener(changed); load() }
    override fun onStop() { Store.p(this).unregisterOnSharedPreferenceChangeListener(changed); super.onStop() }

    private fun load() {
        if (busy) return
        busy = true
        val c = applicationContext
        thread {
            val ok = Store.refresh(c); Widgets.updateAll(c); val s = Store.load(c)
            if (!ok) Sync.now(c) // tries again by itself as soon as there is a connection
            runOnUiThread { busy = false; storm.data = s; storm.restart() }
        }
    }

    private fun toast(id: Int) = Toast.makeText(this, id, Toast.LENGTH_LONG).show()

    private fun pin(cl: Class<*>) {
        val m = getSystemService(AppWidgetManager::class.java)
        if (!m.isRequestPinAppWidgetSupported || !m.requestPinAppWidget(ComponentName(this, cl), null, null)) toast(R.string.pin_unsupported)
    }

    private fun button(t: Int, f: () -> Unit) = Button(this).apply {
        setText(t); textSize = 18f; isAllCaps = false; setTextColor(Color.WHITE); stateListAnimator = null
        background = GradientDrawable().apply { cornerRadius = 18 * d; setColor(Color.parseColor("#33FFFFFF")); setStroke(d.toInt(), Color.parseColor("#885CE1FF")) }
        layoutParams = LinearLayout.LayoutParams(-1, (56 * d).toInt()).apply { setMargins((14 * d).toInt(), (10 * d).toInt(), (14 * d).toInt(), 0) }
        setOnClickListener { f() }
    }
}

/** The animated screen: laser rings with comets, the beam that draws the chart, the flash in a storm. */
class StormView(c: Context) : View(c) {
    var data: Snapshot = Snapshot(emptyList(), emptyList(), 0, 0, false)
        set(v) { field = v; contentDescription = describe(v); invalidate() }
    private val d = resources.displayMetrics.density
    private val glass = Paint(Paint.ANTI_ALIAS_FLAG)
    private var t0 = SystemClock.uptimeMillis()
    private var flashAt = -10000L
    private val moving get() = ValueAnimator.areAnimatorsEnabled()

    fun restart() { t0 = SystemClock.uptimeMillis(); invalidate() }
    fun flashNow() { flashAt = SystemClock.uptimeMillis(); invalidate() }

    private fun stormy(s: Snapshot) = s.radars.filter { it.storm }.joinToString { radarName(context, it.id) }
    private fun headline(s: Snapshot) = stormy(s).let { if (it.isEmpty()) context.getString(R.string.calm_now) else context.getString(R.string.storm_now, it) }
    private fun describe(s: Snapshot) = (listOf(headline(s)) + s.coins.map { "${it.id} ${Laser.price(it.price)}, ${Laser.change(it.change)}" } +
        s.radars.map { "${radarName(context, it.id)} ${it.level ?: "—"}" }).joinToString(". ")

    private fun ringR(w: Float) = min((w - 28 * d) / 4 - 14 * d, 86 * d)
    override fun onMeasure(ws: Int, hs: Int) {
        val w = MeasureSpec.getSize(ws)
        setMeasuredDimension(w, ((84 + 210 + 12 + 40 + 12 + 150 + 6) * d + 2 * (2 * ringR(w.toFloat()) + 40 * d)).toInt())
    }

    private fun card(c: Canvas, b: RectF) {
        glass.style = Paint.Style.FILL; glass.color = Laser.a(Color.WHITE, .10f); c.drawRoundRect(b, 22 * d, 22 * d, glass)
        glass.style = Paint.Style.STROKE; glass.strokeWidth = d; glass.color = Laser.a(Color.WHITE, .24f); c.drawRoundRect(b, 22 * d, 22 * d, glass)
    }

    override fun onDraw(c: Canvas) {
        val now = SystemClock.uptimeMillis(); val t = (now - t0) / 1000f
        fun ease(x: Float) = x.coerceIn(0f, 1f).let { 1 - (1 - it) * (1 - it) * (1 - it) }
        val grow = if (moving) ease(t / 1.4f) else 1f
        val beam = if (moving) ease(t / 2.2f) else 1f
        val pulse = if (moving && t > 2.4f) ((t - 2.4f) / 4.5f) % 1f else -1f
        val m = 14 * d; val w = width.toFloat(); val s = data
        Laser.fit(c, "Kraken Storm", m, 38 * d, 30 * d, w - 2 * m, Color.WHITE)
        Laser.fit(c, statusLine(context, s), m, 66 * d, 17 * d, w - 2 * m, Laser.a(Color.WHITE, .85f))
        var y = 84 * d
        val btc = RectF(m, y, w - m, y + 210 * d); card(c, btc); Laser.coin(context, c, btc, "BTC", s.coin("BTC"), d, beam, pulse); y = btc.bottom + 12 * d
        val r = ringR(w); val row = 2 * r + 40 * d
        val box = RectF(m, y, w - m, y + 40 * d + 2 * row); card(c, box)
        val any = s.radars.any { it.storm }
        Laser.fit(c, if (s.radarsAt == 0L) context.getString(R.string.radars_title) else headline(s), w / 2, y + 29 * d, 20 * d, w - 4 * m, if (any) Laser.STORM else Color.WHITE, Paint.Align.CENTER)
        s.radars.forEachIndexed { i, q ->
            val cx = box.left + box.width() * (if (i % 2 == 0) .27f else .73f); val cy = y + 40 * d + row * (i / 2) + r
            val period = if (q.storm) 1.6f else 4.2f
            Laser.ring(c, cx, cy, r, q, grow, if (moving) ((t + i * .7f) / period) % 1f else -1f)
            if (moving && q.storm) Laser.flash(c, cx, cy, r, ((t + 3.6f) % 5f) / 1.1f)
            Laser.flash(c, cx, cy, r, (now - flashAt) / 1100f)
            Laser.fit(c, radarName(context, q.id), cx, cy + r + 22 * d, 20 * d, box.width() / 2 - 8 * d, if (q.storm) Laser.STORM else Color.WHITE, Paint.Align.CENTER)
        }
        y = box.bottom + 12 * d
        val half = (w - 2 * m - 10 * d) / 2
        listOf("ETH", "XRP").forEachIndexed { i, id ->
            val b = RectF(m + i * (half + 10 * d), y, m + i * (half + 10 * d) + half, y + 150 * d); card(c, b)
            Laser.coin(context, c, b, id, s.coin(id), d, beam, pulse)
        }
        if (moving && isShown) postInvalidateOnAnimation() else if (now - flashAt < 1100) postInvalidateOnAnimation()
    }
}
