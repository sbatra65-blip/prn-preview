import UIKit
import Capacitor

/// Registers LabelDesk's own native plugins with the Capacitor bridge.
class LDBridgeViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(LDPrinterPlugin())
    }
}
