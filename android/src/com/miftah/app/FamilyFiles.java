package com.miftah.app;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.zip.ZipEntry;
import java.util.zip.ZipFile;
import java.util.zip.ZipOutputStream;

/**
 * The family's photos, videos, simulations and recordings: which are in use, which are put aside, and how they travel.
 * The page knows which files the record still uses (web/js/core/files.js) and says so with keepFiles. A child's recording or a photo that is
 * no longer used is moved to aside/ for thirty days, then erased. Only files in use are ever put in a family file or sent to the computer.
 * The computer's side is windows/app/src/files.rs: the same rules, the same limits. Nothing here needs Android, so tools/files-check.js runs it as it is.
 */
final class FamilyFiles {
    /* one set of limits for the phone and the computer (tools/files-check.js compares them) */
    static final long MAX_RECORD = 60_000_000L, MAX_FILE = 1024L * 1024 * 1024, MAX_FAMILY = 2048L * 1024 * 1024;
    static final int MAX_FILES = 5000;
    static final long DAY = 86_400_000L, ASIDE_MS = 30 * DAY;

    /** a reason the page can put into words: record, size, space, missing, write, check */
    static final class Problem extends IOException { Problem(String why) { super(why); } }

    final File media, voice, aside;
    private static final Object MOVING = new Object();
    FamilyFiles(File root) { media = dir(root, "media"); voice = dir(root, "voice"); aside = dir(root, "aside"); }
    private static File dir(File root, String n) { File d = new File(root, n); d.mkdirs(); return d; }

    /* ---------- names ---------- */
    private static final Set<String> KINDS = new HashSet<>(Arrays.asList("mp4", "webm", "mov", "m4v", "mkv", "3gp", "mp3", "m4a", "ogg", "opus", "wav", "aac",
        "png", "jpg", "jpeg", "webp", "gif", "bmp", "html", "htm"));
    static boolean plain(String n) { return n != null && !n.isEmpty() && n.length() <= 120 && !n.contains("/") && !n.contains("\\") && !n.contains("..") && n.indexOf('\0') < 0; }
    static String ext(String n) { int dot = n.lastIndexOf('.'); return dot <= 0 ? "" : n.substring(dot + 1).toLowerCase(Locale.US); }
    static boolean mediaName(String n) { return plain(n) && KINDS.contains(ext(n)); }
    static boolean voiceName(String n) { return plain(n) && ext(n).equals("m4a"); }
    /** a child's own recitation, by its name: only these are ever put aside. A parent's voice stays until it is recorded over. */
    static boolean childs(String n) { String l = n.toLowerCase(Locale.US); return l.startsWith("take_") || l.startsWith("rec_"); }

    static Map<String, Long> sizes(File dir) {
        Map<String, Long> out = new HashMap<>(); File[] fs = dir.listFiles();
        if (fs != null) for (File f : fs) if (f.isFile() && !f.getName().endsWith(".tmp") && !f.getName().endsWith(".part")) out.put(f.getName(), f.length());
        return out;
    }
    static List<String> names(JSONObject want, String kind) throws JSONException {
        List<String> out = new ArrayList<>(); JSONArray a = want.getJSONArray(kind);
        for (int i = 0; i < a.length(); i++) out.add(a.getString(i));
        return out;
    }
    private static Set<String> low(List<String> l) { Set<String> s = new HashSet<>(); for (String n : l) s.add(n.toLowerCase(Locale.US)); return s; }

