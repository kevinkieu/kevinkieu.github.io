package com.kevinkieu.jarvisai

import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.content.pm.PackageManager
import android.graphics.Color
import android.media.AudioAttributes
import android.media.RingtoneManager
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.util.Log
import android.widget.Toast
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

class MedicationAlarmReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent?) {
        if (intent == null) return
        val action = intent.action
        Log.d(TAG, "onReceive action: $action")

        if (Intent.ACTION_BOOT_COMPLETED == action || "android.intent.action.QUICKBOOT_POWERON" == action) {
            rescheduleAllMedications(context)
            return
        }

        if (ACTION_MEDICATION_ALARM == action) {
            handleMedicationAlarm(context, intent)
            return
        }

        if (ACTION_MEDICATION_TAKEN == action) {
            handleMedicationTaken(context, intent)
            return
        }

        if (ACTION_MEDICATION_SNOOZE == action) {
            handleMedicationSnooze(context, intent)
        }
    }

    private fun handleMedicationAlarm(context: Context, intent: Intent) {
        var medId = intent.getStringExtra("medId")
        var medName = intent.getStringExtra("medName")
        var dosage = intent.getStringExtra("dosage")
        var timeStr = intent.getStringExtra("timeStr")
        var mealNote = intent.getStringExtra("mealNote")

        if (medName.isNullOrEmpty()) medName = "Thuốc / TPCN"
        if (dosage.isNullOrEmpty()) dosage = "1 liều"
        if (timeStr.isNullOrEmpty()) timeStr = ""
        if (mealNote.isNullOrEmpty()) mealNote = "Sau bữa ăn"

        val notificationId = if (medId != null) (medId + timeStr).hashCode() else 8888

        val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as? NotificationManager
        if (nm == null) return

        // Android 13+ (API 33): kiểm tra quyền POST_NOTIFICATIONS trước khi post
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val notifPerm = ContextCompat.checkSelfPermission(
                context, android.Manifest.permission.POST_NOTIFICATIONS
            )
            if (notifPerm != PackageManager.PERMISSION_GRANTED) {
                Log.w(TAG, "POST_NOTIFICATIONS chưa được cấp quyền — thông báo thuốc sẽ bị hệ thống chặn.")
                // Vẫn cố gắng post (trên một số OEM nó vẫn hiển thị), nhưng ghi log rõ.
            }
        }

        // Cảnh báo nếu app bị tối ưu pin (OriginOS/OEM có thể chặn alarm)
        val pm = context.getSystemService(Context.POWER_SERVICE) as? PowerManager
        if (pm != null && !pm.isIgnoringBatteryOptimizations(
                context.packageName ?: "unknown"
            )
        ) {
            Log.w(TAG, "App đang bị tối ưu pin — hệ thống có thể trì hoãn hoặc không đánh thức alarm.")
        }

        createNotificationChannel(context, nm)

        val openAppIntent = Intent(context, MainActivity::class.java)
        openAppIntent.putExtra("OPEN_TAB", "medication")
        openAppIntent.flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        var piFlags = PendingIntent.FLAG_UPDATE_CURRENT
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags = piFlags or PendingIntent.FLAG_IMMUTABLE
        }
        val openPi = PendingIntent.getActivity(context, notificationId, openAppIntent, piFlags)

        val takenIntent = Intent(context, MedicationAlarmReceiver::class.java)
        takenIntent.action = ACTION_MEDICATION_TAKEN
        takenIntent.putExtra("medId", medId)
        takenIntent.putExtra("medName", medName)
        takenIntent.putExtra("dosage", dosage)
        takenIntent.putExtra("timeStr", timeStr)
        takenIntent.putExtra("notificationId", notificationId)
        val takenPi = PendingIntent.getBroadcast(context, notificationId + 1, takenIntent, piFlags)

        val snoozeIntent = Intent(context, MedicationAlarmReceiver::class.java)
        snoozeIntent.action = ACTION_MEDICATION_SNOOZE
        snoozeIntent.putExtra("medId", medId)
        snoozeIntent.putExtra("medName", medName)
        snoozeIntent.putExtra("dosage", dosage)
        snoozeIntent.putExtra("timeStr", timeStr)
        snoozeIntent.putExtra("mealNote", mealNote)
        snoozeIntent.putExtra("notificationId", notificationId)
        val snoozePi = PendingIntent.getBroadcast(context, notificationId + 2, snoozeIntent, piFlags)

        val detailText = "🐶 Gâu Gâu! Max nhắc bạn hãy uống $medName ($dosage) đúng giờ nhé! \nThời điểm: $mealNote"

        val builder = NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle("🐶 Max: Đến giờ uống $medName rồi!")
            .setContentText("$dosage • $mealNote")
            .setStyle(NotificationCompat.BigTextStyle().bigText(detailText))
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setAutoCancel(true)
            .setOngoing(false)
            .setContentIntent(openPi)
            .addAction(R.mipmap.ic_launcher, "✅ Đã uống", takenPi)
            .addAction(R.mipmap.ic_launcher, "⏰ Nhắc lại 10p", snoozePi)
            .setVibrate(longArrayOf(0, 500, 250, 500, 250, 500))
            .setLights(Color.parseColor("#38bdf8"), 1000, 500)

        nm.notify(notificationId, builder.build())

        if (medId != null && !medId.startsWith("test_med_") && !timeStr.isNullOrEmpty()) {
            val med = findMedication(context, medId)
            if (med != null) {
                val type = normalizeRecurrenceType(med.optString("recurrenceType", "daily"))
                if (type == "once") {
                    // Thuốc dùng một lần: tự tắt sau khi reo
                    disableMedication(context, medId)
                    MainActivity.notifyMedicationStatusChanged(medId, timeStr, "disabled")
                } else {
                    val next = calculateNextTriggerMillis(med, timeStr, System.currentTimeMillis() + 1000L)
                    if (next != null) {
                        scheduleAlarm(
                            context, medId,
                            med.optString("name", medName ?: "Thuốc / TPCN"),
                            med.optString("dosage", dosage ?: "1 liều"),
                            timeStr,
                            med.optString("meal", mealNote ?: "Sau bữa ăn"),
                            next
                        )
                    }
                }
            } else {
                scheduleNextDayAlarm(context, medId, medName, dosage, timeStr, mealNote)
            }
        }
    }

    private fun handleMedicationTaken(context: Context, intent: Intent) {
        val medId = intent.getStringExtra("medId")
        val medName = intent.getStringExtra("medName")
        val timeStr = intent.getStringExtra("timeStr")
        val notificationId = intent.getIntExtra("notificationId", if (medId != null) (medId + timeStr).hashCode() else 8888)

        val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as? NotificationManager
        nm?.cancel(notificationId)

        if (medId != null && medId.startsWith("test_med_")) {
            Handler(Looper.getMainLooper()).post {
                Toast.makeText(context, "🐶 Max: Đã thử nghiệm chuông báo và xác nhận thành công!", Toast.LENGTH_SHORT).show()
            }
            return
        }

        recordMedicationTaken(context, medId, medName, timeStr)

        MainActivity.notifyMedicationStatusChanged(medId, timeStr, "taken")

        Handler(Looper.getMainLooper()).post {
            Toast.makeText(context, "🐶 Max: Giỏi lắm! Đã ghi nhận bạn uống ${medName ?: "thuốc"}", Toast.LENGTH_LONG).show()
        }
    }

    private fun handleMedicationSnooze(context: Context, intent: Intent) {
        val medId = intent.getStringExtra("medId")
        val medName = intent.getStringExtra("medName")
        val dosage = intent.getStringExtra("dosage")
        val timeStr = intent.getStringExtra("timeStr")
        val mealNote = intent.getStringExtra("mealNote")
        val notificationId = intent.getIntExtra("notificationId", if (medId != null) (medId + timeStr).hashCode() else 8888)

        val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as? NotificationManager
        nm?.cancel(notificationId)

        val am = context.getSystemService(Context.ALARM_SERVICE) as? AlarmManager
        if (am != null) {
            val alarmIntent = Intent(context, MedicationAlarmReceiver::class.java)
            alarmIntent.action = ACTION_MEDICATION_ALARM
            alarmIntent.putExtra("medId", medId)
            alarmIntent.putExtra("medName", medName)
            alarmIntent.putExtra("dosage", dosage)
            alarmIntent.putExtra("timeStr", timeStr)
            alarmIntent.putExtra("mealNote", mealNote)

            var piFlags = PendingIntent.FLAG_UPDATE_CURRENT
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                piFlags = piFlags or PendingIntent.FLAG_IMMUTABLE
            }
            val pi = PendingIntent.getBroadcast(context, notificationId, alarmIntent, piFlags)

            val snoozeTime = System.currentTimeMillis() + 10 * 60 * 1000L
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    if (am.canScheduleExactAlarms()) {
                        am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, snoozeTime, pi)
                    } else {
                        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, snoozeTime, pi)
                    }
                } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, snoozeTime, pi)
                } else {
                    am.setExact(AlarmManager.RTC_WAKEUP, snoozeTime, pi)
                }
            } catch (se: SecurityException) {
                Log.w(TAG, "SecurityException snoozing alarm: ${se.message}, falling back to setAndAllowWhileIdle")
                try {
                    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, snoozeTime, pi)
                } catch (e2: Exception) {
                    Log.e(TAG, "setAndAllowWhileIdle also failed: ${e2.message}, trying inexact set()")
                    am.set(AlarmManager.RTC_WAKEUP, snoozeTime, pi)
                }
            } catch (ex: Exception) {
                Log.e(TAG, "Exception snoozing alarm: ${ex.message}")
            }
        }

        Handler(Looper.getMainLooper()).post {
            Toast.makeText(context, "🐶 Max: Sẽ nhắc bạn uống ${medName ?: "thuốc"} sau 10 phút nữa nhé!", Toast.LENGTH_SHORT).show()
        }
    }

    companion object {
        private const val TAG = "MaxMedication"
        const val CHANNEL_ID = "max_medication_reminder_channel"
        const val ACTION_MEDICATION_ALARM = "com.kevinkieu.jarvisai.ACTION_MEDICATION_ALARM"
        const val ACTION_MEDICATION_TAKEN = "com.kevinkieu.jarvisai.ACTION_MEDICATION_TAKEN"
        const val ACTION_MEDICATION_SNOOZE = "com.kevinkieu.jarvisai.ACTION_MEDICATION_SNOOZE"

        @JvmStatic
        fun recordMedicationTaken(context: Context, medId: String?, medName: String?, timeStr: String?) {
            try {
                val prefs = context.getSharedPreferences("JarvisPersistentStore", Context.MODE_PRIVATE)
                val historyJson = prefs.getString("jarvis_med_history", "[]")
                val arr = JSONArray(historyJson)

                val dateFormat = SimpleDateFormat("yyyy-MM-dd", Locale.getDefault())
                val todayStr = dateFormat.format(Date())

                val record = JSONObject()
                record.put("id", "take_" + System.currentTimeMillis())
                record.put("medId", medId)
                record.put("medName", medName)
                record.put("timeStr", timeStr)
                record.put("date", todayStr)
                record.put("timestamp", System.currentTimeMillis())

                arr.put(record)
                prefs.edit().putString("jarvis_med_history", arr.toString()).commit()
            } catch (e: Exception) {
                Log.e(TAG, "Error recording medication taken: ${e.message}")
            }
        }

        @JvmStatic
        fun normalizeRecurrenceType(value: String?): String {
            return when (value) {
                "once", "daily", "interval", "weekdays" -> value as String
                else -> "daily"
            }
        }

        private fun parseMedTime(timeStr: String?): IntArray? {
            if (timeStr.isNullOrBlank()) return null
            val parts = timeStr.split(":")
            if (parts.size != 2) return null
            val hour = parts[0].trim().toIntOrNull() ?: return null
            val minute = parts[1].trim().toIntOrNull() ?: return null
            if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null
            return intArrayOf(hour, minute)
        }

        private fun parseDateYmd(dateStr: String?): IntArray? {
            if (dateStr.isNullOrBlank()) return null
            val parts = dateStr.trim().split("-")
            if (parts.size != 3) return null
            val y = parts[0].toIntOrNull() ?: return null
            val m = parts[1].toIntOrNull() ?: return null
            val d = parts[2].toIntOrNull() ?: return null
            if (m < 1 || m > 12 || d < 1 || d > 31) return null
            val cal = Calendar.getInstance()
            cal.isLenient = false
            return try {
                cal.clear()
                cal.set(y, m - 1, d, 0, 0, 0)
                cal.timeInMillis
                intArrayOf(y, m, d)
            } catch (e: Exception) {
                null
            }
        }

        private fun epochDay(y: Int, m: Int, d: Int): Long {
            val cal = java.util.GregorianCalendar(java.util.TimeZone.getTimeZone("UTC"))
            cal.clear()
            cal.set(y, m - 1, d, 0, 0, 0)
            return cal.timeInMillis / 86400000L
        }

        private fun calendarAt(y: Int, m: Int, d: Int, hour: Int, minute: Int): Calendar {
            val cal = Calendar.getInstance()
            cal.clear()
            cal.set(y, m - 1, d, hour, minute, 0)
            return cal
        }

        private fun isoWeekday(cal: Calendar): Int {
            val dow = cal.get(Calendar.DAY_OF_WEEK)
            return if (dow == Calendar.SUNDAY) 7 else dow - 1
        }

        @JvmStatic
        fun findMedication(context: Context, medId: String?): JSONObject? {
            if (medId.isNullOrEmpty()) return null
            return try {
                val prefs = context.getSharedPreferences("JarvisPersistentStore", Context.MODE_PRIVATE)
                val arr = JSONArray(prefs.getString("jarvis_medications", "[]"))
                for (i in 0 until arr.length()) {
                    val med = arr.getJSONObject(i)
                    if (med.optString("id") == medId) return med
                }
                null
            } catch (e: Exception) {
                Log.w(TAG, "findMedication error: ${e.message}")
                null
            }
        }

        @JvmStatic
        fun disableMedication(context: Context, medId: String?) {
            if (medId.isNullOrEmpty()) return
            try {
                val prefs = context.getSharedPreferences("JarvisPersistentStore", Context.MODE_PRIVATE)
                val arr = JSONArray(prefs.getString("jarvis_medications", "[]"))
                var changed = false
                for (i in 0 until arr.length()) {
                    val med = arr.getJSONObject(i)
                    if (med.optString("id") == medId) {
                        med.put("active", false)
                        med.put("updatedAt", System.currentTimeMillis())
                        changed = true
                    }
                }
                if (changed) prefs.edit().putString("jarvis_medications", arr.toString()).commit()
            } catch (e: Exception) {
                Log.e(TAG, "disableMedication error: ${e.message}")
            }
        }

        private fun calculateDailyTrigger(y: Int, m: Int, d: Int, hour: Int, minute: Int, now: Long): Long {
            val cal = calendarAt(y, m, d, hour, minute)
            if (cal.timeInMillis <= now) cal.add(Calendar.DAY_OF_YEAR, 1)
            return cal.timeInMillis
        }

        /**
         * Tính lần reo kế tiếp cho (med, timeStr) sau mốc now; null nếu không còn
         * (once đã qua). Giữ đồng bộ với js/medication-recurrence.js.
         */
        @JvmStatic
        fun calculateNextTriggerMillis(med: JSONObject, timeStr: String?, now: Long): Long? {
            val time = parseMedTime(timeStr) ?: return null
            val hour = time[0]
            val minute = time[1]
            val type = normalizeRecurrenceType(med.optString("recurrenceType", "daily"))
            val nowCal = Calendar.getInstance()
            nowCal.timeInMillis = now
            val nowY = nowCal.get(Calendar.YEAR)
            val nowM = nowCal.get(Calendar.MONTH) + 1
            val nowD = nowCal.get(Calendar.DAY_OF_MONTH)

            if (type == "once") {
                val date = parseDateYmd(med.optString("onceDate")) ?: return null
                val cand = calendarAt(date[0], date[1], date[2], hour, minute).timeInMillis
                return if (cand > now) cand else null
            }

            if (type == "interval") {
                val days = med.optInt("intervalDays", 0)
                val start = parseDateYmd(med.optString("startDate"))
                if (days < 1 || start == null) {
                    return calculateDailyTrigger(nowY, nowM, nowD, hour, minute, now)
                }
                val startDay = epochDay(start[0], start[1], start[2])
                val todayDay = epochDay(nowY, nowM, nowD)
                if (todayDay <= startDay) {
                    val startCand = calendarAt(start[0], start[1], start[2], hour, minute)
                    if (startCand.timeInMillis > now) return startCand.timeInMillis
                    startCand.add(Calendar.DAY_OF_YEAR, days)
                    return startCand.timeInMillis
                }
                val offset = ((todayDay - startDay) % days).toInt()
                var addDays = if (offset == 0) 0 else days - offset
                var cand = calendarAt(nowY, nowM, nowD, hour, minute)
                cand.add(Calendar.DAY_OF_YEAR, addDays)
                if (cand.timeInMillis <= now) {
                    addDays += days
                    cand = calendarAt(nowY, nowM, nowD, hour, minute)
                    cand.add(Calendar.DAY_OF_YEAR, addDays)
                }
                return cand.timeInMillis
            }

            if (type == "weekdays") {
                val arr = med.optJSONArray("weekdays")
                val set = HashSet<Int>()
                if (arr != null) {
                    for (i in 0 until arr.length()) {
                        val v = arr.optInt(i, 0)
                        if (v in 1..7) set.add(v)
                    }
                }
                if (set.isEmpty()) {
                    return calculateDailyTrigger(nowY, nowM, nowD, hour, minute, now)
                }
                for (i in 0..7) {
                    val cand = calendarAt(nowY, nowM, nowD, hour, minute)
                    cand.add(Calendar.DAY_OF_YEAR, i)
                    if (cand.timeInMillis <= now) continue
                    if (set.contains(isoWeekday(cand))) return cand.timeInMillis
                }
                return null
            }

            return calculateDailyTrigger(nowY, nowM, nowD, hour, minute, now)
        }

        @JvmStatic
        fun scheduleNextDayAlarm(context: Context, medId: String, medName: String?, dosage: String?, timeStr: String, mealNote: String?) {
            try {
                val parts = timeStr.split(":")
                val hour = parts[0].trim().toInt()
                val minute = parts[1].trim().toInt()

                val cal = Calendar.getInstance()
                cal.add(Calendar.DAY_OF_YEAR, 1)
                cal.set(Calendar.HOUR_OF_DAY, hour)
                cal.set(Calendar.MINUTE, minute)
                cal.set(Calendar.SECOND, 0)
                cal.set(Calendar.MILLISECOND, 0)

                scheduleAlarm(context, medId, medName, dosage, timeStr, mealNote, cal.timeInMillis)
            } catch (e: Exception) {
                Log.e(TAG, "Error scheduling next day alarm: ${e.message}")
            }
        }

        @JvmStatic
        fun scheduleAlarm(context: Context, medId: String?, medName: String?, dosage: String?, timeStr: String?, mealNote: String?, triggerAtMillis: Long) {
            val am = context.getSystemService(Context.ALARM_SERVICE) as? AlarmManager ?: return

            val intent = Intent(context, MedicationAlarmReceiver::class.java)
            intent.action = ACTION_MEDICATION_ALARM
            intent.putExtra("medId", medId)
            intent.putExtra("medName", medName)
            intent.putExtra("dosage", dosage)
            intent.putExtra("timeStr", timeStr)
            intent.putExtra("mealNote", mealNote)

            val safeMedId = medId ?: "unknown"
            val reqCode = (safeMedId + timeStr).hashCode()
            var piFlags = PendingIntent.FLAG_UPDATE_CURRENT
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                piFlags = piFlags or PendingIntent.FLAG_IMMUTABLE
            }
            val pi = PendingIntent.getBroadcast(context, reqCode, intent, piFlags)

            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    // Android 12+ (API 31): kiểm tra quyền exact alarm trước khi gọi.
                    // Trên Android 14+ (API 34), SCHEDULE_EXACT_ALARM default OFF.
                    if (am.canScheduleExactAlarms()) {
                        am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMillis, pi)
                        Log.d(TAG, "Scheduled EXACT alarm for $medName at $timeStr (epoch: $triggerAtMillis)")
                    } else {
                        // Không có quyền exact → dùng setAndAllowWhileIdle (chính xác hơn set() vì
                        // không bị gom batch như inexact alarm, nhưng vẫn cần wake lock).
                        // Trên Android 14+ người dùng có thể cấp quyền từ
                        // Settings → Apps → Jarvis AI → Alarms & reminders.
                        Log.w(TAG, "SCHEDULE_EXACT_ALARM chưa được cấp quyền — dùng fallback setAndAllowWhileIdle cho $medName at $timeStr.")
                        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMillis, pi)
                    }
                } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMillis, pi)
                    Log.d(TAG, "Scheduled exact alarm for $medName at $timeStr (epoch: $triggerAtMillis)")
                } else {
                    am.setExact(AlarmManager.RTC_WAKEUP, triggerAtMillis, pi)
                    Log.d(TAG, "Scheduled alarm for $medName at $timeStr (epoch: $triggerAtMillis)")
                }
                Log.i(TAG, "Alarm scheduled: medId=$safeMedId, time=$timeStr, triggerAt=$triggerAtMillis, now=${System.currentTimeMillis()}")
            } catch (se: SecurityException) {
                Log.w(TAG, "SecurityException scheduling exact alarm: ${se.message}, falling back to setAndAllowWhileIdle")
                try {
                    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMillis, pi)
                } catch (e2: Exception) {
                    Log.e(TAG, "setAndAllowWhileIdle also failed: ${e2.message}, trying inexact set()")
                    am.set(AlarmManager.RTC_WAKEUP, triggerAtMillis, pi)
                }
            } catch (ex: Exception) {
                Log.e(TAG, "Exception scheduling alarm for $medName at $timeStr: ${ex.message}", ex)
            }
        }

        @JvmStatic
        fun cancelAlarm(context: Context, medId: String?, timeStr: String?) {
            val am = context.getSystemService(Context.ALARM_SERVICE) as? AlarmManager ?: return

            val intent = Intent(context, MedicationAlarmReceiver::class.java)
            intent.action = ACTION_MEDICATION_ALARM

            val reqCode = (medId + timeStr).hashCode()
            var piFlags = PendingIntent.FLAG_NO_CREATE
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                piFlags = piFlags or PendingIntent.FLAG_IMMUTABLE
            }
            val pi = PendingIntent.getBroadcast(context, reqCode, intent, piFlags)
            if (pi != null) {
                am.cancel(pi)
                pi.cancel()
                Log.d(TAG, "Cancelled alarm for medId: $medId at $timeStr")
            }
        }

        @JvmStatic
        fun rescheduleAllMedications(context: Context) {
            try {
                val prefs = context.getSharedPreferences("JarvisPersistentStore", Context.MODE_PRIVATE)
                val medsJson = prefs.getString("jarvis_medications", "[]")
                val arr = JSONArray(medsJson)

                val now = System.currentTimeMillis()
                var scheduledCount = 0

                Log.d(TAG, "Rescheduling medications: total=${arr.length()}, now=$now")

                for (i in 0 until arr.length()) {
                    val med = arr.getJSONObject(i)
                    val active = med.optBoolean("active", true)
                    if (!active) continue

                    val medId = med.optString("id")
                    val name = med.optString("name")
                    val dosage = med.optString("dosage", "1 liều")
                    val meal = med.optString("meal", "Sau bữa ăn")
                    val times = med.optJSONArray("times")

                    if (times == null || times.length() == 0) continue

                    for (t in 0 until times.length()) {
                        val timeStr = times.getString(t)
                        val triggerAt = calculateNextTriggerMillis(med, timeStr, now)
                        if (triggerAt == null) {
                            Log.d(TAG, "Skip expired/unscheduled alarm medId=$medId time=$timeStr")
                            continue
                        }
                        scheduleAlarm(context, medId, name, dosage, timeStr, meal, triggerAt)
                        scheduledCount++
                    }
                }
                Log.d(TAG, "Successfully rescheduled $scheduledCount alarms for ${arr.length()} medications")
            } catch (e: Exception) {
                Log.e(TAG, "Error in rescheduleAllMedications: ${e.message}", e)
            }
        }

        private fun createNotificationChannel(context: Context, nm: NotificationManager) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                var channel = nm.getNotificationChannel(CHANNEL_ID)
                if (channel == null) {
                    channel = NotificationChannel(
                        CHANNEL_ID,
                        "Max Care - Nhắc Uống Thuốc",
                        NotificationManager.IMPORTANCE_HIGH
                    )
                    channel.description = "Chuông và thông báo nhắc nhở uống thuốc của chú cún Max"
                    channel.enableLights(true)
                    channel.lightColor = Color.parseColor("#38bdf8")
                    channel.enableVibration(true)
                    channel.vibrationPattern = longArrayOf(0, 500, 250, 500, 250, 500)
                    channel.lockscreenVisibility = NotificationCompat.VISIBILITY_PUBLIC

                    val soundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION)
                    val audioAttributes = AudioAttributes.Builder()
                        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                        .setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE)
                        .build()
                    channel.setSound(soundUri, audioAttributes)

                    nm.createNotificationChannel(channel)
                }
            }
        }
    }
}

