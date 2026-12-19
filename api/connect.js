const axios = require("axios");

module.exports = async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");

    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ ok: false, error: "Method not allowed." });
    }

    const username = process.env.8c9540c775b2c6b3a50e;
    const password = process.env.89e868b8c96df5dd;

    if (!username || !password) {
        return res.status(503).json({
            ok: false,
            error: "Kredensial DataImpulse belum dipasang di Vercel Environment Variables."
        });
    }

    try {
        // Fixed destination only: this endpoint is a connection check,
        // not an open proxy and does not accept arbitrary URLs from visitors.
        const response = await axios.get("https://api.ipify.org?format=json", {
            proxy: {
                protocol: "http",
                host: "gw.dataimpulse.com",
                port: 823,
                auth: { username, password }
            },
            timeout: 15000,
            maxRedirects: 0,
            validateStatus: (status) => status >= 200 && status < 300
        });

        const exitIp = response.data && response.data.ip;
        if (!exitIp) {
            return res.status(502).json({
                ok: false,
                error: "Proxy merespons, tetapi exit IP tidak terbaca."
            });
        }

        return res.status(200).json({ ok: true, exitIp });
    } catch (error) {
        const status = error.response && error.response.status;

        if (status === 407) {
            return res.status(502).json({
                ok: false,
                error: "Autentikasi proxy ditolak (407). Periksa username dan password DataImpulse."
            });
        }

        console.error("DataImpulse proxy test failed:", error.code || error.message);
        return res.status(502).json({
            ok: false,
            error: "Koneksi proxy gagal. Periksa kredensial, port, dan izin koneksi keluar hosting."
        });
    }
};