    /* ---------- in use, and put aside ---------- */
    /* aside/<when>-m-<name> or <when>-v-<name>: the name says everything, so there is no list to lose */
    private static final class Aside { File file; long at; boolean media; String name; }
    private List<Aside> asides() {
        List<Aside> out = new ArrayList<>(); File[] fs = aside.listFiles();
        if (fs != null) for (File f : fs) {
            String[] p = f.getName().split("-", 3);
            if (!f.isFile() || p.length != 3 || !p[0].matches("\\d{1,15}") || !(p[1].equals("m") || p[1].equals("v"))) continue;
            Aside a = new Aside(); a.file = f; a.at = Long.parseLong(p[0]); a.media = p[1].equals("m"); a.name = p[2]; out.add(a);
        }
        out.sort((x, y) -> Long.compare(y.at, x.at));
        return out;
    }
    private JSONObject asideNote() throws JSONException {
        List<Aside> l = asides(); long bytes = 0; for (Aside a : l) bytes += a.file.length();
        return new JSONObject().put("files", l.size()).put("bytes", bytes).put("first", l.isEmpty() ? 0 : l.get(l.size() - 1).at);
    }
    JSONObject list() throws JSONException { return new JSONObject().put("media", new JSONObject(sizes(media))).put("voice", new JSONObject(sizes(voice))).put("aside", asideNote()); }

    /** What is in use stays, or comes back; the rest is put aside; what has been aside for thirty days is erased. */
    JSONObject keep(JSONObject want, long now) throws JSONException {
        synchronized (MOVING) {
            int moved = 0, back = 0, erased = 0;
            for (int k = 0; k < 2; k++) {
                boolean m = k == 0; File dir = m ? media : voice;
                Set<String> used = low(names(want, m ? "media" : "voice")), here = new HashSet<>();
                for (String n : sizes(dir).keySet()) {
                    String l = n.toLowerCase(Locale.US);
                    if (used.contains(l) || (!m && !childs(n))) { here.add(l); continue; }
                    if (new File(dir, n).renameTo(new File(aside, now + (m ? "-m-" : "-v-") + n))) moved++;
                }
                for (Aside a : asides()) {
                    String l = a.name.toLowerCase(Locale.US);
                    if (a.media != m || !used.contains(l) || here.contains(l) || !plain(a.name)) continue;
                    if (a.file.renameTo(new File(dir, a.name))) { back++; here.add(l); }
                }
            }
            for (Aside a : asides()) {
                /* put aside while the clock was ahead: its thirty days start today */
                if (a.at > now + DAY) a.file.renameTo(new File(aside, now + (a.media ? "-m-" : "-v-") + a.name));
                else if (now > a.at + ASIDE_MS && a.file.delete()) erased++;
            }
            return asideNote().put("moved", moved).put("back", back).put("erased", erased);
        }
    }
    boolean eraseAside() { synchronized (MOVING) { boolean ok = true; for (Aside a : asides()) ok &= a.file.delete(); return ok; } }

    /** Left behind when the app was closed in the middle of something: pieces of a copy, and family files already handed over. */
    static void tidy(File root, File cache, long now) {
        for (File d : new File[]{new File(root, "media"), new File(root, "voice")}) {
            File[] fs = d.listFiles(); if (fs != null) for (File f : fs) if (f.getName().endsWith(".tmp") && now - f.lastModified() > DAY) f.delete();
        }
        File[] fs = cache.listFiles();
        if (fs != null) for (File f : fs) {
            if (now - f.lastModified() <= DAY) continue;
            if (f.getName().startsWith("family-export-")) f.delete();
            if (f.getName().startsWith("family-stage-")) { File[] in = f.listFiles(); if (in != null) for (File x : in) x.delete(); f.delete(); }
        }
        fs = new File(cache, "share").listFiles();
        if (fs != null) for (File f : fs) if (f.getName().startsWith("Miftah-family") && now - f.lastModified() > DAY) f.delete();
    }

