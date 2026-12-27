package org.orbstudio.krakenstorm

import android.app.Application
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Notification
import android.content.Context
import android.content.Intent
import androidx.work.*
import java.util.concurrent.TimeUnit

class App : Application() {
    override fun onCreate() { super.onCreate(); Alerts.channel(this) }
}

class SyncWorker(c: Context, p: WorkerParameters) : Worker(c, p) {
    override fun doWork(): Result {
        val ok = Store.refresh(applicationContext)
        Widgets.updateAll(applicationContext)
        return if (ok || runAttemptCount >= 2) Result.success() else Result.retry()
    }
}

object Sync {
    private val net = Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build()
    /** 15 minutes is the shortest period that Android allows for background work. */
    fun schedule(c: Context) {
        WorkManager.getInstance(c).enqueueUniquePeriodicWork("sync", ExistingPeriodicWorkPolicy.KEEP,
            PeriodicWorkRequestBuilder<SyncWorker>(15, TimeUnit.MINUTES).setConstraints(net).build())
    }
    fun now(c: Context) {
        WorkManager.getInstance(c).enqueueUniqueWork("now", ExistingWorkPolicy.KEEP, OneTimeWorkRequestBuilder<SyncWorker>().setConstraints(net).build())
    }
}

object Alerts {
    private const val CH = "storm"
    /** Two short pulses. A paired watch that mirrors notifications buzzes too. */
    private val PULSES = longArrayOf(0, 180, 140, 180)

    fun channel(c: Context) {
        c.getSystemService(NotificationManager::class.java).createNotificationChannel(
            NotificationChannel(CH, c.getString(R.string.channel), NotificationManager.IMPORTANCE_HIGH).apply { enableVibration(true); vibrationPattern = PULSES })
    }
    fun allowed(c: Context): Boolean {
        val m = c.getSystemService(NotificationManager::class.java)
        return m.areNotificationsEnabled() && m.getNotificationChannel(CH)?.importance != NotificationManager.IMPORTANCE_NONE
    }
    fun storm(c: Context, r: Radar) = post(c, r.id.hashCode(), radarName(c, r.id), c.getString(R.string.n_text, r.level ?: 0))
    /** A paired watch stays silent while the phone is unlocked, so the test waits until the user has locked it. */
    const val TEST_DELAY = 8000L
    fun test(c: Context) {
        val app = c.applicationContext
        app.getSystemService(NotificationManager::class.java).cancel(1)
        app.getSystemService(android.os.PowerManager::class.java)
            .newWakeLock(android.os.PowerManager.PARTIAL_WAKE_LOCK, "KrakenStorm:test").acquire(TEST_DELAY + 3000)
        android.os.Handler(android.os.Looper.getMainLooper()).postDelayed({ post(app, 1, radarName(app, "crypto"), app.getString(R.string.n_test)) }, TEST_DELAY)
    }

    private fun post(c: Context, id: Int, name: String, text: String) {
        val open = PendingIntent.getActivity(c, 0, Intent(c, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE)
        c.getSystemService(NotificationManager::class.java).notify(id, Notification.Builder(c, CH)
            .setSmallIcon(R.drawable.ic_storm).setColor(Laser.STORM)
            .setContentTitle(c.getString(R.string.n_title, name)).setContentText(text)
            .setContentIntent(open).setAutoCancel(true).build())
    }
}
