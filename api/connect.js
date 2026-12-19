
const axios = require("axios");

module.exports = async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");

    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");

        return res.status(405).json({
            ok: false,
            error: "Method not allowed"
        });
    }

    const username = process.env.8c9540c775b2c6b3a50e;
    const password = process.env.89e868b8c96df5dd;

    if (!username || !password) {
        return res.status(503).json({
            ok: false,
            error: "Proxy credentials belum dikonfigurasi"
        });
    }

    try {
        const response = await axios.get(
            "https://api.ipify.org?format=json",
            {
                proxy: {
                    protocol: "http",
                    host: "gw.dataimpulse.com",
                    port: 823,
                    auth: {
                        username: username,
                        password: password
                    }
                },
                timeout: 15000
            }
        );

        return res.status(200).json({
            ok: true,
            exitIp: response.data.ip
        });

    } catch (error) {
        console.error("Proxy test failed:", error.message);

        return res.status(502).json({
            ok: false,
            error: "DataImpulse connection failed"
        });
    }
};
