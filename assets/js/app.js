const $ = (id) => document.getElementById(id);

const ipInput = $("ip");
const lookupBtn = $("lookup");
const result = $("result");

function setLookupStatus(message, type = "") {
    $("lookupstatus").textContent = message;
    $("lookupdot").className = "dot " + type;
}

function isValidIP(ip) {
    const parts = ip.split(".");
    if (
        parts.length === 4 &&
        parts.every((part) =>
            /^\d{1,3}$/.test(part) &&
            Number(part) >= 0 &&
            Number(part) <= 255
        )
    ) {
        return true;
    }

    return ip.includes(":") &&
        /^[0-9a-f:]+$/i.test(ip) &&
        ip.length <= 45;
}

async function fetchIP(url) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Layanan lookup tidak tersedia.");
        return await response.json();
    } finally {
        clearTimeout(timeout);
    }
}

async function getIPInfo(ip) {
    try {
        const data = await fetchIP(
            "https://ipwho.is/" + encodeURIComponent(ip)
        );
        if (!data.success) throw new Error("Lookup gagal.");

        return {
            ip: data.ip,
            country: data.country,
            city: data.city,
            region: data.region,
            isp: data.connection?.isp || data.connection?.org,
            timezone: data.timezone?.id,
            latitude: data.latitude,
            longitude: data.longitude
        };
    } catch {
        const data = await fetchIP(
            "https://ipapi.co/" + encodeURIComponent(ip) + "/json/"
        );
        if (data.error) throw new Error(data.reason || "IP tidak ditemukan.");

        return {
            ip: data.ip,
            country: data.country_name,
            city: data.city,
            region: data.region,
            isp: data.org,
            timezone: data.timezone,
            latitude: data.latitude,
            longitude: data.longitude
        };
    }
}

lookupBtn.addEventListener("click", async () => {
    const ip = ipInput.value.trim();

    if (!isValidIP(ip)) {
        setLookupStatus("Masukkan alamat IPv4 atau IPv6 yang valid.", "red");
        return;
    }

    lookupBtn.disabled = true;
    lookupBtn.textContent = "SEARCHING...";
    result.classList.remove("show");
    setLookupStatus("Mencari informasi IP...");

    try {
        const data = await getIPInfo(ip);

        $("r-ip").textContent = data.ip || ip;
        $("r-country").textContent = data.country || "Unknown";
        $("r-city").textContent =
            [data.city, data.region].filter(Boolean).join(", ") || "Unknown";
        $("r-isp").textContent = data.isp || "Unknown";
        $("r-time").textContent = data.timezone || "Unknown";
        $("r-coord").textContent =
            data.latitude != null && data.longitude != null
                ? `${data.latitude}, ${data.longitude}`
                : "Unknown";
        $("target").textContent = data.country || "Unknown";

        result.classList.add("show");
        setLookupStatus(
            "IP berhasil ditemukan. Lokasi bersifat perkiraan.",
            "green"
        );
    } catch (error) {
        setLookupStatus(
            error.message || "Lookup gagal. Periksa koneksi internet.",
            "red"
        );
    } finally {
        lookupBtn.disabled = false;
        lookupBtn.textContent = "SEND IP ↗";
    }
});

ipInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") lookupBtn.click();
});

// Use a real SVG icon instead of a font-dependent power glyph.
$("power").innerHTML = `
<svg width="48" height="48" viewBox="0 0 48 48"
     fill="none" stroke="currentColor" stroke-width="3.5"
     stroke-linecap="round">
    <path d="M24 5V23"/>
    <path d="M12 12a18 18 0 1 0 24 0"/>
</svg>`;

// This tests one fixed outbound request through DataImpulse from the Vercel
// Function. It does not create a persistent VPN or route the user's browser.
const connectButton = $("connect");
connectButton.textContent = "TEST CONNECTION";

connectButton.addEventListener("click", async () => {
    connectButton.disabled = true;
    connectButton.textContent = "TESTING...";
    $("connTitle").textContent = "CHECKING PROXY";
    $("connDesc").textContent = "Menghubungi DataImpulse dari server...";
    $("power").classList.remove("active");

    try {
        const response = await fetch("/api/connect", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: "{}"
        });

        const data = await response.json();

        if (!response.ok || !data.ok) {
            throw new Error(data.error || "Tes koneksi gagal.");
        }

        $("power").classList.add("active");
        $("connTitle").textContent = "PROXY TEST SUCCESS";
        $("connDesc").textContent =
            `Request melewati DataImpulse. Exit IP: ${data.exitIp}`;
        connectButton.textContent = "TEST AGAIN";
        $("traffic").textContent = "1 request";
        $("duration").textContent = "—";
    } catch (error) {
        $("connTitle").textContent = "DISCONNECTED";
        $("connDesc").textContent = error.message;
        connectButton.textContent = "RETRY CONNECTION";
        $("traffic").textContent = "—";
        $("duration").textContent = "00:00:00";
    } finally {
        connectButton.disabled = false;
    }
});

// Opens a normal browser tab. This is not routed through the proxy test.
$("openurl").addEventListener("click", () => {
    let url = $("url").value.trim();
    if (!url) return;

    if (!/^https?:\/\//i.test(url)) url = "https://" + url;

    try {
        const parsed = new URL(url);
        if (!["http:", "https:"].includes(parsed.protocol)) {
            throw new Error("URL tidak valid.");
        }
        window.open(parsed.href, "_blank", "noopener,noreferrer");
    } catch {
        alert("Alamat website tidak valid.");
    }
});
