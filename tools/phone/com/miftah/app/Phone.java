package com.miftah.app;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;

/** The phone's own classes (Link.java, FamilyFiles.java), run on a computer and driven line by line by tools/files-check.js. One line in, one line of JSON out. */
public final class Phone {
    public static void main(String[] a) throws Exception {
        File root = new File(a[0]); FamilyFiles files = new FamilyFiles(root); android.content.Context c = new android.content.Context(); Link link = new Link(c);
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8)); java.io.PrintStream out = new java.io.PrintStream(System.out, true, "UTF-8");
        for (String line; (line = in.readLine()) != null; ) {
            JSONObject q = new JSONObject(line), r = new JSONObject();
            try {
                switch (q.getString("do")) {
                    case "pair": r.put("name", link.pair("127.0.0.1", q.optInt("port"), q.getString("id"), q.getString("code"), "Test phone")); break;
                    /* another address, or another computer, without pairing again */
                    case "move": { android.content.SharedPreferences p = c.getSharedPreferences("link", 0); JSONObject pc = new JSONObject(p.getString("pc", "{}")).put("port", q.optInt("port")); if (q.has("key")) pc.put("key", q.getString("key")).put("id", q.getString("id")); p.edit().putString("pc", pc.toString()).apply(); r.put("ok", 1); break; }
                    case "sync": { Link.Result s = link.sync(q.getString("state"), "Test phone"); r.put("state", s.state).put("name", s.name); break; }
                    case "files": r = link.files(new JSONObject(q.getString("want")), "Test phone", files, null); break;
                    case "keep": r = files.keep(new JSONObject(q.getString("want")), q.optLong("now", 0)); break;
                    case "erase": r.put("ok", files.eraseAside()); break;
                    case "list": r = files.list(); break;
                    case "tidy": FamilyFiles.tidy(root, new File(root, "cache"), q.optLong("now", 0)); break;
                    case "pack": { FamilyFiles.Packed p = files.pack(new File(q.getString("to")), wide(q.getString("json"), q.optInt("times", 1)), new JSONObject(q.getString("want"))); r.put("files", p.files).put("bytes", p.bytes); break; }
                    /* the same check a finished family file gets, on a file the test has damaged */
                    case "whole": { java.util.Map<String, Long> l = new java.util.HashMap<>(); JSONObject m = new JSONObject(q.getString("lens")); for (String k : q.getString("names").split("\\|")) l.put(k, m.optLong(k, -1)); FamilyFiles.whole(new File(q.getString("file")), q.getString("json").getBytes(StandardCharsets.UTF_8), l); break; }
                    case "limits": r.put("record", FamilyFiles.MAX_RECORD).put("file", FamilyFiles.MAX_FILE).put("family", FamilyFiles.MAX_FAMILY).put("files", FamilyFiles.MAX_FILES).put("aside", FamilyFiles.ASIDE_MS); break;
                    case "memory": { Runtime t = Runtime.getRuntime(); r.put("max", t.maxMemory()); break; }
                    default: r.put("error", "?");
                }
            } catch (Exception | OutOfMemoryError e) { r = new JSONObject().put("error", e instanceof OutOfMemoryError ? "memory" : String.valueOf(e.getMessage())); }
            out.println(r);
        }
    }
    private static String wide(String s, int times) { StringBuilder b = new StringBuilder(); for (int i = 0; i < times; i++) b.append(s); return b.toString(); }
    private Phone() { }
}
