package app.labeldesk;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(LDPrinterPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
