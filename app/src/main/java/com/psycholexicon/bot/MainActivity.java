package com.psycholexicon.bot;

import android.annotation.SuppressLint;
import android.app.ActivityManager;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.activity.OnBackPressedCallback;
import androidx.appcompat.app.AppCompatActivity;
import org.json.JSONObject;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

public class MainActivity extends AppCompatActivity {
    private static final String OTA_MANIFEST_URL = "https://raw.githubusercontent.com/Rains746/Psycholexicon-OTA/main/remote_content.json";
    private static final String DEFAULT_OTA_HTML_URL = "https://raw.githubusercontent.com/Rains746/Psycholexicon-OTA/main/index.html";
    private static final String PREFS_NAME = "pl_ota_prefs";
    private static final String KEY_OTA_APP_VER = "ota_app_version";
    private static final String OTA_FILE_NAME = "ota_index.html";

    private WebView webView;
    private volatile boolean sprintLocked = false;
    private long launchTimeMs = 0L;

    public class FocusBridge {
        @JavascriptInterface
        public String getStatusJson() {
            boolean dndOn = false;
            boolean dndPermission = false;
            boolean pinned = false;
            try {
                NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                if (nm != null) {
                    dndPermission = nm.isNotificationPolicyAccessGranted();
                    int filter = nm.getCurrentInterruptionFilter();
                    dndOn = (filter != NotificationManager.INTERRUPTION_FILTER_ALL
                          && filter != NotificationManager.INTERRUPTION_FILTER_UNKNOWN);
                }
            } catch (Exception ignored) {}
            try {
                ActivityManager am = (ActivityManager) getSystemService(Context.ACTIVITY_SERVICE);
                if (am != null) {
                    pinned = am.getLockTaskModeState() != ActivityManager.LOCK_TASK_MODE_NONE;
                }
            } catch (Exception ignored) {}
            return "{\"dndOn\":" + dndOn + ",\"dndPermission\":" + dndPermission + ",\"pinned\":" + pinned + "}";
        }

        @JavascriptInterface
        public String getDeviceId() {
            try {
                String id = Settings.Secure.getString(getContentResolver(), Settings.Secure.ANDROID_ID);
                return id != null ? id : "android-unknown";
            } catch (Exception e) {
                return "android-unknown";
            }
        }

        @JavascriptInterface
        public void enableDnd() {
            runOnUiThread(() -> {
                try {
                    NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                    if (nm == null) return;
                    if (!nm.isNotificationPolicyAccessGranted()) {
                        Intent intent = new Intent(Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS);
                        startActivity(intent);
                    } else {
                        nm.setInterruptionFilter(NotificationManager.INTERRUPTION_FILTER_PRIORITY);
                    }
                } catch (Exception ignored) {}
            });
        }

        @JavascriptInterface
        public void pinApp() {
            runOnUiThread(() -> {
                try {
                    startLockTask();
                } catch (Exception ignored) {}
            });
        }

        @JavascriptInterface
        public void unpinApp() {
            runOnUiThread(() -> {
                try {
                    stopLockTask();
                } catch (Exception ignored) {}
            });
        }

        @JavascriptInterface
        public void setLandscape(boolean landscape) {
            runOnUiThread(() -> {
                try {
                    setRequestedOrientation(landscape
                        ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
                        : ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
                } catch (Exception ignored) {}
            });
        }

        @JavascriptInterface
        public void setSprintLocked(boolean locked) {
            sprintLocked = locked;
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        launchTimeMs = System.currentTimeMillis();

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#F5F3EE"));
        webView.setLayerType(android.view.View.LAYER_TYPE_HARDWARE, null);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowFileAccessFromFileURLs(true);
        settings.setAllowUniversalAccessFromFileURLs(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);

        webView.addJavascriptInterface(new FocusBridge(), "AndroidFocusBridge");
        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());

        setContentView(webView);

        File otaFile = new File(getFilesDir(), OTA_FILE_NAME);
        if (otaFile.exists() && otaFile.length() > 50000) {
            webView.loadUrl("file://" + otaFile.getAbsolutePath());
        } else {
            webView.loadUrl("file:///android_asset/index.html");
        }

        checkForAppOtaUpdate();

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (sprintLocked) {
                    webView.evaluateJavascript("if(window.onNativeBackPressed)window.onNativeBackPressed();", null);
                    return;
                }
                webView.evaluateJavascript(
                    "(function(){ if(window.onNativeBackPressed) return window.onNativeBackPressed(); return 'exit'; })()",
                    value -> {
                        if ("\"handled\"".equals(value)) {
                            return;
                        }
                        if (webView.canGoBack()) {
                            webView.goBack();
                        } else {
                            finish();
                        }
                    }
                );
            }
        });
    }

    private void checkForAppOtaUpdate() {
        new Thread(() -> {
            try {
                String manifestStr = fetchUrlText(OTA_MANIFEST_URL + "?t=" + System.currentTimeMillis());
                if (manifestStr == null || manifestStr.isEmpty()) return;
                JSONObject json = new JSONObject(manifestStr);
                String remoteAppVer = json.optString("appVersion", "").trim();
                if (remoteAppVer.isEmpty()) remoteAppVer = json.optString("version", "").trim();
                if (remoteAppVer.isEmpty()) return;

                SharedPreferences prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
                String currentVer = prefs.getString(KEY_OTA_APP_VER, "");
                File otaFile = new File(getFilesDir(), OTA_FILE_NAME);
                if (remoteAppVer.equals(currentVer) && otaFile.exists() && otaFile.length() > 50000) {
                    return;
                }

                String htmlUrl = json.optString("appHtmlUrl", "").trim();
                if (htmlUrl.isEmpty()) htmlUrl = DEFAULT_OTA_HTML_URL;
                String htmlBody = fetchUrlText(htmlUrl + "?t=" + System.currentTimeMillis());
                if (htmlBody == null || !htmlBody.contains("<!DOCTYPE html>") || !htmlBody.contains("</html>")) {
                    return;
                }

                File tmpFile = new File(getFilesDir(), OTA_FILE_NAME + ".tmp");
                try (FileOutputStream fos = new FileOutputStream(tmpFile)) {
                    fos.write(htmlBody.getBytes(StandardCharsets.UTF_8));
                }
                if (tmpFile.renameTo(otaFile)) {
                    prefs.edit().putString(KEY_OTA_APP_VER, remoteAppVer).apply();
                    if (System.currentTimeMillis() - launchTimeMs < 8000L) {
                        runOnUiThread(() -> {
                            if (webView != null && !isFinishing()) {
                                webView.loadUrl("file://" + otaFile.getAbsolutePath());
                            }
                        });
                    }
                }
            } catch (Exception ignored) {}
        }).start();
    }

    private String fetchUrlText(String urlStr) {
        HttpURLConnection conn = null;
        try {
            URL url = new URL(urlStr);
            conn = (HttpURLConnection) url.openConnection();
            conn.setConnectTimeout(6000);
            conn.setReadTimeout(12000);
            conn.setUseCaches(false);
            if (conn.getResponseCode() != 200) return null;
            try (InputStream is = conn.getInputStream();
                 BufferedReader br = new BufferedReader(new InputStreamReader(is, StandardCharsets.UTF_8))) {
                StringBuilder sb = new StringBuilder();
                String line;
                while ((line = br.readLine()) != null) {
                    sb.append(line).append('\n');
                }
                return sb.toString();
            }
        } catch (Exception e) {
            return null;
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.evaluateJavascript("if(window.refreshNativeFocusStatus)window.refreshNativeFocusStatus();", null);
        }
    }
}
