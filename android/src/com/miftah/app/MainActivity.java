package com.miftah.app;

import android.Manifest;
import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.ActivityNotFoundException;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.AssetFileDescriptor;
import android.content.res.Configuration;
import android.graphics.Color;
import android.media.MediaRecorder;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Miftāḥ native shell.
 *  - The bundled app, its recitations and any parent recordings are served from the reserved origin
 *    https://appassets.androidplatform.net/ by request interception.
 *  - Network access is used only for parent-added videos/simulations, optional on-demand Qur'an audio caching,
 *    and parent-initiated update checks; all other WebView requests are blocked.
 *  - File and content access are off; external links go to the system browser.
 *  - The bridge adds what a page cannot: the device voice, the microphone, haptics, backup, the widget and the reminder.
 */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String URL = "https://" + HOST + "/index.html";
    private static final int REQ_MIC = 13, REQ_NOTIF = 12, REQ_EXPORT = 21, REQ_IMPORT = 22, REQ_FAMILY = 23, REQ_RESTORE = 24;
    private static final int REQ_MEDIA = 77, REQ_FILE = 78;

    private WebView web;
    private FrameLayout root;
    private boolean loaded;
    private volatile boolean ready;
    private String pendingRoute, pendingExport;
    private Uri pendingImport;
    private android.webkit.ValueCallback<Uri[]> pendingFileCb;
    private final java.util.concurrent.atomic.AtomicLong audioGen = new java.util.concurrent.atomic.AtomicLong(0);
    private final Handler ui = new Handler(Looper.getMainLooper());
    private TextToSpeech tts;
    private volatile boolean ttsReady;
    private String ttsLang = "";
    private volatile String ttsLangs = "";
    private final Object recLock = new Object();
    private MediaRecorder rec;
    private File recTmp, recDst;
    private static final Map<String, String> MIME = new HashMap<>();
    static {
        MIME.put("html", "text/html"); MIME.put("css", "text/css"); MIME.put("js", "application/javascript");
        MIME.put("json", "application/json"); MIME.put("woff2", "font/woff2"); MIME.put("svg", "image/svg+xml"); MIME.put("png", "image/png"); MIME.put("webp", "image/webp");
        MIME.put("mp3", "audio/mpeg"); MIME.put("m4a", "audio/mp4"); MIME.put("ogg", "audio/ogg");
    }

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        takeFamilyFile(getIntent());
        getWindow().setStatusBarColor(Color.TRANSPARENT);
        getWindow().setNavigationBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 29) { getWindow().setNavigationBarContrastEnforced(false); getWindow().setStatusBarContrastEnforced(false); }
        if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
        else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        if (Build.VERSION.SDK_INT >= 28) getWindow().getAttributes().layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;

        root = new FrameLayout(this);
        web = new WebView(this);
        /* the theme the page last chose, so the first frame matches it; the system's night setting only on the very first launch */
        String last = getSharedPreferences("m", MODE_PRIVATE).getString("theme", isNight() ? "dark" : "light");
        int bg = "dark".equals(last) ? 0xFF07080D : 0xFFF6EFE0;
        root.setBackgroundColor(bg); web.setBackgroundColor(bg);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);
        final long t0 = android.os.SystemClock.uptimeMillis();
        root.getViewTreeObserver().addOnPreDrawListener(new android.view.ViewTreeObserver.OnPreDrawListener() {
            @Override public boolean onPreDraw() {
                if (!ready && android.os.SystemClock.uptimeMillis() - t0 < 1500) return false;
                root.getViewTreeObserver().removeOnPreDrawListener(this);
                return true;
            }
        });
        web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, true);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setMediaPlaybackRequiresUserGesture(false);   /* a recitation must be able to begin as a lesson step opens */
        s.setSupportMultipleWindows(false);
        s.setJavaScriptCanOpenWindowsAutomatically(false);
        s.setTextZoom(100);   /* the page enlarges its own text (js/core/form.js), so that diagrams and printed pages keep their size */
        s.setUseWideViewPort(true);    /* the page's viewport is honoured: on a tablet it lays out a little smaller and is shown larger (js/core/form.js) */
        s.setLoadWithOverviewMode(false);
        s.setSupportZoom(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setGeolocationEnabled(false);
        if (Build.VERSION.SDK_INT >= 29) s.setForceDark(WebSettings.FORCE_DARK_OFF);
        if (Build.VERSION.SDK_INT >= 33) s.setAlgorithmicDarkeningAllowed(false);
        WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.addJavascriptInterface(new BridgeGate(), "__miftahGate");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return asset(u);
                if (videoHost(u.getHost()) || simHost(u.getHost())) return null;   /* only a video or simulation a grown-up added ever reaches the network */
                return blocked();
            }
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return false;
                if (!r.isForMainFrame() && videoHost(u.getHost())) return false;
                if (videoHost(u.getHost()) || "youtube.com".equals(u.getHost())) return true;   /* no way out of the player to the site */
                external(u);
                return true;
            }
            @Override
            public void onPageFinished(WebView v, String url) {
                loaded = true;
                pushInsets(); pushScreen();
                if (pendingRoute != null) { js("__native.onRoute(" + JSONObject.quote(pendingRoute) + ")"); pendingRoute = null; }
                if (pendingImport != null) { final Uri pi = pendingImport; pendingImport = null; new Thread(() -> readImport(pi, true, false)).start(); }
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest r) { r.deny(); }
            @Override public boolean onShowFileChooser(WebView v, android.webkit.ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (pendingFileCb != null) { pendingFileCb.onReceiveValue(null); pendingFileCb = null; }
                pendingFileCb = cb;
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*")
                    .putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"text/plain", "text/csv", "text/comma-separated-values", "application/csv", "text/tab-separated-values", "text/markdown", "application/json", "application/octet-stream"});
                try {
                    startActivityForResult(i, REQ_FILE);
                    return true;
                } catch (Exception e) {
                    pendingFileCb = null;
                    return false;
                }
            }
        });
        root.setOnApplyWindowInsetsListener((v, ins) -> { lastInsets = ins; pushInsets(); return ins; });
        root.addOnLayoutChangeListener((v, l, t, r, b, ol, ot, or, ob) -> { if (r - l != or - ol || b - t != ob - ot) pushScreen(); });
        watchFold();

        String route = routeOf(getIntent());
        if (saved == null) web.loadUrl(URL + (route != null ? route : ""));
        else web.restoreState(saved);
        Reminder.schedule(this);
        new Thread(() -> FamilyFiles.tidy(getFilesDir(), getCacheDir(), System.currentTimeMillis())).start();
    }

    private static boolean simHost(String h) {
        return "cdn.tailwindcss.com".equals(h) || "cdnjs.cloudflare.com".equals(h) || "cdn.jsdelivr.net".equals(h) || "unpkg.com".equals(h) || "fonts.googleapis.com".equals(h) || "fonts.gstatic.com".equals(h);
    }
    private static boolean videoHost(String h) {
        if (h == null) return false;
        return h.equals("www.youtube-nocookie.com") || h.equals("youtube-nocookie.com") || h.endsWith(".youtube.com") || h.endsWith(".ytimg.com") || h.endsWith(".googlevideo.com") || h.endsWith(".ggpht.com") || h.equals("www.gstatic.com") || h.equals("jnn-pa.googleapis.com");
    }

    /* ---------- printing: the phone's own print service, which can also save a PDF ---------- */
    private void printNow(String name) {
        android.print.PrintManager pm = (android.print.PrintManager) getSystemService(PRINT_SERVICE);
        if (pm == null) { toast("Printing is not available"); return; }
        android.print.PrintAttributes a = new android.print.PrintAttributes.Builder().setMediaSize(android.print.PrintAttributes.MediaSize.ISO_A4).build();
        pm.print(name, web.createPrintDocumentAdapter(name), a);
    }

    /* ---------- the family's own files, kept inside the app ---------- */
    private File mediaDir() { File d = new File(getFilesDir(), "media"); if (!d.exists()) d.mkdirs(); return d; }
    private void mediaImport(Uri uri) {
        new Thread(() -> {
            try {
                String type = getContentResolver().getType(uri); if (type == null) type = "";
                String kind = type.startsWith("video/") ? "video" : type.startsWith("audio/") ? "audio" : type.startsWith("image/") ? "image" : type.contains("html") ? "html" : null;
                if (kind == null) { notRead("kind"); return; }
                String name = "file";
                try (android.database.Cursor c = getContentResolver().query(uri, null, null, null, null)) {
                    if (c != null && c.moveToFirst()) { int ix = c.getColumnIndex(android.provider.OpenableColumns.DISPLAY_NAME); if (ix >= 0) name = c.getString(ix); }
                }
                String ext = android.webkit.MimeTypeMap.getSingleton().getExtensionFromMimeType(type);
                if (ext == null || !FamilyFiles.mediaName("m." + ext)) ext = FamilyFiles.ext(name);
                if (!FamilyFiles.mediaName("m." + ext)) { notRead("kind"); return; }   /* one no other device of the family could open either */
                String ref = "m" + Long.toString(System.currentTimeMillis(), 36) + "." + ext;
                File tmp = new File(mediaDir(), ref + ".tmp");
                try (java.io.InputStream in = getContentResolver().openInputStream(uri); FileOutputStream out = new FileOutputStream(tmp)) {
                    byte[] b = new byte[65536]; int n; long total = 0;
                    while ((n = in.read(b)) > 0) { total += n; if (total > FamilyFiles.MAX_FILE) { tmp.delete(); notRead("big"); return; } out.write(b, 0, n); }
                    out.getFD().sync();
                } catch (Exception e) { boolean full = mediaDir().getUsableSpace() < 1024 * 1024; tmp.delete(); notRead(full ? "space" : "copy"); return; }
                if (!tmp.renameTo(new File(mediaDir(), ref))) { tmp.delete(); notRead("copy"); return; }
                final String fk = kind, fn = name;
                ui.post(() -> js("__native.onMediaPicked(" + JSONObject.quote(ref) + "," + JSONObject.quote(fk) + "," + JSONObject.quote(fn) + ")"));
            } catch (Exception e) { notRead("copy"); }
        }).start();
    }
    private FamilyFiles files() { return new FamilyFiles(getFilesDir()); }
    /* the page says it, in the family's language */
    private void notRead(String why) { ui.post(() -> js("window.__native.onImportFailed&&__native.onImportFailed(" + JSONObject.quote(why) + ")")); }
    private void exported(boolean ok, String name, FamilyFiles.Packed p, String why, boolean shared) {
        try {
            JSONObject o = new JSONObject().put("family", 1).put("name", name);
            if (p != null) o.put("files", p.files).put("bytes", p.bytes); if (why != null) o.put("why", why); if (shared) o.put("shared", 1);
            ui.post(() -> js("__native.onExported&&__native.onExported(" + ok + "," + o + ")"));
        } catch (org.json.JSONException ignored) { }
    }
    private WebResourceResponse mediaFile(String path) {
        try {
            String raw = path.substring("/media/".length());
            String n = java.net.URLDecoder.decode(raw, "UTF-8");
            if (n.isEmpty() || n.contains("/") || n.contains("\\") || n.contains("..") || n.indexOf('\0') >= 0) return blocked();
            File dir = mediaDir();
            File f = new File(dir, n);
            if (!f.isFile() || !f.getCanonicalPath().startsWith(dir.getCanonicalPath() + File.separator)) return blocked();
            int dot = n.lastIndexOf('.');
            String ext = dot >= 0 ? n.substring(dot + 1).toLowerCase(Locale.US) : "";
            boolean isHtml = ext.equals("html") || ext.equals("htm");
            String mime = isHtml ? "text/html" : android.webkit.MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
            if (mime == null) mime = "application/octet-stream";
            Map<String, String> h = new HashMap<>();
            h.put("X-Content-Type-Options", "nosniff");
            h.put("Content-Security-Policy", isHtml ? "sandbox allow-scripts" : "default-src 'none'; sandbox");
            h.put("Content-Length", String.valueOf(f.length()));
            return new WebResourceResponse(mime, isHtml ? "utf-8" : null, 200, "OK", h, new java.io.FileInputStream(f));
        } catch (Exception e) { return blocked(); }
    }

    private WindowInsets lastInsets;
    private void pushInsets() {
        if (lastInsets == null || web == null) return;
        float dp = getResources().getDisplayMetrics().density;
        int top, bottom, left, right, ime = 0;
        if (Build.VERSION.SDK_INT >= 30) {
            android.graphics.Insets sb = lastInsets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
            android.graphics.Insets im = lastInsets.getInsets(WindowInsets.Type.ime());
            top = sb.top; bottom = sb.bottom; left = sb.left; right = sb.right; ime = im.bottom;
        } else {
            top = lastInsets.getSystemWindowInsetTop(); bottom = lastInsets.getStableInsetBottom();
            left = lastInsets.getSystemWindowInsetLeft(); right = lastInsets.getSystemWindowInsetRight();
            int sys = lastInsets.getSystemWindowInsetBottom(); if (sys > bottom + 100) ime = sys;
        }
        root.setPadding(0, 0, 0, ime > 0 ? ime : 0);
        if (loaded) js("__native.onInsets(" + Math.round(top / dp) + "," + (ime > 0 ? 0 : Math.round(bottom / dp)) + "," + Math.round(left / dp) + "," + Math.round(right / dp) + ")");
    }
    /* ---------- the screen's shape: its size in dp, and on a foldable where the hinge is and how far it is open ----------
       The hinge comes from the device's own window extensions (androidx.window.extensions, a shared library on foldables,
       declared optional in the manifest), read by reflection so the app needs no extra library and runs the same elsewhere. */
    private String foldJson = "null";
    private Object foldComponent, foldListener;
    private void pushScreen() {
        if (web == null || !loaded) return;
        float dp = getResources().getDisplayMetrics().density;
        int w = Math.round(web.getWidth() / dp), h = Math.round(web.getHeight() / dp);
        if (w <= 0 || h <= 0) return;
        js("window.__native.onScreen&&__native.onScreen(" + w + "," + h + "," + JSONObject.quote(foldJson) + ")");
    }
    private void watchFold() {
        try {
            Object ext = Class.forName("androidx.window.extensions.WindowExtensionsProvider").getMethod("getWindowExtensions").invoke(null);
            Object comp = ext.getClass().getMethod("getWindowLayoutComponent").invoke(ext);
            for (java.lang.reflect.Method m : comp.getClass().getMethods()) {
                if (!m.getName().equals("addWindowLayoutInfoListener") || m.getParameterTypes().length != 2) continue;
                Class<?> first = m.getParameterTypes()[0], cb = m.getParameterTypes()[1];
                if (!first.isAssignableFrom(Activity.class) || !cb.isInterface()) continue;
                Object listener = java.lang.reflect.Proxy.newProxyInstance(cb.getClassLoader(), new Class<?>[]{cb}, (proxy, method, args) -> {
                    if ("accept".equals(method.getName()) && args != null && args.length == 1) { onFold(args[0]); return null; }
                    if ("hashCode".equals(method.getName())) return System.identityHashCode(proxy);
                    if ("equals".equals(method.getName())) return proxy == args[0];
                    if ("toString".equals(method.getName())) return "MiftahFold";
                    return null;
                });
                m.invoke(comp, this, listener);
                foldComponent = comp; foldListener = listener;
                return;
            }
        } catch (Throwable e) { /* not a foldable, or extensions not offered: the page works from its size alone */ }
    }
    private void onFold(Object info) {
        String out = "null";
        try {
            java.util.List<?> feats = (java.util.List<?>) info.getClass().getMethod("getDisplayFeatures").invoke(info);
            float dp = getResources().getDisplayMetrics().density;
            int[] at = new int[2]; if (web != null) web.getLocationInWindow(at);
            for (Object f : feats) {
                if (!f.getClass().getName().endsWith("FoldingFeature")) continue;
                android.graphics.Rect b = (android.graphics.Rect) f.getClass().getMethod("getBounds").invoke(f);
                int state = (Integer) f.getClass().getMethod("getState").invoke(f);
                boolean vertical = b.height() > b.width();
                JSONObject o = new JSONObject();
                o.put("state", state); o.put("vertical", vertical);
                o.put("l", Math.round((b.left - at[0]) / dp)); o.put("r", Math.round((b.right - at[0]) / dp));
                o.put("t", Math.round((b.top - at[1]) / dp)); o.put("b", Math.round((b.bottom - at[1]) / dp));
                out = o.toString(); break;
            }
        } catch (Throwable e) { out = "null"; }
        final String j = out;
        ui.post(() -> { foldJson = j; pushScreen(); });
    }
    private void unwatchFold() {
        if (foldComponent == null) return;
        try {
            for (java.lang.reflect.Method m : foldComponent.getClass().getMethods())
                if (m.getName().equals("removeWindowLayoutInfoListener") && m.getParameterTypes().length == 1 && m.getParameterTypes()[0].isInstance(foldListener)) { m.invoke(foldComponent, foldListener); break; }
        } catch (Throwable e) { }
        foldComponent = null; foldListener = null;
    }
    private boolean isNight() { return (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES; }

    private String routeOf(Intent i) {
        if (i == null) return null;
        Uri d = i.getData();
        if (d != null && "miftah".equals(d.getScheme()) && "route".equals(d.getHost())) {
            String p = d.getPath() == null ? "" : d.getPath();
            return "#/" + p.replaceFirst("^/+", "");
        }
        return null;
    }
    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        if (takeFamilyFile(i)) return;
        String r = routeOf(i);
        if (r == null) return;
        if (loaded) js("__native.onRoute(" + JSONObject.quote(r) + ")"); else pendingRoute = r;
    }

    /* ---------- recordings that do not ship with the app: fetched once from their source, then kept ---------- */
    private File audioDir() { File d = new File(getFilesDir(), "audio"); d.mkdirs(); return d; }
    private static String audioSource(String rel) {
        if (!rel.matches("(h|a|w)/[0-9_]+\\.mp3")) return null;
        String f = rel.substring(2);
        switch (rel.charAt(0)) {
            case 'h': return "https://everyayah.com/data/Husary_Muallim_128kbps/" + f;
            case 'a': return "https://everyayah.com/data/Alafasy_128kbps/" + f;
            default: return "https://verses.quran.com/wbw/" + f;
        }
    }
    private File cachedAudio(String rel) { return cachedAudio(rel, null); }
    private File cachedAudio(String rel, Long expectGen) {
        String src = audioSource(rel); if (src == null) return null;
        if (expectGen != null && audioGen.get() != expectGen) return null;
        File f = new File(audioDir(), rel.replace('/', '_'));
        if (f.isFile() && f.length() > 0) return f;
        File tmp = new File(audioDir(), rel.replace('/', '_') + "." + Thread.currentThread().getId() + ".part");
        /* word audio has two published hosts: if one is down, the other */
        String[] from = rel.charAt(0) == 'w' ? new String[]{src, "https://audio.qurancdn.com/wbw/" + rel.substring(2)} : new String[]{src};
        for (String u : from) {
            try {
                if (expectGen != null && audioGen.get() != expectGen) return null;
                java.net.HttpURLConnection c = (java.net.HttpURLConnection) new java.net.URL(u).openConnection();
                c.setConnectTimeout(7000); c.setReadTimeout(30000); c.setRequestProperty("User-Agent", "Miftah");
                if (c.getResponseCode() != 200) { c.disconnect(); continue; }
                try (InputStream in = c.getInputStream(); FileOutputStream out = new FileOutputStream(tmp)) { byte[] b = new byte[32768]; int n; while ((n = in.read(b)) > 0) out.write(b, 0, n); }
                c.disconnect();
                if (expectGen != null && audioGen.get() != expectGen) { tmp.delete(); return null; }
                if (tmp.length() > 0 && tmp.renameTo(f)) return f;
                tmp.delete(); if (f.isFile()) return f;
            } catch (Exception e) { tmp.delete(); }
        }
        return null;
    }
    private final java.util.concurrent.ExecutorService audioPool = java.util.concurrent.Executors.newFixedThreadPool(3);

    private static String randomHex(int bytes) {
        byte[] b = new byte[bytes];
        new java.security.SecureRandom().nextBytes(b);
        StringBuilder sb = new StringBuilder(bytes * 2);
        for (byte x : b) sb.append(String.format(Locale.US, "%02x", x & 0xff));
        return sb.toString();
    }
    private final String bridgeToken = randomHex(32);
    private final java.util.concurrent.atomic.AtomicReference<String> shimNonce = new java.util.concurrent.atomic.AtomicReference<>();

    /* ---------- the asset server ---------- */
    private WebResourceResponse asset(Uri u) {
        String path = u == null ? null : u.getPath();
        if (path != null && path.equals("/__miftah_shim.js")) {
            String t = u.getQueryParameter("t");
            String expect = shimNonce.getAndSet(null);
            if (t == null || expect == null || !java.security.MessageDigest.isEqual(t.getBytes(StandardCharsets.US_ASCII), expect.getBytes(StandardCharsets.US_ASCII))) return blocked();
            byte[] jsBytes = buildAndroidBridgeShim().getBytes(StandardCharsets.UTF_8);
            Map<String, String> h = new HashMap<>();
            h.put("Cache-Control", "no-store");
            h.put("X-Content-Type-Options", "nosniff");
            h.put("Content-Length", String.valueOf(jsBytes.length));
            return new WebResourceResponse("text/javascript", "utf-8", 200, "OK", h, new ByteArrayInputStream(jsBytes));
        }
        if (path != null && path.startsWith("/media/")) return mediaFile(path);
        try {
            if (path == null || path.isEmpty() || path.equals("/")) path = "/index.html";
            String clean = path.replaceFirst("^/+", "");
            if (clean.contains("..") || clean.contains("\\")) return blocked();
            String ext = clean.substring(clean.lastIndexOf('.') + 1).toLowerCase(Locale.US);
            String mime = MIME.containsKey(ext) ? MIME.get(ext) : "application/octet-stream";
            InputStream is; long len = -1;
            if (clean.equals("index.html")) {
                java.io.ByteArrayOutputStream bo = new java.io.ByteArrayOutputStream();
                try (InputStream raw = getAssets().open("www/index.html")) { byte[] b = new byte[16384]; int n; while ((n = raw.read(b)) > 0) bo.write(b, 0, n); }
                String nonce = randomHex(16);
                shimNonce.set(nonce);
                String html = bo.toString("UTF-8").replaceFirst("<head>", "<head>\n<script src=\"/__miftah_shim.js?t=" + nonce + "\"></script>");
                byte[] out = html.getBytes(StandardCharsets.UTF_8);
                is = new ByteArrayInputStream(out); len = out.length;
            } else if (clean.startsWith("voice/")) {
                File f = new File(voiceDir(), clean.substring(6));
                if (!f.isFile() || !f.getCanonicalPath().startsWith(voiceDir().getCanonicalPath() + File.separator)) return blocked();
                is = new FileInputStream(f); len = f.length();
            } else if (clean.startsWith("audio/") && ext.equals("mp3")) {
                File f = cachedAudio(clean.substring(6)); if (f == null) return blocked();
                is = new FileInputStream(f); len = f.length();
            } else {
                is = getAssets().open("www/" + clean);
            }
            Map<String, String> h = new HashMap<>();
            h.put("Cache-Control", len < 0 && (clean.startsWith("img/") || clean.startsWith("fonts/") || clean.startsWith("audio/")) ? "public, max-age=31536000, immutable" : "no-cache");
            h.put("X-Content-Type-Options", "nosniff");
            if (len >= 0) h.put("Content-Length", String.valueOf(len));
            return new WebResourceResponse(mime, mime.startsWith("text") || ext.equals("js") || ext.equals("json") ? "utf-8" : null, 200, "OK", h, is);
        } catch (IOException e) { return blocked(); }
    }
    /* APK_ONLY */private boolean canSideloadUpdate() {
        try {
            String[] permissions = getPackageManager().getPackageInfo(getPackageName(), PackageManager.GET_PERMISSIONS).requestedPermissions;
            return permissions != null && java.util.Arrays.asList(permissions).contains(Manifest.permission.REQUEST_INSTALL_PACKAGES);
        } catch (PackageManager.NameNotFoundException e) { return false; }
    }
    /* END_APK */private String buildAndroidBridgeShim() {
        return "(function(){'use strict';"
            + "if(window.top!==window||location.origin!=='https://" + HOST + "'||!window.__miftahGate)return;"
            + "window.__textScale=" + Math.max(1f, Math.min(2f, getResources().getConfiguration().fontScale)) + ";"
            + "var tok=" + JSONObject.quote(bridgeToken) + ",g=window.__miftahGate;try{delete window.__miftahGate;}catch(e){}"
            + "var names=['ready','saveState','loadState','saveRestorePoint','loadRestorePoint','spares','spare','keepDamaged','loadDamaged'," /* APK_ONLY */ + "'updateCheck','updateInstall'," /* END_APK */ + "'version','haptic','lastTheme','rememberTheme','setSystemBars',"
            + "'speak','speakLangs','openVoiceSettings','speakStop','recStart','micAllowed','openAppSettings','recStop','audioKeep','audioStats','audioClear',"
            + "'voiceList','fileList','keepFiles','eraseAside','sync','requestNotifications','pinWidget','exportFile','shareFamily','shareImage','shareChallenge','exportFamily','printPage',"
            + "'mediaPickType','mediaPick','mediaDelete','importFile','finishImport','lanInfo','lanFind','lanPair','lanSync','lanFiles','lanForget','lanProbe','openUrl'];"
            + "var B={};names.forEach(function(n){B[n]=function(){try{var o=JSON.parse(g.call(tok,n,JSON.stringify(Array.prototype.slice.call(arguments))));return 'r' in o?o.r:undefined;}catch(e){return undefined;}};});"
            + (/* APK_ONLY */canSideloadUpdate() ? "" : /* END_APK */"window.MIFTAH_PLAY=true;" /* APK_ONLY */ + "delete B.updateCheck;delete B.updateInstall;" /* END_APK */)
            + "window.AndroidBridge=B;})();";
    }
    private WebResourceResponse blocked() {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Collections.<String, String>emptyMap(), new ByteArrayInputStream(new byte[0]));
    }
    private void external(Uri u) {
        String sc = u.getScheme() == null ? "" : u.getScheme().toLowerCase(Locale.US);
        if (!(sc.equals("https") || sc.equals("http") || sc.equals("mailto"))) return;
        try { startActivity(new Intent(sc.equals("mailto") ? Intent.ACTION_SENDTO : Intent.ACTION_VIEW, u).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
        catch (ActivityNotFoundException e) { toast("No app can open this link"); }
    }

    /* ---------- lifecycle ---------- */
    @Override protected void onResume() { super.onResume(); if (loaded) js("__native.onResume&&__native.onResume()"); }
    @Override protected void onPause() {
        stopRecording();
        if (web != null) js("window.Voice&&Voice.stop();window.__native&&__native.onCaptureInterrupted&&__native.onCaptureInterrupted()");
        super.onPause();
    }
    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); if (web != null) web.saveState(out); }
    @Override protected void onDestroy() { if (pendingFileCb != null) { pendingFileCb.onReceiveValue(null); pendingFileCb = null; } unwatchFold(); stopRecording(); synchronized (importLock) { if (stagedFamily != null) { stagedFamily.clear(); stagedFamily = null; } } audioPool.shutdownNow(); /* APK_ONLY */updPool.shutdownNow();/* END_APK */ if (tts != null) { tts.shutdown(); tts = null; } if (web != null) { web.destroy(); web = null; } super.onDestroy(); }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (!loaded || web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("(window.__native&&__native.onBack)?__native.onBack():'exit'", v -> { if (v == null || v.contains("exit")) moveTaskToBack(true); });
    }

    private void js(final String code) {
        if (web == null) return;
        ui.post(() -> { if (web != null) web.evaluateJavascript("try{" + code + "}catch(e){}", null); });
    }
    /* APK_ONLY *//* ---------- updates ---------- */
    private static final String UPD_FROM = "https://github.com/Bashyr18/miftah-app/releases/";
    private static final String UPD_INFO = UPD_FROM + "latest/download/version.json";
    private static final long MAX_UPD_BYTES = 256L * 1024 * 1024;
    private final java.util.concurrent.ExecutorService updPool = java.util.concurrent.Executors.newSingleThreadExecutor();
    private final java.util.concurrent.atomic.AtomicBoolean updBusy = new java.util.concurrent.atomic.AtomicBoolean();
    private volatile String updUrl, updSha;
    private static String jsq(String s) { return s == null ? "null" : org.json.JSONObject.quote(s); }
    private static boolean validUpdUrl(String u) {
        if ((UPD_FROM + "latest/download/Miftah.apk").equals(u)) return true;
        if (u == null || !u.startsWith(UPD_FROM + "download/")) return false;
        String rest = u.substring((UPD_FROM + "download/").length());
        if (rest.contains("..") || rest.contains("\\") || rest.contains("@") || rest.contains("?") || rest.contains("#")) return false;
        String[] parts = rest.split("/", -1);
        return parts.length == 2 && parts[0].matches("[A-Za-z0-9._-]{1,64}") && parts[1].equals("Miftah.apk");
    }
    private long currentVersionCode() throws Exception {
        android.content.pm.PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
        return Build.VERSION.SDK_INT >= 28 ? pi.getLongVersionCode() : pi.versionCode;
    }
    private boolean cacheUpdCandidate(org.json.JSONObject latest, long curCode) {
        updUrl = null; updSha = null;
        if (latest == null || latest.optLong("code", 0) <= curCode) return false;
        org.json.JSONObject a = latest.optJSONObject("android");
        if (a == null) return false;
        String u = a.optString("url", ""), s = a.optString("sha256", "");
        if (!validUpdUrl(u) || !s.matches("[0-9a-fA-F]{64}")) return false;
        updUrl = u; updSha = s.toLowerCase(Locale.US);
        return true;
    }
    private java.net.HttpURLConnection updOpen(String u) throws java.io.IOException {
        java.net.HttpURLConnection c = (java.net.HttpURLConnection) new java.net.URL(u).openConnection();
        c.setConnectTimeout(10000); c.setReadTimeout(60000); c.setRequestProperty("User-Agent", "Miftah"); c.setInstanceFollowRedirects(true);
        return c;
    }
    private org.json.JSONObject fetchVersionJson() throws Exception {
        String key;
        try (InputStream in = getAssets().open("update-public-key.txt")) {
            byte[] b = new byte[512];
            int n = 0, read;
            while (n < b.length && (read = in.read(b, n, b.length - n)) > 0) n += read;
            if (n == 0 || in.read() != -1) return null;
            key = new String(b, 0, n, StandardCharsets.US_ASCII).trim();
        }
        java.net.HttpURLConnection c = updOpen(UPD_INFO);
        try {
            if (c.getResponseCode() != 200) return null;
            java.io.ByteArrayOutputStream bo = new java.io.ByteArrayOutputStream();
            try (InputStream in = c.getInputStream()) { byte[] b = new byte[8192]; int n; while ((n = in.read(b)) > 0) { if (bo.size() + n > 65536) return null; bo.write(b, 0, n); } }
            org.json.JSONObject envelope = new org.json.JSONObject(bo.toString("UTF-8"));
            byte[] payload = UpdateSignature.verify(key, envelope.getString("payload"), envelope.getString("signature"));
            return new org.json.JSONObject(new String(payload, StandardCharsets.UTF_8));
        } finally { c.disconnect(); }
    }
    /** reads version.json from the latest release and caches the verified candidate natively */
    private void updCheck() {
        String res = null, why = "net";   /* why not: "key" this copy was built without one, "net" GitHub did not answer, "sig" what came back is not signed by it */
        updUrl = null; updSha = null;
        try {
            org.json.JSONObject latest = fetchVersionJson();
            if (latest != null) {
                android.content.pm.PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
                long curCode = Build.VERSION.SDK_INT >= 28 ? pi.getLongVersionCode() : pi.versionCode;
                cacheUpdCandidate(latest, curCode);
                org.json.JSONObject cur = new org.json.JSONObject();
                cur.put("name", pi.versionName); cur.put("code", curCode);
                org.json.JSONObject o = new org.json.JSONObject(); o.put("latest", latest); o.put("current", cur);
                res = o.toString();
            }
        } catch (java.io.FileNotFoundException e) { why = "key"; }
        catch (java.security.GeneralSecurityException | org.json.JSONException | IllegalArgumentException e) { why = "sig"; }
        catch (Exception ignored) { }
        js("window.Upd&&Upd.onCheck(" + jsq(res) + "," + jsq(why) + ")");
    }
    private static String sha256(File f) throws Exception {
        java.security.MessageDigest md = java.security.MessageDigest.getInstance("SHA-256");
        try (InputStream in = new java.io.FileInputStream(f)) { byte[] b = new byte[65536]; int n; while ((n = in.read(b)) > 0) md.update(b, 0, n); }
        StringBuilder sb = new StringBuilder(); for (byte x : md.digest()) sb.append(String.format(Locale.US, "%02x", x)); return sb.toString();
    }
    /** downloads the native-verified APK, checks its SHA-256, and hands it to the system installer */
    private void updInstall() {
        File dir = new File(getCacheDir(), "share"); dir.mkdirs();
        File f = new File(dir, "Miftah-update.apk"), tmp = new File(dir, "Miftah-update.apk.part");
        try {
            String url = updUrl, sha = updSha;
            if (url == null || sha == null) {
                org.json.JSONObject latest = fetchVersionJson();
                if (!cacheUpdCandidate(latest, currentVersionCode())) throw new java.io.IOException("no candidate");
                url = updUrl; sha = updSha;
            }
            if (!(f.isFile() && sha.equals(sha256(f)))) {
                f.delete();
                java.net.HttpURLConnection c = updOpen(url);
                try {
                    if (c.getResponseCode() != 200) throw new java.io.IOException("http " + c.getResponseCode());
                    long total = c.getContentLengthLong(), got = 0; int last = -1;
                    if (total > MAX_UPD_BYTES) throw new java.io.IOException("too large");
                    try (InputStream in = c.getInputStream(); FileOutputStream out = new FileOutputStream(tmp)) {
                        byte[] b = new byte[65536]; int n;
                        while ((n = in.read(b)) > 0) {
                            got += n; if (got > MAX_UPD_BYTES) throw new java.io.IOException("too large");
                            out.write(b, 0, n);
                            int pc = total > 0 ? (int) (got * 100 / total) : 0;
                            if (pc != last) { last = pc; js("window.Upd&&Upd.onProgress(" + (pc / 100.0) + ")"); }
                        }
                    }
                } finally { c.disconnect(); }
                if (!sha.equals(sha256(tmp))) { tmp.delete(); js("window.Upd&&Upd.onDone('checksum')"); return; }
                if (!tmp.renameTo(f)) throw new java.io.IOException("rename");
            }
            ui.post(this::updHandOver);
        } catch (Exception e) { tmp.delete(); js("window.Upd&&Upd.onDone('failed')"); }
        finally { updBusy.set(false); }
    }
    private void updHandOver() {
        try {
            if (Build.VERSION.SDK_INT >= 26 && !getPackageManager().canRequestPackageInstalls()) {
                startActivity(new Intent(android.provider.Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, android.net.Uri.parse("package:" + getPackageName())));
                js("window.Upd&&Upd.onDone('allow')"); return;
            }
            Intent i = new Intent(Intent.ACTION_VIEW).setDataAndType(android.net.Uri.parse("content://com.miftah.app.share/Miftah-update.apk"), "application/vnd.android.package-archive")
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
            js("window.Upd&&Upd.onDone('ok')");
        } catch (Exception e) { js("window.Upd&&Upd.onDone('failed')"); }
    }
    /* END_APK */private void toast(String s) { ui.post(() -> Toast.makeText(this, s, Toast.LENGTH_SHORT).show()); }

    /* ---------- the device voice ---------- */
    private void spoken(int n) { js("__native.onSpeakEnd&&__native.onSpeakEnd(" + n + ")"); }
    private static int spokenId(String id) { try { return Integer.parseInt(id.substring(1)); } catch (Exception e) { return 0; } }
    /* all of this runs on the main thread. What is asked for while the voice is still starting waits for it, the latest only */
    private Runnable ttsThen;
    private int ttsWait;
    private void ensureTts(int n, Runnable then) {
        if (tts != null && ttsReady) { then.run(); return; }
        if (n > 0 || ttsThen == null) { if (ttsWait > 0) spoken(ttsWait); ttsThen = then; ttsWait = n; }
        if (tts == null) {
            tts = new TextToSpeech(getApplicationContext(), status -> ui.post(() -> {
                if (tts == null) return;
                Runnable next = ttsThen; int wait = ttsWait; ttsThen = null; ttsWait = 0;
                ttsReady = status == TextToSpeech.SUCCESS;
                if (ttsReady) {
                    tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                        @Override public void onStart(String id) { }
                        @Override public void onDone(String id) { spoken(spokenId(id)); }
                        @Override public void onError(String id) { spoken(spokenId(id)); }
                        @Override public void onStop(String id, boolean interrupted) { spoken(spokenId(id)); }
                    });
                    ttsLangs = ttsLangsNow();
                    js("__native.onSpeakLangs&&__native.onSpeakLangs()");
                    if (next != null) next.run();
                } else { try { tts.shutdown(); } catch (Exception ignored) { } tts = null; if (wait > 0) spoken(wait); }
            }));
        }
    }
    /* asked afresh each time, so a voice the parent has just added in the phone's settings counts at once */
    private String ttsLangsNow() {
        String l = "";
        try {
            if (tts.isLanguageAvailable(new Locale("ar")) >= TextToSpeech.LANG_AVAILABLE) l = "ar";
            if (tts.isLanguageAvailable(Locale.UK) >= TextToSpeech.LANG_AVAILABLE || tts.isLanguageAvailable(Locale.US) >= TextToSpeech.LANG_AVAILABLE) l += (l.isEmpty() ? "" : ",") + "en";
        } catch (Exception ignored) { }
        return l;
    }
    private void speakNow(String text, String lang, float rate, int n) {
        ensureTts(n, () -> {
            Locale l = "ar".equals(lang) ? new Locale("ar") : Locale.UK;
            int ok = tts.isLanguageAvailable(l);
            if (ok < TextToSpeech.LANG_AVAILABLE && !"ar".equals(lang)) { l = Locale.US; ok = tts.isLanguageAvailable(l); }
            if (ok < TextToSpeech.LANG_AVAILABLE) { spoken(n); return; }
            if (!lang.equals(ttsLang)) { tts.setLanguage(l); ttsLang = lang; }
            tts.setSpeechRate(Math.max(.6f, Math.min(1.3f, rate * .92f)));
            tts.setPitch(1.05f);
            Bundle b = new Bundle(); b.putInt(TextToSpeech.Engine.KEY_PARAM_STREAM, android.media.AudioManager.STREAM_MUSIC);
            if (tts.speak(text, TextToSpeech.QUEUE_FLUSH, b, "m" + n) != TextToSpeech.SUCCESS) spoken(n);
        });
    }

    /* ---------- the microphone: only when a parent or child starts it; files never leave the phone ---------- */
    private File voiceDir() { File d = new File(getFilesDir(), "voice"); if (!d.exists()) d.mkdirs(); return d; }
    private static boolean safeKey(String k) { return k != null && k.length() < 80 && !k.contains("/") && !k.contains("\\") && !k.contains(".."); }
    private boolean startRecording(String key) {
        if (!safeKey(key)) return false;
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            ui.post(() -> requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC));
            return false;
        }
        synchronized (recLock) {
            stopRecording();
            try {
                recTmp = new File(voiceDir(), key + ".tmp"); recDst = new File(voiceDir(), key + ".m4a");
                rec = Build.VERSION.SDK_INT >= 31 ? new MediaRecorder(this) : new MediaRecorder();
                rec.setAudioSource(MediaRecorder.AudioSource.MIC);
                rec.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4);
                rec.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);
                rec.setAudioEncodingBitRate(96000);
                rec.setAudioSamplingRate(44100);
                rec.setOutputFile(recTmp.getPath());
                rec.prepare(); rec.start();
                ui.post(() -> getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON));
                return true;
            } catch (Exception e) { stopRecording(); return false; }
        }
    }
    private void stopRecording() { stopRecording(false); }
    private boolean stopRecording(boolean save) {
        synchronized (recLock) {
            if (rec == null) return false;
            boolean ok = true;
            try { rec.stop(); } catch (Exception e) { ok = false; }
            try { rec.release(); } catch (Exception ignored) { }
            rec = null;
            ui.post(() -> getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON));
            boolean saved = false;
            if (save && ok && recTmp != null && recTmp.length() > 0) {
                try (java.io.RandomAccessFile f = new java.io.RandomAccessFile(recTmp, "rw")) {
                    f.getFD().sync();
                } catch (IOException e) { ok = false; }
                if (ok) saved = recTmp.renameTo(recDst);
            }
            if (!saved && recTmp != null) recTmp.delete();
            recTmp = recDst = null;
            return saved;
        }
    }

    @Override
    public void onRequestPermissionsResult(int req, String[] perms, int[] res) {
        super.onRequestPermissionsResult(req, perms, res);
        if (req == REQ_NOTIF) Reminder.schedule(this);
        if (req == REQ_MIC) {
            boolean ok = res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED;
            boolean never = !ok && !shouldShowRequestPermissionRationale(Manifest.permission.RECORD_AUDIO);
            js("window.__native.onMic&&__native.onMic(" + ok + "," + never + ")");
        }
    }
    @Override
    @SuppressWarnings("deprecation")
    protected void onActivityResult(int req, int code, Intent data) {
        super.onActivityResult(req, code, data);
        if (req == REQ_MEDIA) { if (code == RESULT_OK && data != null && data.getData() != null) mediaImport(data.getData()); return; }
        if (req == REQ_FILE) {
            android.webkit.ValueCallback<Uri[]> cb = pendingFileCb; pendingFileCb = null;
            if (cb != null) {
                Uri fu = code == RESULT_OK && data != null ? data.getData() : null;
                cb.onReceiveValue(fu != null ? new Uri[]{fu} : null);
            }
            return;
        }
        Uri u = data == null ? null : data.getData();
        if (req == REQ_EXPORT) {
            boolean ok = false;
            if (code == RESULT_OK && u != null && pendingExport != null) {
                try (OutputStream os = getContentResolver().openOutputStream(u, "wt")) { os.write(pendingExport.getBytes(StandardCharsets.UTF_8)); ok = true; } catch (Exception ignored) { }
            }
            pendingExport = null;
            js("__native.onExported&&__native.onExported(" + ok + ")");
        } else if (req == REQ_FAMILY) {
            final String[] ask = pendingFamily; pendingFamily = null;
            if (code == RESULT_OK && u != null && ask != null) { js("__native.onExporting&&__native.onExporting()"); new Thread(() -> writeFamily(u, ask)).start(); }
            else exported(false, ask == null ? "" : ask[0], null, "no", false);
        } else if ((req == REQ_IMPORT || req == REQ_RESTORE) && code == RESULT_OK && u != null) {
            new Thread(() -> readImport(u, req == REQ_IMPORT, req == REQ_RESTORE)).start();
        }
    }

    /* ---------- the family file: the record, with photos, videos, simulations and voice recordings ---------- */
    /* what was asked for: the name, the record, the files the record uses, and where to put them */
    private String[] pendingFamily;
    private void writeFamily(Uri u, String[] ask) {
        File draft = null; FamilyFiles.Packed p = null; String why = null;
        try {
            draft = File.createTempFile("family-export-", ".zip", getCacheDir());
            p = files().pack(draft, ask[1], new JSONObject(ask[2]));
            try (InputStream in = new FileInputStream(draft); OutputStream out = getContentResolver().openOutputStream(u, "wt")) {
                if (copyCapped(in, out, draft.length()) != draft.length()) throw new FamilyFiles.Problem("write");
            } catch (FamilyFiles.Problem e) { throw e; } catch (Exception e) { throw new FamilyFiles.Problem("write"); }
            /* read back from where the parent put it: a full card or a broken connection is found now, not on the day it is needed */
            try (InputStream a = new java.io.BufferedInputStream(new FileInputStream(draft)); InputStream b = getContentResolver().openInputStream(u)) {
                if (b == null || !FamilyFiles.same(a, b)) throw new FamilyFiles.Problem("check");
            } catch (FamilyFiles.Problem e) { throw e; } catch (Exception e) { throw new FamilyFiles.Problem("check"); }
        } catch (FamilyFiles.Problem e) { why = e.getMessage(); } catch (Exception | OutOfMemoryError e) { why = "write"; }
        finally { if (draft != null) draft.delete(); }
        if (why != null) try { android.provider.DocumentsContract.deleteDocument(getContentResolver(), u); } catch (Exception ignored) { }   /* never leave a broken one behind */
        exported(why == null, ask[0], p, why, false);
    }
    /* the family file arrives from another device: tapped in a chat, or shared straight to this app */
    private boolean takeFamilyFile(Intent i) {
        if (i == null) return false; Uri u = null; String a = i.getAction();
        if (Intent.ACTION_SEND.equals(a)) u = i.getParcelableExtra(Intent.EXTRA_STREAM);
        else if (Intent.ACTION_VIEW.equals(a) && i.getData() != null && !"miftah".equals(i.getData().getScheme())) u = i.getData();
        if (u == null) return false;
        if (loaded) { final Uri fu = u; new Thread(() -> readImport(fu, true, false)).start(); } else pendingImport = u;
        return true;
    }
    private static final java.util.concurrent.atomic.AtomicLong IMPORT_SEQ = new java.util.concurrent.atomic.AtomicLong();
    private static final class FamilyStage {
        final long id;
        final File dir;
        final java.util.LinkedHashMap<File, File> files = new java.util.LinkedHashMap<>();
        FamilyStage(long id, File dir) { this.id = id; this.dir = dir; }
        void clear() {
            File[] children = dir.listFiles();
            if (children != null) for (File f : children) f.delete();
            dir.delete();
        }
    }
    private final Object importLock = new Object();
    private FamilyStage stagedFamily;

    private boolean finishImport(long id, boolean accept) {
        synchronized (importLock) {
            FamilyStage stage = stagedFamily;
            if (stage == null || stage.id != id) return false;
            stagedFamily = null;
            try {
                if (!accept) return true;
                java.util.ArrayList<File> installed = new java.util.ArrayList<>();
                for (java.util.Map.Entry<File, File> item : stage.files.entrySet()) {
                    File dst = item.getValue();
                    if (dst.exists()) continue;
                    if (!item.getKey().renameTo(dst)) {
                        for (File file : installed) file.delete();
                        return false;
                    }
                    installed.add(dst);
                }
                return true;
            } finally { stage.clear(); }
        }
    }

    private static long copyCapped(InputStream in, OutputStream out, long max) throws IOException {
        byte[] buf = new byte[65536]; int n; long total = 0;
        while ((n = in.read(buf)) > 0) {
            total += n;
            if (total > max) throw new FamilyFiles.Problem("size");
            out.write(buf, 0, n);
        }
        return total;
    }
    private static String importText(InputStream in) throws IOException {
        java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream();
        copyCapped(in, out, FamilyFiles.MAX_RECORD);
        String text = out.toString("UTF-8");
        return text.startsWith("\uFEFF") ? text.substring(1) : text;
    }
    private void readImport(Uri u, boolean shared, boolean restore) {
        FamilyStage stage = null;
        try (InputStream raw = getContentResolver().openInputStream(u); java.io.BufferedInputStream is = new java.io.BufferedInputStream(raw)) {
            is.mark(4); int a = is.read(), b = is.read(); is.reset();
            String json;
            if (a == 'P' && b == 'K') {
                if (restore) throw new FamilyFiles.Problem("zip");
                long id = System.currentTimeMillis() * 1000 + IMPORT_SEQ.getAndIncrement() % 1000;
                File dir = new File(getCacheDir(), "family-stage-" + id);
                if (!dir.mkdir()) throw new IOException("Cannot stage family file");
                stage = new FamilyStage(id, dir);
                File archive = new File(dir, "package.zip");
                try (FileOutputStream out = new FileOutputStream(archive)) { copyCapped(is, out, FamilyFiles.MAX_FAMILY + FamilyFiles.MAX_RECORD); }
                try (java.util.zip.ZipFile zip = new java.util.zip.ZipFile(archive)) {
                    if (zip.size() > FamilyFiles.MAX_FILES) throw new FamilyFiles.Problem("size");
                    java.util.zip.ZipEntry record = zip.getEntry("family.json");
                    boolean family = record != null;
                    if (!family) record = zip.getEntry("challenge.json");
                    if (record == null) throw new IOException("Record missing");
                    try (InputStream in = zip.getInputStream(record)) { json = importText(in); }
                    if (family) {
                        new JSONObject(json).getJSONArray("profiles");
                        java.util.Enumeration<? extends java.util.zip.ZipEntry> entries = zip.entries();
                        java.util.HashSet<String> seen = new java.util.HashSet<>();
                        long total = 0;
                        while (entries.hasMoreElements()) {
                            java.util.zip.ZipEntry entry = entries.nextElement();
                            String name = entry.getName();
                            boolean media = name.startsWith("media/"), voice = name.startsWith("voice/");
                            if ((!media && !voice) || entry.isDirectory()) continue;
                            String leaf = name.substring(6);
                            /* an attachment this device cannot use is left out, as before; the rest of the family still joins */
                            if (media ? !FamilyFiles.mediaName(leaf) : (!safeKey(leaf) || !leaf.toLowerCase(Locale.US).endsWith(".m4a"))) continue;
                            if (!seen.add(name.toLowerCase(Locale.US))) throw new IOException("Duplicate attachment");
                            File dst = new File(media ? mediaDir() : voiceDir(), leaf);
                            long size = entry.getSize();
                            if (size < 0 || size > FamilyFiles.MAX_FAMILY - total) throw new FamilyFiles.Problem("size");
                            total += size;
                            if (dst.exists()) continue;
                            if (size > dir.getUsableSpace()) throw new FamilyFiles.Problem("space");
                            File tmp = new File(dir, "file-" + stage.files.size());
                            java.util.zip.CRC32 crc = new java.util.zip.CRC32();
                            try (InputStream source = zip.getInputStream(entry); java.util.zip.CheckedInputStream in = new java.util.zip.CheckedInputStream(source, crc); FileOutputStream out = new FileOutputStream(tmp)) {
                                if (copyCapped(in, out, size) != size || crc.getValue() != entry.getCrc()) throw new IOException("Incomplete attachment");
                                out.getFD().sync();
                            }
                            stage.files.put(tmp, dst);
                        }
                    }
                }
                archive.delete();
                if (new JSONObject(json).has("profiles")) {
                    synchronized (importLock) {
                        if (stagedFamily != null) stagedFamily.clear();
                        stagedFamily = stage;
                    }
                    final String text = json;
                    final int files = stage.files.size();
                    ui.post(() -> js("__native.onImport(" + JSONObject.quote(text) + ",true," + shared + "," + id + "," + files + ")"));
                    stage = null;
                    return;
                }
            } else json = importText(is);
            final String text = json;
            ui.post(() -> js("__native.onImport(" + JSONObject.quote(text) + ",false," + shared + ",0,0)"));
        } catch (FamilyFiles.Problem e) { notRead(e.getMessage()); }
        catch (Exception | OutOfMemoryError e) { notRead(getCacheDir().getUsableSpace() < 1024 * 1024 ? "space" : "read"); }
        finally { if (stage != null) stage.clear(); }
    }

    /* ---------- the bridge ---------- */
    private Link lan;
    /* A recreated Activity must share the same writer for state.json. */
    private static final java.util.concurrent.ExecutorService savePool = java.util.concurrent.Executors.newSingleThreadExecutor();
    private static final class StateWrite {
        final String json;
        final Runnable onSuccess, onFailure;
        StateWrite(String json, Runnable onSuccess, Runnable onFailure) {
            this.json = json; this.onSuccess = onSuccess; this.onFailure = onFailure;
        }
    }
    private static final java.util.concurrent.atomic.AtomicReference<StateWrite> pendingSave = new java.util.concurrent.atomic.AtomicReference<>();
    private static boolean writeRecord(File dir, String name, byte[] bytes) {
        File tmp = new File(dir, name + ".tmp"), dst = new File(dir, name);
        try {
            try (FileOutputStream fo = new FileOutputStream(tmp)) { fo.write(bytes); fo.getFD().sync(); }
            if (tmp.renameTo(dst)) return true;
        } catch (IOException ignored) { }
        tmp.delete();
        return false;
    }
    private static void flushSavedState(File files) {
        StateWrite request = pendingSave.getAndSet(null);
        if (request == null) return;
        byte[] bytes = request.json.getBytes(StandardCharsets.UTF_8);
        if (bytes.length > FamilyFiles.MAX_RECORD || !writeRecord(files, "state.json", bytes)) { request.onFailure.run(); return; }
        request.onSuccess.run();
        try {
            File dir = new File(files, "daily"); dir.mkdirs();
            File today = new File(dir, new java.text.SimpleDateFormat("yyyyMMdd", Locale.US).format(new java.util.Date()) + ".json");
            if (!today.exists()) {
                File dtmp = new File(dir, today.getName() + ".tmp");
                try (FileOutputStream fo = new FileOutputStream(dtmp)) { fo.write(bytes); fo.getFD().sync(); }
                if (!dtmp.renameTo(today)) dtmp.delete();
                File[] all = dir.listFiles((d, name) -> name.endsWith(".json"));
                if (all != null && all.length > 30) { java.util.Arrays.sort(all); for (int i = 0; i < all.length - 30; i++) all[i].delete(); }
            }
        } catch (Exception ignored) { }
    }
    private final Bridge bridgeImpl = new Bridge();
    private final class BridgeGate {
        private String wrap(Object v) {
            try { return new JSONObject().put("r", v == null ? JSONObject.NULL : v).toString(); }
            catch (Exception e) { return "{}"; }
        }
        @JavascriptInterface public String call(String token, String method, String argsJson) {
            if (token == null || method == null || !java.security.MessageDigest.isEqual(token.getBytes(StandardCharsets.US_ASCII), bridgeToken.getBytes(StandardCharsets.US_ASCII))) return "{}";
            JSONArray a;
            try { a = argsJson == null ? new JSONArray() : new JSONArray(argsJson); } catch (Exception e) { a = new JSONArray(); }
            String s0 = a.isNull(0) ? null : a.optString(0, null);
            String s1 = a.isNull(1) ? null : a.optString(1, null);
            String s2 = a.isNull(2) ? null : a.optString(2, null);
            String s3 = a.isNull(3) ? null : a.optString(3, null);
            switch (method) {
                case "ready": bridgeImpl.ready(a.optDouble(0, 0)); return "{}";
                case "saveState": bridgeImpl.saveState(s0, a.optLong(1)); return "{}";
                case "saveRestorePoint": return wrap(bridgeImpl.saveRestorePoint(s0));
                case "loadRestorePoint": return wrap(bridgeImpl.loadRecord("before-restore.json"));
                case "loadState": return wrap(bridgeImpl.loadState());
                case "spares": return wrap(bridgeImpl.spares());
                case "spare": return wrap(bridgeImpl.spare(s0));
                case "keepDamaged": return wrap(bridgeImpl.keepDamaged(s0));
                case "loadDamaged": return wrap(bridgeImpl.loadDamaged());
                /* APK_ONLY */case "updateCheck": return wrap(bridgeImpl.updateCheck());
                case "updateInstall": return wrap(bridgeImpl.updateInstall(s0, s1));
                /* END_APK */case "version": return wrap(bridgeImpl.version());
                case "haptic": bridgeImpl.haptic(s0); return "{}";
                case "lastTheme": return wrap(bridgeImpl.lastTheme());
                case "rememberTheme": bridgeImpl.rememberTheme(s0); return "{}";
                case "setSystemBars": bridgeImpl.setSystemBars(a.optBoolean(0, false)); return "{}";
                case "speak": bridgeImpl.speak(s0, s1, a.optDouble(2, 1.0), a.optInt(3, 0)); return "{}";
                case "speakLangs": return wrap(bridgeImpl.speakLangs());
                case "openVoiceSettings": bridgeImpl.openVoiceSettings(); return "{}";
                case "speakStop": bridgeImpl.speakStop(); return "{}";
                case "recStart": return wrap(bridgeImpl.recStart(s0));
                case "micAllowed": return wrap(bridgeImpl.micAllowed());
                case "openAppSettings": bridgeImpl.openAppSettings(); return "{}";
                case "recStop": return wrap(bridgeImpl.recStop(s0));
                case "audioKeep": bridgeImpl.audioKeep(s0); return "{}";
                case "audioStats": return wrap(bridgeImpl.audioStats());
                case "audioClear": bridgeImpl.audioClear(); return "{}";
                case "voiceList": return wrap(bridgeImpl.voiceList());
                case "fileList": return wrap(bridgeImpl.fileList());
                case "keepFiles": return wrap(bridgeImpl.keepFiles(s0));
                case "eraseAside": return wrap(files().eraseAside());
                case "sync": bridgeImpl.sync(s0); return "{}";
                case "requestNotifications": return wrap(bridgeImpl.requestNotifications());
                case "pinWidget": return wrap(bridgeImpl.pinWidget());
                case "exportFile": bridgeImpl.exportFile(s0, s1); return "{}";
                case "shareFamily": bridgeImpl.shareFamily(s0, s1, s2); return "{}";
                case "shareImage": bridgeImpl.shareImage(s0, s1, s2); return "{}";
                case "shareChallenge": bridgeImpl.shareChallenge(s0, s1); return "{}";
                case "exportFamily": bridgeImpl.exportFamily(s0, s1, s2); return "{}";
                case "printPage": return wrap(bridgeImpl.printPage(s0));
                case "mediaPickType": return wrap(bridgeImpl.mediaPickType(s0));
                case "mediaPick": return wrap(bridgeImpl.mediaPick());
                case "mediaDelete": bridgeImpl.mediaDelete(s0); return "{}";
                case "importFile": bridgeImpl.importFile("restore".equals(s0)); return "{}";
                case "finishImport": return wrap(finishImport(a.optLong(0), a.optBoolean(1)));
                case "lanInfo": return wrap(bridgeImpl.lanInfo());
                case "lanFind": bridgeImpl.lanFind(); return "{}";
                case "lanPair": bridgeImpl.lanPair(s0, a.optInt(1, Link.TCP), s2, s3); return "{}";
                case "lanSync": bridgeImpl.lanSync(s0, a.optBoolean(1, false)); return "{}";
                case "lanFiles": bridgeImpl.lanFiles(s0, a.optBoolean(1, false)); return "{}";
                case "lanForget": bridgeImpl.lanForget(); return "{}";
                case "lanProbe": bridgeImpl.lanProbe(s0); return "{}";
                case "openUrl": bridgeImpl.openUrl(s0); return "{}";
                default: return "{}";
            }
        }
    }
    private class Bridge {
        void ready(final double ms) { if (ready) return; ready = true; ui.post(() -> root.invalidate()); }
        void saveState(final String json, long seq) {
            Runnable ok = () -> ui.post(() -> js("window.__native.onStateSaved&&__native.onStateSaved(" + seq + ",true)"));
            Runnable fail = () -> ui.post(() -> js("window.__native.onStateSaved&&__native.onStateSaved(" + seq + ",false)"));
            if (json == null || json.length() > FamilyFiles.MAX_RECORD) { fail.run(); return; }
            File files = getFilesDir();
            if (pendingSave.getAndSet(new StateWrite(json, ok, fail)) == null) savePool.execute(() -> flushSavedState(files));
        }
        boolean saveRestorePoint(String json) {
            if (json == null || json.length() > FamilyFiles.MAX_RECORD) return false;
            byte[] bytes = json.getBytes(StandardCharsets.UTF_8);
            if (bytes.length > FamilyFiles.MAX_RECORD || !writeRecord(getFilesDir(), "before-restore.json", bytes)) return false;
            return json.equals(loadRecord("before-restore.json"));
        }
        String loadState() {
            StateWrite pending = pendingSave.get();
            return pending != null ? pending.json : loadRecord("state.json");
        }
        String loadRecord(String name) {
            File f = new File(getFilesDir(), name);
            if (!f.exists()) return null;
            try (InputStream is = new FileInputStream(f)) {
                java.io.ByteArrayOutputStream bo = new java.io.ByteArrayOutputStream(); byte[] b = new byte[16384]; int n;
                while ((n = is.read(b)) > 0) bo.write(b, 0, n);
                return new String(bo.toByteArray(), StandardCharsets.UTF_8);
            } catch (Exception e) { return "!unreadable"; }   /* there is a record, but it cannot be read: never the same answer as "no record yet" */
        }
        /* the daily copies, newest first, for when the record itself is damaged (web/js/core/record.js) */
        String spares() {
            JSONArray out = new JSONArray(); String[] all = new File(getFilesDir(), "daily").list((d, n) -> n.matches("\\d{8}\\.json"));
            if (all != null) { java.util.Arrays.sort(all, java.util.Collections.reverseOrder()); for (String n : all) out.put(n); }
            return out.toString();
        }
        String spare(String name) { return name != null && name.matches("\\d{8}\\.json") ? loadRecord("daily/" + name) : null; }
        /* a damaged record is kept whole, the last five of them, so nothing is ever thrown away unread */
        boolean keepDamaged(String text) {
            File dir = new File(getFilesDir(), "damaged"); if (!dir.isDirectory() && !dir.mkdirs()) return false;
            String name = new java.text.SimpleDateFormat("yyyyMMdd-HHmmss-SSS", Locale.US).format(new java.util.Date()) + ".json";
            if ("!unreadable".equals(text)) { if (!new File(getFilesDir(), "state.json").renameTo(new File(dir, name))) return false; }
            else if (text == null || !writeRecord(dir, name, text.getBytes(StandardCharsets.UTF_8))) return false;
            File[] all = dir.listFiles((d, n) -> n.endsWith(".json"));
            if (all != null && all.length > 5) { java.util.Arrays.sort(all); for (int i = 0; i < all.length - 5; i++) all[i].delete(); }
            return true;
        }
        String loadDamaged() {
            String[] all = new File(getFilesDir(), "damaged").list((d, n) -> n.endsWith(".json")); if (all == null || all.length == 0) return null;
            java.util.Arrays.sort(all); return loadRecord("damaged/" + all[all.length - 1]);
        }
        /* ---------- updates: only when a grown-up asks (web/js/core/update.js) ---------- */
        /* APK_ONLY */boolean updateCheck() { if (!canSideloadUpdate()) return false; updPool.execute(MainActivity.this::updCheck); return true; }
        boolean updateInstall(String url, String sha) {
            if (!canSideloadUpdate() || !updBusy.compareAndSet(false, true)) return false;
            updPool.execute(MainActivity.this::updInstall); return true;
        }
        /* END_APK */String version() { try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return "android"; } }
        void haptic(String k) {
            Vibrator vb = getSystemService(Vibrator.class);
            if (vb == null || !vb.hasVibrator()) return;
            try {
                VibrationEffect ef;
                if ("success".equals(k)) ef = VibrationEffect.createWaveform(new long[]{0, 14, 70, 22}, new int[]{0, 140, 0, 220}, -1);
                else if (Build.VERSION.SDK_INT >= 29) ef = VibrationEffect.createPredefined("heavy".equals(k) ? VibrationEffect.EFFECT_HEAVY_CLICK : "click".equals(k) ? VibrationEffect.EFFECT_CLICK : VibrationEffect.EFFECT_TICK);
                else ef = VibrationEffect.createOneShot("heavy".equals(k) ? 30 : "click".equals(k) ? 16 : 8, VibrationEffect.DEFAULT_AMPLITUDE);
                vb.vibrate(ef);
            } catch (Exception ignored) { }
        }
        /* the page's theme, kept for the next launch's first frame (the bars alone can't tell: the sky screens use dark bars in either theme) */
        String lastTheme() { return getSharedPreferences("m", MODE_PRIVATE).getString("theme", ""); }
        void rememberTheme(String t) { if ("light".equals(t) || "dark".equals(t)) getSharedPreferences("m", MODE_PRIVATE).edit().putString("theme", t).apply(); }
        void setSystemBars(final boolean light) {
            ui.post(() -> {
                int bg = light ? 0xFFF6EFE0 : 0xFF07080D;
                root.setBackgroundColor(bg); if (web != null) web.setBackgroundColor(bg);
                if (Build.VERSION.SDK_INT >= 30) {
                    WindowInsetsController c = getWindow().getInsetsController();
                    if (c != null) c.setSystemBarsAppearance(light ? WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS : 0, WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);
                } else {
                    int f = View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION;
                    if (light) f |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                    getWindow().getDecorView().setSystemUiVisibility(f);
                }
            });
        }
        /* voice */
        void speak(String text, String lang, double rate, int n) { if (text != null) ui.post(() -> speakNow(text, lang, (float) rate, n)); }
        /* the languages the phone's voice can speak: "ar,en". Starting the voice takes a moment; the page hears onSpeakLangs then. */
        String speakLangs() { if (!ttsReady) { ui.post(() -> ensureTts(0, () -> { })); return ttsLangs; } return ttsLangs = ttsLangsNow(); }
        /* where a parent adds an Arabic voice: the phone's text-to-speech settings */
        void openVoiceSettings() { ui.post(() -> { try { startActivity(new Intent("com.android.settings.TTS_SETTINGS").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { try { startActivity(new Intent(android.provider.Settings.ACTION_SETTINGS)); } catch (Exception ignored) { } } }); }
        void speakStop() { ui.post(() -> { ttsThen = null; ttsWait = 0; if (tts != null && ttsReady) tts.stop(); }); }
        boolean recStart(String key) { return startRecording(key); }
        boolean micAllowed() { return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED; }
        void openAppSettings() { ui.post(() -> { try { startActivity(new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName()))); } catch (Exception ignored) { } }); }
        boolean recStop(String key) {
            synchronized (recLock) {
                if (key == null || key.isEmpty()) { stopRecording(); return false; }
                return recDst != null && recDst.getName().equals(key + ".m4a") && stopRecording(true);
            }
        }
        void audioKeep(final String json) {
            try {
                final long gen = audioGen.get();
                JSONArray a = new JSONArray(json); final int total = a.length(); if (total == 0) return;
                final java.util.concurrent.atomic.AtomicInteger done = new java.util.concurrent.atomic.AtomicInteger(), bad = new java.util.concurrent.atomic.AtomicInteger();
                for (int i = 0; i < total; i++) {
                    final String rel = a.getString(i);
                    audioPool.execute(() -> {
                        if (audioGen.get() != gen) return;
                        File got = cachedAudio(rel, gen);
                        if (audioGen.get() != gen) return;
                        if (got == null) bad.incrementAndGet();
                        int d = done.incrementAndGet();
                        if (d == total || d % 20 == 0) ui.post(() -> { if (audioGen.get() == gen) js("window.__native.onAudioKeep&&__native.onAudioKeep(" + d + "," + total + "," + bad.get() + ")"); });
                    });
                }
            } catch (Exception ignored) { }
        }
        String audioStats() {
            long bytes = 0; int n = 0; File[] fs = audioDir().listFiles();
            java.util.Map<Character, java.util.Map<Integer, Integer>> counts = new java.util.HashMap<>();
            if (fs != null) for (File f : fs) {
                if (!f.isFile()) continue;
                String nm = f.getName();
                long len = f.length(); if (len <= 0) continue;
                boolean okVerse = nm.matches("^[ha]_\\d{6}\\.mp3$");
                boolean okWord = !okVerse && nm.matches("^w_\\d{3}_\\d{3}_\\d{3}\\.mp3$");
                if (!okVerse && !okWord) continue;
                bytes += len; n++;
                char pfx = nm.charAt(0);
                int s = Integer.parseInt(nm.substring(2, 5));
                if (s >= 1 && s <= 114) {
                    java.util.Map<Integer, Integer> m = counts.get(pfx);
                    if (m == null) { m = new java.util.HashMap<>(); counts.put(pfx, m); }
                    Integer cur = m.get(s); m.put(s, cur == null ? 1 : cur + 1);
                }
            }
            try {
                JSONObject cObj = new JSONObject();
                for (java.util.Map.Entry<Character, java.util.Map<Integer, Integer>> e : counts.entrySet()) {
                    JSONObject sub = new JSONObject();
                    for (java.util.Map.Entry<Integer, Integer> se : e.getValue().entrySet()) sub.put(String.valueOf(se.getKey()), se.getValue());
                    cObj.put(String.valueOf(e.getKey()), sub);
                }
                return new JSONObject().put("bytes", bytes).put("files", n).put("counts", cObj).toString();
            } catch (Exception e) {
                return "{\"bytes\":" + bytes + ",\"files\":" + n + "}";
            }
        }
        void audioClear() { audioGen.incrementAndGet(); File[] fs = audioDir().listFiles(); if (fs != null) for (File f : fs) f.delete(); }
        String voiceList() {
            JSONArray a = new JSONArray(); File[] fs = voiceDir().listFiles();
            if (fs != null) for (File f : fs) if (f.getName().endsWith(".m4a")) a.put(f.getName().substring(0, f.getName().length() - 4));
            return a.toString();
        }
        /* which photos and recordings are in use, put aside, or missing (FamilyFiles.java and web/js/core/files.js) */
        String fileList() { try { return files().list().toString(); } catch (Exception e) { return null; } }
        String keepFiles(String want) { try { return files().keep(new JSONObject(want), System.currentTimeMillis()).toString(); } catch (Exception e) { return null; } }
        /* the widget and the reminder read this */
        void sync(String json) {
            getSharedPreferences("m", MODE_PRIVATE).edit().putString("config", json).apply();
            new Thread(() -> { Reminder.schedule(MainActivity.this); PathWidget.refresh(MainActivity.this); }).start();
        }
        boolean requestNotifications() {
            if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) { ui.post(() -> requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIF)); return false; }
            return true;
        }
        boolean pinWidget() {
            AppWidgetManager m = getSystemService(AppWidgetManager.class);
            return m != null && m.isRequestPinAppWidgetSupported() && m.requestPinAppWidget(new ComponentName(MainActivity.this, PathWidget.class), null, null);
        }
        void exportFile(String name, String text) {
            pendingExport = text;
            String low = name == null ? "" : name.toLowerCase(Locale.US);
            String mime = low.endsWith(".html") ? "text/html" : (low.endsWith(".txt") || low.endsWith(".md")) ? "text/plain" : low.endsWith(".csv") ? "text/csv" : "application/json";
            Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(mime).putExtra(Intent.EXTRA_TITLE, name);
            ui.post(() -> { try { startActivityForResult(i, REQ_EXPORT); } catch (Exception e) { toast("No file manager available"); } });
        }
        void shareFamily(final String json, final String want, final String name) {
            final String n = name != null && name.matches("Miftah-family[A-Za-z0-9._-]{0,60}\\.zip") ? name : "Miftah-family.zip";
            new Thread(() -> {
                try {
                    File dir = new File(getCacheDir(), "share"); dir.mkdirs();
                    FamilyFiles.Packed p = files().pack(new File(dir, n), json, new JSONObject(want));
                    Uri u = Uri.parse("content://" + getPackageName() + ".share/" + n);
                    Intent send = new Intent(Intent.ACTION_SEND).setType("application/zip").putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    ui.post(() -> { try { startActivity(Intent.createChooser(send, "Miftāḥ")); exported(true, n, p, null, true); } catch (Exception e) { exported(false, n, null, "noapp", true); } });
                } catch (FamilyFiles.Problem e) { exported(false, n, null, e.getMessage(), true); }
                catch (Exception | OutOfMemoryError e) { exported(false, n, null, "write", true); }
            }).start();
        }
        /* a picture for a homeschool group: the weekly card or a challenge result, made by the page, shared as a PNG with a caption */
        void shareImage(final String b64, final String caption, final String name) {
            new Thread(() -> {
                try {
                    File dir = new File(getCacheDir(), "share"); dir.mkdirs();
                    String n = (name == null || !name.matches("[A-Za-z0-9._-]{1,60}\\.png")) ? "Miftah-card.png" : name;
                    File f = new File(dir, n);
                    try (OutputStream os = new FileOutputStream(f)) { os.write(android.util.Base64.decode(b64, android.util.Base64.DEFAULT)); }
                    Uri u = Uri.parse("content://" + getPackageName() + ".share/" + n);
                    Intent send = new Intent(Intent.ACTION_SEND).setType("image/png").putExtra(Intent.EXTRA_STREAM, u).putExtra(Intent.EXTRA_TEXT, caption == null ? "" : caption).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    ui.post(() -> { try { startActivity(Intent.createChooser(send, "Share to my group")); } catch (Exception e) { toast("No way to share on this device"); } });
                } catch (Exception e) { ui.post(() -> toast("Could not prepare the picture")); }
            }).start();
        }
        /* a challenge pack: a tiny file, zipped like the family file so it opens with Miftah when tapped in a chat */
        void shareChallenge(final String json, final String caption) {
            new Thread(() -> {
                try {
                    File dir = new File(getCacheDir(), "share"); dir.mkdirs();
                    File f = new File(dir, "Miftah-challenge.zip");
                    try (java.util.zip.ZipOutputStream z = new java.util.zip.ZipOutputStream(new FileOutputStream(f))) { z.putNextEntry(new java.util.zip.ZipEntry("challenge.json")); z.write(json.getBytes(StandardCharsets.UTF_8)); z.closeEntry(); }
                    Uri u = Uri.parse("content://" + getPackageName() + ".share/Miftah-challenge.zip");
                    Intent send = new Intent(Intent.ACTION_SEND).setType("application/zip").putExtra(Intent.EXTRA_STREAM, u).putExtra(Intent.EXTRA_TEXT, caption == null ? "" : caption).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    ui.post(() -> { try { startActivity(Intent.createChooser(send, "Send to my group")); } catch (Exception e) { toast("No way to share on this device"); } });
                } catch (Exception e) { ui.post(() -> toast("Could not prepare the file")); }
            }).start();
        }
        void exportFamily(String name, String json, String want) {
            pendingFamily = new String[]{name, json, want};
            Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/zip").putExtra(Intent.EXTRA_TITLE, name);
            ui.post(() -> { try { startActivityForResult(i, REQ_FAMILY); } catch (Exception e) { pendingFamily = null; exported(false, name, null, "noapp", false); } });
        }
        boolean printPage(String name) { ui.post(() -> { try { printNow(name); } catch (Exception e) { toast("Printing is not available"); } }); return true; }
        boolean mediaPickType(String mime) {
            Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(mime == null || mime.isEmpty() ? "*/*" : mime);
            ui.post(() -> { try { startActivityForResult(i, REQ_MEDIA); } catch (Exception e) { toast("No file manager available"); } });
            return true;
        }
        boolean mediaPick() {
            Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*").putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"video/*", "audio/*", "image/*", "text/html"});
            ui.post(() -> { try { startActivityForResult(i, REQ_MEDIA); } catch (Exception e) { toast("No file manager available"); } });
            return true;
        }
        void mediaDelete(String ref) { if (ref != null && !ref.contains("/") && !ref.contains("..")) new File(mediaDir(), ref).delete(); }
        void importFile(boolean restore) {
            Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*").putExtra(Intent.EXTRA_MIME_TYPES,
                restore ? new String[]{"application/json", "text/plain", "application/octet-stream"} :
                new String[]{"application/zip", "application/x-zip-compressed", "application/json", "text/plain", "application/octet-stream"});
            ui.post(() -> { try { startActivityForResult(i, restore ? REQ_RESTORE : REQ_IMPORT); } catch (Exception e) { toast("No file manager available"); } });
        }
        /* ---------- phone and computer, on the home Wi-Fi (see Link.java and windows/app/src/link.rs) ---------- */
        private Link link() { if (lan == null) lan = new Link(MainActivity.this); return lan; }
        private String phoneName() { String m = Build.MODEL == null ? "Phone" : Build.MODEL; String b = Build.MANUFACTURER == null ? "" : Build.MANUFACTURER; return (m.toLowerCase(Locale.US).startsWith(b.toLowerCase(Locale.US)) ? m : (b.isEmpty() ? m : b.substring(0, 1).toUpperCase(Locale.US) + b.substring(1) + " " + m)); }
        String lanInfo() {
            try { JSONObject pc = link().paired(); JSONObject o = new JSONObject().put("paired", pc != null).put("last", link().last()).put("phone", phoneName()); if (pc != null) o.put("name", pc.optString("name")).put("ip", pc.optString("ip")); return o.toString(); }
            catch (Exception e) { return "{}"; }
        }
        void lanFind() {
            new Thread(() -> { final String r = link().find(2200).toString(); ui.post(() -> js("window.__native.onLanFound&&__native.onLanFound(" + r + ")")); }).start();
        }
        void lanPair(final String ip, final int port, final String pcId, final String code) {
            new Thread(() -> {
                String name = null, err = null;
                try { name = link().pair(ip, port > 0 ? port : Link.TCP, pcId, code, phoneName()); } catch (Exception e) { err = e.getMessage() == null ? "fail" : e.getMessage(); }
                final String n = name, er = err;
                ui.post(() -> js("window.__native.onLanPaired&&__native.onLanPaired(" + (n != null) + "," + JSONObject.quote(n == null ? "" : n) + "," + JSONObject.quote(er == null ? "" : er) + ")"));
            }).start();
        }
        void lanSync(final String state, final boolean quiet) {
            if (state == null || state.length() > FamilyFiles.MAX_RECORD) { ui.post(() -> js("window.__native.onLanSynced&&__native.onLanSynced(false,null,'fail',0,0," + quiet + ")")); return; }
            new Thread(() -> {
                Link.Result r = null; String err = null;
                try { r = link().sync(state, phoneName()); }
                catch (Exception | OutOfMemoryError e) { err = e.getMessage() == null ? "fail" : e.getMessage(); }
                final Link.Result fr = r; final String er = err;
                ui.post(() -> {
                    if (fr == null) js("window.__native.onLanSynced&&__native.onLanSynced(false,null," + JSONObject.quote(er) + ",0,0," + quiet + ")");
                    else js("window.__native.onLanSynced&&__native.onLanSynced(true," + JSONObject.quote(fr.state) + "," + JSONObject.quote(fr.name) + ",0,0," + quiet + ")");
                });
            }).start();
        }
        /* the photos and recordings of the joined record, one by one, each confirmed. Asking again carries on with what is missing. */
        void lanFiles(final String want, final boolean quiet) {
            new Thread(() -> {
                String said;
                try { said = link().files(new JSONObject(want), phoneName(), files(), (done, of) -> ui.post(() -> js("window.__native.onLanFile&&__native.onLanFile(" + done + "," + of + ")"))).toString(); }
                catch (Exception e) { said = "{\"why\":" + JSONObject.quote(e.getMessage() == null ? "fail" : e.getMessage()) + "}"; }
                final String out = said;
                ui.post(() -> js("window.__native.onLanFiles&&__native.onLanFiles(" + out + "," + quiet + ")"));
            }).start();
        }
        void lanForget() { link().forget(); }
        void lanProbe(final String ip) {
            new Thread(() -> { final String r = link().find(1500, ip).toString(); ui.post(() -> js("window.__native.onLanFound&&__native.onLanFound(" + r + ")")); }).start();
        }
        void openUrl(String url) { if (url != null && !url.isEmpty()) ui.post(() -> external(Uri.parse(url))); }
    }
}
