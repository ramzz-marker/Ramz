KUROGANE IMPULSE — VERCEL BACKEND STARTER

Repository structure:
- index.html
- assets/css/style.css
- assets/js/app.js
- api/connect.js
- package.json

GitHub:
Upload the CONTENTS of this folder to the ROOT of your repository.
Do not nest the files inside another folder.

Vercel:
1. Import/redeploy the GitHub repository.
2. Framework Preset: Other.
3. Build Command: leave empty.
4. Output Directory: .
5. Add these Environment Variables in Project Settings > Environment Variables:
   DI_PROXY_USERNAME = your NEW DataImpulse proxy login
   DI_PROXY_PASSWORD = your NEW DataImpulse proxy password
6. Redeploy after adding variables.

SECURITY:
- Do not put proxy credentials in index.html or assets/js/app.js.
- The credentials visible in the earlier screenshot should be rotated before use.
- Do not send credentials in chat.
- This API route only makes one fixed IP-check request through DataImpulse.
- It is NOT a general-purpose web proxy, persistent browser session, VPN, or
  whole-device connection. The Browser Launcher opens sites through the normal
  browser connection.
- DataImpulse proxy credentials are separate from the DataImpulse API key.
- Host/port are set to gw.dataimpulse.com:823 for the Residential HTTP gateway.
