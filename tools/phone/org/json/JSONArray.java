package org.json;
import java.util.ArrayList;
import java.util.List;
/** Just enough of Android's own JSON for tools/files-check.js to run the phone's classes on a computer. */
public class JSONArray {
    final List<Object> l = new ArrayList<>();
    public JSONArray() { }
    public JSONArray(String s) throws JSONException { l.addAll(((JSONArray) new JSONObject.Reader(s).value()).l); }
    public int length() { return l.size(); }
    public JSONArray put(Object o) { l.add(o); return this; }
    public String getString(int i) throws JSONException { if (i >= l.size()) throw new JSONException("no " + i); return String.valueOf(l.get(i)); }
    public JSONObject getJSONObject(int i) throws JSONException { return (JSONObject) l.get(i); }
    @Override public String toString() { StringBuilder b = new StringBuilder("["); for (Object o : l) { if (b.length() > 1) b.append(','); JSONObject.write(b, o); } return b.append(']').toString(); }
}
