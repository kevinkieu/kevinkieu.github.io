package com.kevinkieu.jarvisai

import android.Manifest
import android.annotation.SuppressLint
import android.app.Activity
import android.content.ContentResolver
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.content.pm.PackageManager
import android.graphics.Color
import android.media.MediaScannerConnection
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.provider.MediaStore
import android.provider.Settings
import android.util.Base64
import android.util.Log
import android.view.View
import android.view.Window
import android.webkit.CookieManager
import android.webkit.JavascriptInterface
import android.webkit.PermissionRequest
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.io.OutputStream
import java.util.ArrayList
import java.util.Calendar
import java.util.List

class MainActivity : AppCompatActivity() {

    private var webView: WebView? = null
    private var filePathCallback: ValueCallback<Array<Uri>>? = null
    private var lastBackPressTime: Long = 0
    private var assetLoader: WebViewAssetLoader? = null
    private var pendingOpenTab: String? = null
    private var isPageLoaded: Boolean = false
    private val mainHandler = Handler(Looper.getMainLooper())
    private var mainPageLoadAttempts: Int = 0
    private var pendingAutoStartWakeWord: Boolean = false

    private val fileChooserLauncher = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
        val cb = filePathCallback
        if (cb != null) {
            var results: Array<Uri>? = null
            if (result.resultCode == Activity.RESULT_OK && result.data != null) {
                val dataString = result.data!!.dataString
                if (dataString != null) {
                    results = arrayOf(Uri.parse(dataString))
                } else if (result.data!!.clipData != null) {
                    val clipData = result.data!!.clipData!!
                    val uris = ArrayList<Uri>()
                    for (i in 0 until clipData.itemCount) {
                        uris.add(clipData.getItemAt(i).uri)
                    }
                    results = uris.toTypedArray()
                }
            }
            cb.onReceiveValue(results)
            filePathCallback = null
        }
    }

    private val permissionLauncher = registerForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { _ -> }

    // Native WebSocket bridge (Gemini Live) — relay frames to/from JS
    private val nativeWsSockets = java.util.concurrent.ConcurrentHashMap<String, okhttp3.WebSocket>()
    private val nativeWsClosed = java.util.concurrent.ConcurrentHashMap.newKeySet<String>()
    private val nativeWsClient = okhttp3.OkHttpClient()

    private val mainPageLoadTimeout = Runnable { retryMainPageLoad("page load timeout") }
    private val splashHideFailsafe = Runnable { hideSplashNative() }

    private inner class NativeStorageBridge(context: Context) {
        private val prefs: SharedPreferences = context.getSharedPreferences("JarvisPersistentStore", Context.MODE_PRIVATE)
        private val sessionBackupExecutor = java.util.concurrent.Executors.newSingleThreadExecutor()
        @JavascriptInterface
        fun setItem(key: String?, value: String?) {
            if (key == "jarvis_sessions_backup") {
                saveSessionsBackupFile(value)
                try { prefs.edit().remove(key).apply() } catch (_: Exception) {}
                return
            }
            if (key != null && value != null) {
                prefs.edit().putString(key, value).apply()
            }
        }

        @JavascriptInterface
        fun saveSessionsBackupFile(json: String?) {
            if (json == null) return
            sessionBackupExecutor.execute {
                try {
                    val file = File(this@MainActivity.filesDir, "sessions_backup.json")
                    val tmp = File(this@MainActivity.filesDir, "sessions_backup.json.tmp")
                    FileOutputStream(tmp).use { it.write(json.toByteArray(Charsets.UTF_8)) }
                    tmp.renameTo(file)
                } catch (e: Exception) {
                    Log.e(TAG, "saveSessionsBackupFile error: ${e.message}")
                }
            }
        }

        @JavascriptInterface
        fun readSessionsBackupFile(): String? {
            return try {
                val file = File(this@MainActivity.filesDir, "sessions_backup.json")
                if (file.exists()) file.readText(Charsets.UTF_8) else prefs.getString("jarvis_sessions_backup", null)
            } catch (e: Exception) {
                Log.e(TAG, "readSessionsBackupFile error: ${e.message}")
                prefs.getString("jarvis_sessions_backup", null)
            }
        }

        @JavascriptInterface
        fun getItem(key: String?): String? {
            if (key == null) return null
            return prefs.getString(key, null)
        }

        @JavascriptInterface
        fun removeItem(key: String?) {
            if (key != null) {
                prefs.edit().remove(key).apply()
            }
        }

        @JavascriptInterface
        fun getAllDataJson(): String {
            try {
                val obj = JSONObject()
                val keys = prefs.all
                // Exclude multi-MB history/backup payloads from boot sync (read on demand via getItem)
                val excluded = setOf("jarvis_sessions_backup")
                for ((k, v) in keys) {
                    if (k in excluded) continue
                    if (k.endsWith("_sessions_backup")) continue
                    obj.put(k, v)
                }
                return obj.toString()
            } catch (e: Exception) {
                Log.e(TAG, "getAllDataJson error: ${e.message}")
                return "{}"
            }
        }

        @JavascriptInterface
        fun commit() {
            prefs.edit().apply()
        }

        @JavascriptInterface
        fun getPlatformName(): String {
            return "android-webview"
        }

        @JavascriptInterface
        fun isNativeApp(): Boolean {
            return true
        }

        @JavascriptInterface
        fun onAppReady() {
            Log.d(TAG, "onAppReady called")
        }

        @JavascriptInterface
        fun saveBase64File(base64Data: String?, filename: String?, mimeType: String?): Boolean {
            val safeName = safeFileName(filename)
            val safeMime = safeMimeType(mimeType)
            return try {
                val bytes = Base64.decode(base64Data, Base64.DEFAULT)
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    val values = ContentValues()
                    values.put(MediaStore.Downloads.DISPLAY_NAME, safeName)
                    values.put(MediaStore.Downloads.MIME_TYPE, safeMime)
                    values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS)
                    val resolver: ContentResolver = contentResolver
                    val uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                    if (uri != null) {
                        resolver.openOutputStream(uri)?.use { os ->
                            os.write(bytes)
                        }
                        true
                    } else false
                } else {
                    val downloadsDir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS)
                    val file = File(downloadsDir, safeName)
                    FileOutputStream(file).use { fos ->
                        fos.write(bytes)
                    }
                    MediaScannerConnection.scanFile(this@MainActivity, arrayOf(file.absolutePath), arrayOf(safeMime), null)
                    true
                }
            } catch (e: Exception) {
                Log.e(TAG, "saveBase64File error: ${e.message}")
                false
            }
        }

        @JavascriptInterface
        fun saveImageToGallery(base64Data: String?, filename: String?, mimeType: String?): Boolean {
            val safeName = safeFileName(filename ?: "sensenova-${System.currentTimeMillis()}.png")
            val safeMime = safeMimeType(mimeType).let { if (it.startsWith("image/")) it else "image/png" }
            return try {
                if (base64Data.isNullOrBlank()) return false
                val bytes = Base64.decode(base64Data, Base64.DEFAULT)
                if (bytes.isEmpty()) return false
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    // Scoped storage: ghi vào Thư viện ảnh qua MediaStore, không cần quyền rộng.
                    val values = ContentValues()
                    values.put(MediaStore.Images.Media.DISPLAY_NAME, safeName)
                    values.put(MediaStore.Images.Media.MIME_TYPE, safeMime)
                    values.put(
                        MediaStore.Images.Media.RELATIVE_PATH,
                        Environment.DIRECTORY_PICTURES + File.separator + "Jarvis"
                    )
                    values.put(MediaStore.Images.Media.IS_PENDING, 1)
                    val resolver: ContentResolver = contentResolver
                    val uri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values)
                    if (uri == null) return false
                    try {
                        val stream = resolver.openOutputStream(uri)
                        if (stream == null) {
                            resolver.delete(uri, null, null)
                            return false
                        }
                        stream.use { it.write(bytes) }
                        val done = ContentValues()
                        done.put(MediaStore.Images.Media.IS_PENDING, 0)
                        resolver.update(uri, done, null, null)
                        true
                    } catch (e: Exception) {
                        try { resolver.delete(uri, null, null) } catch (_: Exception) {}
                        throw e
                    }
                } else {
                    val picturesDir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES)
                    if (!picturesDir.exists()) picturesDir.mkdirs()
                    val file = File(picturesDir, safeName)
                    FileOutputStream(file).use { it.write(bytes) }
                    MediaScannerConnection.scanFile(this@MainActivity, arrayOf(file.absolutePath), arrayOf(safeMime), null)
                    true
                }
            } catch (e: Exception) {
                Log.e(TAG, "saveImageToGallery error: ${e.message}")
                false
            }
        }

        @JavascriptInterface
        fun scheduleMedicationAlarm(medId: String?, medName: String?, dosage: String?, timeStr: String?, mealNote: String?): Boolean {
            return try {
                if (timeStr == null) return false

                // 1. Đảm bảo quyền exact alarm (Android 12+) — chỉ mở Settings lần đầu
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    val am = getSystemService(Context.ALARM_SERVICE) as? android.app.AlarmManager
                    if (am != null && !am.canScheduleExactAlarms()) {
                        val hasPromptedExactAlarm = batteryExemptionPrefs.getBoolean("has_prompted_exact_alarm", false)
                        if (!hasPromptedExactAlarm) {
                            Log.w(TAG, "scheduleMedicationAlarm: canScheduleExactAlarms=false — mở Alarms & reminders để cấp quyền")
                            batteryExemptionPrefs.edit().putBoolean("has_prompted_exact_alarm", true).apply()
                            val intent = Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM)
                            intent.data = Uri.parse("package:$packageName")
                            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                            startActivity(intent)
                        } else {
                            Log.w(TAG, "scheduleMedicationAlarm: canScheduleExactAlarms=false — đã hỏi rồi, dùng fallback")
                        }
                    }
                }

                // 2. Đảm bảo quyền POST_NOTIFICATIONS (Android 13+) — chỉ request lần đầu
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    if (ContextCompat.checkSelfPermission(
                            this@MainActivity,
                            Manifest.permission.POST_NOTIFICATIONS
                        ) != PackageManager.PERMISSION_GRANTED
                    ) {
                        val hasPromptedNotif = batteryExemptionPrefs.getBoolean("has_prompted_notifications", false)
                        if (!hasPromptedNotif) {
                            Log.w(TAG, "scheduleMedicationAlarm: POST_NOTIFICATIONS chưa được cấp — thử request")
                            batteryExemptionPrefs.edit().putBoolean("has_prompted_notifications", true).apply()
                            val permissions = ArrayList<String>()
                            permissions.add(Manifest.permission.POST_NOTIFICATIONS)
                            permissionLauncher.launch(permissions.toTypedArray())
                        } else {
                            Log.w(TAG, "scheduleMedicationAlarm: POST_NOTIFICATIONS chưa được cấp — đã hỏi rồi")
                        }
                    }
                }

                // 3. Yêu cầu không tối ưu pin (battery optimization) — quan trọng trên OriginOS
                requestBatteryOptimizationExemption()

                val now = System.currentTimeMillis()
                val med = MedicationAlarmReceiver.findMedication(this@MainActivity, medId)
                val triggerAt: Long? = if (med != null) {
                    MedicationAlarmReceiver.calculateNextTriggerMillis(med, timeStr, now)
                } else {
                    val parts = timeStr.split(":")
                    val hour = parts[0].trim().toInt()
                    val minute = parts[1].trim().toInt()
                    val cal = Calendar.getInstance()
                    cal.set(Calendar.HOUR_OF_DAY, hour)
                    cal.set(Calendar.MINUTE, minute)
                    cal.set(Calendar.SECOND, 0)
                    cal.set(Calendar.MILLISECOND, 0)
                    if (cal.timeInMillis <= now) cal.add(Calendar.DAY_OF_YEAR, 1)
                    cal.timeInMillis
                }
                if (triggerAt == null) {
                    Log.d(TAG, "scheduleMedicationAlarm: no next occurrence for medId=$medId time=$timeStr")
                    return false
                }
                MedicationAlarmReceiver.scheduleAlarm(
                    this@MainActivity, medId, medName, dosage, timeStr, mealNote, triggerAt
                )
                true
            } catch (e: Exception) {
                Log.e(TAG, "scheduleMedicationAlarm error: ${e.message}")
                false
            }
        }

        @JavascriptInterface
        fun cancelMedicationAlarm(medId: String?, timeStr: String?): Boolean {
            return try {
                MedicationAlarmReceiver.cancelAlarm(this@MainActivity, medId, timeStr)
                true
            } catch (e: Exception) {
                Log.e(TAG, "cancelMedicationAlarm error: ${e.message}")
                false
            }
        }

        @JavascriptInterface
        fun rescheduleAllMedications() {
            requestBatteryOptimizationExemption()
            MedicationAlarmReceiver.rescheduleAllMedications(this@MainActivity)
        }

        @JavascriptInterface
        fun markMedicationTakenNative(medId: String?, medName: String?, timeStr: String?) {
            MedicationAlarmReceiver.recordMedicationTaken(this@MainActivity, medId, medName, timeStr)
            notifyMedicationStatusChanged(medId, timeStr, "taken")
        }

        @JavascriptInterface
        fun testMedicationReminder(medName: String?, dosage: String?, mealNote: String?) {
            val name = medName ?: "Thuốc thử nghiệm"
            val dose = dosage ?: "1 liều"
            val meal = mealNote ?: "Sau bữa ăn"
            val medId = "test_med_${System.currentTimeMillis()}"
            val timeStr = "00:00"
            MedicationAlarmReceiver.scheduleAlarm(
                this@MainActivity, medId, name, dose, timeStr, meal,
                System.currentTimeMillis() + 3000L
            )
            Toast.makeText(this@MainActivity, "🐶 Max: Sẽ thử chuông sau 3 giây!", Toast.LENGTH_SHORT).show()
        }
    }


    private inner class NativeWsBridge {
        @JavascriptInterface
        fun connect(id: String?, url: String?) {
            if (id == null || url == null) return
            try {
                val request = okhttp3.Request.Builder().url(url).build()
                val listener = object : okhttp3.WebSocketListener() {
                    override fun onOpen(webSocket: okhttp3.WebSocket, response: okhttp3.Response) {
                        mainHandler.post { dispatchNativeWsEvent(id, "open", "null") }
                    }

                    override fun onMessage(webSocket: okhttp3.WebSocket, text: String) {
                        mainHandler.post { dispatchNativeWsMessage(id, text) }
                    }

                    override fun onMessage(webSocket: okhttp3.WebSocket, bytes: okio.ByteString) {
                        mainHandler.post { dispatchNativeWsMessage(id, bytes.utf8()) }
                    }

                    override fun onClosing(webSocket: okhttp3.WebSocket, code: Int, reason: String) {
                        // chờ onClosed
                    }

                    override fun onClosed(webSocket: okhttp3.WebSocket, code: Int, reason: String) {
                        nativeWsSockets.remove(id)
                        if (nativeWsClosed.add(id)) {
                            mainHandler.post { dispatchNativeWsClose(id, code, reason) }
                        }
                    }

                    override fun onFailure(webSocket: okhttp3.WebSocket, t: Throwable, response: okhttp3.Response?) {
                        nativeWsSockets.remove(id)
                        val msg = t.message ?: "WebSocket failure"
                        mainHandler.post { dispatchNativeWsError(id, msg) }
                        if (nativeWsClosed.add(id)) {
                            mainHandler.post { dispatchNativeWsClose(id, 1006, msg) }
                        }
                    }
                }
                val ws = nativeWsClient.newWebSocket(request, listener)
                nativeWsSockets[id] = ws
            } catch (e: Exception) {
                val msg = e.message ?: "connect failed"
                mainHandler.post { dispatchNativeWsError(id, msg) }
                if (nativeWsClosed.add(id)) {
                    mainHandler.post { dispatchNativeWsClose(id, 1006, msg) }
                }
            }
        }

        @JavascriptInterface
        fun send(id: String?, text: String?) {
            if (id == null) return
            val ws = nativeWsSockets[id] ?: return
            try {
                ws.send(text ?: "")
            } catch (e: Exception) {
                val msg = e.message ?: "send failed"
                mainHandler.post { dispatchNativeWsError(id, msg) }
            }
        }

        @JavascriptInterface
        fun close(id: String?, code: Int, reason: String?) {
            if (id == null) return
            val ws = nativeWsSockets[id] ?: return
            try {
                ws.close(if (code == 0) 1000 else code, reason ?: "")
            } catch (_: Exception) { }
        }
    }

    private fun dispatchNativeWsEvent(id: String, type: String, payloadLiteral: String) {
        val wv = webView ?: return
        val js = "if (window.__jarvisNativeWsEvent) window.__jarvisNativeWsEvent(" +
            org.json.JSONObject.quote(id) + ", " +
            org.json.JSONObject.quote(type) + ", " +
            payloadLiteral + ");"
        wv.evaluateJavascript(js, null)
    }

    private fun dispatchNativeWsMessage(id: String, text: String) {
        dispatchNativeWsEvent(id, "message", org.json.JSONObject.quote(text))
    }

    private fun dispatchNativeWsClose(id: String, code: Int, reason: String) {
        val payload = org.json.JSONObject()
        payload.put("code", code)
        payload.put("reason", reason)
        dispatchNativeWsEvent(id, "close", payload.toString())
    }

    private fun dispatchNativeWsError(id: String, message: String) {
        val payload = org.json.JSONObject()
        payload.put("message", message)
        dispatchNativeWsEvent(id, "error", payload.toString())
    }

    companion object {
        private const val TAG = "JarvisAI"
        private const val LOCAL_ORIGIN = "https://appassets.androidplatform.net"
        private const val TARGET_URL = "https://appassets.androidplatform.net/assets/index.html"
        private const val MAX_MAIN_PAGE_LOAD_ATTEMPTS = 3
        private const val MAIN_PAGE_LOAD_TIMEOUT_MS = 45000L

        private var sInstance: MainActivity? = null

        @JvmStatic
        fun notifyMedicationStatusChanged(medId: String?, timeStr: String?, status: String?) {
            val inst = sInstance
            if (inst != null && inst.webView != null) {
                inst.runOnUiThread {
                    val js = "if (window.onMedicationStatusChanged) window.onMedicationStatusChanged('${medId ?: ""}', '${timeStr ?: ""}', '${status ?: ""}');"
                    inst.webView?.evaluateJavascript(js, null)
                }
            }
        }

        private fun safeFileName(filename: String?): String {
            var name = filename ?: ""
            name = name.replace('\\', '/')
            val slash = name.lastIndexOf('/')
            if (slash >= 0) name = name.substring(slash + 1)
            val dot = name.lastIndexOf('.')
            val ext = if (dot > 0) name.substring(dot) else ""
            // Basic sanitization
            name = name.replace(Regex("[^a-zA-Z0-9._-]"), "_")
            return if (name.isBlank()) "download.bin" else name + if (ext.isNotEmpty() && !name.endsWith(ext)) ext else ""
        }

        private fun safeMimeType(mimeType: String?): String {
            val m = (mimeType ?: "").trim().lowercase()
            return if (m.isBlank()) "application/octet-stream" else m
        }

        private fun isLocalUrl(url: String?): Boolean {
            return url != null && url.startsWith(LOCAL_ORIGIN)
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(Color.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.dark(Color.TRANSPARENT)
        )
        sInstance = this
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                handleBackPressed()
            }
        })

        assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        // Không bật Service Worker trong WebView (APK chạy asset cục bộ, không cần SW).
        // Việc tắt này cũng ngăn SW cũ (nếu còn sót từ bản trước) điều khiển trang và
        // tải asset stale → gây màn hình trống khi mở app. Asset vẫn được phục vụ
        // qua WebViewAssetLoader trong WebViewClient.shouldInterceptRequest.
        // (không gọi ServiceWorkerController.getInstance())
        supportRequestWindowFeature(Window.FEATURE_NO_TITLE)

        setContentView(R.layout.activity_main)

        val root = findViewById<View>(R.id.app_root)
        if (root != null) applySystemBarInsets(root)

        webView = findViewById(R.id.webview)
        setupWebView()

        checkAndRequestPermissions()

        if (savedInstanceState == null) {
            loadMainPage()
        } else {
            webView?.restoreState(savedInstanceState)
            scheduleMainPageLoadTimeout()
        }
        scheduleSplashHideFailsafe(3000L)

        handleOpenTabIntent(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleOpenTabIntent(intent)
    }

    /**
     * Edge-to-edge được bật cho mọi phiên bản Android (và Android 15+ bắt buộc với targetSdk 35),
     * nên WebView vẽ tràn dưới status bar/navigation bar. Bù lại bằng padding theo window insets
     * để header của web app nằm dưới status bar, còn nội dung không bị thanh điều hướng che.
     */
    private fun applySystemBarInsets(root: View) {
        WindowInsetsControllerCompat(window, window.decorView).apply {
            isAppearanceLightStatusBars = false
            isAppearanceLightNavigationBars = false
        }

        ViewCompat.setOnApplyWindowInsetsListener(root) { view, insets ->
            val bars = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout()
            )
            if (view.paddingTop != bars.top || view.paddingBottom != bars.bottom ||
                view.paddingLeft != bars.left || view.paddingRight != bars.right
            ) {
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            }
            insets
        }
        ViewCompat.requestApplyInsets(root)
    }

    private fun loadMainPage() {
        val wv = webView ?: return
        if (isFinishing || isDestroyed) return
        mainPageLoadAttempts++
        isPageLoaded = false
        wv.loadUrl(TARGET_URL)
        scheduleMainPageLoadTimeout()
    }

    private fun scheduleMainPageLoadTimeout() {
        mainHandler.removeCallbacks(mainPageLoadTimeout)
        mainHandler.postDelayed(mainPageLoadTimeout, MAIN_PAGE_LOAD_TIMEOUT_MS)
    }

    private fun scheduleSplashHideFailsafe(delayMs: Long = 3000L) {
        mainHandler.removeCallbacks(splashHideFailsafe)
        mainHandler.postDelayed(splashHideFailsafe, delayMs)
    }

    private fun hideSplashNative() {
        val wv = webView ?: return
        try {
            wv.post {
                try {
                    wv.evaluateJavascript(
                        "(function(){try{var s=document.getElementById('jarvis-splash');if(s)s.style.display='none';if(window.__jarvisHideSplash)window.__jarvisHideSplash();}catch(e){}})();",
                        null
                    )
                } catch (_: Exception) { }
            }
        } catch (_: Exception) { }
    }

    private fun retryMainPageLoad(reason: String) {
        val wv = webView ?: return
        if (isFinishing || isDestroyed || isPageLoaded) return
        if (mainPageLoadAttempts >= MAX_MAIN_PAGE_LOAD_ATTEMPTS) {
            Log.e(TAG, "Main page failed after $mainPageLoadAttempts attempts ($reason)")
            return
        }
        Log.w(TAG, "Retrying main page load after $reason (attempt ${mainPageLoadAttempts + 1}/$MAX_MAIN_PAGE_LOAD_ATTEMPTS)")
        mainHandler.postDelayed({ loadMainPage() }, 500L)
    }

    private fun handleOpenTabIntent(intent: Intent?) {
        if (intent == null) return

        if ("com.kevinkieu.jarvisai.ACTION_AUTO_START_WAKEWORD" == intent.action) {
            val startListening = intent.getBooleanExtra("start_listening", true)
            pendingAutoStartWakeWord = startListening
            if (webView != null && isPageLoaded) {
                triggerAutoStartWakeWord(startListening)
            }
            return
        }

        val openTab = intent.getStringExtra("OPEN_TAB")
        if ("medication" == openTab) {
            pendingOpenTab = "medication"
            if (webView != null && isPageLoaded) {
                pendingOpenTab = null
                webView?.post {
                    webView?.evaluateJavascript("if (window.openMedicationTab) window.openMedicationTab();", null)
                }
            }
        }
    }

    private fun triggerAutoStartWakeWord(startListening: Boolean) {
        val wv = webView ?: return
        val js = if (startListening)
            "if (window.startLiveVoiceCall) { try { window.startLiveVoiceCall(); } catch (e) { console.warn('Live call error', e); } }"
        else ""
        if (js.isNotEmpty()) wv.evaluateJavascript(js, null)
        pendingAutoStartWakeWord = false
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun setupWebView() {
        val wv = webView ?: return
        val settings = wv.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.allowFileAccess = false
        settings.allowContentAccess = true
        settings.allowFileAccessFromFileURLs = false
        settings.allowUniversalAccessFromFileURLs = false
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
        }
        settings.mediaPlaybackRequiresUserGesture = false
        settings.useWideViewPort = true
        settings.loadWithOverviewMode = true
        settings.setSupportZoom(true)
        settings.builtInZoomControls = false
        settings.displayZoomControls = false
        settings.cacheMode = WebSettings.LOAD_DEFAULT
        // Phase B: render perf
        settings.setRenderPriority(WebSettings.RenderPriority.HIGH)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            settings.offscreenPreRaster = true
        }

        val cookieManager = CookieManager.getInstance()
        cookieManager.setAcceptCookie(true)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            cookieManager.setAcceptThirdPartyCookies(wv, false)
        }

        wv.setBackgroundColor(0xFF0F172A.toInt())

        wv.addJavascriptInterface(NativeStorageBridge(this), "JarvisNativeBridge")
        wv.addJavascriptInterface(NativeWsBridge(), "JarvisNativeWs")

        wv.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView?, request: WebResourceRequest?): WebResourceResponse? {
                val uri = request?.url
                if (assetLoader != null && uri != null && uri.toString().startsWith(LOCAL_ORIGIN)) {
                    val resp = assetLoader!!.shouldInterceptRequest(uri)
                    if (resp != null) {
                        val path = (uri.path ?: "").lowercase()
                        val headers = (resp.responseHeaders ?: emptyMap()).toMutableMap()
                        if (path.endsWith(".js") || path.endsWith(".mjs") || path.endsWith(".css") || path.endsWith(".woff2")) {
                            headers["Cache-Control"] = "public, max-age=0, must-revalidate"
                        } else if (path.endsWith(".html") || path.endsWith("/")) {
                            headers["Cache-Control"] = "no-store, no-cache, must-revalidate"
                        }
                        resp.responseHeaders = headers
                        return resp
                    }
                }
                return super.shouldInterceptRequest(view, request)
            }

            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                if (request != null && request.url != null) {
                    return handleExternalUrl(request.url.toString())
                }
                return false
            }

            override fun shouldOverrideUrlLoading(view: WebView?, url: String?): Boolean {
                return handleExternalUrl(url)
            }

            private fun handleExternalUrl(url: String?): Boolean {
                if (url == null) return false
                if (isLocalUrl(url)) return false
                if (!(url.startsWith("http://") || url.startsWith("https://") || url.startsWith("mailto:") || url.startsWith("tel:"))) {
                    return true
                }
                return try {
                    val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url))
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    startActivity(intent)
                    true
                } catch (e: Exception) {
                    true
                }
            }

            override fun onPageStarted(view: WebView?, url: String?, favicon: android.graphics.Bitmap?) {
                super.onPageStarted(view, url, favicon)
                if (isLocalUrl(url)) {
                    isPageLoaded = false
                } else if (url != null) {
                    view?.stopLoading()
                    handleExternalUrl(url)
                }
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                if (url == null || !url.startsWith(LOCAL_ORIGIN)) return
                isPageLoaded = true
                mainHandler.removeCallbacks(mainPageLoadTimeout)
                mainHandler.removeCallbacks(splashHideFailsafe)
                hideSplashNative()
                if ("medication" == pendingOpenTab) {
                    pendingOpenTab = null
                    view?.postDelayed({
                        view.evaluateJavascript("if (window.openMedicationTab) window.openMedicationTab();", null)
                    }, 250)
                }
            }

            override fun onReceivedError(view: WebView?, request: WebResourceRequest?, error: android.webkit.WebResourceError?) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && request != null && request.isForMainFrame) {
                    Log.e(TAG, "MainFrame WebResourceError: ${error?.errorCode} - ${error?.description}")
                    isPageLoaded = false
                    mainHandler.removeCallbacks(mainPageLoadTimeout)
                    mainHandler.postDelayed({ retryMainPageLoad("main frame load error") }, 500L)
                }
            }

            override fun onRenderProcessGone(view: WebView?, detail: android.webkit.RenderProcessGoneDetail?): Boolean {
                Log.e(TAG, "WebView render process gone; crashed=${detail?.didCrash()}")
                isPageLoaded = false
                // Khôi phục bằng cách tải lại trang (và WebView sẽ được tái tạo nếu cần).
                mainHandler.postDelayed({ loadMainPage() }, 500L)
                return true
            }
        }

        wv.webChromeClient = object : WebChromeClient() {
            override fun onConsoleMessage(consoleMessage: android.webkit.ConsoleMessage?): Boolean {
                Log.d("JarvisWeb", "${consoleMessage?.message()} -- Line ${consoleMessage?.lineNumber()} of ${consoleMessage?.sourceId()}")
                return true
            }

            override fun onPermissionRequest(request: PermissionRequest?) {
                runOnUiThread {
                    val origin = request?.origin
                    val originStr = origin?.toString() ?: ""
                    Log.d(TAG, "onPermissionRequest: origin=$originStr, resources=${request?.resources?.joinToString()}")
                    // So khớp origin theo prefix (WebView có thể trả về có hoặc không có dấu / ở cuối)
                    val isLocal = originStr.startsWith(LOCAL_ORIGIN, ignoreCase = true)
                    if (!isLocal) {
                        Log.w(TAG, "onPermissionRequest: origin không hợp lệ, deny: $originStr")
                        request?.deny()
                        return@runOnUiThread
                    }
                    val granted = ArrayList<String>()
                    request?.resources?.forEach { res ->
                        if (PermissionRequest.RESOURCE_AUDIO_CAPTURE == res || PermissionRequest.RESOURCE_VIDEO_CAPTURE == res) {
                            granted.add(res)
                        }
                    }
                    if (granted.isEmpty()) {
                        Log.w(TAG, "onPermissionRequest: không có resource nào được hỗ trợ, deny")
                        request?.deny()
                    } else {
                        Log.d(TAG, "onPermissionRequest: grant ${granted.joinToString()}")
                        request?.grant(granted.toTypedArray())
                    }
                }
            }

            override fun onShowFileChooser(webView: WebView?, filePathCallback: ValueCallback<Array<Uri>>?, fileChooserParams: FileChooserParams?): Boolean {
                if (this@MainActivity.filePathCallback != null) {
                    this@MainActivity.filePathCallback?.onReceiveValue(null)
                }
                this@MainActivity.filePathCallback = filePathCallback

                val intent = fileChooserParams?.createIntent() ?: return false
                return try {
                    fileChooserLauncher.launch(intent)
                    true
                } catch (e: Exception) {
                    this@MainActivity.filePathCallback = null
                    Toast.makeText(this@MainActivity, "Không thể mở trình chọn tệp: ${e.message}", Toast.LENGTH_SHORT).show()
                    false
                }
            }
        }
    }

    private fun checkAndRequestPermissions() {
        val permissions = ArrayList<String>()
        permissions.add(Manifest.permission.RECORD_AUDIO)
        permissions.add(Manifest.permission.CAMERA)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            permissions.add(Manifest.permission.POST_NOTIFICATIONS)
        }
        val needRequest = ArrayList<String>()
        for (perm in permissions) {
            if (ContextCompat.checkSelfPermission(this, perm) != PackageManager.PERMISSION_GRANTED) {
                needRequest.add(perm)
            }
        }
        if (needRequest.isNotEmpty()) {
            permissionLauncher.launch(needRequest.toTypedArray())
        }
    }

    private fun handleBackPressed() {
        val wv = webView
        if (wv != null) {
            val checkModalJs = "(function() { " +
                    "  if (window.closeActiveModal && window.closeActiveModal()) return 'CLOSED_MODAL'; " +
                    "  const overlays = ['max-form-modal', 'max-medication-modal', 'tts-studio-modal', 'knowledge-modal', 'settings-modal', 'live-call-modal', 'live-translate-modal', 'search-modal', 'daily-briefing-modal', 'share-target-modal']; " +
                    "  for (const id of overlays) { " +
                    "    const el = document.getElementById(id); " +
                    "    if (el && (el.style.display === 'flex' || el.style.display === 'block')) { " +
                    "      el.style.display = 'none'; " +
                    "      const ov = document.getElementById('modal-overlay'); if (ov) ov.style.display = 'none'; " +
                    "      return 'CLOSED_MODAL'; " +
                    "    } " +
                    "  } " +
                    "  return 'NONE'; " +
                    "})();"

            wv.evaluateJavascript(checkModalJs) { result ->
                if (result != null && result.contains("CLOSED_MODAL")) {
                    return@evaluateJavascript
                }
                if (wv.canGoBack()) {
                    wv.goBack()
                    return@evaluateJavascript
                }
                handleExitApp()
            }
            return
        }
        handleExitApp()
    }

    private fun handleExitApp() {
        if (System.currentTimeMillis() - lastBackPressTime < 2000) {
            finish()
        } else {
            lastBackPressTime = System.currentTimeMillis()
            Toast.makeText(this, "Nhấn lần nữa để thoát Jarvis AI", Toast.LENGTH_SHORT).show()
        }
    }

    private val batteryExemptionPrefs: SharedPreferences by lazy {
        getSharedPreferences("jarvis_battery_exemption", Context.MODE_PRIVATE)
    }

    /**
     * Kiểm tra quyền không tối ưu pin (REQUEST_IGNORE_BATTERY_OPTIMIZATIONS).
     * Trên OriginOS/OEM, app bị kill khi xuống nền → AlarmManager exact alarm bị chặn.
     * MỞ Settings LẦN ĐẦU để user cấp quyền — không làm gián đoạn các lần schedule sau.
     * User có thể chủ động mở Settings → Apps → Jarvis AI → Battery → Unrestricted.
     */
    private fun requestBatteryOptimizationExemption() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return
        try {
            val pm = getSystemService(Context.POWER_SERVICE) as? PowerManager ?: return
            if (pm.isIgnoringBatteryOptimizations(packageName)) {
                // Đã được cấp quyền — lưu flag để không hỏi lại
                batteryExemptionPrefs.edit().putBoolean("exemption_granted", true).apply()
                return
            }
            // Chưa được cấp quyền — kiểm tra đã hỏi chưa
            val hasPrompted = batteryExemptionPrefs.getBoolean("has_prompted", false)
            if (hasPrompted) return // Đã hỏi rồi — không mở Settings lại

            // Lần đầu tiên chưa được cấp quyền — mở Settings để user cấp quyền
            batteryExemptionPrefs.edit().putBoolean("has_prompted", true).apply()
            val intent = Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS)
            intent.data = Uri.parse("package:$packageName")
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            startActivity(intent)
            Toast.makeText(this, "⚠️ Pin: Jarvis cần chạy nền để nhắc thuốc đúng giờ", Toast.LENGTH_LONG).show()
        } catch (e: Exception) {
            Log.w(TAG, "requestBatteryOptimizationExemption error: ${e.message}")
        }
    }

    override fun onPause() {
        super.onPause()
        // WebView phải được tạm dừng theo lifecycle Activity để giải phóng CPU/GPU
        // và để JS timers bị pause đúng cách khi app xuống nền. Nếu không gọi,
        // WebView có thể giữ trạng thái "paused" sau khi quay lại → splash treo.
        try { webView?.onPause() } catch (_: Exception) { }
        try { webView?.pauseTimers() } catch (_: Exception) { }
    }

    override fun onResume() {
        super.onResume()
        // Khôi phục WebView sau khi quay lại từ nền/recents. Bắt buộc gọi resumeTimers/
        // onResume để rAF/setTimeout và render hoạt động lại, nếu không splash có thể treo.
        try { webView?.onResume() } catch (_: Exception) { }
        try { webView?.resumeTimers() } catch (_: Exception) { }
        try {
            val root = findViewById<View>(R.id.app_root)
            if (root != null) ViewCompat.requestApplyInsets(root)
        } catch (_: Exception) { }
        // Ẩn splash phòng trường hợp web layer còn treo sau resume.
        try {
            webView?.post {
                webView?.evaluateJavascript(
                    "(function(){try{var s=document.getElementById('jarvis-splash');if(s)s.style.display='none';if(window.__jarvisHideSplash)window.__jarvisHideSplash();}catch(e){}})();",
                    null
                )
            }
        } catch (_: Exception) { }
        scheduleSplashHideFailsafe(3000L)
    }

    override fun onRestart() {
        super.onRestart()
        try { webView?.onResume() } catch (_: Exception) { }
        try { webView?.resumeTimers() } catch (_: Exception) { }
    }

    override fun onDestroy() {
        // Đóng mọi native WebSocket đang mở (Gemini Live bridge)
        for (ws in nativeWsSockets.values) {
            try { ws.close(1000, "") } catch (_: Exception) { }
        }
        nativeWsSockets.clear()
        nativeWsClosed.clear()
        try { nativeWsClient.dispatcher.executorService.shutdown() } catch (_: Exception) { }
        mainHandler.removeCallbacksAndMessages(null)
        sInstance = null
        webView?.destroy()
        super.onDestroy()
    }
}
