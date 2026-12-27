package org.json;
import java.util.LinkedHashMap;
import java.util.Map;
/** Just enough of Android's own JSON for tools/files-check.js to run the phone's classes on a computer. */
public class JSONObject {
    final Map<String, Object> m = new LinkedHashMap<>();
    public JSONObject() { }
    public JSONObject(Map<?, ?> from) { for (Map.Entry<?, ?> e : from.entrySet()) m.put(String.valueOf(e.getKey()), e.getValue()); }
    public JSONObject(String s) throws JSONException { Object o = new Reader(s).value(); if (!(o instanceof JSONObject)) throw new JSONException("not an object"); m.putAll(((JSONObject) o).m); }
    public JSONObject put(String k, Object v) throws JSONException { m.put(k, v); return this; }
    public JSONObject put(String k, int v) throws JSONException { m.put(k, (long) v); return this; }
    public JSONObject put(String k, long v) throws JSONException { m.put(k, v); return this; }
    public boolean has(String k) { return m.containsKey(k); }
    public String optString(String k) { return optString(k, ""); }
    public String optString(String k, String d) { Object o = m.get(k); return o == null ? d : String.valueOf(o); }
    public String getString(String k) throws JSONException { if (!m.containsKey(k)) throw new JSONException("no " + k); return String.valueOf(m.get(k)); }
    public int optInt(String k) { return optInt(k, 0); }
    public int optInt(String k, int d) { return (int) optLong(k, d); }
    public long optLong(String k, long d) { Object o = m.get(k); return o instanceof Number ? ((Number) o).longValue() : d; }
    public JSONArray optJSONArray(String k) { Object o = m.get(k); return o instanceof JSONArray ? (JSONArray) o : null; }
    public JSONArray getJSONArray(String k) throws JSONException { JSONArray a = optJSONArray(k); if (a == null) throw new JSONException("no list " + k); return a; }
    @Override public String toString() { StringBuilder b = new StringBuilder("{"); for (Map.Entry<String, Object> e : m.entrySet()) { if (b.length() > 1) b.append(','); write(b, e.getKey()); b.append(':'); write(b, e.getValue()); } return b.append('}').toString(); }
    static void write(StringBuilder b, Object o) {
        if (o == null || o instanceof Number || o instanceof Boolean || o instanceof JSONObject || o instanceof JSONArray) { b.append(o); return; }
        b.append('"');
        for (char c : String.valueOf(o).toCharArray()) { if (c == '"' || c == '\\') b.append('\\').append(c); else if (c < 32) b.append(String.format("\\u%04x", (int) c)); else b.append(c); }
        b.append('"');
    }
    static final class Reader {
        final String s; int i = 0;
        Reader(String s) { this.s = s; }
        private void gap() { while (i < s.length() && s.charAt(i) <= ' ') i++; }
        Object value() throws JSONException { try { return read(); } catch (RuntimeException e) { throw new JSONException("bad JSON at " + i); } }
        private Object read() throws JSONException {
            gap(); char c = s.charAt(i);
            if (c == '{') { JSONObject o = new JSONObject(); i++; for (gap(); s.charAt(i) != '}'; gap()) { if (s.charAt(i) == ',') i++; String k = (String) read(); gap(); if (s.charAt(i++) != ':') throw new JSONException("colon"); o.m.put(k, read()); } i++; return o; }
            if (c == '[') { JSONArray a = new JSONArray(); i++; for (gap(); s.charAt(i) != ']'; gap()) { if (s.charAt(i) == ',') i++; a.l.add(read()); } i++; return a; }
            if (c == '"') { StringBuilder b = new StringBuilder(); for (i++; (c = s.charAt(i++)) != '"'; ) { if (c != '\\') { b.append(c); continue; } c = s.charAt(i++); if (c == 'u') { b.append((char) Integer.parseInt(s.substring(i, i + 4), 16)); i += 4; } else b.append(c == 'n' ? '\n' : c == 't' ? '\t' : c == 'r' ? '\r' : c == 'b' ? '\b' : c == 'f' ? '\f' : c); } return b.toString(); }
            int from = i; while (i < s.length() && ",]} \r\n\t".indexOf(s.charAt(i)) < 0) i++;
            String t = s.substring(from, i); if (t.equals("null")) return null; if (t.equals("true") || t.equals("false")) return t.equals("true");
            if (t.matches("-?\\d+")) return Long.parseLong(t); return Double.parseDouble(t);
        }
    }
}
