
const $ = (id) => document.getElementById(id);

const ipInput = $("ip");
const lookupBtn = $("lookup");
const result = $("result");

// Status lookup
function setLookupStatus(message, type = "") {
    $("lookupstatus").textContent = message;
    $("lookupdot").className = "dot " + type;
}

// Validasi IP
function isValidIP(ip) {
    const ipv4 = ip.split(".");

    if (
        ipv4.length === 4 &&
        ipv4.every(part =>
            /^\d{1,3}$/.test(part) &&
            Number(part) >= 0 &&
            Number(part) <= 255
        )
    ) return true;

    return ip.includes(":") &&
        /^[0-9a-f:]+$/i.test(ip) &&
        ip.length <= 45;
}

// Request dengan timeout
async function fetchIP(url) {
    const controller = new AbortController();
    const timeout = setTimeout(
        () => controller.abort(),
        8000
    );

    try {
        const response = await fetch(url, {
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error("API unavailable");
        }

        return await response.json();
    } finally {
        clearTimeout(timeout);
    }
}

// Provider pertama dan fallback kedua
async function getIPInfo(ip) {
    try {
        const data = await fetchIP(
            "https://ipwho.is/" + encodeURIComponent(ip)
        );

        if (!data.success) throw new Error("Lookup failed");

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

    } catch (firstError) {
        const data = await fetchIP(
            "https://ipapi.co/" + encodeURIComponent(ip) + "/json/"
        );

        if (data.error) {
            throw new Error(data.reason || "IP tidak ditemukan");
        }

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

// IP Lookup
lookupBtn.addEventListener("click", async () => {
    const ip = ipInput.value.trim();

    if (!isValidIP(ip)) {
        setLookupStatus(
            "Masukkan alamat IPv4 atau IPv6 yang valid.",
            "red"
        );
        return;
    }

    lookupBtn.disabled = true;
    lookupBtn.textContent = "SEARCHING...";
    result.classList.remove("show");

    setLookupStatus("Mencari informasi IP...");

    try {
        const data = await getIPInfo(ip);

        $("r-ip").textContent = data.ip || ip;

        $("r-country").textContent =
            data.country || "Unknown";

        $("r-city").textContent =
            [data.city, data.region]
                .filter(Boolean)
                .join(", ") || "Unknown";

        $("r-isp").textContent =
            data.isp || "Unknown";

        $("r-time").textContent =
            data.timezone || "Unknown";

        $("r-coord").textContent =
            data.latitude != null &&
            data.longitude != null
                ? `${data.latitude}, ${data.longitude}`
                : "Unknown";

        $("target").textContent =
            data.country || "Unknown";

        result.classList.add("show");

        setLookupStatus(
            "IP berhasil ditemukan. Lokasi bersifat perkiraan.",
            "green"
        );

    } catch (error) {
        setLookupStatus(
            "Kedua layanan gagal. Periksa koneksi internet dan coba lagi.",
            "red"
        );

    } finally {
        lookupBtn.disabled = false;
        lookupBtn.textContent = "SEND IP ↗";
    }
});

ipInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        lookupBtn.click();
    }
});

// Power icon SVG
$("power").innerHTML = `
<svg width="48" height="48" viewBox="0 0 48 48"
     fill="none" stroke="currentColor"
     stroke-width="3.5" stroke-linecap="round">
    <path d="M24 5V23"/>
    <path d="M12 12a18 18 0 1 0 24 0"/>
</svg>
`;

// Connection placeholder
$("connect").addEventListener("click", () => {
    alert(
        "DataImpulse belum terhubung. " +
        "Backend proxy diperlukan untuk mengaktifkan koneksi."
    );
});

// Browser URL launcher
$("openurl").addEventListener("click", () => {
    let url = $("url").value.trim();

    if (!url) return;

    if (!/^https?:\/\//i.test(url)) {
        url = "https://" + url;
    }

    try {
        const parsed = new URL(url);

        if (!["http:", "https:"].includes(parsed.protocol)) {
            throw new Error("Invalid URL");
        }

        window.open(
            parsed.href,
            "_blank",
            "noopener,noreferrer"
        );

    } catch {
        alert("Alamat website tidak valid.");
    }
});
