import Foundation
import Capacitor
import Network

/// Sends printer commands (TSPL, ZPL, EPL, DPL...) straight to a Wi-Fi or Ethernet label printer
/// on its raw port (usually 9100), with no computer in between. Only local-network addresses are allowed.
@objc(LDPrinterPlugin)
public class LDPrinterPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "LDPrinterPlugin"
    public let jsName = "LDPrinter"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "print", returnType: CAPPluginReturnPromise)
    ]

    private func isLocal(_ host: String) -> Bool {
        if host.hasSuffix(".local") { return true }
        let p = host.split(separator: ".").compactMap { Int($0) }
        guard p.count == 4, p.allSatisfy({ $0 >= 0 && $0 <= 255 }) else { return false }
        return p[0] == 10 || (p[0] == 192 && p[1] == 168) || (p[0] == 172 && (16...31).contains(p[1]))
    }

    @objc func print(_ call: CAPPluginCall) {
        let host = (call.getString("host") ?? "").trimmingCharacters(in: .whitespaces)
        let port = call.getInt("port") ?? 9100
        guard isLocal(host) else { call.reject("Use the printer's local network address, e.g. 192.168.1.50"); return }
        guard (1...65535).contains(port), let nwPort = NWEndpoint.Port(rawValue: UInt16(port)) else { call.reject("Port must be 1 to 65535"); return }
        guard let data = Data(base64Encoded: call.getString("data") ?? "", options: .ignoreUnknownCharacters), !data.isEmpty, data.count <= 64 * 1024 * 1024 else {
            call.reject("Nothing to print"); return
        }
        let conn = NWConnection(host: NWEndpoint.Host(host), port: nwPort, using: .tcp)
        var done = false
        let finish: (String?) -> Void = { err in
            if done { return }
            done = true
            conn.cancel()
            if let err = err { call.reject(err) } else { call.resolve(["ok": true, "bytes": data.count]) }
        }
        conn.stateUpdateHandler = { state in
            switch state {
            case .ready:
                conn.send(content: data, completion: .contentProcessed { error in
                    finish(error.map { "Could not send to the printer at \(host):\(port) (\($0.localizedDescription))" })
                })
            case .failed(let error):
                finish("Could not reach the printer at \(host):\(port) (\(error.localizedDescription))")
            case .waiting(let error):
                finish("Could not reach the printer at \(host):\(port) (\(error.localizedDescription)). Check it is on the same Wi-Fi, and allow Local Network for LabelDesk in Settings.")
            default: break
            }
        }
        conn.start(queue: .global(qos: .userInitiated))
        DispatchQueue.global().asyncAfter(deadline: .now() + 15) { finish("The printer at \(host):\(port) did not answer") }
    }
}
