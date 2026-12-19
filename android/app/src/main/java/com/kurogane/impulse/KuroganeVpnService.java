package com.kurogane.impulse;

import android.content.Intent;
import android.net.VpnService;
import android.os.IBinder;

public class KuroganeVpnService extends VpnService {

    @Override
    public IBinder onBind(Intent intent) {
        return super.onBind(intent);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        // Fondasi layanan VPN.
        // Belum membuat tunnel atau meneruskan trafik.
        stopSelf();
        return START_NOT_STICKY;
    }
}
