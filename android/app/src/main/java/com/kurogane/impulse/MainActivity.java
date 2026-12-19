package com.kurogane.impulse;

import android.app.Activity;
import android.os.Bundle;
import android.graphics.Color;
import android.view.Gravity;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

/**
 * UI-only starter. It does not establish a VPN or proxy tunnel.
 * A real device-wide tunnel needs a reviewed VpnService implementation.
 */
public class MainActivity extends Activity {
    private TextView status;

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
        subtitle.setText("ANDROID EDITION · STARTER");
        subtitle.setTextColor(Color.LTGRAY);
        subtitle.setTextSize(12);
        subtitle.setPadding(0, 12, 0, 48);
        page.addView(subtitle);

        status = new TextView(this);
        status.setText("DISCONNECTED\nVPN tunnel belum dikonfigurasi.");
        status.setTextColor(Color.WHITE);
        status.setTextSize(18);
        status.setGravity(Gravity.CENTER);
        status.setPadding(0, 24, 0, 32);
        page.addView(status);

        Button connect = new Button(this);
        connect.setText("CONNECT");
        connect.setOnClickListener(v -> Toast.makeText(this,
            "Starter UI saja — belum membuat koneksi VPN.",
            Toast.LENGTH_LONG).show());
        page.addView(connect, new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT));

        Button disconnect = new Button(this);
        disconnect.setText("DISCONNECT");
        disconnect.setOnClickListener(v ->
            status.setText("DISCONNECTED\nBelum ada tunnel aktif."));
        page.addView(disconnect, new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT));

        TextView note = new TextView(this);
        note.setText("\nKeamanan: jangan masukkan kredensial proxy ke APK atau GitHub. "
            + "Versi ini belum meneruskan trafik perangkat.");
        note.setTextColor(Color.LTGRAY);
        note.setTextSize(13);
        note.setPadding(0, 32, 0, 0);
        page.addView(note);

        setContentView(page);
    }
}