    /* ---------- the family file: the record, with the files the page asks for. The same zip the computer makes ---------- */
    static final class Packed { int files; long bytes; }
    Packed pack(File to, String json, JSONObject want) throws IOException, JSONException {
        byte[] record = json.getBytes(StandardCharsets.UTF_8);
        if (record.length > MAX_RECORD) throw new Problem("record");
        Map<String, File> parts = new java.util.LinkedHashMap<>(); Map<String, Long> lens = new HashMap<>(); long total = 0;
        for (String kind : new String[]{"media", "voice"}) for (String n : names(want, kind)) {
            File f = new File(kind.equals("media") ? media : voice, n);
            if (!plain(n) || !f.isFile()) throw new Problem("missing");
            parts.put(kind + "/" + n, f); lens.put(kind + "/" + n, f.length()); total += f.length();
        }
        if (parts.size() + 1 > MAX_FILES || total > MAX_FAMILY) throw new Problem("size");
        if (total + record.length > to.getAbsoluteFile().getParentFile().getUsableSpace()) throw new Problem("space");
        boolean ok = false;
        try {
            FileOutputStream raw = new FileOutputStream(to);
            try (ZipOutputStream z = new ZipOutputStream(new java.io.BufferedOutputStream(raw, 65536))) {
                z.putNextEntry(new ZipEntry("family.json")); z.write(record); z.closeEntry();
                z.setLevel(java.util.zip.Deflater.NO_COMPRESSION);   /* photos, videos and recordings are already small */
                byte[] b = new byte[65536];
                for (Map.Entry<String, File> p : parts.entrySet()) {
                    z.putNextEntry(new ZipEntry(p.getKey())); long len = 0;
                    try (InputStream in = new FileInputStream(p.getValue())) { int n; while ((n = in.read(b)) > 0) { z.write(b, 0, n); len += n; } }
                    if (len != lens.get(p.getKey())) throw new Problem("missing");
                    z.closeEntry();
                }
                z.finish(); z.flush(); raw.getFD().sync();
            }
            whole(to, record, lens);
            ok = true;
        } catch (Problem e) { throw e; }
        catch (IOException e) { throw new Problem(to.getAbsoluteFile().getParentFile().getUsableSpace() < 1024 * 1024 ? "space" : "write"); }
        finally { if (!ok) to.delete(); }
        Packed p = new Packed(); p.files = parts.size(); p.bytes = total; return p;
    }
    /** The finished file is opened again and read to the end, the way another device will read it, before anyone is told it is saved. */
    static void whole(File f, byte[] record, Map<String, Long> lens) throws IOException {
        try (ZipFile z = new ZipFile(f)) {
            if (z.size() != lens.size() + 1) throw new Problem("check");
            java.util.Enumeration<? extends ZipEntry> all = z.entries(); byte[] b = new byte[65536];
            while (all.hasMoreElements()) {
                ZipEntry e = all.nextElement(); boolean json = e.getName().equals("family.json"); Long want = json ? Long.valueOf(record.length) : lens.get(e.getName());
                java.util.zip.CRC32 crc = new java.util.zip.CRC32(); long len = 0;
                try (InputStream in = z.getInputStream(e)) {
                    int n;
                    while ((n = in.read(b)) > 0) {
                        if (json) for (int i = 0; i < n; i++) if (len + i >= record.length || record[(int) len + i] != b[i]) throw new Problem("check");
                        crc.update(b, 0, n); len += n;
                    }
                }
                if (want == null || len != want || crc.getValue() != e.getCrc()) throw new Problem("check");
            }
        } catch (Problem e) { throw e; }
        catch (IOException e) { throw new Problem("check"); }
    }
    /** the same bytes twice over: what was written to the place the parent chose is read back and compared with the copy that was checked */
    static boolean same(InputStream a, InputStream b) throws IOException {
        byte[] x = new byte[65536], y = new byte[65536];
        while (true) {
            int n = fill(a, x), m = fill(b, y);
            if (n != m) return false;
            for (int i = 0; i < n; i++) if (x[i] != y[i]) return false;
            if (n < x.length) return true;
        }
    }
    private static int fill(InputStream in, byte[] b) throws IOException { int at = 0, n; while (at < b.length && (n = in.read(b, at, b.length - at)) > 0) at += n; return at; }
}
