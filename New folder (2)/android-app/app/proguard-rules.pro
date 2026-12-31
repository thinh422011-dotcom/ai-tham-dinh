# Giữ lại JavascriptInterface cầu nối giữa WebView và Android
-keepclassmembers class vn.sonla.wait10.MainActivity$Wait10Bridge {
    @android.webkit.JavascriptInterface <methods>;
}
