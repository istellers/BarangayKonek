import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.NetworkInterface;
import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;

public class BarangayKonekServer {
    static final Map<String, String> MIME = Map.of(
        ".html", "text/html", ".js", "text/javascript", ".css", "text/css",
        ".png", "image/png", ".jpg", "image/jpeg", ".svg", "image/svg+xml", ".txt", "text/plain");
    static final Map<String, String[]> KV = new LinkedHashMap<>();
    static final Map<String, Long> VER = new LinkedHashMap<>();
    static long ver = 0;
    static Path root, file, backend;
    static final ScheduledExecutorService TIMER = Executors.newSingleThreadScheduledExecutor(r -> {
        Thread t = new Thread(r);
        t.setDaemon(true);
        return t;
    });
    static ScheduledFuture<?> pending;

    public static void main(String[] args) throws Exception {
        backend = Paths.get("").toAbsolutePath().normalize();
        root = args.length > 0 ? Paths.get(args[0]).toAbsolutePath().normalize() : backend.getParent();
        file = root.resolve("data.json");
        int port = System.getenv("PORT") != null ? Integer.parseInt(System.getenv("PORT")) : 3000;
        load();
        HttpServer server = HttpServer.create(new InetSocketAddress("0.0.0.0", port), 0);
        server.createContext("/", BarangayKonekServer::handle);
        server.setExecutor(Executors.newFixedThreadPool(16));
        server.start();
        System.out.println("BarangayKonek running.\nThis laptop:  http://localhost:" + port);
        for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces())) {
            if (!n.isUp() || n.isLoopback()) continue;
            for (InetAddress a : Collections.list(n.getInetAddresses())) {
                if (a instanceof java.net.Inet4Address) System.out.println("Other laptops: http://" + a.getHostAddress() + ":" + port);
            }
        }
    }

    static void send(HttpExchange x, int code, byte[] body, String type) throws IOException {
        x.getResponseHeaders().set("Content-Type", type);
        x.getResponseHeaders().set("Cache-Control", "no-store");
        x.sendResponseHeaders(code, body.length == 0 ? -1 : body.length);
        if (body.length > 0) x.getResponseBody().write(body);
        x.close();
    }

    static void json(HttpExchange x, int code, String s) throws IOException {
        send(x, code, s.getBytes(StandardCharsets.UTF_8), "application/json");
    }

    static void handle(HttpExchange x) throws IOException {
        try {
            URI u = x.getRequestURI();
            String p = u.getPath();
            if (p.equals("/api/sync")) {
                long since = 0;
                String q = u.getRawQuery();
                if (q != null) for (String kv : q.split("&")) if (kv.startsWith("v=")) {
                    try { since = Long.parseLong(kv.substring(2)); } catch (NumberFormatException e) { since = 0; }
                }
                json(x, 200, sync(since));
                return;
            }
            if (p.equals("/api/set") && x.getRequestMethod().equals("POST")) {
                byte[] body = readLimited(x.getRequestBody(), 20_000_000);
                if (body == null) { json(x, 400, "{}"); return; }
                try {
                    Object j = new Json(new String(body, StandardCharsets.UTF_8)).value();
                    Object k = ((Map<?, ?>) j).get("key");
                    if (!(k instanceof String)) throw new IllegalArgumentException();
                    Object v = ((Map<?, ?>) j).get("value");
                    json(x, 200, "{\"v\":" + set((String) k, v == null ? null : String.valueOf(v)) + "}");
                } catch (RuntimeException e) {
                    json(x, 400, "{}");
                }
                return;
            }
            if (p.equals("/")) p = "/index.html";
            Path f = root.resolve("." + URLDecoder.decode(p, StandardCharsets.UTF_8)).normalize();
            String name = f.getFileName() == null ? "" : f.getFileName().toString();
            if (!f.startsWith(root) || f.startsWith(backend) || name.equals("server.js") || name.equals("data.json")) {
                send(x, 403, "Forbidden".getBytes(StandardCharsets.UTF_8), "text/plain");
                return;
            }
            if (!Files.isRegularFile(f)) {
                send(x, 404, "Not found".getBytes(StandardCharsets.UTF_8), "text/plain");
                return;
            }
            int dot = name.lastIndexOf('.');
            String type = dot < 0 ? "application/octet-stream" : MIME.getOrDefault(name.substring(dot), "application/octet-stream");
            send(x, 200, Files.readAllBytes(f), type);
        } catch (Exception e) {
            send(x, 500, new byte[0], "text/plain");
        }
    }

    static byte[] readLimited(InputStream in, int max) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        int n;
        while ((n = in.read(buf)) > 0) {
            out.write(buf, 0, n);
            if (out.size() > max) return null;
        }
        return out.toByteArray();
    }

    static synchronized String sync(long since) {
        StringBuilder sb = new StringBuilder("{\"v\":").append(ver).append(",\"c\":{");
        boolean first = true;
        for (Map.Entry<String, String[]> e : KV.entrySet()) {
            long v = VER.get(e.getKey());
            if (v <= since) continue;
            if (!first) sb.append(',');
            first = false;
            sb.append(Json.quote(e.getKey())).append(":{");
            if (e.getValue()[0] != null) sb.append("\"val\":").append(Json.quote(e.getValue()[0])).append(',');
            sb.append("\"v\":").append(v).append('}');
        }
        return sb.append("}}").toString();
    }

    static synchronized long set(String key, String val) {
        KV.put(key, new String[] { val });
        VER.put(key, ++ver);
        if (pending != null) pending.cancel(false);
        pending = TIMER.schedule(BarangayKonekServer::flush, 300, TimeUnit.MILLISECONDS);
        return ver;
    }

    static synchronized void flush() {
        StringBuilder sb = new StringBuilder("{");
        boolean first = true;
        for (Map.Entry<String, String[]> e : KV.entrySet()) {
            if (!first) sb.append(',');
            first = false;
            sb.append(Json.quote(e.getKey())).append(":{");
            if (e.getValue()[0] != null) sb.append("\"val\":").append(Json.quote(e.getValue()[0])).append(',');
            sb.append("\"v\":").append(VER.get(e.getKey())).append('}');
        }
        try {
            Files.write(file, sb.append('}').toString().getBytes(StandardCharsets.UTF_8));
        } catch (IOException e) {
            System.out.println("Could not write data.json: " + e.getMessage());
        }
    }

    static void load() {
        try {
            Map<?, ?> m = (Map<?, ?>) new Json(new String(Files.readAllBytes(file), StandardCharsets.UTF_8)).value();
            for (Map.Entry<?, ?> e : m.entrySet()) {
                Map<?, ?> o = (Map<?, ?>) e.getValue();
                long v = ((Number) o.get("v")).longValue();
                Object val = o.get("val");
                KV.put((String) e.getKey(), new String[] { val == null ? null : String.valueOf(val) });
                VER.put((String) e.getKey(), v);
                ver = Math.max(ver, v);
            }
        } catch (Exception e) {
            KV.clear();
            VER.clear();
            ver = 0;
        }
    }

    static class Json {
        final String s;
        int i;

        Json(String s) { this.s = s; }

        static String quote(String t) {
            StringBuilder sb = new StringBuilder("\"");
            for (int k = 0; k < t.length(); k++) {
                char c = t.charAt(k);
                switch (c) {
                    case '"': sb.append("\\\""); break;
                    case '\\': sb.append("\\\\"); break;
                    case '\n': sb.append("\\n"); break;
                    case '\r': sb.append("\\r"); break;
                    case '\t': sb.append("\\t"); break;
                    case '\b': sb.append("\\b"); break;
                    case '\f': sb.append("\\f"); break;
                    case '\u2028': sb.append("\\u2028"); break;
                    case '\u2029': sb.append("\\u2029"); break;
                    default:
                        if (c < 0x20) sb.append(String.format("\\u%04x", (int) c));
                        else sb.append(c);
                }
            }
            return sb.append('"').toString();
        }

        void ws() { while (i < s.length() && Character.isWhitespace(s.charAt(i))) i++; }

        Object value() {
            ws();
            char c = s.charAt(i);
            if (c == '{') {
                Map<String, Object> m = new LinkedHashMap<>();
                i++;
                ws();
                if (s.charAt(i) == '}') { i++; return m; }
                while (true) {
                    ws();
                    String k = str();
                    ws();
                    if (s.charAt(i++) != ':') throw new IllegalArgumentException();
                    m.put(k, value());
                    ws();
                    char d = s.charAt(i++);
                    if (d == '}') return m;
                    if (d != ',') throw new IllegalArgumentException();
                }
            }
            if (c == '[') {
                java.util.List<Object> l = new java.util.ArrayList<>();
                i++;
                ws();
                if (s.charAt(i) == ']') { i++; return l; }
                while (true) {
                    l.add(value());
                    ws();
                    char d = s.charAt(i++);
                    if (d == ']') return l;
                    if (d != ',') throw new IllegalArgumentException();
                }
            }
            if (c == '"') return str();
            if (s.startsWith("null", i)) { i += 4; return null; }
            if (s.startsWith("true", i)) { i += 4; return Boolean.TRUE; }
            if (s.startsWith("false", i)) { i += 5; return Boolean.FALSE; }
            int st = i;
            while (i < s.length() && "+-0123456789.eE".indexOf(s.charAt(i)) >= 0) i++;
            if (st == i) throw new IllegalArgumentException();
            return Double.valueOf(s.substring(st, i));
        }

        String str() {
            if (s.charAt(i++) != '"') throw new IllegalArgumentException();
            StringBuilder sb = new StringBuilder();
            while (true) {
                char c = s.charAt(i++);
                if (c == '"') return sb.toString();
                if (c != '\\') { sb.append(c); continue; }
                char e = s.charAt(i++);
                switch (e) {
                    case 'n': sb.append('\n'); break;
                    case 'r': sb.append('\r'); break;
                    case 't': sb.append('\t'); break;
                    case 'b': sb.append('\b'); break;
                    case 'f': sb.append('\f'); break;
                    case 'u': sb.append((char) Integer.parseInt(s.substring(i, i + 4), 16)); i += 4; break;
                    default: sb.append(e);
                }
            }
        }
    }
}
