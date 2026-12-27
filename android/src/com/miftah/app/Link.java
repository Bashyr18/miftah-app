package com.miftah.app;

import android.content.Context;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.DataInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.InterfaceAddress;
import java.net.NetworkInterface;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import javax.crypto.Cipher;
import javax.crypto.Mac;

import javax.crypto.spec.IvParameterSpec;

import javax.crypto.spec.SecretKeySpec;

/**
 * The phone's side of "Phone and computer": finds Miftah for Windows on the home Wi-Fi, pairs with its one-time code,
 * and joins records with it. See windows/app/src/link.rs for the MFT2 wire format.
 * Nothing here ever reaches the internet: only private addresses on the local network.
 */
final class Link {
    static final int TCP = 47731, UDP = 47732;
    static final byte PAIR = 1, HELLO = 2, GET = 3, PUT = 4, SYNC = 5;
    static final byte FULL = 5, KIND = 6;   /* why a file was not kept: no room, or not a kind the computer can use */
    /* what an app from before 2.11 can take */
    static final long OLD_FILE = 200L * 1024 * 1024;
    static final int PIECE = 65536;

    private final Context c;
    Link(Context c) { this.c = c; }
    private SharedPreferences prefs() { return c.getSharedPreferences("link", Context.MODE_PRIVATE); }

    String devId() {
        String id = prefs().getString("dev", null);
        if (id == null) { byte[] b = new byte[8]; new SecureRandom().nextBytes(b); id = hex(b); prefs().edit().putString("dev", id).apply(); }
        return id;
    }
    JSONObject paired() { try { JSONObject pc = new JSONObject(prefs().getString("pc", "{}")); return pc.optInt("protocol") == 2 ? pc : null; } catch (Exception e) { return null; } }
    void forget() { prefs().edit().remove("pc").apply(); }

