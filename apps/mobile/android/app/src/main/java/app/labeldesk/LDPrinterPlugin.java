package app.labeldesk;

import android.util.Base64;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.Socket;

/**
 * Sends printer commands (TSPL, ZPL, EPL, DPL...) straight to a Wi-Fi or Ethernet label printer
 * on its raw port (usually 9100), with no computer in between. Only private (LAN) addresses are allowed.
 */
@CapacitorPlugin(name = "LDPrinter")
public class LDPrinterPlugin extends Plugin {

    private static boolean lan(String host) {
        if (host.endsWith(".local")) return true;
        String[] p = host.split("\\.");
        if (p.length != 4) return false;
        int[] n = new int[4];
        try { for (int i = 0; i < 4; i++) { n[i] = Integer.parseInt(p[i]); if (n[i] < 0 || n[i] > 255) return false; } } catch (NumberFormatException e) { return false; }
        return n[0] == 10 || (n[0] == 192 && n[1] == 168) || (n[0] == 172 && n[1] >= 16 && n[1] <= 31);
    }

    @PluginMethod
    public void print(PluginCall call) {
        final String host = call.getString("host", "").trim();
        final int port = call.getInt("port", 9100);
        final String data = call.getString("data", "");
        if (host.isEmpty() || !lan(host)) { call.reject("Use the printer's local network address, e.g. 192.168.1.50"); return; }
        if (port < 1 || port > 65535) { call.reject("Port must be 1 to 65535"); return; }
        final byte[] bytes;
        try { bytes = Base64.decode(data, Base64.DEFAULT); } catch (IllegalArgumentException e) { call.reject("The print data could not be read"); return; }
        if (bytes.length == 0 || bytes.length > 64 * 1024 * 1024) { call.reject("Nothing to print"); return; }
        new Thread(() -> {
            try (Socket s = new Socket()) {
                s.connect(new InetSocketAddress(host, port), 5000);
                s.setSoTimeout(15000);
                OutputStream out = s.getOutputStream();
                out.write(bytes);
                out.flush();
                JSObject r = new JSObject();
                r.put("ok", true);
                r.put("bytes", bytes.length);
                call.resolve(r);
            } catch (Exception e) {
                call.reject("Could not reach the printer at " + host + ":" + port + " (" + e.getMessage() + ")");
            }
        }).start();
    }
}
