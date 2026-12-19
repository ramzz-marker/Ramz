
package com.kurogane.impulse;

import android.app.Activity;
import android.os.Bundle;
import android.content.Intent;
import android.net.VpnService;
import android.graphics.Color;
import android.view.Gravity;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

public class MainActivity extends Activity {
    private TextView status;
    private static final int VPN_REQUEST = 100;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        LinearLayout page = new LinearLayout(this);
        page.setOrientation(LinearLayout.VERTICAL);
        page.setPadding(36, 60, 36, 36);
        page.setGravity(Gravity.CENTER_HORIZONTAL);
        page.setBackgroundColor(Color.rgb(8, 13, 24));

        TextView title = new TextView(this);
        title.setText("KUROGANE IMPULSE");
        title.setTextColor(Color.WHITE);
        title.setTextSize(24);
        title.setGravity(Gravity.CENTER);
        page.addView(title);

        TextView subtitle = new TextView(this);
        subtitle.setText("ANDROID EDITION");
        subtitle.setTextColor(Color.LTGRAY);
        subtitle.setTextSize(12);
        subtitle.setPadding(0, 12, 0, 48);
        page.addView(subtitle);

        status = new TextView(this);
        status.setText("DISCONNECTED\nVPN belum aktif.");
        status.setTextColor(Color.WHITE);
        status.setTextSize(18);
        status.setGravity(Gravity.CENTER);
        status.setPadding(0, 24, 0, 32);
        page.addView(status);

        Button connect = new Button(this);
        connect.setText("CONNECT");
        connect.setOnClickListener(v -> requestVpnPermission());
        page.addView(connect);

        Button disconnect = new Button(this);
        disconnect.setText("DISCONNECT");
        disconnect.setOnClickListener(v -> {
            status.setText("DISCONNECTED\nBelum ada tunnel aktif.");
            Toast.makeText(this,
                "Tidak ada tunnel aktif.",
                Toast.LENGTH_SHORT).show();
        });
        page.addView(disconnect);

        TextView note = new TextView(this);
        note.setText("\nVPN permission test. DataImpulse belum terhubung.");
        note.setTextColor(Color.LTGRAY);
        note.setTextSize(13);
        note.setPadding(0, 32, 0, 0);
        page.addView(note);

        setContentView(page);
    }

    private void requestVpnPermission() {
        Intent intent = VpnService.prepare(this);

        if (intent != null) {
            startActivityForResult(intent, VPN_REQUEST);
        } else {
            status.setText("VPN PERMISSION GRANTED\nTunnel belum aktif.");
        }
    }

    @Override
    protected void onActivityResult(
        int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);

        if (requestCode == VPN_REQUEST) {
            if (resultCode == RESULT_OK) {
                status.setText(
                    "VPN PERMISSION GRANTED\nTunnel belum aktif.");
            } else {
                status.setText("DISCONNECTED\nVPN permission ditolak.");
            }
        }
    }
}