    /* ---------- the seal ---------- */
    static byte[] sub(byte[] key, String label, byte[]... fields) throws Exception {
        Mac m = Mac.getInstance("HmacSHA256"); m.init(new SecretKeySpec(key, "HmacSHA256"));
        m.update(label.getBytes(StandardCharsets.US_ASCII));
        for (byte[] field : fields) m.update(field);
        return m.doFinal();
    }
    static byte[] pairKey(String code, String pcId) throws Exception {
        return sub(code.getBytes(StandardCharsets.US_ASCII), "miftah-v2/pair/" + pcId);
    }
    static byte[] close(byte[] key, byte[] plain) throws Exception {
        byte[] iv = new byte[16]; new SecureRandom().nextBytes(iv);
        Cipher ci = Cipher.getInstance("AES/CBC/PKCS5Padding"); ci.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(sub(key, "miftah-enc"), "AES"), new IvParameterSpec(iv));
        byte[] ct = ci.doFinal(plain);
        Mac m = Mac.getInstance("HmacSHA256"); m.init(new SecretKeySpec(sub(key, "miftah-mac"), "HmacSHA256")); m.update(iv); m.update(ct);
        byte[] mac = m.doFinal(), out = new byte[16 + ct.length + 32];
        System.arraycopy(iv, 0, out, 0, 16); System.arraycopy(ct, 0, out, 16, ct.length); System.arraycopy(mac, 0, out, 16 + ct.length, 32);
        return out;
    }
    static byte[] open(byte[] key, byte[] body) throws Exception {
        if (body == null || body.length < 64) return null;
        Mac m = Mac.getInstance("HmacSHA256"); m.init(new SecretKeySpec(sub(key, "miftah-mac"), "HmacSHA256")); m.update(body, 0, body.length - 32);
        byte[] mac = m.doFinal(), got = new byte[32]; System.arraycopy(body, body.length - 32, got, 0, 32);
        if (!MessageDigest.isEqual(mac, got)) return null;
        Cipher ci = Cipher.getInstance("AES/CBC/PKCS5Padding"); ci.init(Cipher.DECRYPT_MODE, new SecretKeySpec(sub(key, "miftah-enc"), "AES"), new IvParameterSpec(body, 0, 16));
        return ci.doFinal(body, 16, body.length - 48);
    }

    /* ---------- one request, one answer ---------- */
    static final class Answer { int status; byte[] body; }
    /** A connection the computer has proved it owns the key for. A sealed body goes out, and one comes back, a piece at a time: a long video never has to fit in memory. */
    private final class Talk implements AutoCloseable {
        final Socket s = new Socket(); final OutputStream out; final DataInputStream in; byte[] request, response; int status;
        Talk(String ip, int port, byte type, byte[] key, int timeout) throws Exception {
            InetAddress address = InetAddress.getByName(ip);
            if (!privateIp(address)) throw new Exception("home");
            try {
                s.connect(new InetSocketAddress(address, port), 2500); s.setSoTimeout(timeout);
                out = s.getOutputStream(); in = new DataInputStream(s.getInputStream());
                byte[] id = devId().getBytes(StandardCharsets.US_ASCII);
                ByteArrayOutputStream h = new ByteArrayOutputStream();
                h.write("MFT2".getBytes(StandardCharsets.US_ASCII)); h.write(type); h.write(id.length); h.write(id);
                byte[] clientNonce = new byte[32]; new SecureRandom().nextBytes(clientNonce); h.write(clientNonce);
                byte[] header = h.toByteArray(); out.write(header); out.flush();
                status = in.readUnsignedByte(); if (status != 0) return;
                byte[] nonce = new byte[32], tag = new byte[32]; in.readFully(nonce); in.readFully(tag);
                request = sub(key, "miftah-v2/request", nonce, header);
                response = sub(key, "miftah-v2/response", nonce, header);
                if (!MessageDigest.isEqual(tag, sub(response, "challenge"))) throw new Exception(type == PAIR ? "code" : "fail");
            } catch (Exception e) { s.close(); throw e; }
        }
        /** the words before the file, then the file (none for an ordinary message) */
        void send(byte[] words, File file) throws Exception {
            long plain = words.length + (file == null ? 0 : file.length()), sealed = 16 + (plain / 16 + 1) * 16 + 32;
            if (sealed > Integer.MAX_VALUE) throw new Exception("size");
            byte[] length = java.nio.ByteBuffer.allocate(4).putInt((int) sealed).array(), iv = new byte[16]; new SecureRandom().nextBytes(iv);
            out.write(length); out.write(sub(request, "length", length));
            Cipher ci = Cipher.getInstance("AES/CBC/PKCS5Padding"); ci.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(sub(request, "miftah-enc"), "AES"), new IvParameterSpec(iv));
            Mac m = Mac.getInstance("HmacSHA256"); m.init(new SecretKeySpec(sub(request, "miftah-mac"), "HmacSHA256"));
            m.update(iv); out.write(iv);
            seal(ci.update(words), m); long left = plain - words.length;
            if (file != null) try (InputStream f = new java.io.FileInputStream(file)) {
                byte[] b = new byte[PIECE]; int n;
                while (left > 0 && (n = f.read(b, 0, (int) Math.min(PIECE, left))) > 0) { seal(ci.update(b, 0, n), m); left -= n; }
            }
            if (left != 0) throw new Exception("fail");   /* the file changed while it was being read */
            seal(ci.doFinal(), m); out.write(m.doFinal()); out.flush();
        }
        private void seal(byte[] ct, Mac m) throws Exception { if (ct == null || ct.length == 0) return; m.update(ct); out.write(ct); }
        /** the length of the sealed answer, or -1 with the reason in status */
        int answer(long max) throws Exception {
            status = in.readUnsignedByte(); if (status != 0) return -1;
            byte[] length = new byte[4], tag = new byte[32]; in.readFully(length); in.readFully(tag);
            int len = java.nio.ByteBuffer.wrap(length).getInt();
            if (len < 64 || len % 16 != 0 || len > max || !MessageDigest.isEqual(tag, sub(response, "length", length))) throw new Exception("fail");
            return len;
        }
        /** the answer, opened into a file. Nothing of it may be used unless this returns: the seal is proved last. */
        long into(int len, FileOutputStream to) throws Exception {
            byte[] iv = new byte[16], b = new byte[PIECE]; in.readFully(iv);
            Cipher ci = Cipher.getInstance("AES/CBC/PKCS5Padding"); ci.init(Cipher.DECRYPT_MODE, new SecretKeySpec(sub(response, "miftah-enc"), "AES"), new IvParameterSpec(iv));
            Mac m = Mac.getInstance("HmacSHA256"); m.init(new SecretKeySpec(sub(response, "miftah-mac"), "HmacSHA256")); m.update(iv);
            long left = len - 48, bytes = 0;
            while (left > 0) {
                int n = in.read(b, 0, (int) Math.min(PIECE, left)); if (n < 0) throw new java.io.EOFException();
                left -= n; m.update(b, 0, n); byte[] p = ci.update(b, 0, n); if (p != null) { to.write(p); bytes += p.length; }
            }
            byte[] tag = new byte[32]; in.readFully(tag);
            if (!MessageDigest.isEqual(tag, m.doFinal())) throw new Exception("fail");
            byte[] p = ci.doFinal(); to.write(p); return bytes + p.length;
        }
        @Override public void close() { try { s.close(); } catch (Exception ignored) { } }
    }
    private Answer ask(String ip, int port, byte type, byte[] key, byte[] plain, int timeout) throws Exception {
        try (Talk t = new Talk(ip, port, type, key, timeout)) {
            Answer a = new Answer(); a.status = t.status; if (a.status != 0) return a;
            t.send(plain, null);
            int len = t.answer(type == SYNC ? 64L * 1024 * 1024 : type == HELLO ? 4 * 1024 * 1024 : 16 * 1024);
            a.status = t.status; if (len < 0) return a;
            byte[] body = new byte[len]; t.in.readFully(body);
            a.body = open(t.response, body); if (a.body == null) throw new Exception("fail");
            return a;
        }
    }

    /* ---------- finding the computer ---------- */
    static boolean privateIp(InetAddress a) {
        byte[] b = a.getAddress(); if (b.length != 4) return false; int x = b[0] & 255, y = b[1] & 255;
        return x == 10 || (x == 172 && y >= 16 && y < 32) || (x == 192 && y == 168) || (x == 169 && y == 254) || x == 127;
    }
    JSONArray find(int ms) { return find(ms, null); }
    /** the computer at one address the parent typed, or every computer answering a broadcast */
    JSONArray find(int ms, String only) {
        JSONArray out = new JSONArray(); Set<String> seen = new HashSet<>();
        try (DatagramSocket s = new DatagramSocket()) {
            s.setBroadcast(true); s.setSoTimeout(250);
            byte[] q = "MFT2?".getBytes(StandardCharsets.US_ASCII);
            List<InetAddress> to = new ArrayList<>();
            if (only != null) { InetAddress one = InetAddress.getByName(only); if (!privateIp(one)) return out; to.add(one); } else to.add(InetAddress.getByName("255.255.255.255"));
            if (only == null) for (NetworkInterface ni : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!ni.isUp() || ni.isLoopback()) continue;
                for (InterfaceAddress ia : ni.getInterfaceAddresses()) if (ia.getBroadcast() != null && ia.getAddress() instanceof Inet4Address) to.add(ia.getBroadcast());
            }
            long end = System.currentTimeMillis() + ms, next = 0;
            byte[] buf = new byte[2048];
            while (System.currentTimeMillis() < end) {
                if (System.currentTimeMillis() >= next) { for (InetAddress a : to) try { s.send(new DatagramPacket(q, q.length, a, UDP)); } catch (Exception ignored) { } next = System.currentTimeMillis() + 600; }
                try {
                    DatagramPacket p = new DatagramPacket(buf, buf.length); s.receive(p);
                    String m = new String(p.getData(), 0, p.getLength(), StandardCharsets.UTF_8);
                    if (!m.startsWith("MFT2!") || !privateIp(p.getAddress())) continue;
                    JSONObject card = new JSONObject(m.substring(5)); String id = card.optString("id");
                    if (id.isEmpty() || !seen.add(id)) continue;
                    card.put("ip", p.getAddress().getHostAddress()); out.put(card);
                } catch (java.net.SocketTimeoutException ignored) { }
            }
        } catch (Exception ignored) { }
        return out;
    }

    /* ---------- pairing ---------- */
    /** returns the computer's name, or throws with a reason the page can show */
    String pair(String ip, int port, String pcId, String code, String phoneName) throws Exception {
        if (!code.matches("[a-f0-9]{32}") || !pcId.matches("[a-f0-9]{16}")) throw new Exception("code");
        byte[] pk = pairKey(code, pcId);
        JSONObject me = new JSONObject().put("name", phoneName);
        Answer a = ask(ip, port, PAIR, pk, me.toString().getBytes(StandardCharsets.UTF_8), 20000);
        if (a.status == 2) throw new Exception("code");
        if (a.status == 4) throw new Exception("locked");
        if (a.status != 0) throw new Exception("fail");
        JSONObject r = new JSONObject(new String(a.body, StandardCharsets.UTF_8));
        if (!pcId.equals(r.getString("id")) || java.util.Base64.getDecoder().decode(r.getString("key")).length != 32) throw new Exception("fail");
        JSONObject pc = new JSONObject().put("id", pcId).put("name", r.optString("name", "Computer")).put("key", r.getString("key")).put("ip", ip).put("port", port).put("protocol", 2);
        prefs().edit().putString("pc", pc.toString()).apply();
        return pc.getString("name");
    }

    /* ---------- joining records ---------- */
    static final class Result { String state; String name; }
    /** the computer, found and greeted: what it is called, and which files it has */
    private final class Home { String ip; int port; byte[] key; JSONObject says; String name; }
    private Home home(String phoneName) throws Exception {
        JSONObject pc = paired(); if (pc == null) throw new Exception("unpaired");
        Home h = new Home(); h.key = java.util.Base64.getDecoder().decode(pc.getString("key"));
        if (h.key.length != 32) throw new Exception("forgotten");
        h.ip = pc.optString("ip"); h.port = pc.optInt("port", TCP);
        byte[] me = new JSONObject().put("name", phoneName).put("v", 3).toString().getBytes(StandardCharsets.UTF_8);
        Answer hello;
        try { hello = ask(h.ip, h.port, HELLO, h.key, me, 8000); }
        catch (Exception first) {
            /* the computer may have a new address since last time: look for it by its id */
            JSONArray found = find(1600); String nip = null;
            for (int i = 0; i < found.length(); i++) if (found.getJSONObject(i).optString("id").equals(pc.getString("id"))) { nip = found.getJSONObject(i).getString("ip"); h.port = found.getJSONObject(i).optInt("port", TCP); }
            if (nip == null) throw new Exception("away");
            h.ip = nip; pc.put("ip", nip).put("port", h.port); prefs().edit().putString("pc", pc.toString()).apply();
            hello = ask(h.ip, h.port, HELLO, h.key, me, 8000);
        }
        if (hello.status == 1) throw new Exception("forgotten");
        if (hello.status != 0) throw new Exception("fail");
        h.says = new JSONObject(new String(hello.body, StandardCharsets.UTF_8)); h.name = h.says.optString("name", pc.optString("name"));
        return h;
    }
    /** The two records become one. The files follow in files(), once the joined record is saved and says which are in use. */
    Result sync(String state, String phoneName) throws Exception {
        Home h = home(phoneName);
        Answer s = ask(h.ip, h.port, SYNC, h.key, state.getBytes(StandardCharsets.UTF_8), 90000);
        if (s.status != 0) throw new Exception("fail");
        Result res = new Result(); res.name = h.name; res.state = new String(s.body, StandardCharsets.UTF_8);
        prefs().edit().putLong("last", System.currentTimeMillis()).apply();
        return res;
    }

    /* ---------- the files ---------- */
    interface Progress { void at(int done, int of); }
    private static Set<String> set(JSONArray a) throws Exception { Set<String> s = new java.util.LinkedHashSet<>(); if (a != null) for (int i = 0; i < a.length(); i++) s.add(a.getString(i)); return s; }
    /** Sends what the computer lacks and fetches what this phone lacks, of the files the record uses. Every file counts only when the other side
     *  says it is on its disk; whatever did not arrive is returned by name with the reason, and asking again carries on from there. */
    JSONObject files(JSONObject want, String phoneName, FamilyFiles files, Progress progress) throws Exception {
        Home h = home(phoneName); boolean old = h.says.optInt("v", 2) < 3;
        long max = old ? OLD_FILE : Math.min(FamilyFiles.MAX_FILE, h.says.optLong("max", FamilyFiles.MAX_FILE)), room = h.says.optLong("free", Long.MAX_VALUE);
        JSONArray left = new JSONArray(); int got = 0, sent = 0, at = 0, lost = 0;
        List<String[]> jobs = new ArrayList<>(), unproved = new ArrayList<>();
        for (String kind : new String[]{"voice", "media"}) {
            File dir = kind.equals("media") ? files.media : files.voice;
            Set<String> use = set(want.optJSONArray(kind)), there = set(h.says.optJSONArray(kind)), here = FamilyFiles.sizes(dir).keySet();
            for (String n : use) if (here.contains(n) && !there.contains(n)) jobs.add(new String[]{"put", kind, n});
            /* a parent's own voice is wanted even if this phone's record has never heard of it. A child's recording only if the record uses it. */
            for (String n : there) if (!here.contains(n) && (kind.equals("media") ? FamilyFiles.mediaName(n) : FamilyFiles.voiceName(n)) && (use.contains(n) || (kind.equals("voice") && !FamilyFiles.childs(n)))) jobs.add(new String[]{"get", kind, n});
        }
        for (String[] j : jobs) {
            File f = new File(j[1].equals("media") ? files.media : files.voice, j[2]); boolean put = j[0].equals("put"); String why = null;
            if (progress != null) progress.at(at++, jobs.size());
            if (lost >= 2) why = "away";   /* the computer has gone: do not wait for every file in turn */
            else try {
                why = put ? put(h, j[1], f, max, room) : get(h, j[1], f);
                lost = 0;
                if (why == null && put) { room -= f.length(); if (old) unproved.add(j); else sent++; } else if (why == null) got++;
            } catch (Exception e) { why = "away"; lost++; }
            if (why != null) left.put(new JSONObject().put("k", j[1]).put("n", j[2]).put("to", put ? 1 : 0).put("w", why));
        }
        /* an older app answers "ok" even when it could not write the file, so it is asked again what it has */
        if (!unproved.isEmpty()) {
            JSONObject now = null; try { now = home(phoneName).says; } catch (Exception ignored) { }
            for (String[] j : unproved) if (now != null && set(now.optJSONArray(j[1])).contains(j[2])) sent++; else left.put(new JSONObject().put("k", j[1]).put("n", j[2]).put("to", 1).put("w", now == null ? "away" : "fail"));
        }
        if (progress != null) progress.at(jobs.size(), jobs.size());
        return new JSONObject().put("name", h.name).put("got", got).put("sent", sent).put("left", left);
    }
    private String put(Home h, String kind, File f, long max, long room) throws Exception {
        long len = f.length();
        if (len > max) return max == OLD_FILE ? "old" : "big";
        if (len > room) return "full";
        byte[] head = new JSONObject().put("kind", kind).put("name", f.getName()).toString().getBytes(StandardCharsets.UTF_8);
        try (Talk t = new Talk(h.ip, h.port, PUT, h.key, 60000)) {
            if (t.status != 0) return "fail";
            t.send(java.nio.ByteBuffer.allocate(4 + head.length).putInt(head.length).put(head).array(), f);
            int n = t.answer(16 * 1024);
            if (n < 0) return t.status == FULL ? "full" : t.status == KIND ? "kind" : "fail";
            byte[] body = new byte[n]; t.in.readFully(body); body = open(t.response, body); if (body == null) return "fail";
            String said = new String(body, StandardCharsets.UTF_8);
            if (!said.startsWith("{")) return null;   /* an older app: proved afterwards */
            return new JSONObject(said).optLong("bytes", -1) == len || !FamilyFiles.childs(f.getName()) && kind.equals("voice") ? null : "fail";
        }
    }
    private String get(Home h, String kind, File f) throws Exception {
        File tmp = new File(f.getParentFile(), f.getName() + ".tmp");
        try (Talk t = new Talk(h.ip, h.port, GET, h.key, 60000)) {
            if (t.status != 0) return "fail";
            t.send(new JSONObject().put("kind", kind).put("name", f.getName()).toString().getBytes(StandardCharsets.UTF_8), null);
            int len = t.answer(FamilyFiles.MAX_FILE + 1024);
            if (len < 0) return "fail";
            if (len > f.getParentFile().getUsableSpace()) return "space";
            try (FileOutputStream o = new FileOutputStream(tmp)) { t.into(len, o); o.getFD().sync(); }
            return tmp.renameTo(f) ? null : "fail";
        } finally { tmp.delete(); }
    }
    long last() { return prefs().getLong("last", 0); }

    private static String hex(byte[] b) { StringBuilder s = new StringBuilder(); for (byte x : b) s.append(String.format("%02x", x)); return s.toString(); }
}
