package android.content;
import java.util.HashMap;
import java.util.Map;
/** Android's small settings store, in memory. */
public class Context {
    public static final int MODE_PRIVATE = 0;
    private final Map<String, Object> m = new HashMap<>();
    public SharedPreferences getSharedPreferences(String name, int mode) {
        return new SharedPreferences() {
            public String getString(String k, String d) { return m.containsKey(k) ? (String) m.get(k) : d; }
            public long getLong(String k, long d) { return m.containsKey(k) ? (Long) m.get(k) : d; }
            public Editor edit() {
                return new Editor() {
                    public Editor putString(String k, String v) { m.put(k, v); return this; }
                    public Editor putLong(String k, long v) { m.put(k, v); return this; }
                    public Editor remove(String k) { m.remove(k); return this; }
                    public void apply() { }
                };
            }
        };
    }
}
