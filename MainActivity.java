package com.psycholexicon.bot;

import android.annotation.SuppressLint;
import android.app.ActivityManager;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.activity.OnBackPressedCallback;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {
    private WebView webView;
    private volatile boolean sprintLocked = false;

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

        @JavascriptInterface
        public void vibrate(long ms) {
            try {
                long duration = Math.max(5L, Math.min(ms, 1000L));
                Vibrator vibrator = null;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    VibratorManager vm = (VibratorManager) getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
                    if (vm != null) vibrator = vm.getDefaultVibrator();
                } else {
                    vibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                }
                if (vibrator != null && vibrator.hasVibrator()) {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        vibrator.vibrate(VibrationEffect.createOneShot(duration, VibrationEffect.DEFAULT_AMPLITUDE));
                    } else {
                        vibrator.vibrate(duration);
                    }
                }
            } catch (Exception ignored) {}
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#F5F3EE"));
        webView.setLayerType(android.view.View.LAYER_TYPE_HARDWARE, null);
        webView.setFitsSystemWindows(true);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT_WATCH) {
            webView.setOnApplyWindowInsetsListener((v, insets) -> {
                int top = insets.getSystemWindowInsetTop();
                int bottom = insets.getSystemWindowInsetBottom();
                int left = insets.getSystemWindowInsetLeft();
                int right = insets.getSystemWindowInsetRight();
                v.setPadding(left, top, right, bottom);
                return insets.consumeSystemWindowInsets();
            });
        }

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);

        webView.addJavascriptInterface(new FocusBridge(), "AndroidFocusBridge");
        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());

        setContentView(webView);
        webView.loadUrl("file:///android_asset/index.html");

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

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.evaluateJavascript("if(window.refreshNativeFocusStatus)window.refreshNativeFocusStatus();", null);
        }
    }
}
