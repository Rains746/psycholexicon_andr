package com.psycholexicon.bot;

import android.annotation.SuppressLint;
import android.app.ActivityManager;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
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
        public void setSprintLocked(boolean locked) {
            sprintLocked = locked;
        }

        @SuppressLint("HardwareIds")
        @JavascriptInterface
        public String getDeviceId() {
            try {
                String id = Settings.Secure.getString(getContentResolver(), Settings.Secure.ANDROID_ID);
                return id != null ? id : "";
            } catch (Exception ignored) {
                return "";
            }
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().getDecorView().setBackgroundColor(Color.parseColor("#070807"));
        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#070807"));

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);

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
                if (webView.canGoBack()) {
                    webView.goBack();
                } else {
                    finish();
                }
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
